import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { expect, it } from 'vitest'
import { catalogs } from '../src/data/catalogs'
import photos from '../src/data/photos.json'

const entries = Object.entries(photos)
const path = (key) => `public/photos/${key}.webp`

it('kennt zu jedem Foto das Gerät und die Datei', () => {
  const keys = new Set(catalogs.flatMap((c) => c.devices.map((d) => `${c.id}/${d.id}`)))
  expect(entries.filter(([k]) => !keys.has(k) || !existsSync(path(k))).map(([k]) => k)).toEqual([])
})

it('hat kein Foto ohne Eintrag', () => {
  const files = readdirSync('public/photos').flatMap((s) => readdirSync(`public/photos/${s}`).map((f) => `${s}/${f.replace('.webp', '')}`))
  expect(files.filter((k) => !(k in photos))).toEqual([])
})

it('nennt Urheber und eine freie Lizenz', () => {
  const free = /^(Gemeinfrei|CC0|CC BY(-SA)? [1-4]\.\d( \w+)?)$/
  expect(entries.filter(([, p]) => !p.author || p.author.length > 90 || !free.test(p.license) || (p.license.startsWith('CC BY') && !p.licenseUrl?.startsWith('https://creativecommons.org/'))).map(([k]) => k)).toEqual([])
})

it('hält die Fotos klein', () => {
  expect(entries.filter(([k, p]) => Math.max(p.width, p.height) > 800 || readFileSync(path(k)).length > 150_000).map(([k]) => k)).toEqual([])
})
