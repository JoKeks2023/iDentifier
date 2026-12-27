import { tq } from '../i18n'
import type { TraitQuestion } from './types'

/** Kurzes Stichwort zu einer Frage, für Geräteseiten und Vergleich */
export const questionLabel = (q: TraitQuestion) => tq(q.id, q.label ?? q.topic ?? q.text)
