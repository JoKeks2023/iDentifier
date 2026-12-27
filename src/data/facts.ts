import { tcolor, tq } from '../i18n'
import { catalogOf } from './catalogs'
import type { Device, DeviceColor, TraitQuestion } from './types'

/** Kurzes Stichwort zu einer Frage, für Geräteseiten und Vergleich */
export const questionLabel = (q: TraitQuestion) => tq(q.id, q.label ?? q.topic ?? q.text)

/** Farbname in der Sprache der Seite */
export const colorName = (device: Device, color: DeviceColor) => tcolor(catalogOf(device).id, device.id, color.name)
