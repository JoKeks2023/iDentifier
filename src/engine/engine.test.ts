import { describe, expect, it } from 'vitest'
import { iphoneCatalog as catalog } from '../data/iphone'
import type { Device, DeviceColor } from '../data/types'
import { colorDistance } from './color'
import { COLOR, findByModelNumber, getResult, nextQuestion, SHADE, UNKNOWN, type Answer, type Question } from './engine'

function truth(q: Question, device: Device, color: DeviceColor): string {
  if (q.id === COLOR) return color.families[0]
  if (q.id === SHADE)
    return q.options.reduce((a, b) => (colorDistance(b.value, color.hex) < colorDistance(a.value, color.hex) ? b : a)).value
  const t = device.traits[q.id]
  const value = Array.isArray(t) ? t[0] : t
  return value !== undefined && q.options.some((o) => o.value === value) ? value : UNKNOWN
}

function play(device: Device, color: DeviceColor, answer = (q: Question, _step: number) => truth(q, device, color)) {
  const answers: Answer[] = []
  for (let step = 0; step < 30; step++) {
    const q = nextQuestion(catalog, answers)
    if (!q) break
    answers.push({ questionId: q.id, value: answer(q, step), shades: q.options.map((o) => o.value) })
  }
  return { answers, result: getResult(catalog, answers) }
}

const everyVariant = catalog.devices.flatMap((device) => device.colors.map((color) => ({ device, color })))
const name = (v: { device: Device; color: DeviceColor }) => `${v.device.name} ${v.color.name}`

describe('Daten', () => {
  it('hat eindeutige IDs und Modellnummern', () => {
    const ids = catalog.devices.map((d) => d.id)
    const numbers = catalog.devices.flatMap((d) => d.modelNumbers)
    expect(new Set(ids).size).toBe(ids.length)
    expect(new Set(numbers).size).toBe(numbers.length)
    for (const n of numbers) expect(n).toMatch(/^A\d{4}$/)
  })

  it('verwendet nur Merkmale und Werte, die es als Frage gibt', () => {
    for (const d of catalog.devices)
      for (const [id, trait] of Object.entries(d.traits)) {
        const q = catalog.questions.find((x) => x.id === id)
        expect(q, `${d.name}: ${id}`).toBeDefined()
        for (const v of [trait].flat()) expect(q!.options.map((o) => o.value), `${d.name}: ${id}`).toContain(v)
      }
  })
})

describe('Fragelogik', () => {
  it('findet jedes Gerät in jeder Farbe', () => {
    const missed = everyVariant.filter((v) => {
      const { result } = play(v.device, v.color)
      return result.length > 5 || !result.some((r) => r.device === v.device)
    })
    expect(missed.map(name)).toEqual([])
  })

  it('ist meist eindeutig und braucht wenige Fragen', () => {
    const games = everyVariant.map((v) => ({ v, ...play(v.device, v.color) }))
    const unique = games.filter((g) => g.result.length === 1 && g.result[0].device === g.v.device)
    const steps = games.map((g) => g.answers.length)
    const average = steps.reduce((a, b) => a + b, 0) / steps.length
    console.log(`eindeutig: ${unique.length}/${games.length}, Fragen im Schnitt: ${average.toFixed(1)}, maximal: ${Math.max(...steps)}`)
    console.log('nicht eindeutig:', games.filter((g) => !unique.includes(g)).map((g) => `${name(g.v)} -> ${g.result.map((r) => r.device.name).join(', ')}`))
    expect(unique.length / games.length).toBeGreaterThan(0.85)
    expect(average).toBeLessThan(7)
  })

  it('findet jedes Gerät auch ohne Angabe zur Farbe', () => {
    const missed = catalog.devices.filter((d) => {
      const { result } = play(d, d.colors[0], (q) => (q.id === COLOR ? UNKNOWN : truth(q, d, d.colors[0])))
      return !result.some((r) => r.device === d)
    })
    expect(missed.map((d) => d.name)).toEqual([])
  })

  it('verkraftet meistens eine falsche Antwort', () => {
    let ok = 0
    let total = 0
    for (const { device, color } of everyVariant)
      for (let wrongStep = 0; wrongStep < 4; wrongStep++) {
        const { result } = play(device, color, (q, step) => {
          const right = truth(q, device, color)
          return step === wrongStep ? q.options.find((o) => o.value !== right)!.value : right
        })
        total++
        if (result.some((r) => r.device === device)) ok++
      }
    console.log(`mit einer falschen Antwort: ${ok}/${total}`)
    expect(ok / total).toBeGreaterThan(0.5)
  })

  it('endet auch, wenn man nichts weiß', () => {
    const d = catalog.devices[0]
    expect(play(d, d.colors[0], () => UNKNOWN).answers.length).toBeLessThan(30)
  })
})

describe('Modellnummer', () => {
  it('erkennt verschiedene Schreibweisen', () => {
    for (const input of ['A2882', 'a2882', ' A 2882 ', '2882']) expect(findByModelNumber(catalog, input)?.id).toBe('iphone-14')
  })
  it('liefert nichts bei unbekannten Eingaben', () => {
    for (const input of ['', 'A9999', 'iPhone', 'MLPF3ZD/A']) expect(findByModelNumber(catalog, input)).toBeUndefined()
  })
})
