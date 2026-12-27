import { traitOf, type Catalog, type ColorFamily, type Device, type DeviceColor } from '../data/types'
import { colorDistance, FAMILY_INFO } from './color'
import { COLOR, getCandidates, getResult, MAX_MATCHES, nextQuestion, SHADE, UNKNOWN, type Answer, type Candidate, type Question } from './engine'

/**
 * Spielt das Fragespiel mit Menschen durch, die sich auch mal vertun oder etwas nicht wissen.
 * Nur für Tests und scripts/simulate.mjs. Die Annahmen stehen absichtlich hier und nicht in engine.ts,
 * damit die Logik nicht an sich selbst gemessen wird.
 */

/** Zufallszahlen mit festem Startwert (mulberry32) */
export function randomFrom(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function pick<T>(items: T[], weight: (item: T) => number, random: () => number): T {
  let rest = random() * items.reduce((sum, x) => sum + weight(x), 0)
  return items.find((x) => (rest -= weight(x)) < 0) ?? items[items.length - 1]
}

const COLOR_ERROR = 0.05
/** Fehlt ein Merkmal in den Daten, antworten trotzdem manche */
const GUESS = 0.4
/** So viele suchen unter „Nichts davon passt“, wenn ihre Antwort nicht dabei ist */
const LOOK_FURTHER = 0.6

/** Die Antwort eines gewöhnlichen Menschen mit genau diesem Gerät in der Hand */
export function humanAnswer(catalog: Catalog, q: Question, device: Device, color: DeviceColor, random: () => number): string {
  const has = (value: string) => q.options.some((o) => o.value === value)
  const found = (value: string) => has(value) || (!!q.more?.some((o) => o.value === value) && random() < LOOK_FURTHER)
  if (q.id === COLOR) {
    if (random() < 0.03) return UNKNOWN
    const main = color.families[0]
    // Daneben liegt man vor allem bei Farben, die ähnlich aussehen.
    const seen = random() < COLOR_ERROR
      ? pick(Object.keys(FAMILY_INFO) as ColorFamily[], (f) => (color.families.includes(f) ? 0 : Math.exp(-colorDistance(FAMILY_INFO[f].hex, color.hex) / 15)), random)
      : pick(color.families, (f) => (f === main ? 2 : 1 / Math.max(1, color.families.length - 1)), random)
    return found(seen) ? seen : UNKNOWN
  }
  if (q.id === SHADE) {
    if (random() < 0.12) return UNKNOWN
    return pick(q.options, (o) => Math.exp(-(colorDistance(o.value, color.hex) ** 2) / (2 * 11 ** 2)) + 0.005, random).value
  }
  const tq = catalog.questions.find((x) => x.id === q.id)!
  const trait = traitOf(device, q.id, color)
  if (random() < 0.02 + 0.35 * (1 - tq.ease)) return UNKNOWN
  if (trait === undefined) return random() < GUESS ? pick(q.options, () => 1, random).value : UNKNOWN
  const values = [trait].flat()
  const right = pick(values, () => 1, random)
  const order = tq.options.map((o) => o.value)
  const wrong = q.options.filter((o) => !values.includes(o.value))
  const nearby = () => {
    const distance = (value: string) => Math.abs(order.indexOf(value) - order.indexOf(right))
    return pick(wrong.length ? wrong : q.options, (o) => (tq.ordered ? 0.2 ** (distance(o.value) - 1) : 1), random).value
  }
  if (wrong.length && random() < (tq.error ?? 0.015 + 0.15 * (1 - tq.ease))) return nearby()
  if (found(right)) return right
  // Ist die richtige Antwort nicht dabei, nimmt man „Weiß nicht“ oder das Nächstbeste.
  return random() < 0.6 ? UNKNOWN : nearby()
}

export interface Game {
  device: Device
  color: DeviceColor
  answers: Answer[]
  questions: Question[]
  result: Candidate[]
}

/** Merkt sich den Spielstand nach jeder Antwortfolge; die meisten Spiele beginnen gleich. */
export function player(catalog: Catalog) {
  const cache = new Map<string, Question | null>()
  return (device: Device, color: DeviceColor, random: () => number): Game => {
    const answers: Answer[] = []
    const questions: Question[] = []
    for (let step = 0; step < 40; step++) {
      const key = answers.map((a) => `${a.questionId}=${a.value}`).join()
      let q = cache.get(key)
      if (q === undefined) cache.set(key, (q = nextQuestion(catalog, answers)))
      if (!q) break
      questions.push(q)
      answers.push({ questionId: q.id, value: humanAnswer(catalog, q, device, color, random), shades: q.options.map((o) => o.value) })
    }
    return { device, color, answers, questions, result: getResult(catalog, answers) }
  }
}

export interface Report {
  games: number
  /** Genau das richtige Gerät als einziges Ergebnis */
  exact: number
  /** Das richtige Gerät steht in der Ergebnisliste */
  listed: number
  /** Ein einziges Ergebnis, und zwar das falsche */
  wrong: number
  /** Das Ergebnis ist länger als erlaubt */
  tooMany: number
  /** Gerät an erster Stelle, auch bei Gleichstand anteilig */
  first: number
  /** Kein falsches Gerät ohne Hinweis: in der Liste oder unter „Oder vielleicht“ */
  shown: number
  questions: number
  most: number
  listLength: number
  /** Antworten zur Auswahl je Frage */
  options: number
  confusions: [string, number][]
  useless: { id: string; asked: number; unknown: number; bits: number }[]
}

const bits = (all: Candidate[]) => all.reduce((s, c) => (c.probability > 0 ? s - c.probability * Math.log2(c.probability) : s), 0)

/** Spielt jedes Gerät `rounds` Mal. Farben kommen reihum dran, seltene seltener. */
export function simulate(catalog: Catalog, rounds: number, seed = 1, alternatives?: (catalog: Catalog, answers: Answer[]) => Candidate[], details = false): Report {
  const play = player(catalog)
  const games = catalog.devices.flatMap((device, i) => {
    const random = randomFrom(seed * 7919 + i * 104729)
    return Array.from({ length: rounds }, () => play(device, pick(device.colors, (c) => (c.rare ? 0.3 : 1), random), random))
  })
  const share = (test: (g: Game) => number | boolean) => games.reduce((s, g) => s + Number(test(g)), 0) / games.length
  const fits = (g: Game) => g.result.length <= MAX_MATCHES
  const listed = (g: Game) => fits(g) && g.result.some((r) => r.device === g.device)
  const pairs = new Map<string, number>()
  const stats = new Map<string, { asked: number; unknown: number; bits: number }>()
  for (const g of games) {
    if (!listed(g) && fits(g)) {
      const pair = `${g.device.name} -> ${g.result[0].device.name}`
      pairs.set(pair, (pairs.get(pair) ?? 0) + 1)
    }
    if (details)
      g.answers.forEach((a, i) => {
        const s = stats.get(a.questionId) ?? { asked: 0, unknown: 0, bits: 0 }
        s.asked++
        if (a.value === UNKNOWN) s.unknown++
        else s.bits += bits(getCandidates(catalog, g.answers.slice(0, i))) - bits(getCandidates(catalog, g.answers.slice(0, i + 1)))
        stats.set(a.questionId, s)
      })
  }
  return {
    games: games.length,
    exact: share((g) => g.result.length === 1 && g.result[0].device === g.device),
    listed: share(listed),
    wrong: share((g) => g.result.length === 1 && g.result[0].device !== g.device),
    tooMany: share((g) => !fits(g)),
    first: share((g) => {
      const best = g.result.filter((r) => r.probability > g.result[0].probability - 1e-9)
      return best.some((r) => r.device === g.device) ? 1 / best.length : 0
    }),
    shown: share((g) => listed(g) || !!alternatives?.(catalog, g.answers).some((r) => r.device === g.device)),
    questions: share((g) => g.answers.length),
    most: Math.max(...games.map((g) => g.answers.length)),
    options: games.reduce((s, g) => s + g.questions.reduce((n, q) => n + q.options.length, 0), 0) / games.reduce((s, g) => s + g.questions.length, 0),
    listLength: share((g) => g.result.length),
    confusions: [...pairs].sort((a, b) => b[1] - a[1]),
    useless: [...stats].map(([id, s]) => ({ id, asked: s.asked / games.length, unknown: s.unknown / s.asked, bits: s.bits / s.asked })).sort((a, b) => a.bits - b.bits),
  }
}
