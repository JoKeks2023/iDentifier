import { traitOf, type Catalog, type ColorFamily, type Device, type DeviceColor, type TraitQuestion } from '../data/types'
import { t, tq } from '../i18n'
import { colorDistance, FAMILY_INFO } from './color'

/**
 * Die Logik rechnet mit Wahrscheinlichkeiten statt mit einem festen Fragebaum.
 * Jede Hypothese ist ein Gerät in einer bestimmten Farbe. Eine unpassende Antwort
 * macht eine Hypothese unwahrscheinlicher, schließt sie aber nie ganz aus.
 */

export const COLOR = 'color'
export const SHADE = 'shade'
export const UNKNOWN = 'unknown'

export interface Option {
  value: string
  label: string
  hint?: string
  /** Farbfeld bei Farbfragen */
  swatch?: string
}
export interface Question {
  id: string
  text: string
  help?: string
  options: Option[]
  /** Antworten, die nach dem bisherigen Stand kaum in Frage kommen. Man sieht sie erst auf Wunsch. */
  more?: Option[]
}
export interface Answer {
  questionId: string
  value: string
  /** Angezeigte Farbtöne; nur bei der Farbton-Frage nötig */
  shades?: string[]
}
export interface Candidate {
  device: Device
  probability: number
  /** Wahrscheinlichste Farbe, sobald nach der Farbe gefragt wurde */
  color?: DeviceColor
}
interface Hypothesis {
  device: Device
  color: DeviceColor
  p: number
}

/** So oft vertut sich jemand auch bei der leichtesten Frage; schwerere kommen auf bis zu BASE_ERROR + EASE_ERROR */
const BASE_ERROR = 0.025
const EASE_ERROR = 0.1
const COLOR_ERROR = 0.05
/** Bei der Größe nach geordneten Antworten ist jede Stufe weiter weg halb so wahrscheinlich */
const NEXT_STEP = 0.5
/** So viel eher nennt jemand versehentlich eine verwandte Farbe als eine völlig andere */
const RELATED_COLOR = 10
/** Anteil der Antworten, die auf die naheliegendste Grundfarbe entfallen */
const MAIN_FAMILY = 0.7
/** So oft trifft man eine seltene Ausführung im Vergleich zu einer normalen an */
const RARE = 0.3
const SHADE_SIGMA = 9
const SHADE_MERGE = 6
/** Farbtöne unter dieser Wahrscheinlichkeit stehen nicht zur Auswahl */
const SHADE_SHOWN = 0.003
/** Eine Frage muss mindestens so viele Bit bringen */
const MIN_GAIN = 0.1
/** So viel muss eine Frage zwischen den letzten möglichen Geräten bringen, sonst gelten sie als baugleich */
const CLOSE_GAIN = 0.06
/** Leicht zu beantwortende Fragen kommen früher dran; bei 0 zählte nur, was eine Frage bringt, bei 1 beides gleich viel */
const EASE_WEIGHT = 0.7
/** Ab dieser Wahrscheinlichkeit steht das Ergebnis fest */
const CONFIDENT = 0.95
/** Geräte, die um diesen Faktor unwahrscheinlicher sind als das wahrscheinlichste, bestimmen keine Fragen mehr mit */
const RELEVANT = 0.0003
/** Darunter spart sich die Rechnung die Vermutung */
const NEGLIGIBLE = 1e-7
/** Für diesen Anteil der Wahrscheinlichkeit muss ein Merkmal bekannt sein, damit danach gefragt wird */
const MIN_KNOWN = 0.6
/** Ab diesem Anteil des besten Geräts zählt ein weiteres mit zum Ergebnis */
const IN_RESULT = 0.2
/** Ab dieser Wahrscheinlichkeit steht ein Gerät unter „Oder vielleicht“ */
const WORTH_NAMING = 0.03
/** So viele baugleiche Geräte nennt ein Ergebnis höchstens; sonst fehlen Antworten */
export const MAX_MATCHES = 10
/** So viele Fragen, mehr bringt kaum noch etwas; weiter geht es nur, wenn die Liste noch zu lang ist */
export const MAX_QUESTIONS = 12
const FAMILIES = Object.keys(FAMILY_INFO) as ColorFamily[]
/** Grundfarben, die je nach Licht und Geschmack auch anders heißen */
const RELATED: [ColorFamily, ColorFamily][] = [
  ['gray', 'silver'], ['gray', 'black'], ['silver', 'white'], ['gold', 'yellow'], ['gold', 'orange'], ['gold', 'pink'], ['gold', 'white'],
  ['yellow', 'orange'], ['orange', 'red'], ['red', 'pink'], ['pink', 'purple'], ['purple', 'blue'], ['blue', 'green'], ['blue', 'black'], ['blue', 'gray'], ['green', 'gray'],
]
const related = (a: string, b: string) => RELATED.some(([x, y]) => (x === a && y === b) || (x === b && y === a))

