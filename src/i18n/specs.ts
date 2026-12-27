import { entriesOf, language } from '.'

/**
 * Die technischen Daten liegen nur auf Deutsch vor. Zahlen, Daten und Preise folgen festen Regeln,
 * die Wörter stehen in en/specs.json. specs.test.ts meldet Wörter, die dort noch fehlen.
 */
const MONTHS: Record<string, string> = {
  Januar: 'January', Februar: 'February', März: 'March', April: 'April', Mai: 'May', Juni: 'June',
  Juli: 'July', August: 'August', September: 'September', Oktober: 'October', November: 'November', Dezember: 'December',
}
const MONTH = Object.keys(MONTHS).join('|')
const CURRENCIES: Record<string, string> = { 'US-$': '$', '€': '€', '£': '£' }
const UNIT = '(?:mm|cm|m|kg|g|GB|TB|MB|KB|MHz|GHz|Hz|Zoll|Std\\.|Min\\.|W|Wh|mAh|MP|Nits|ppi|Mio\\.)'
const N = '\\d+(?:[.,]\\d+)*'

const ordinal = (n: string) => `${n}${/1\d$/.test(n) ? 'th' : (['th', 'st', 'nd', 'rd'][Number(n.slice(-1))] ?? 'th')}`

const RULES: [RegExp, string | ((...found: string[]) => string)][] = [
  // 1.300,5 → 1,300.5
  [/(?<![\d.,])(\d{1,3}(?:\.\d{3})+|\d+)(,\d+)?(?![\d.])/g, (_, whole, rest) => whole.replaceAll('.', ',') + (rest ?? '').replace(',', '.')],
  [new RegExp(`(\\d{1,2})\\. (${MONTH})(?: (\\d{4}))?`, 'g'), (_, day, month, year) => `${MONTHS[month]} ${day}${year ? `, ${year}` : ''}`],
  [new RegExp(`(?<!\\p{L})(${MONTH})(?!\\p{L})`, 'gu'), (_, month) => MONTHS[month]],
  // 299 oder 349 US-$ → $299 oder $349
  [new RegExp(`${N}(?:(?:, | oder | bis | und )${N})* (US-\\$|€|£)`, 'g'), (all, currency) => all.slice(0, -currency.length - 1).replace(new RegExp(N, 'g'), (n) => CURRENCIES[currency] + n)],
  [/ der (\d+)\. Generation/g, (_, n) => ` (${ordinal(n)} generation)`],
  [/(\d+)\. Generation/g, (_, n) => `${ordinal(n)} generation`],
  // mit Joy-Con 398 g → 398 g mit Joy-Con
  [/mit ([\p{L} -]+?) (\d+ (?:g|MB|GB)(?!\p{L})|\d+$)/gu, '$2 mit $1'],
  [/mit (?=(?:bis zu )?\d+ (?:Hz|Bilder))/g, 'at '],
  [/Bildern?\/s/g, 'fps'],
  // 3 bis 5 → 3 to 5, aber: bis 10 → up to 10
  [new RegExp(`(\\d[^\\s,;]*(?: ${UNIT})?) bis (?!zu )`, 'g'), '$1 to '],
  [/(?<!\p{L})bis (?:zu )?/gu, 'up to '],
  [new RegExp(`(?<!\\p{L})je (${N}(?: × ${N}| oder ${N})*(?: [\\p{L}]+)?)`, 'gu'), '$1 each'],
]
const AFTER: [RegExp, string][] = [
  [/(?<![\d.,])1 (inch|hour|minute|core)(?:e?s)\b/g, '1 $1'],
  [/„([^“]*)“/g, '“$1”'],
]

let words: { pattern: RegExp; english: Map<string, string> } | undefined
/** Lange Wendungen zuerst, damit „nur auf Wunsch“ vor „nur“ drankommt. Einträge mit „-“ am Anfang sind Endungen. */
function dictionary() {
  if (words) return words
  const english = new Map(entriesOf('spec'))
  const keys = [...english.keys()].sort((a, b) => b.length - a.length).map((k) => (k.startsWith('-') ? '' : '(?<![\\p{L}\\d-])') + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  return (words = { pattern: new RegExp(`(?:${keys.join('|')})(?!\\p{L})`, 'gu'), english })
}

/** Ein Wert der technischen Daten in der Sprache der Seite */
export function specText(german: string): string {
  if (language() === 'de') return german
  const { pattern, english } = dictionary()
  let text = english.get(german)
  if (text === undefined) {
    text = RULES.reduce((s, [from, to]) => s.replace(from, to as string), german).replace(pattern, (word) => english.get(word)!)
    text = AFTER.reduce((s, [from, to]) => s.replace(from, to), text)
  }
  return /^\p{Lu}/u.test(german) ? text[0].toUpperCase() + text.slice(1) : text
}
