import { describe, expect, it } from 'vitest'
import { indefinite } from '../i18n/article'
import { languageOf, parseLocation, pathOf, setStaticRoot, urlOf, type Page } from './route'

const pages: [Page | undefined, string, string][] = [
  [undefined, '', ''],
  [{ kind: 'device', key: 'iphone/iphone-14' }, 'geraet/iphone/iphone-14/', 'device/iphone/iphone-14/'],
  [{ kind: 'compare', keys: ['iphone/iphone-14', 'pixel/pixel-9'] }, 'vergleich/?g=iphone/iphone-14,pixel/pixel-9', 'compare/?g=iphone/iphone-14,pixel/pixel-9'],
  [{ kind: 'search', query: 'switch blau', series: 'nintendo' }, 'geraete/?q=switch%20blau&reihe=nintendo', 'devices/?q=switch%20blau&series=nintendo'],
  [{ kind: 'submit', series: 'xbox' }, 'einreichen/?reihe=xbox', 'suggest/?series=xbox'],
]

describe.each(['https://example.org/', 'https://example.org/iDentifier/'])('Adressen unter %s', (site) => {
  it.each(pages)('%j in beiden Sprachen', (page, de, en) => {
    expect(pathOf(page, 'de')).toBe(de)
    expect(pathOf(page, 'en')).toBe(en)
    const [german, english] = [new URL(de, site), new URL(`en/${en}`, site)]
    expect(parseLocation(german)).toEqual(page)
    expect(parseLocation(english)).toEqual(page)
    expect(languageOf(german)).toBe('de')
    expect(languageOf(english)).toBe('en')
  })
  it('auch mit index.html am Ende', () => expect(languageOf(new URL('en/index.html', site))).toBe('en'))
  it('ein Gerät namens „en“ macht die Seite nicht englisch', () => expect(languageOf(new URL('geraet/x/en/', site))).toBe('de'))
})
it('verlinkt dieselbe Seite in der anderen Sprache', () => {
  setStaticRoot('/iDentifier/')
  for (const [page, de, en] of pages) {
    expect(urlOf(page, 'de')).toBe(`/iDentifier/${de}`)
    expect(urlOf(page, 'en')).toBe(`/iDentifier/en/${en}`)
  }
})
it.each([
  ['iPhone 15', 'an'], ['iMac (24″, 2006)', 'an'], ['Apple Watch SE 3', 'an'], ['Xbox One X', 'an'], ['NES Classic Mini', 'an'], ['SNES Classic Mini', 'an'], ['LED Cinema Display (27″)', 'an'],
  ['Pixel 9', 'a'], ['MacBook Air (M1, 2020)', 'a'], ['PS one', 'a'], ['Nintendo 64', 'a'], ['USB-C cable', 'a'],
])('vor %s steht „%s“', (name, article) => expect(indefinite(name)).toBe(article))
