import type { Dictionary } from '..'

/** Englische Texte, nach Themen auf Dateien verteilt. Schlüssel ist immer der deutsche Text. */
const files = import.meta.glob<Dictionary>('./*.json', { eager: true, import: 'default' })
export const english: Dictionary = Object.assign({}, ...Object.values(files))
