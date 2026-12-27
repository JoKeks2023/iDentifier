import type { Device } from './types'
import { catalogOf } from './catalogs'

/** Technische Daten eines Geräts: Feld -> Text. „source“ ist die Seite, von der sie stammen. */
export type Specs = Partial<Record<SpecId, string>> & { source?: string }

/** Alle Felder in der Reihenfolge, in der sie auf der Seite stehen */
export const SPEC_GROUPS = [
  { label: 'Technik', fields: { chip: 'Chip', gpu: 'Grafik', ram: 'Arbeitsspeicher', storage: 'Speicher', media: 'Spiele auf', output: 'Bildausgabe', system: 'System ab Werk' } },
  { label: 'Display', fields: { display: 'Größe', resolution: 'Auflösung', panel: 'Bildschirmtyp', refresh: 'Bildrate', brightness: 'Helligkeit' } },
  { label: 'Kamera und Ton', fields: { camera: 'Kamera hinten', front: 'Kamera vorne', video: 'Video', audio: 'Ton' } },
  { label: 'Akku und Anschlüsse', fields: { battery: 'Akku', charging: 'Laden', ports: 'Anschlüsse', wireless: 'Funk', unlock: 'Entsperren' } },
  { label: 'Gehäuse', fields: { size: 'Maße (H × B × T)', weight: 'Gewicht', material: 'Material', water: 'Schutz vor Wasser' } },
  { label: 'Verkauf', fields: { price: 'Preis zum Start', released: 'Erschienen am', ended: 'Verkauf bis', sold: 'Verkauft' } },
] as const

type Fields = (typeof SPEC_GROUPS)[number]['fields']
export type SpecId = Fields extends infer F ? (F extends unknown ? keyof F & string : never) : never

let all: Record<string, Specs> = {}
let ready = false
/** Wird von specs/all.ts gefüllt. Die Daten sind groß, deshalb lädt sie der Browser erst für Geräteseiten und Vergleiche. */
export const setSpecs = (specs: Record<string, Specs>) => { all = specs; ready = true }
export const specsReady = () => ready
export const loadSpecs = async () => { await import('./specs/all') }

export const specsOf = (device: Device): Specs => all[`${catalogOf(device).id}/${device.id}`] ?? {}

/** Trennt Zahl und Einheit nicht und beginnt keine Zeile mit „×“ */
export const unbroken = (text: string) => text.replace(/ × /g, '\u00a0× ').replace(/(\d) (?=(?:mm|cm|kg|g|GB|TB|MB|KB|MHz|GHz|Zoll|inch(?:es)?|Std\.|hours?|minutes?|ppi|Hz|W|Wh|mAh|MP|Nits|nits|fps|€|US-\$|Mio\.|million)(?![\w]))/g, '$1\u00a0')
export const specKeys = () => Object.keys(all)
