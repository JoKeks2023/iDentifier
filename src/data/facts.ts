import { tq } from '../i18n'
import { catalogOf } from './catalogs'
import type { Device, DeviceColor, TraitQuestion } from './types'

/** Kurzes Stichwort zu einer Frage, für Geräteseiten und Vergleich */
export const questionLabel = (q: TraitQuestion) => tq(q.id, q.label ?? q.topic ?? q.text)

/** Farbname in der Sprache der Seite. Heißt eine Farbe je Reihe anders, steht im Wörterbuch „reihe|Farbe“. */
export const colorName = (device: Device, color: DeviceColor) => tq(catalogOf(device).id, color.name)