const errorOf = (q: TraitQuestion) => q.error ?? BASE_ERROR + EASE_ERROR * (1 - q.ease)

function traitLikelihood(q: TraitQuestion, trait: string | string[] | undefined, value: string): number {
  const order = q.options.map((o) => o.value)
  if (trait === undefined) return 1 / order.length
  const values = [trait].flat()
  const error = errorOf(q)
  if (values.includes(value)) return (1 - error) / values.length
  const closeness = (v: string) => (q.ordered ? NEXT_STEP ** (Math.min(...values.map((x) => Math.abs(order.indexOf(x) - order.indexOf(v)))) - 1) : 1)
  return (error * closeness(value)) / order.filter((v) => !values.includes(v)).reduce((sum, v) => sum + closeness(v), 0)
}

function familyLikelihood(own: ColorFamily[], family: string): number {
  const i = own.indexOf(family as ColorFamily)
  if (i < 0) {
    const weight = (f: string) => (own.some((x) => related(x, f)) ? RELATED_COLOR : 1)
    return (COLOR_ERROR * weight(family)) / FAMILIES.filter((f) => !own.includes(f)).reduce((sum, f) => sum + weight(f), 0)
  }
  if (own.length === 1) return 1 - COLOR_ERROR
  return (1 - COLOR_ERROR) * (i === 0 ? MAIN_FAMILY : (1 - MAIN_FAMILY) / (own.length - 1))
}

/** Wie wahrscheinlich jemand mit der Farbe `own` jeden der angezeigten Farbtöne wählt */
function shadeLikelihoods(own: string, shades: string[]): number[] {
  const weights = shades.map((hex) => Math.exp(-(colorDistance(own, hex) ** 2) / (2 * SHADE_SIGMA ** 2)) + 0.01)
  const sum = weights.reduce((x, y) => x + y, 0)
  return weights.map((w) => w / sum)
}

/** Alle Vermutungen einer Reihe, dazu die Wahrscheinlichkeiten der Antworten. Beides ändert sich nie. */
interface Model {
  start: Hypothesis[]
  /** Zu jeder Vermutung die Nummer des Geräts */
  owner: number[]
  answers: Map<string, Float64Array>
}
const models = new WeakMap<Catalog, Model>()

function modelOf(catalog: Catalog): Model {
  const known = models.get(catalog)
  if (known) return known
  const weight = (color: DeviceColor) => (color.rare ? RARE : 1)
  const start = catalog.devices.flatMap((device) => {
    const sum = device.colors.reduce((s, color) => s + weight(color), 0)
    return device.colors.map((color) => ({ device, color, p: weight(color) / sum / catalog.devices.length }))
  })
  const model: Model = { start, owner: start.map((h) => catalog.devices.indexOf(h.device)), answers: new Map() }
  models.set(catalog, model)
  return model
}

/** Wie gut die Antwort zu jeder Vermutung passt; null, wenn sie nichts aussagt */
function likelihoods(catalog: Catalog, { questionId, value, shades }: Answer): Float64Array | null {
  if (value === UNKNOWN) return null
  const { start, answers } = modelOf(catalog)
  if (questionId === SHADE) {
    const all = shades ?? [value]
    return Float64Array.from(start, (h) => shadeLikelihoods(h.color.hex, all)[all.indexOf(value)])
  }
  const key = `${questionId}|${value}`
  let row = answers.get(key)
  if (!row) {
    const q = catalog.questions.find((x) => x.id === questionId)
    if (questionId !== COLOR && !q) return null
    // Viele Geräte haben dasselbe Merkmal, das rechnet sich nur einmal.
    const same = new Map<string | undefined, number>()
    row = Float64Array.from(start, (h) => {
      const trait = q ? traitOf(h.device, q.id, h.color) : h.color.families
      const id = trait?.toString()
      return same.get(id) ?? same.set(id, q ? traitLikelihood(q, trait, value) : familyLikelihood(h.color.families, value)).get(id)!
    })
    answers.set(key, row)
  }
  return row
}

