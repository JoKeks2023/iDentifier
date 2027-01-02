import { describe, expect, it } from 'vitest'
import { parseLocation, pathOf, urlOf, setStaticRoot, type Page } from '../ui/route'
import { communityOf } from './community'
import { brandOf, catalogOf, catalogs } from './catalogs'
import { questionLabel } from './facts'
import { allDevices, deviceOf, keyOf, searchDevices, searchedColor, similarDevices } from './find'
import { SPEC_GROUPS, specKeys, specsOf } from './specs'
import './specs/all'

describe('Suche', () => {
  it.each([
    ['iphone 14', 'iPhone 14'],
    ['iPhone 14 pro max', 'iPhone 14 Pro Max'],
    ['A2882', 'iPhone 14'],
    ['pixel 9 pro', 'Pixel 9 Pro'],
    ['CUH-1216A', 'PlayStation 4 (CUH-1200)'],
    ['game boy', 'Game Boy'],
    ['ps5 pro', 'PlayStation 5 Pro'],
    ['PS4 Slim', 'PlayStation 4 Slim'],
    ['n64', 'Nintendo 64'],
    ['gba', 'Game Boy Advance'],
    ['snes', 'Super Nintendo'],
    ['s24 ultra', 'Galaxy S24 Ultra'],
    ['galaxy s24+', 'Galaxy S24+'],
    ['s24 plus', 'Galaxy S24+'],
    ['galaxy s3', 'Galaxy S III'],
    ['A55', 'Galaxy A55 5G'],
    ['Galaxy A55', 'Galaxy A55 5G'],
    ['A556B', 'Galaxy A55 5G'],
    ['z flip 5', 'Galaxy Z Flip 5'],
    ['SM-S928B/DS', 'Galaxy S24 Ultra'],
    ['2201123G', 'Xiaomi 12'],
    ['poco f3', 'Poco F3'],
    ['xiaomi 13t pro', 'Xiaomi 13T Pro'],
    ['VOG-L29', 'Huawei P30 Pro'],
    ['VOG-L04', 'Huawei P30 Pro'],
    ['ane-lx1', 'Huawei P20 lite'],
    ['p30 lite', 'Huawei P30 lite'],
    ['wh1000xm4', 'Sony WH-1000XM4'],
    ['YY2954', 'Sony WH-1000XM5'],
    ['linkbuds s', 'Sony LinkBuds S'],
    ['macbook air 15 m4', 'MacBook Air (15″, M4, 2025)'],
  ])('%s findet zuerst %s', (query, name) => expect(searchDevices(query)[0]?.name).toBe(name))

  it('findet jedes Gerät über seinen eigenen Namen ganz oben', () => {
    const missed = allDevices.filter((d) => !searchDevices(d.name).slice(0, 3).includes(d)).map((d) => d.name)
    expect(missed).toEqual([])
  })
  it('findet über Farbe und Jahr', () => {
    expect(searchDevices('iphone cosmic orange').every((d) => d.colors.some((c) => c.name === 'Cosmic Orange'))).toBe(true)
    expect(searchDevices('iphone cosmic orange').length).toBeGreaterThan(0)
    expect(searchDevices('ipad 2018').length).toBeGreaterThan(0)
  })
  it('findet Farben auch unter ihrem Alltagsnamen', () => {
    const ipod = deviceOf('ipod/touch-7')!
    expect(searchDevices('ipod rot')).toContain(ipod)
    expect(ipod.colors[searchedColor(ipod, 'ipod rot')!].name).toBe('(PRODUCT)RED')
    expect(searchedColor(ipod, 'ipod touch')).toBeUndefined()
    expect(searchedColor(deviceOf('iphone/iphone-17-pro')!, 'cosmic orange')).toBeDefined()
  })
  it('liefert nichts bei Unsinn', () => expect(searchDevices('qqxyz')).toEqual([]))
  it('schlägt nie das Gerät selbst als ähnlich vor', () => {
    for (const d of allDevices) expect(similarDevices(d)).not.toContain(d)
  })
})

