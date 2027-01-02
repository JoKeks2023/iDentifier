import { describe, expect, it } from 'vitest'
import { brandOf, catalogs } from '../data/catalogs'
import { communityOf } from '../data/community'
import { traitOf, type Catalog, type Device, type DeviceColor } from '../data/types'
import { colorDistance } from './color'
import { COLOR, findByNumber, getResult, MAX_MATCHES, nextQuestion, SHADE, UNKNOWN, type Answer, type Question } from './engine'

function truth(q: Question, device: Device, color: DeviceColor): string {
  if (q.id === COLOR) return color.families[0]
  if (q.id === SHADE)
    return q.options.reduce((a, b) => (colorDistance(b.value, color.hex) < colorDistance(a.value, color.hex) ? b : a)).value
  const t = traitOf(device, q.id, color)
  const value = Array.isArray(t) ? t[0] : t
  return value !== undefined && q.options.some((o) => o.value === value) ? value : UNKNOWN
}

/** Viele Spiele beginnen gleich. Dieselbe Frage muss dann nicht jedes Mal neu gesucht werden. */
const found = new Map<string, Question | null>()
function ask(catalog: Catalog, answers: Answer[]) {
  const key = catalog.id + JSON.stringify(answers)
  if (!found.has(key)) found.set(key, nextQuestion(catalog, answers))
  return found.get(key)!
}

function play(catalog: Catalog, device: Device, color: DeviceColor, answer = (q: Question, _step: number) => truth(q, device, color)) {
  const answers: Answer[] = []
  for (let step = 0; step < 30; step++) {
    const q = ask(catalog, answers)
    if (!q) break
    answers.push({ questionId: q.id, value: answer(q, step), shades: q.options.map((o) => o.value) })
  }
  return { answers, result: getResult(catalog, answers) }
}

/** Sind zwei Geräte in dieser Farbe von außen nicht zu unterscheiden? */
function looksSame(a: Device, b: Device, color: DeviceColor): boolean {
  const compatible = (x?: string | string[], y?: string | string[]) =>
    x === undefined || y === undefined || [x].flat().some((v) => [y].flat().includes(v))
  const ids = new Set([...Object.keys(a.traits), ...Object.keys(b.traits)])
  return b.colors.some((c) => colorDistance(c.hex, color.hex) < 15 && [...ids].every((id) => compatible(traitOf(a, id, color), traitOf(b, id, c))))
}

const NUMBER: Record<string, RegExp> = {
  apple: /^[AM]\d{4}$/, // vor 2003 begannen die Nummern mit M
  google: /^G[A-Z0-9]{4}$|^G-2PW\d{4}$|^C\dA$|^H[012][A-Z]$|^H0ME$|^A\d{4}$|^A1[34]$|^(NLS|AC)-1304(-25)?$|^H2G2-42$|^NC2-6A5(-D|B)?$|^RUX-J42$/, // ab 2019 fünf Zeichen mit G, davor je Reihe anders
  samsung: /^SM-[A-Z]\d{3,4}[A-Z]?$|^GT-[A-Z]\d{4}$/, // ohne die Buchstaben für Land und Netz
  amazon: /^D\d{5}$|^KF[A-Z]{2,5}$|^(?=.*\d)[A-Z\d]{4,7}$/, // D01100, dann KFTT oder gemischt wie DP75SDI und C2N6L4
  xiaomi: /^M\d{4}[A-Z0-9]{3,8}$|^\d{4,8}[A-Z0-9]{2,10}$|^M[DE][CEGIT]\dS?$/, // meist beginnt sie mit Jahr und Monat
  sony: /^(MDR|WH|WF)-[A-Z0-9]+$|^YY\d{4}$/, // neuere tragen zusätzlich einen Code wie YY2954
  huawei: /^[A-Z]{3}-[A-Z]{1,2}\d{1,2}[A-Z]{0,2}$/, // drei Buchstaben für das Modell, dahinter die Region
  beats: /^[AB]\d{4}$|^190003-00$/, // B05xx bis 2014, danach wie bei Apple; nur der erste Studio weicht ab
  bose: /^$/, // Bose druckt Namen und Seriennummer auf
  jbl: /^$/, // JBL druckt nur den Namen auf
  nintendo: /^[A-Z]{3,4}-\d{2,3}A?(\(-01\))?$/,
  playstation: /^(SCPH|CUH|CFI|CECH|PSP|PCH|VTE)-[NEY]?\d{3,5}[ABR]?$|^CECH[A-Q]$|^(CECH|CUH|CFI)-?ZC[MPST]\d$|^CECHZC\d$|^CFI-ZAC\d$/,
  microsoft: /^\d{4}$/,
  xbox: /^\d{4}$|^RC73[XY]A$/,
}

it('verwendet Modellnummern nur innerhalb einer Produktreihe', () => {
  const numbers = catalogs.flatMap((c) => [...new Set(c.devices.flatMap((d) => [...d.modelNumbers, ...(d.caseNumbers ?? [])]))])
  expect(new Set(numbers).size).toBe(numbers.length)
})

