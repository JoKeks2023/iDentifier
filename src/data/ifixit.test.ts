import { expect, it } from 'vitest'
import { catalogs } from './catalogs'
import titles from './ifixit.json'
import { ifixitSearch, ifixitUrl } from './ifixit'

it('verweist nur für bekannte Geräte auf iFixit', () => {
  const keys = new Set(catalogs.flatMap((c) => c.devices.map((d) => `${c.id}/${d.id}`)))
  expect(Object.keys(titles).filter((k) => !keys.has(k))).toEqual([])
})

it('nennt überall einen sauberen Seitentitel', () => {
  expect(Object.entries<string>(titles).filter(([, title]) => !title || title !== title.trim() || /[_?#%<>]/.test(title))).toEqual([])
})

it('baut die Adresse aus dem Titel', () => {
  expect(ifixitUrl('Xbox Series X (Digital Edition)')).toBe('https://www.ifixit.com/Device/Xbox_Series_X_(Digital_Edition)')
})

it('sucht ohne den Zusatz in Klammern', () => {
  expect(ifixitSearch('Echo Dot (5. Generation)')).toBe('https://www.ifixit.com/Search?query=Echo%20Dot')
})