describe('Technische Daten', () => {
  const fields = new Set<string>([...SPEC_GROUPS.flatMap((g) => Object.keys(g.fields)), 'source'])
  it('gehören zu bekannten Geräten', () => expect(specKeys().filter((k) => !deviceOf(k))).toEqual([]))
  it('haben nur bekannte Felder, eine Quelle und keinen Leertext', () => {
    for (const d of allDevices) {
      const s = specsOf(d)
      if (!Object.keys(s).length) continue
      expect(Object.keys(s).filter((f) => !fields.has(f)), d.name).toEqual([])
      if (communityOf(d)) expect(s.source, d.name).toMatch(/^https:\/\//)
      // Amazon nennt kaum Datenblätter öffentlich, deshalb stehen dort auch Fachseiten und Händler.
      else if (brandOf(catalogOf(d)).id === 'amazon') expect(s.source, d.name).toMatch(/^https:\/\/(en\.wikipedia\.org|developer\.amazon\.com|www\.(aboutamazon|aftvnews|androidcentral|bhphotovideo|ifixit|pocket-lint|soundguys|t3|techradar)\.com|www\.expertreviews\.co\.uk)\//)
      else if (brandOf(catalogOf(d)).id === 'xiaomi') expect(s.source, d.name).toMatch(/^https:\/\/(en\.wikipedia\.org|www\.mi\.com)\//)
      else if (brandOf(catalogOf(d)).id === 'sony') expect(s.source, d.name).toMatch(/^https:\/\/(helpguide\.sony\.net|sony\.mediaroom\.com|www\.sony\.(ca|co\.uk|ee|eu|jp))\//)
      else if (brandOf(catalogOf(d)).id === 'bose') expect(s.source, d.name).toMatch(/^https:\/\/((www|support|assets)\.bose\.(com|de)|en\.wikipedia\.org)\//)
      else if (brandOf(catalogOf(d)).id === 'jbl') expect(s.source, d.name).toMatch(/^https:\/\/([a-z]+\.)?jbl\.com\//)
      else if (brandOf(catalogOf(d)).id === 'playstation') expect(s.source, d.name).toMatch(/^https:\/\/(en\.wikipedia\.org|www\.playstation\.com)\//)
      else if (brandOf(catalogOf(d)).id === 'huawei') expect(s.source, d.name).toMatch(/^https:\/\/(en\.wikipedia\.org|consumer\.huawei\.com|(www|m)\.gsmarena\.com)\//)
      else if (brandOf(catalogOf(d)).id === 'beats') expect(s.source, d.name).toMatch(/^https:\/\/(support\.apple\.com|en\.wikipedia\.org|www\.(ifixit|macrumors|soundguys|ecoustics)\.com)\//)
      else if (brandOf(catalogOf(d)).id === 'microsoft') expect(s.source, d.name).toMatch(/^https:\/\/(en\.wikipedia\.org|(www|learn|news)\.microsoft\.com)\//)
      else expect(s.source, d.name).toMatch(/^https:\/\/(support\.apple\.com|support\.google\.com|news\.samsung\.com|en\.wikipedia\.org)\//)
      for (const v of Object.values(s)) expect(v.trim(), d.name).not.toBe('')
    }
  })
  it('sind für mindestens 90 % der Geräte erfasst', () => {
    expect(allDevices.filter((d) => specsOf(d).source).length / allDevices.length).toBeGreaterThan(0.9)
  })
  it('jede Frage hat eine kurze Bezeichnung für die Tabelle', () => {
    for (const c of catalogs) for (const q of c.questions) {
      const label = questionLabel(q)
      expect(label.length, `${c.id}: ${label}`).toBeLessThanOrEqual(24)
      expect(label, c.id).not.toContain('?')
    }
  })
})

describe('Adressen', () => {
  const pages: Page[] = [
    { kind: 'device', key: 'iphone/iphone-14' },
    { kind: 'compare', keys: ['iphone/iphone-14', 'pixel/pixel-9'] },
    { kind: 'compare', keys: [] },
    { kind: 'search', query: 'switch rot & blau' },
    { kind: 'search', query: '' },
    { kind: 'search', query: '', series: 'apple' },
    { kind: 'search', query: 'rot', series: 'iphone' },
    { kind: 'submit' },
    { kind: 'submit', series: 'xbox' },
  ]
  it.each(pages)('$kind kommt aus der Adresse zurück', (page) => {
    const url = new URL(pathOf(page), 'https://example.org/iDentifier/')
    expect(parseLocation(url)).toEqual(page)
  })
  it('die Startseite hat keine eigene Seite', () => expect(parseLocation(new URL('https://example.org/iDentifier/'))).toBeUndefined())
  it('jeder Geräteschlüssel passt in eine Adresse', () => {
    for (const d of allDevices) expect(parseLocation(new URL(pathOf({ kind: 'device', key: keyOf(d) }), 'https://example.org/x/'))).toEqual({ kind: 'device', key: keyOf(d) })
  })
  it('Links gehen vom Ordner der Startseite aus', () => {
    setStaticRoot('../../../')
    expect(urlOf(pages[0])).toBe('../../../geraet/iphone/iphone-14/')
  })
})