describe.each(catalogs.map((c) => [c.label, c] as const))('%s', (label, catalog) => {
  const everyVariant = catalog.devices.flatMap((device) => device.colors.map((color) => ({ device, color })))

  it('hat gültige Daten', () => {
    const ids = catalog.devices.map((d) => d.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const d of catalog.devices) {
      // Neue Geräte können neue Nummernformen haben. Vorschläge prüft submission.ts.
      if (!communityOf(d)) for (const n of d.modelNumbers) expect(n).toMatch(NUMBER[brandOf(catalog).id])
      for (const [id, trait] of Object.entries(d.traits)) {
        const q = catalog.questions.find((x) => x.id === id)
        expect(q, `${d.name}: ${id}`).toBeDefined()
        for (const v of [trait].flat()) expect(q!.options.map((o) => o.value), `${d.name}: ${id}`).toContain(v)
      }
    }
  })

  it('findet jedes Gerät in jeder Farbe mit wenigen Fragen', () => {
    const games = everyVariant.map((v) => ({ ...v, ...play(catalog, v.device, v.color) }))
    const missed = games.filter((g) => g.result.length > MAX_MATCHES || !g.result.some((r) => r.device === g.device))
    expect(missed.map((g) => `${g.device.name} ${g.color.name} -> ${g.result.map((r) => r.device.name)}`)).toEqual([])

    const avoidable = games.flatMap((g) =>
      g.result.filter((r) => r.device !== g.device && !looksSame(g.device, r.device, g.color)).map((r) => `${g.device.name} ${g.color.name} / ${r.device.name}`),
    )
    const average = games.reduce((s, g) => s + g.answers.length, 0) / games.length
    const unique = games.filter((g) => g.result.length === 1).length
    const largest = Math.max(...games.map((g) => g.result.length))
    console.log(`${label}: eindeutig ${unique}/${games.length}, größte Gruppe ${largest}, Fragen im Schnitt ${average.toFixed(1)}, maximal ${Math.max(...games.map((g) => g.answers.length))}`)
    console.log(`${label}: vermeidbare Verwechslungen ${avoidable.length}`, avoidable)
    expect(average).toBeLessThan(8)
    expect(avoidable.length / games.length).toBeLessThan(0.06)
  })

  it('findet jedes Gerät auch ohne Angabe zur Farbe', () => {
    const missed = catalog.devices.filter((d) => {
      const { result } = play(catalog, d, d.colors[0], (q) => (q.id === COLOR ? UNKNOWN : truth(q, d, d.colors[0])))
      return !result.some((r) => r.device === d)
    })
    expect(missed.map((d) => d.name)).toEqual([])
  })

  it('verkraftet meistens eine falsche Antwort', () => {
    let ok = 0
    let total = 0
    for (const device of catalog.devices)
      for (let wrongStep = 0; wrongStep < 4; wrongStep++) {
        const color = device.colors[0]
        let unmistakable = false
        const { result } = play(catalog, device, color, (q, step) => {
          const right = truth(q, device, color)
          if (step !== wrongStep) return right
          // Eine Maus hält niemand für eine Tastatur: Solche Fragen zählen hier nicht mit.
          unmistakable = (catalog.questions.find((x) => x.id === q.id)?.error ?? 1) <= 0.02
          return q.options.find((o) => o.value !== right)!.value
        })
        if (unmistakable) continue
        total++
        if (result.some((r) => r.device === device)) ok++
      }
    console.log(`${label}: mit einer falschen Antwort noch gefunden ${ok}/${total}`)
    expect(ok / total).toBeGreaterThan(0.5)
  })

  it('endet auch, wenn man nichts weiß', () => {
    const d = catalog.devices[0]
    expect(play(catalog, d, d.colors[0], () => UNKNOWN).answers.length).toBeLessThan(30)
  })
})

it('berücksichtigt Merkmale, die von der Farbe abhängen', () => {
  // Silber mit schwarzem Displayrand gibt es nur bei der 9. Generation
  const catalog = catalogs.find((c) => c.id === 'ipad')!
  const answers = { front: 'home', size: 'm', screen: '10.2', [COLOR]: 'silver', bezel: 'black' }
  const result = getResult(catalog, Object.entries(answers).map(([questionId, value]) => ({ questionId, value })))
  expect(result.map((r) => r.device.id)).toEqual(['ipad-9'])
})

