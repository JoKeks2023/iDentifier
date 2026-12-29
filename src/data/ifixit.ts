import type { Device } from './types'
import { catalogOf } from './catalogs'

let all: Record<string, string> = {}
/** Wird zusammen mit den technischen Daten von specs/all.ts gefüllt: "reihe/gerät" -> Titel der Geräteseite bei iFixit */
export const setIfixit = (titles: Record<string, string>) => { all = titles }
/** Titel der Seite. Bei iFixit teilen sich ähnliche Modelle manchmal eine. */
export const ifixitTitle = (device: Device): string | undefined => all[`${catalogOf(device).id}/${device.id}`]
export const ifixitUrl = (title: string) => `https://www.ifixit.com/Device/${encodeURIComponent(title.replaceAll(' ', '_')).replaceAll('%2F', '/')}`
/** Für Geräte ohne eigene Seite. Klammern wie „(5. Generation)“ stören die Suche nur. */
export const ifixitSearch = (name: string) => `https://www.ifixit.com/Search?query=${encodeURIComponent(name.replace(/\s*\(.*?\)/g, ''))}`