function posterior(catalog: Catalog, answers: Answer[]): Hypothesis[] {
  const hs = modelOf(catalog).start.map((h) => ({ ...h }))
  for (const a of answers) {
    const row = likelihoods(catalog, a)
    if (row) hs.forEach((h, i) => (h.p *= row[i]))
  }
  const total = hs.reduce((s, h) => s + h.p, 0)
  for (const h of hs) h.p /= total
  return hs
}

function byDevice(hs: Hypothesis[]): Map<Device, number> {
  const map = new Map<Device, number>()
  for (const h of hs) map.set(h.device, (map.get(h.device) ?? 0) + h.p)
  return map
}

/**
 * Um wie viele Bit senkt die Frage im Schnitt die Unsicherheit über das Gerät?
 * `among` sind die Nummern der Vermutungen, die dabei zählen.
 */
function gain(catalog: Catalog, hs: Hypothesis[], among: number[], q: Question): number {
  const { owner } = modelOf(catalog)
  const devices = new Float64Array(catalog.devices.length)
  /** Gesamtwahrscheinlichkeit, und Unsicherheit mal Gesamtwahrscheinlichkeit */
  const spread = () => {
    let total = 0
    let sum = 0
    for (const p of devices)
      if (p > 0) {
        total += p
        sum -= p * Math.log2(p)
      }
    return [total, total > 0 ? sum + total * Math.log2(total) : 0]
  }
  for (const i of among) devices[owner[i]] += hs[i].p
  const [mass, start] = spread()
  if (!mass) return 0
  const before = start / mass
  let expected = 0
  let covered = 0
  const values = q.options.map((o) => o.value)
  const tones = q.id === SHADE ? new Map(among.map((i) => [i, shadeLikelihoods(hs[i].color.hex, values)])) : null
  values.forEach((value, n) => {
    const row = tones ? null : likelihoods(catalog, { questionId: q.id, value })!
    devices.fill(0)
    for (const i of among) devices[owner[i]] += hs[i].p * (row ? row[i] : tones!.get(i)![n])
    const [p, uncertain] = spread()
    covered += p / mass
    expected += uncertain / mass
  })
  // Ausgeblendete Optionen: Der Rest bringt keine neue Information.
  return before - expected - Math.max(0, 1 - covered) * before
}

function shadeOptions(catalog: Catalog, hs: Hypothesis[], family?: string): Option[] {
  const colors = hs
    .filter((h) => h.p > SHADE_SHOWN && (!family || h.color.families.includes(family as ColorFamily)))
    .sort((a, b) => b.p - a.p)
  const groups: { hex: string; names: Set<string> }[] = []
  for (const { color } of colors) {
    const group = groups.find((g) => colorDistance(g.hex, color.hex) < SHADE_MERGE)
    if (group) group.names.add(tq(catalog.id, color.name))
    else groups.push({ hex: color.hex, names: new Set([tq(catalog.id, color.name)]) })
  }
  return groups
    .slice(0, 8)
    .map((g) => ({ value: g.hex, swatch: g.hex, label: [...g.names].slice(0, 3).join(' / ') }))
}

/** Die Frage in der Sprache der Seite */
function inLanguage({ id, text, help, options, more }: Question): Question {
  const all = (list: Option[]) => list.map((o) => ({ ...o, label: tq(id, o.label), hint: o.hint && tq(id, o.hint) }))
  return { id, text: tq(id, text), help: help && tq(id, help), options: all(options), more: more && all(more) }
}

