import { FAMILY_INFO } from '../engine/color'
import { findByNumber } from '../engine/engine'
import { brandOf, catalogOf, catalogs } from './catalogs'
import { colorName, questionLabel } from './facts'
import { t, tq } from '../i18n'
import { traitOf, type Device, type DeviceColor } from './types'

export const allDevices = catalogs.flatMap((c) => c.devices)
export const keyOf = (device: Device) => `${catalogOf(device).id}/${device.id}`
const byKey = new Map(allDevices.map((d) => [keyOf(d), d]))
export const deviceOf = (key: string) => byKey.get(key)

const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/[″"“”]|\binch(es)?\b/g, ' zoll ').replace(/(\d),(\d)/g, '$1.$2')
const words = (s: string): string[] => fold(s).match(/[a-z]+|\d+(?:\.\d+)?/g) ?? []

/** Gängige Kürzel, die in keinem Namen stehen */
const ALIASES: [RegExp, string][] = [
  [/\bps ?(?=[1-5]\b)/g, 'playstation '],
  [/\bn64\b/g, 'nintendo 64'],
  [/\bmbp\b/g, 'macbook pro'],
  [/\bmba\b/g, 'macbook air'],
  [/\bgba\b/g, 'game boy advance'],
  [/\bgbc\b/g, 'game boy color'],
  [/\bavp\b/g, 'vision pro'],
  [/\bsnes\b/g, 'super nintendo'],
  [/\+/g, ' plus'],
  [/\b(s|note) iii\b/g, '$1 3'],
  [/\b(s|note) ii\b/g, '$1 2'],
]
const unabbreviate = (s: string) => ALIASES.reduce((x, [from, to]) => x.replace(from, to), s.toLowerCase())

/** Farbname des Herstellers und dazu, wie man die Farbe sonst nennt: „(PRODUCT)RED“ soll man auch als „rot“ finden. */
const colorWords = (device: Device, c: DeviceColor) => words([c.name, colorName(device, c), ...(c.families[0] ? [FAMILY_INFO[c.families[0]].label, t(FAMILY_INFO[c.families[0]].label)] : [])].join(' '))

interface Entry {
  device: Device
  name: string[]
  rest: string[]
}
let entries: Entry[] | undefined
/** Erst bei der ersten Suche, denn vorher steht die Sprache noch nicht fest. Gefunden werden immer beide Sprachen. */
const index = () => (entries ??= allDevices.map((device) => {
  const c = catalogOf(device)
  return {
    device,
    name: [...new Set(words(unabbreviate(`${device.name} ${t(device.name)}`)))],
    rest: [...new Set(words([brandOf(c).label, c.label, t(c.label), c.plural, c.plural && t(c.plural), device.year, ...device.modelNumbers].join(' ')).concat(device.colors.flatMap((x) => colorWords(device, x))))],
  }
}))

/** Welche Farbe des Geräts gesucht wurde, z. B. bei „iphone rot“ */
export function searchedColor(device: Device, input: string): number | undefined {
  const name = words(`${device.name} ${t(device.name)}`)
  const query = words(input).filter((q) => q.length > 2 && !/^\d/.test(q) && !name.includes(q))
  const scores = device.colors.map((c) => { const known = colorWords(device, c); return query.filter((q) => known.includes(q)).length })
  const best = Math.max(...scores)
  return best > 0 ? scores.indexOf(best) : undefined
}

/** Sucht nach Namen, Marke, Jahr, Farbe und Modellnummer. Alle Wörter müssen vorkommen, das letzte darf angefangen sein. */
export function searchDevices(input: string): Device[] {
  const query = words(unabbreviate(input))
  if (!query.length) return []
  const byNumber = input.replace(/[^a-z0-9]/gi, '').length >= 4 && /\d/.test(input) ? findByNumber(catalogs, input) : []
  const hits: { device: Device; score: number }[] = []
  for (const { device, name, rest } of index()) {
    let score = 0
    const found = query.every((q) => {
      const isNumber = /^\d/.test(q)
      const exact = name.indexOf(q)
      if (exact >= 0) return ((score += 6 - Math.min(exact, 3)), true)
      if (!isNumber && name.some((w) => w.startsWith(q))) return ((score += 3), true)
      if (rest.includes(q)) return ((score += 1), true)
      return (!isNumber || q.length > 2) && rest.some((w) => w.startsWith(q)) ? ((score += 0.5), true) : false
    })
    // Je weniger Wörter übrig bleiben, desto genauer passt der Name: „iPhone 14“ vor „iPhone 14 Pro Max“
    if (found) hits.push({ device, score: score - name.length * 0.4 })
  }
  hits.sort((a, b) => b.score - a.score || b.device.year - a.device.year)
  return [...new Set([...byNumber, ...hits.map((h) => h.device)])]
}

/** Geräte derselben Reihe, die sich äußerlich am wenigsten unterscheiden */
export function similarDevices(device: Device, count = 4): Device[] {
  const catalog = catalogOf(device)
  const first = (d: Device, id: string) => [traitOf(d, id)].flat()[0]
  const distance = (d: Device) =>
    catalog.questions.reduce((n, q) => {
      const [a, b] = [first(device, q.id), first(d, q.id)]
      return n + (a === b ? 0 : a && b ? 1 : 0.4)
    }, 0) + Math.abs(d.year - device.year) * 0.08
  // Beim Zubehör zuerst Gleiches zu Gleichem: Maus zu Maus, nicht Maus zu Brille
  const sameThing = (d: Device) => !device.traits.thing || first(d, 'thing') === first(device, 'thing')
  return catalog.devices.filter((d) => d !== device && sameThing(d)).map((d) => ({ d, x: distance(d) })).sort((a, b) => a.x - b.x).slice(0, count).map(({ d }) => d)
}

/** Äußere Merkmale als „Stichwort: Antwort“, nur was für das Gerät hinterlegt ist */
export function looksOf(device: Device): { id: string; label: string; value: string }[] {
  return catalogOf(device).questions.flatMap((q) => {
    const labels = [traitOf(device, q.id) ?? []].flat().map((v) => q.options.find((o) => o.value === v)?.label).filter((x) => x !== undefined).map((x) => tq(q.id, x))
    return labels.length ? [{ id: q.id, label: questionLabel(q), value: labels.join(' / ') }] : []
  })
}
