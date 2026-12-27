import { community } from '../community'
import { setSpecs, type Specs } from '../specs'

// Jede JSON-Datei in diesem Ordner gehört dazu.
const files = Object.values(import.meta.glob<Record<string, Specs>>('./*.json', { eager: true, import: 'default' }))
const suggested = community.filter((e) => Object.keys(e.specs).length).map((e) => [`${e.series}/${e.device.id}`, { ...e.specs, source: e.source }])

setSpecs(Object.assign({}, ...files, Object.fromEntries(suggested)))