function openQuestions(catalog: Catalog, hs: Hypothesis[], answers: Answer[]): { q: Question; ease: number }[] {
  const asked = new Set(answers.map((a) => a.questionId))
  const devices = byDevice(hs)
  const limit = RELEVANT * Math.max(...devices.values())
  const relevant = [...devices.keys()].filter((d) => devices.get(d)! > limit)
  const open: { q: Question; ease: number }[] = []

  for (const trait of catalog.questions) {
    if (asked.has(trait.id)) continue
    const known = relevant.filter((d) => d.traits[trait.id] !== undefined)
    // Nur fragen, wenn das Merkmal bei den wahrscheinlichen Geräten gesichert ist.
    if (known.reduce((sum, d) => sum + devices.get(d)!, 0) < MIN_KNOWN) continue
    const possible = new Set(known.flatMap((d) => d.traits[trait.id]))
    const options = trait.options.filter((o) => possible.has(o.value))
    const more = trait.options.filter((o) => !possible.has(o.value))
    if (options.length > 1) open.push({ q: inLanguage({ id: trait.id, text: trait.text, help: trait.help, options, more }), ease: trait.ease })
  }

  if (!asked.has(COLOR)) {
    const possible = new Set<string>(hs.filter((h) => h.p > limit / 4).flatMap((h) => h.color.families))
    const all = FAMILIES.map((f): Option => ({ value: f, label: t(FAMILY_INFO[f].label), swatch: FAMILY_INFO[f].hex }))
    const options = all.filter((o) => possible.has(o.value))
    const more = all.filter((o) => !possible.has(o.value))
    if (options.length > 1)
      open.push({ q: { id: COLOR, text: t('Welche Farbe hat das Gerät?'), help: t(catalog.colorHelp), options, more }, ease: 0.95 })
  }

  const family = answers.find((a) => a.questionId === COLOR && a.value !== UNKNOWN)?.value
  if (family && !asked.has(SHADE)) {
    const options = shadeOptions(catalog, hs, family)
    if (options.length > 1)
      open.push({
        q: {
          id: SHADE,
          text: t('Welcher Farbton passt am besten?'),
          help: t('Die Farbfelder sind Näherungen, je nach Licht und Bildschirm wirken sie etwas anders.'),
          options,
        },
        ease: 0.75,
      })
  }
  return open
}

export function getCandidates(catalog: Catalog, answers: Answer[]): Candidate[] {
  const hs = posterior(catalog, answers)
  const colorKnown = answers.some((a) => a.questionId === COLOR && a.value !== UNKNOWN)
  return [...byDevice(hs)]
    .map(([device, probability]) => {
      const best = hs.filter((h) => h.device === device).reduce((a, b) => (b.p > a.p ? b : a))
      return { device, probability, color: colorKnown ? best.color : undefined }
    })
    // Bei Gleichstand zuerst das neuere, das trifft man eher an.
    .sort((a, b) => (Math.abs(a.probability - b.probability) > 1e-9 ? b.probability - a.probability : b.device.year - a.device.year))
}

/** Die sinnvollste nächste Frage, oder null, wenn das Ergebnis feststeht. */
export function nextQuestion(catalog: Catalog, answers: Answer[]): Question | null {
  if (answers.length >= MAX_QUESTIONS && getResult(catalog, answers).length <= MAX_MATCHES) return null
  const hs = posterior(catalog, answers)
  // Die wenigen Geräte, unter denen das gesuchte so gut wie sicher ist
  const top = new Set<Device>()
  let sum = 0
  for (const [device, p] of [...byDevice(hs)].sort((a, b) => b[1] - a[1])) {
    if (sum >= CONFIDENT) break
    top.add(device)
    sum += p
  }
  if (top.size === 1) return null
  const numbers = [...hs.keys()]
  const all = numbers.filter((i) => hs[i].p > NEGLIGIBLE)
  const close = numbers.filter((i) => top.has(hs[i].device))
  let best: { q: Question; score: number } | null = null
  let useful = false
  // Nach der Farbe kommt noch der Farbton. Beide zusammen verraten oft mehr als die Farbe allein.
  const value = (among: number[], q: Question) => {
    const alone = gain(catalog, hs, among, q)
    // Es sind aber auch zwei Fragen, deshalb zählt nur die Hälfte.
    return q.id === COLOR ? Math.max(alone, gain(catalog, hs, among, { ...q, id: SHADE, options: shadeOptions(catalog, among.map((i) => hs[i])) }) / 2) : alone
  }
  for (const { q, ease } of openQuestions(catalog, hs, answers)) {
    const g = value(all, q)
    if (g < MIN_GAIN) continue
    // Lassen sich diese Geräte nicht mehr unterscheiden, bringt Weiterfragen nichts.
    useful ||= value(close, q) >= CLOSE_GAIN
    const score = g * ease ** EASE_WEIGHT
    if (!best || score > best.score) best = { q, score }
  }
  return useful ? best!.q : null
}

