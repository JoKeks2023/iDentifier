import { describe, expect, it } from 'vitest'
import { catalogs } from '../data/catalogs'
import { specsOf } from '../data/specs'
import '../data/specs/all'
import { traitOf } from '../data/types'
import { COLOR, getAlternatives, getCandidates, getDoubts, getResult, nextQuestion, UNKNOWN, type Answer } from './engine'
import { player, randomFrom, simulate } from './simulate'

const catalog = (id: string) => catalogs.find((c) => c.id === id)!
const answers = (values: Record<string, string>): Answer[] => Object.entries(values).map(([questionId, value]) => ({ questionId, value }))

// Die Werte je Reihe zeigt „node scripts/simulate.mjs“. Hier zählt, dass sie nicht unbemerkt schlechter werden.
it('erkennt Geräte auch, wenn sich Leute vertun oder etwas nicht wissen', () => {
  // Große Reihen haben genug Geräte, da reichen weniger Durchgänge.
  const reports = catalogs.map((c) => ({ id: c.id, ...simulate(c, c.devices.length > 100 ? 4 : 12, 1, getAlternatives) }))
  const games = reports.reduce((s, r) => s + r.games, 0)
  const mean = (key: 'listed' | 'shown' | 'wrong' | 'tooMany' | 'questions') => reports.reduce((s, r) => s + r[key] * r.games, 0) / games
  expect(mean('listed')).toBeGreaterThan(0.93)
  expect(mean('shown')).toBeGreaterThan(0.945)
  expect(mean('wrong')).toBeLessThan(0.042)
  expect(mean('tooMany')).toBeLessThan(0.01)
  expect(mean('questions')).toBeLessThan(4.7)
  for (const r of reports) {
    expect(r.listed, r.id).toBeGreaterThan(0.84)
    expect(r.questions, r.id).toBeLessThan(7.2)
  }
}, 20_000)

it('zeigt nach einem falschen Ergebnis meist die Antwort, an der es lag', () => {
  let wrong = 0
  let shown = 0
  for (const c of [catalog('iphone'), catalog('pixel'), catalog('watch')]) {
    const play = player(c)
    c.devices.forEach((device, i) => {
      const random = randomFrom(i + 1)
      for (let k = 0; k < 20; k++) {
        const color = device.colors[k % device.colors.length]
        const g = play(device, color, random)
        if (g.result.some((r) => r.device === device)) continue
        const mistakes = g.answers.filter(({ questionId, value }) => {
          const truth = questionId === COLOR ? color.families : traitOf(device, questionId, color)
          return value !== UNKNOWN && truth !== undefined && ![truth].flat().includes(value)
        })
        if (!mistakes.length) continue
        wrong++
        if (getDoubts(c, g.answers).some((a) => mistakes.includes(a))) shown++
      }
    })
  }
  expect(wrong).toBeGreaterThan(20)
  expect(shown / wrong).toBeGreaterThan(0.85)
})

describe('Fragelogik', () => {
  it('hält die Nachbargröße für ein wahrscheinlicheres Versehen als eine weit entfernte', () => {
    // Zur Antwort „klein“ passt das iPhone 8 schlecht und das noch größere 8 Plus noch schlechter.
    const all = getCandidates(catalog('iphone'), answers({ front: 'home', back: 'glossy', size: 's' }))
    const chance = (id: string) => all.find((x) => x.device.id === id)!.probability
    expect(chance('iphone-8')).toBeGreaterThan(1.2 * chance('iphone-8-plus'))
  })
  it('fragt nicht weiter, wenn nur noch baugleiche Geräte übrig sind', () => {
    const c = catalog('watch')
    const given = answers({ front: 'ultra', [COLOR]: 'black' })
    expect(nextQuestion(c, given)).toBeNull()
    expect(getResult(c, given).length).toBeGreaterThan(1)
  })
  it('bietet ausgeblendete Antworten auf Wunsch an', () => {
    const c = catalog('iphone')
    const given = answers({ front: 'home', homeIcon: 'square', connector: '30pin' })
    const q = nextQuestion(c, given)!
    const all = c.questions.find((x) => x.id === q.id)!.options.map((o) => o.value)
    expect([...q.options, ...(q.more ?? [])].map((o) => o.value).sort()).toEqual([...all].sort())
  })
  it('nennt weitere Kandidaten nur bei einem einzelnen Ergebnis', () => {
    const c = catalog('watch')
    expect(getAlternatives(c, answers({ front: 'ultra' }))).toEqual([])
  })
})

it('stimmt bei der Breite mit den technischen Daten überein', () => {
  const limits: Record<string, Record<string, [number, number]>> = {
    iphone: { xs: [0, 65], s: [65, 70], m: [70, 73], l: [74, 99] },
    pixel: { s: [0, 73.5], l: [75, 99] },
  }
  for (const [id, ranges] of Object.entries(limits))
    for (const d of catalog(id).devices) {
      const width = Number(specsOf(d).size?.match(/× ([\d,]+) ×/)?.[1].replace(',', '.'))
      if (d.traits.width === undefined || !width) continue
      const [from, to] = ranges[String(d.traits.width)]
      expect(width, d.name).toBeGreaterThanOrEqual(from)
      expect(width, d.name).toBeLessThanOrEqual(to)
    }
})
