import type { Dictionary } from '..'
import specWords from './specs.json'

/** Englische Texte, nach Themen auf Dateien verteilt. Schlüssel ist immer der deutsche Text. */
const files = import.meta.glob<Dictionary>(['./*.json', '!./specs.json'], { eager: true, import: 'default' })
/** Die Wörter der technischen Daten gelten nur dort. Benutzt von ../specs.ts. */
const specs = Object.fromEntries(Object.entries(specWords).map(([german, english]) => [`spec|${german}`, english]))
export const english: Dictionary = Object.assign({}, ...Object.values(files), specs)
