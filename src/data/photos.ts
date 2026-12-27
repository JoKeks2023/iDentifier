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
  /** Was man sieht, wenn es nicht nur das Gerät selbst ist, z. B. „Links im Bild“ */
  note?: string
}

let all: Record<string, Photo> = {}
/** Wird zusammen mit den technischen Daten von specs/all.ts gefüllt */
export const setPhotos = (photos: Record<string, Photo>) => { all = photos }
export const photoOf = (device: Device): Photo | undefined => all[`${catalogOf(device).id}/${device.id}`]
export const photoPath = (device: Device) => `photos/${catalogOf(device).id}/${device.id}.webp`
export const photoSource = ({ file }: Photo) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ', '_'))}`
