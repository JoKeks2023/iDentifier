import { FAMILY_INFO } from '../engine/color'
import { brandOf, catalogOf, catalogs } from './catalogs'
import type { CommunityEntry } from './community'
import { questionLabel } from './facts'
import { allDevices } from './find'
import { SPEC_GROUPS } from './specs'
import type { Catalog, ColorFamily, Device } from './types'

/**
 * Vorschläge aus der Community. Dieselbe Prüfung läuft im Formular und noch einmal, bevor ein Gerät aufgenommen wird:
 * Was auf GitHub steht, kann jeder von Hand geändert haben.
 */
export interface Submission {
  series: string
  name: string
  year: number
  modelNumbers: string[]
  colors: { name: string; hex: string; family: ColorFamily }[]
  traits: Record<string, string>
  specs: Record<string, string>
  source: string
  tip?: string
}

export const SPEC_LABELS: Record<string, string> = Object.assign({}, ...SPEC_GROUPS.map((g) => g.fields))
const KEYS = ['series', 'name', 'year', 'modelNumbers', 'colors', 'traits', 'specs', 'source', 'tip']
const MAX_COLORS = 16
const MAX_NUMBERS = 16

const slug = (s: string) => s.toLowerCase().replace(/ß/g, 'ss').replace(/[äöü]/g, (x) => ({ ä: 'ae', ö: 'oe', ü: 'ue' })[x]!).replace(/\+/g, ' plus ').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const isRecord = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x)

/** Einzeiliger, harmloser Text: keine Steuerzeichen, kein HTML, kein Markdown-Code */
const isText = (x: unknown, max: number): x is string => typeof x === 'string' && x.trim() === x && x.length > 0 && x.length <= max && !/[\p{C}\p{Zl}\p{Zp}<>`]/u.test(x)

function isHttps(x: unknown): x is string {
  if (!isText(x, 300) || /\s/.test(x)) return false
  try {
    const url = new URL(x)
    return url.protocol === 'https:' && url.hostname.includes('.') && !url.username
  } catch {
    return false
  }
}

/** Geräte, die es schon unter diesem Namen gibt */
const sameName = (catalog: Catalog, name: string) => brandOf(catalog).catalogs.flatMap((c) => c.devices).filter((d) => slug(d.name) === slug(name))
/** Geräte, die eine dieser Nummern schon tragen. Das darf sein, ist aber oft ein Versehen. */
export const sameNumber = (numbers: string[]) => allDevices.filter((d) => [...d.modelNumbers, ...(d.caseNumbers ?? [])].some((n) => numbers.includes(n)))

export function checkSubmission(input: unknown): { errors: string[]; submission?: Submission } {
  if (!isRecord(input)) return { errors: ['Die Daten sind nicht lesbar.'] }
  const errors: string[] = []
  const need = (ok: boolean, message: string) => { if (!ok) errors.push(message) }
  const { series, name, year, modelNumbers, colors, traits, specs, source, tip } = input

  need(Object.keys(input).every((k) => KEYS.includes(k)), 'Die Daten enthalten unbekannte Felder.')
  const catalog = catalogs.find((c) => c.id === series)
  if (!catalog) return { errors: ['Wähl eine Reihe aus.'] }

  if (!isText(name, 60) || !slug(name)) errors.push('Der Name fehlt oder ist zu lang (höchstens 60 Zeichen).')
  else need(!sameName(catalog, name).length && !catalog.devices.some((d) => d.id === slug(name)), `„${name}“ gibt es schon.`)
  need(Number.isInteger(year) && (year as number) >= 1970 && (year as number) <= new Date().getFullYear() + 1, 'Das Erscheinungsjahr stimmt nicht.')

  if (!Array.isArray(modelNumbers) || modelNumbers.length > MAX_NUMBERS || !modelNumbers.every((n) => isText(n, 20) && /^[A-Z0-9][A-Z0-9()/. -]{2,}$/.test(n)) || new Set(modelNumbers).size !== modelNumbers.length)
    errors.push('Eine Modellnummer sieht nicht richtig aus. Trenn mehrere mit Komma.')
  else {
    const taken = sameNumber(modelNumbers).find((d) => catalogOf(d) !== catalog)
    need(!taken, `Eine der Modellnummern gehört schon zu „${taken?.name}“.`)
  }

  if (!Array.isArray(colors) || !colors.length || colors.length > MAX_COLORS) errors.push(`Gib mindestens eine Farbe an (höchstens ${MAX_COLORS}).`)
  else {
    need(colors.every((c) => isRecord(c) && Object.keys(c).length === 3 && isText(c.name, 40) && typeof c.hex === 'string' && /^#[0-9a-f]{6}$/.test(c.hex) && typeof c.family === 'string' && Object.hasOwn(FAMILY_INFO, c.family)), 'Jede Farbe braucht einen Namen (höchstens 40 Zeichen).')
    need(new Set(colors.map((c) => isRecord(c) && c.name)).size === colors.length, 'Zwei Farben heißen gleich.')
  }

  if (!isRecord(traits) || !Object.entries(traits).every(([id, v]) => catalog.questions.find((q) => q.id === id)?.options.some((o) => o.value === v))) errors.push('Ein Merkmal passt nicht zu dieser Reihe.')
  else need(Object.keys(traits).length >= Math.min(3, catalog.questions.length), 'Beantworte mindestens drei Fragen zum Aussehen, sonst kann das Quiz das Gerät nicht finden.')

  if (!isRecord(specs) || !Object.keys(specs).every((k) => Object.hasOwn(SPEC_LABELS, k))) errors.push('Unbekanntes Feld bei den technischen Daten.')
  else for (const [k, v] of Object.entries(specs)) need(isText(v, 160), `„${SPEC_LABELS[k]}“ ist zu lang (höchstens 160 Zeichen) oder enthält ungewöhnliche Zeichen.`)

  need(isHttps(source), 'Die Quelle fehlt. Sie muss mit https:// beginnen.')
  need(tip === undefined || isText(tip, 300), 'Der Hinweis ist zu lang (höchstens 300 Zeichen) oder enthält ungewöhnliche Zeichen.')
  return errors.length ? { errors } : { errors, submission: input as unknown as Submission }
}

export function toEntry(s: Submission, issue: number): CommunityEntry {
  const device: Device = {
    id: slug(s.name),
    name: s.name,
    year: s.year,
    modelNumbers: s.modelNumbers,
    colors: s.colors.map(({ name, hex, family }) => ({ name, hex, families: [family] })),
    traits: s.traits,
    ...(s.tip && { tip: s.tip }),
  }
  return { series: s.series, issue, source: s.source, device, specs: s.specs }
}

/** Liest die Daten aus dem Text eines Vorschlags auf GitHub */
export function fromIssue(body: string): unknown {
  const json = body.replace(/\r\n/g, '\n').match(/^### Daten\s+```json\n([\s\S]*?)\n```\s*$/m)?.[1]
  try {
    return json && json.length < 20_000 ? JSON.parse(json) : undefined
  } catch {
    return undefined
  }
}

/** Lesbare Übersicht für die Freigabe. Alle Angaben stehen als Code, damit nichts darin auf GitHub etwas auslöst. */
export function summarize(s: Submission): string {
  const catalog = catalogs.find((c) => c.id === s.series)!
  const code = (x: string | number) => `\`${String(x).replaceAll('|', '¦')}\``
  const table = (rows: string[][]) => `| | |\n|---|---|\n${rows.map((r) => `| ${r.join(' | ')} |`).join('\n')}`
  const answers = Object.entries(s.traits).map(([id, value]) => {
    const q = catalog.questions.find((x) => x.id === id)!
    return [questionLabel(q), code(q.options.find((o) => o.value === value)!.label)]
  })
  const twins = sameNumber(s.modelNumbers)
  return [
    table([
      ['Gerät', code(s.name)],
      ['Reihe', `${brandOf(catalog).label}: ${catalog.label}`],
      ['Erschienen', code(s.year)],
      ['Modellnummern', s.modelNumbers.map(code).join(', ') || 'keine'],
      ['Farben', s.colors.map((c) => `${code(c.name)} (${FAMILY_INFO[c.family].label}, ${code(c.hex)})`).join('<br>')],
      ...answers,
      ...Object.entries(s.specs).map(([k, v]) => [SPEC_LABELS[k], code(v)]),
      ...(s.tip ? [['Hinweis', code(s.tip)]] : []),
      ['Quelle', code(s.source)],
    ]),
    ...(twins.length ? [`**Achtung:** Eine der Modellnummern hat schon ${twins.map((d) => d.name).join(', ')}.`] : []),
  ].join('\n\n')
}

