import { community } from '../community'
import ifixit from '../ifixit.json'
import { setIfixit } from '../ifixit'
import { setPhotos, type Photo } from '../photos'
import photos from '../photos.json'
import { setSpecs, type Specs } from '../specs'

// Jede JSON-Datei in diesem Ordner gehört dazu.
const files = Object.values(import.meta.glob<Record<string, Specs>>('./*.json', { eager: true, import: 'default' }))
const suggested = community.filter((e) => Object.keys(e.specs).length).map((e) => [`${e.series}/${e.device.id}`, { ...e.specs, source: e.source }])

setIfixit(ifixit)
setPhotos(photos as Record<string, Photo>)
setSpecs(Object.assign({}, ...files, Object.fromEntries(suggested)))