/** Alle Geräte, die ernsthaft in Frage kommen (am Ende meist genau eins). */
export function getResult(catalog: Catalog, answers: Answer[]): Candidate[] {
  const all = getCandidates(catalog, answers)
  return all.filter((c) => c.probability >= all[0].probability * IN_RESULT)
}

/** Was außer einem einzelnen Ergebnis noch am ehesten in Frage kommt */
export function getAlternatives(catalog: Catalog, answers: Answer[]): Candidate[] {
  if (getResult(catalog, answers).length > 1) return []
  return getCandidates(catalog, answers).slice(1, 3).filter((c) => c.probability >= WORTH_NAMING)
}

/** Passt die Antwort zu diesem Gerät in dieser Farbe? */
function agrees(catalog: Catalog, h: Hypothesis, { questionId, value }: Answer): boolean {
  if (questionId === COLOR) return h.color.families.includes(value as ColorFamily)
  if (questionId === SHADE) return colorDistance(h.color.hex, value) < 2 * SHADE_SIGMA
  const trait = catalog.questions.some((q) => q.id === questionId) ? traitOf(h.device, questionId, h.color) : undefined
  return trait === undefined || [trait].flat().includes(value)
}

/**
 * Die Antworten, die am ehesten falsch waren, wenn das Ergebnis nicht stimmt: Bei jedem anderen Gerät
 * wird gezählt, welche Antworten nicht dazu passen. „Weiß nicht“ kommt danach, dort lohnt ein zweiter Blick.
 */
export function getDoubts(catalog: Catalog, answers: Answer[]): Answer[] {
  const result = new Set(getResult(catalog, answers).map((c) => c.device))
  const others = posterior(catalog, answers).filter((h) => !result.has(h.device))
  const total = others.reduce((sum, h) => sum + h.p, 0)
  const doubt = (a: Answer) => (a.value === UNKNOWN ? 0.1 : others.reduce((sum, h) => sum + (agrees(catalog, h, a) ? 0 : h.p), 0) / total)
  return answers
    .map((answer) => ({ answer, doubt: doubt(answer) }))
    .filter((x) => x.doubt >= 0.1)
    .sort((a, b) => b.doubt - a.doubt)
    .slice(0, 3)
    .map((x) => x.answer)
}

/**
 * Findet Geräte über eine Nummer: Modellnummer (A2882, auch die des Ladecase), Modell-Identifizierung
 * (Mac16,12) oder Teilenummer (MC654D/A). Pixel-Nummern (G8V0U) werden auch
 * mit dem Buchstaben O statt der Null gefunden, Samsung-Nummern auch mit Länderkürzel (SM-S928B/DS). Manche Nummern gelten für mehrere Geräte.
 */
const plain = (n: string) => n.toUpperCase().replace(/\((EUR|USA|JPN|UKV|AUS|FRG)\)/, '').replace(/[^A-Z0-9]/g, '').replaceAll('O', '0')

/** Umgeformte Nummern eines Geräts. Sie ändern sich nie, deshalb reicht einmal rechnen statt bei jeder Suche. */
const plainNumbers = new WeakMap<Device, string[]>()
const plainOf = (d: Device) => {
  let known = plainNumbers.get(d)
  if (!known) plainNumbers.set(d, (known = [...d.modelNumbers, ...(d.caseNumbers ?? [])].map(plain)))
  return known
}