/**
 * Adresse des Dienstes aus worker/index.js, der Vorschläge ohne GitHub-Konto annimmt (Einrichtung: docs/ohne-konto.md).
 * Leer heißt: Das Formular führt wie bisher zu GitHub.
 */
export const SEND_URL: string = import.meta.env.VITE_SEND_URL ?? ''

/** Schickt einen geprüften Vorschlag ab und liefert die Adresse, unter der er zu sehen ist */
export async function send(s: Submission): Promise<{ url: string } | { error: string }> {
  try {
    const response = await fetch(SEND_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(s), signal: AbortSignal.timeout(20_000) })
    const { url, error } = await response.json()
    return response.ok && typeof url === 'string' && url.startsWith('https://github.com/') ? { url } : { error: typeof error === 'string' ? error : 'Das hat nicht geklappt.' }
  } catch {
    return { error: 'Es kam keine Antwort.' }
  }
}

const NEW_ISSUE = 'https://github.com/JoKeks2023/iDentifier/issues/new'
/** GitHub nimmt nur begrenzt lange Adressen an */
const MAX_URL = 7500

/** Vorausgefüllter Vorschlag auf GitHub. Passen die Daten nicht in die Adresse, muss man sie dort einfügen. */
export function issueLink(s: Submission): { url: string; json: string; complete: boolean } {
  const json = JSON.stringify(s)
  const link = (data?: string) => `${NEW_ISSUE}?${new URLSearchParams({ template: 'neues-geraet.yml', title: `Neues Gerät: ${s.name}`, geraet: s.name, ...(data && { daten: data }) })}`
  const full = link(json)
  return full.length <= MAX_URL ? { url: full, json, complete: true } : { url: link(), json, complete: false }
}
