import type { Device } from './types'
import { catalogOf } from './catalogs'

/** Freies Foto von Wikimedia Commons, verkleinert in public/photos/. Es hat eine eigene Lizenz, nicht die des Projekts. */
export interface Photo {
  /** Größe des verkleinerten Bilds */
  width: number
  height: number
  /** Dateiname auf Commons */
  file: string
  author: string
  license: string
  licenseUrl?: string
  /** Name des Geräts im Bild, wenn es ein baugleiches Modell ist */
  shows?: string
  /** Wo das Gerät steht, wenn mehrere im Bild sind */
  side?: 'left' | 'right' | 'top'
}

let all: Record<string, Photo> = {}
/** Wird zusammen mit den technischen Daten von specs/all.ts gefüllt */
export const setPhotos = (photos: Record<string, Photo>) => { all = photos }
export const photoOf = (device: Device): Photo | undefined => all[`${catalogOf(device).id}/${device.id}`]
export const photoPath = (device: Device) => `photos/${catalogOf(device).id}/${device.id}.webp`
export const photoSource = ({ file }: Photo) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ', '_'))}`