/** Bei PlayStations stehen die letzten Ziffern für Land und Ausstattung: CUH-1216A gehört zu CUH-1200, CECHC04 zu CECHC. */
function playstationFamily(text: string): [string, string] | null {
  const early = plain(text).match(/^(CECH[A-Q])\d\d[A-Z]?$/)
  if (early) return [early[1], '']
  // Bei Controllern steht nach der Nummer nur noch das Land: CUH-ZCT2E, SCPH-10010U
  const pad = plain(text).match(/^(SCPH10010|(?:CECH|CUH|CFI)Z[A-Z]{1,2}\d)[A-Z]\d{0,2}$/)
  if (pad) return [pad[1], '']
  const m = plain(text).match(/^(SCPH|CECH|CUH|CFIY?|PSP[NE]?|PCH|VTE)(\d{3,5})([A-Z]?)[A-Z0-9]{0,3}$/)
  if (!m) return null
  const keep = m[1] === 'SCPH' && m[2].length < 5 ? m[2].length - 1 : m[2].length - 2
  return [m[1] + m[2].slice(0, keep).padEnd(m[2].length, '0'), m[3]]
}

/**
 * Bei Samsung folgen auf die Grundnummer Buchstaben für Land und Netz: SM-S928B/DS, S928U1 und S928 gehören zu SM-S928,
 * GT-I9505 kommt ohne „GT“ genauso vor. „A52 5G“ ist dagegen ein Name und keine Nummer.
 */
function samsungBases(input: string): string[] {
  if (/^\s*[a-z]\d\ds?\s+5g/i.test(input)) return []
  const text = input.toUpperCase().replace(/\/.*$/, '').replace(/[^A-Z0-9]/g, '').replace(/^SAMSUNG/, '')
  const base = (prefix: string, digits: number) => {
    const m = text.match(new RegExp(`^(?:${prefix})?([A-Z])([\\dO]{${digits}})[A-Z0-9]{0,4}$`))
    return m ? [`${prefix}-${m[1]}${m[2].replaceAll('O', '0')}`] : []
  }
  return [...base('GT', 4), ...base('SM', 3)]
}

/** Ohne Bindestriche und Klammern; O und 0 gelten als gleich */
export function findByNumber(catalogs: Catalog[], input: string): Device[] {
  const text = input.toUpperCase().replace(/\s/g, '')
  const devices = catalogs.flatMap((c) => c.devices)
  const model = text.match(/^A?(\d{4})$/)
  if (model) return devices.filter((d) => [...d.modelNumbers, ...(d.caseNumbers ?? [])].some((n) => n === `A${model[1]}` || n === text))
  if (text.includes(',')) return devices.filter((d) => d.identifiers?.some((i) => i.toUpperCase() === text))
  const wanted = plain(text)
  const exact = text ? devices.filter((d) => plainOf(d).includes(wanted)) : []
  if (exact.length) return exact
  const family = playstationFamily(text)
  if (family) {
    const [base, suffix] = family
    for (const matches of [(n: string) => n === base + suffix, (n: string) => n === base, (n: string) => !suffix && n.replace(/[A-Z]$/, '') === base]) {
      const hits = devices.filter((d) => d.modelNumbers.some((n) => matches(plain(n))))
      if (hits.length) return hits
    }
  }
  for (const base of samsungBases(input)) {
    const hits = devices.filter((d) => d.modelNumbers.includes(base))
    if (hits.length) return hits
  }
  // Bei Xiaomi steht der letzte Buchstabe für die Region, G heißt weltweit.
  const xiaomi = text.match(/^((?:M\d{4}|\d{4})[A-Z0-9]{3,})[GYLRET]$/)
  const world = xiaomi ? devices.filter((d) => d.modelNumbers.includes(`${xiaomi[1]}G`)) : []
  if (world.length) return world
  // Bei Huawei stehen die ersten drei Buchstaben für das Modell, der Rest für Region und Speicher.
  const huawei = text.match(/^([A-Z]{3})-?(?:AL|AN|TL|CL|LX|NX|L|N)\d{1,2}[A-Z]{0,3}$/)
  const regional = huawei ? devices.filter((d) => d.modelNumbers.some((n) => n.startsWith(`${huawei[1]}-`))) : []
  if (regional.length) return regional
  const part = text.match(/^([A-Z0-9]{5})(?:[A-Z]{1,2}\/[A-Z])?$/)
  return part ? devices.filter((d) => d.partNumbers?.includes(part[1]) || d.modelNumbers.includes(part[1])) : []
}
