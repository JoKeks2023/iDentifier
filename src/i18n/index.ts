/**
 * Zwei Sprachen: Der deutsche Text im Code ist zugleich der Schlüssel für die Übersetzung.
 * Deutsch liegt unter /, Englisch unter /en/. Die Sprache steht fest, bevor etwas gezeichnet wird;
 * ein Wechsel lädt die Seite neu.
 */
export type Lang = 'de' | 'en'
export type Dictionary = Record<string, string>

let current: Lang = 'de'
let dictionary: Dictionary = {}

export function setLanguage(lang: Lang, entries: Dictionary = {}) {
  current = lang
  dictionary = entries
}
export const language = () => current

/** Zahlen und Namen im Text stehen als {name} im Schlüssel. */
const fill = (text: string, values?: Record<string, string | number>) =>
  values ? text.replace(/\{(\w+)\}/g, (all, key: string) => (key in values ? String(values[key]) : all)) : text

/** Übersetzt einen deutschen Text. Fehlt die Übersetzung, bleibt er deutsch; en.test.ts verhindert das. */
export const t = (german: string, values?: Record<string, string | number>) => fill(dictionary[german] ?? german, values)

/** Text einer Frage. Braucht ein kurzes Wort je nach Frage eine andere Übersetzung, steht im Wörterbuch „frage-id|Text“. */
export const tq = (questionId: string, german: string) => dictionary[`${questionId}|${german}`] ?? t(german)

/** Farbname. Er kann je Reihe („macbook|Rosa“) oder je Gerät („ipod/nano-7|Graphit“) anders heißen, das Gerät geht vor. */
export const tcolor = (series: string, device: string, german: string) => dictionary[`${series}/${device}|${german}`] ?? tq(series, german)

/** Alle Einträge „bereich|Text“ eines Bereichs, ohne den Bereich davor */
export const entriesOf = (area: string) => Object.entries(dictionary).filter(([key]) => key.startsWith(`${area}|`)).map(([key, english]) => [key.slice(area.length + 1), english] as const)
