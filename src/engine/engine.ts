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

/** Wahrscheinlichkeit, dass jemand sich bei einer Frage vertut */
const ERROR = 0.04
/** Anteil der Antworten, die auf die naheliegendste Grundfarbe entfallen */
const MAIN_FAMILY = 0.7
/** So oft trifft man eine seltene Ausführung im Vergleich zu einer normalen an */
const RARE = 0.3
const SHADE_SIGMA = 9
const SHADE_MERGE = 6
const MIN_GAIN = 0.06
const CONFIDENT = 0.93
/** Geräte unter dieser Wahrscheinlichkeit bestimmen keine Fragen mehr mit */
const RELEVANT = 0.003
/** Für diesen Anteil der Wahrscheinlichkeit muss ein Merkmal bekannt sein, damit danach gefragt wird */
const MIN_KNOWN = 0.6
/** So viele baugleiche Geräte nennt ein Ergebnis höchstens; sonst fehlen Antworten */
export const MAX_MATCHES = 10
const FAMILIES = Object.keys(FAMILY_INFO) as ColorFamily[]

function traitLikelihood(q: TraitQuestion, h: Hypothesis, value: string): number {
  const n = q.options.length
  const error = q.error ?? ERROR
  const trait = traitOf(h.device, q.id, h.color)
  if (trait === undefined) return 1 / n
  const values = Array.isArray(trait) ? trait : [trait]
  if (values.includes(value)) return (1 - error) / values.length
  return error / (n - values.length)
}

function familyLikelihood(color: DeviceColor, family: string): number {
  const i = color.families.indexOf(family as ColorFamily)
  const n = color.families.length
  if (i < 0) return ERROR / (FAMILIES.length - n)
  if (n === 1) return 1 - ERROR
  return (1 - ERROR) * (i === 0 ? MAIN_FAMILY : (1 - MAIN_FAMILY) / (n - 1))
}

function shadeLikelihood(color: DeviceColor, shade: string, shades: string[]): number {
  const weight = (hex: string) => Math.exp(-(colorDistance(color.hex, hex) ** 2) / (2 * SHADE_SIGMA ** 2)) + 0.01
  return weight(shade) / shades.reduce((sum, hex) => sum + weight(hex), 0)
}

function likelihood(catalog: Catalog, h: Hypothesis, a: Answer): number {
  if (a.value === UNKNOWN) return 1
  if (a.questionId === COLOR) return familyLikelihood(h.color, a.value)
  if (a.questionId === SHADE) return shadeLikelihood(h.color, a.value, a.shades ?? [a.value])
  const q = catalog.questions.find((x) => x.id === a.questionId)
  return q ? traitLikelihood(q, h, a.value) : 1
}

function posterior(catalog: Catalog, answers: Answer[]): Hypothesis[] {
  const weight = (color: DeviceColor) => (color.rare ? RARE : 1)
  const hs = catalog.devices.flatMap((device) => {
    const sum = device.colors.reduce((s, color) => s + weight(color), 0)
    return device.colors.map((color) => ({ device, color, p: weight(color) / sum }))
  })
  for (const a of answers) for (const h of hs) h.p *= likelihood(catalog, h, a)
  const total = hs.reduce((s, h) => s + h.p, 0)
  for (const h of hs) h.p /= total
  return hs
}

function byDevice(hs: Hypothesis[]): Map<Device, number> {
  const map = new Map<Device, number>()
  for (const h of hs) map.set(h.device, (map.get(h.device) ?? 0) + h.p)
  return map
}

function entropy(ps: Iterable<number>): number {
  let sum = 0
  for (const p of ps) if (p > 0) sum -= p * Math.log2(p)
  return sum
}

/** Um wie viele Bit senkt die Frage im Schnitt die Unsicherheit über das Gerät? */
function gain(catalog: Catalog, hs: Hypothesis[], q: Question): number {
  let expected = 0
  let covered = 0
  const shades = q.options.map((o) => o.value)
  for (const { value } of q.options) {
    const answer: Answer = { questionId: q.id, value, shades }
    const next = hs.map((h) => ({ ...h, p: h.p * likelihood(catalog, h, answer) }))
    const p = next.reduce((s, h) => s + h.p, 0)
    if (p <= 0) continue
    covered += p
    expected += p * entropy([...byDevice(next).values()].map((x) => x / p))
  }
  // Ausgeblendete Optionen: Der Rest bringt keine neue Information.
  const before = entropy(byDevice(hs).values())
  return before - expected - Math.max(0, 1 - covered) * before
}