describe('Suche per Nummer', () => {
  const find = (input: string) => findByNumber(catalogs, input).map((d) => d.id)
  it('erkennt Modellnummern in verschiedenen Schreibweisen', () => {
    for (const input of ['A2882', 'a2882', ' A 2882 ', '2882']) expect(find(input)).toEqual(['iphone-14'])
  })
  it('nennt alle Geräte, die sich eine Modellnummer teilen', () => {
    expect(find('A2338')).toEqual(['pro-13-m1', 'pro-13-m2'])
  })
  it('erkennt Modell-Identifizierung und Teilenummer von Macs', () => {
    expect(find('mac16,12')).toEqual(['air-13-m4'])
    expect(find('MC654D/A')).toEqual(['air-13-m4'])
    expect(find('MC654LL/A')).toEqual(['air-13-m4'])
  })
  it('erkennt AirPods auch an der Nummer des Ladecase', () => {
    expect(find('A3122')).toEqual(['airpods-pro-3'])
    expect(find('A1602')).toEqual(['airpods-1', 'airpods-2'])
  })
  it('erkennt Pixel-Nummern, auch wenn O und 0 verwechselt werden', () => {
    expect(find('gur25')).toEqual(['pixel-9'])
    for (const input of ['G8V0U', 'G8VOU']) expect(find(input)).toEqual(['pixel-6-pro'])
    for (const input of ['GZPFO', 'GZPF0']) expect(find(input)).toEqual(['pixel-8'])
    for (const input of ['G-2PW4100', 'g2pw4100']) expect(find(input)).toEqual(['pixel-1'])
  })
  it('findet auch Pixel Watch, Buds und Laptops', () => {
    expect(find('g1kaw')).toEqual(['pixel-watch-4-45'])
    expect(find('GNN2Z')).toEqual(['pixel-buds-2a'])
    expect(find('C0A')).toEqual(['pixelbook'])
  })
  it('erkennt Samsung-Nummern mit und ohne Länderkürzel', () => {
    for (const input of ['SM-S928', 'SM-S928B', 'S928B/DS', 'SM-S928U', 'sm s928u1', 'SM-S928B/DS', 'S928', 'SM-S9280']) expect(find(input)).toEqual(['s24-ultra'])
    for (const input of ['GT-I9505', 'I9505', 'gt i9505g']) expect(find(input)).toEqual(['s4'])
    expect(find('SM-N9005')).toEqual(['note3'])
    expect(find('SM-S9O1B')).toEqual(['s22'])
    for (const input of ['SM-A556', 'SM-A556B/DS', 'A556B']) expect(find(input)).toEqual(['a55'])
    expect(find('SM-G781B/DS')).toEqual(['s20-fe'])
    for (const input of ['SM-S999B', 'SM-S92', 'S20 5G', 'A52 5G']) expect(find(input)).toEqual([])
  })
  it('findet Samsungs Uhren und Ohrhörer', () => {
    expect(find('SM-R935')).toEqual(['watch6-40'])
    expect(find('smr840')).toEqual(['watch3-45'])
    expect(find('SM-R510')).toEqual(['buds2-pro'])
  })
  it('erkennt Xiaomi-Nummern, auch mit dem Buchstaben einer anderen Region', () => {
    for (const input of ['2201123G', '2201123g', '2201123Y']) expect(find(input)).toEqual(['12'])
    expect(find('M2012K11AG')).toEqual(['poco-f3'])
    expect(find('MDG2')).toEqual(['mi-a1'])
    // In China heißen dieselben Handys oft anders.
    expect(find('M2012K11AC')).toEqual([])
  })
  it('erkennt Konsolen an der Nummer auf dem Aufkleber', () => {
    expect(find('HAC-001')).toEqual(['switch'])
    expect(find('hac-001(-01)')).toEqual(['switch-2019'])
    expect(find('NTR-001 (EUR)')).toEqual(['ds'])
    expect(find('CUH-1216A')).toEqual(['ps4-1200'])
    expect(find('SCPH-70004')).toEqual(['ps2-slim'])
    expect(find('SCPH-77004')).toEqual(['ps2-slim'])
    expect(find('SCPH-102')).toEqual(['psone'])
    expect(find('SCPH-5552')).toEqual(['ps1'])
    expect(find('CECHC04')).toEqual(['ps3-4usb'])
    expect(find('CECH-4204A')).toEqual(['ps3-super-slim'])
    expect(find('CFI-1216A')).toEqual(['ps5'])
    expect(find('CFI-2016 B01Y')).toEqual(['ps5-slim-digital'])
    expect(find('CFI-1016')).toEqual(['ps5', 'ps5-digital'])
    expect(find('PSP-3004')).toEqual(['psp-3000'])
    for (const input of ['CUH-ZCT2', 'CUH-ZCT2E', 'cuh zct2u']) expect(find(input)).toEqual(['dualshock-4-v2'])
    expect(find('CECHZC2E')).toEqual(['dualshock-3'])
    expect(find('SCPH-10010E')).toEqual(['dualshock-2'])
    expect(find('CFI-ZCT1W')).toEqual(['dualsense'])
    expect(find('HAC-013')).toEqual(['switch-pro'])
    expect(find('1697')).toEqual(['one-1697'])
    expect(find('1681')).toEqual(['xbox-one-s', 'xbox-one-s-digital'])
  })
  it('liefert nichts bei unbekannten Eingaben', () => {
    for (const input of ['', 'A9999', 'iPhone', 'MacBook', 'Mac99,9', 'GXXXX']) expect(find(input)).toEqual([])
  })
})