function shadeOptions(catalog: Catalog, hs: Hypothesis[], family: string): Option[] {
  const colors = hs
    .filter((h) => h.p > RELEVANT && h.color.families.includes(family as ColorFamily))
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
const inLanguage = ({ id, text, help, options }: Question): Question => ({
  id,
  text: tq(id, text),
  help: help && tq(id, help),
  options: options.map((o) => ({ ...o, label: tq(id, o.label), hint: o.hint && tq(id, o.hint) })),
})

function openQuestions(catalog: Catalog, hs: Hypothesis[], answers: Answer[]): { q: Question; ease: number }[] {
  const asked = new Set(answers.map((a) => a.questionId))
  const devices = byDevice(hs)
  const relevant = [...devices.keys()].filter((d) => devices.get(d)! > RELEVANT)
  const open: { q: Question; ease: number }[] = []

  for (const trait of catalog.questions) {
    if (asked.has(trait.id)) continue
    const known = relevant.filter((d) => d.traits[trait.id] !== undefined)
    // Nur fragen, wenn das Merkmal bei den wahrscheinlichen Geräten gesichert ist.
    if (known.reduce((sum, d) => sum + devices.get(d)!, 0) < MIN_KNOWN) continue
    const possible = new Set(known.flatMap((d) => d.traits[trait.id]))
    const options = trait.options.filter((o) => possible.has(o.value))
    if (options.length > 1) open.push({ q: inLanguage({ id: trait.id, text: trait.text, help: trait.help, options }), ease: trait.ease })
  }

  if (!asked.has(COLOR)) {
    const possible = new Set(hs.filter((h) => h.p > RELEVANT / 4).flatMap((h) => h.color.families))
    const options = FAMILIES.filter((f) => possible.has(f)).map((f) => ({
      value: f,
      label: t(FAMILY_INFO[f].label),
      swatch: FAMILY_INFO[f].hex,
    }))
    if (options.length > 1)
      open.push({ q: { id: COLOR, text: t('Welche Farbe hat das Gerät?'), help: t(catalog.colorHelp), options }, ease: 0.95 })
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
    .sort((a, b) => b.probability - a.probability)
}

/** Die sinnvollste nächste Frage, oder null, wenn das Ergebnis feststeht. */
export function nextQuestion(catalog: Catalog, answers: Answer[]): Question | null {
  const hs = posterior(catalog, answers)
  if (Math.max(...byDevice(hs).values()) >= CONFIDENT) return null
  let best: { q: Question; score: number } | null = null
  for (const { q, ease } of openQuestions(catalog, hs, answers)) {
    const g = gain(catalog, hs, q)
    if (g >= MIN_GAIN && (!best || g * ease > best.score)) best = { q, score: g * ease }
  }
  return best?.q ?? null
}

/** Alle Geräte, die ernsthaft in Frage kommen (am Ende meist genau eins). */
export function getResult(catalog: Catalog, answers: Answer[]): Candidate[] {
  const all = getCandidates(catalog, answers)
  return all.filter((c) => c.probability >= all[0].probability * 0.2)
}

/**
 * Findet Geräte über eine Nummer: Modellnummer (A2882, auch die des Ladecase), Modell-Identifizierung
 * (Mac16,12) oder Teilenummer (MC654D/A). Pixel-Nummern (G8V0U) werden auch
 * mit dem Buchstaben O statt der Null gefunden, Samsung-Nummern auch mit Länderkürzel (SM-S928B/DS). Manche Nummern gelten für mehrere Geräte.
 */
const plain = (n: string) => n.toUpperCase().replace(/\((EUR|USA|JPN|UKV|AUS|FRG)\)/, '').replace(/[^A-Z0-9]/g, '').replaceAll('O', '0')

/** Bei PlayStations stehen die letzten Ziffern für Land und Ausstattung: CUH-1216A gehört zu CUH-1200, CECHC04 zu CECHC. */
function playstationFamily(text: string): [string, string] | null {
  const early = plain(text).match(/^(CECH[A-Q])\d\d[A-Z]?$/)
  if (early) return [early[1], '']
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
  const exact = text ? devices.filter((d) => [...d.modelNumbers, ...(d.caseNumbers ?? [])].some((n) => plain(n) === plain(text))) : []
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
  const part = text.match(/^([A-Z0-9]{5})(?:[A-Z]{1,2}\/[A-Z])?$/)
  return part ? devices.filter((d) => d.partNumbers?.includes(part[1]) || d.modelNumbers.includes(part[1])) : []
}
