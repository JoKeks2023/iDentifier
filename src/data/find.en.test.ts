import { beforeAll, describe, expect, it } from 'vitest'
import { COLOR, getCandidates, nextQuestion, SHADE } from '../engine/engine'
import { setLanguage, t } from '../i18n'
import { english } from '../i18n/en'
import { catalogs } from './catalogs'
import { colorName } from './facts'
import { allDevices, deviceOf, searchDevices, searchedColor } from './find'
import { checkSubmission } from './submission'

beforeAll(() => setLanguage('en', english))

describe('Suche auf Englisch', () => {
  it.each([
    ['iphone 1st generation', 'iPhone (1. Generation)'],
    ['airpods pro 1st generation', 'AirPods Pro (1. Generation)'],
    ['imac 21.5 late 2013', 'iMac (21,5″, Ende 2013)'],
    ['macbook pro 13-inch mid 2012', 'MacBook Pro (13″, Mitte 2012)'],
    ['magic keyboard numeric keypad', 'Magic Keyboard mit Ziffernblock'],
    ['A2882', 'iPhone 14'],
  ])('%s findet zuerst %s', (query, name) => expect(searchDevices(query)[0]?.name).toBe(name))
  it('findet über Farbe und Jahr', () => {
    const hits = searchDevices('blue iphone 2023')
    expect(hits).toContain(deviceOf('iphone/iphone-15'))
    expect(hits.every((d) => d.year === 2023)).toBe(true)
    const starlight = searchDevices('starlight')
    expect(starlight).toContain(deviceOf('iphone/iphone-13'))
    expect(starlight.every((d) => d.colors.some((c) => /Polarstern|Starlight/.test(c.name)))).toBe(true)
    const iphone = deviceOf('iphone/iphone-14')!
    expect(colorName(iphone, iphone.colors[searchedColor(iphone, 'iphone starlight')!])).toBe('Starlight')
  })
  it('findet weiter deutsche Wörter', () => expect(searchDevices('iphone polarstern')).toEqual(searchDevices('iphone starlight')))
  it('findet jedes Gerät über seinen englischen Namen ganz oben', () => {
    expect(allDevices.filter((d) => !searchDevices(t(d.name)).slice(0, 3).includes(d)).map((d) => t(d.name))).toEqual([])
  })
})

it('nennt Farben je Gerät so wie der Hersteller', () => {
  const names = (path: string) => deviceOf(path)!.colors.map((c) => colorName(deviceOf(path)!, c))
  expect(names('ipod/nano-7')).toContain('Slate')
  expect(names('ipod/nano-6')).toContain('Graphite')
  expect(names('playstation-home/ps3-super-slim')).toEqual(['Charcoal Black', 'Classic White', 'Garnet Red', 'Azurite Blue'])
})

it('übersetzt die Fragen nach Farbe und Farbton', () => {
  const neo = deviceOf('macbook/neo-13')!
  expect(neo.colors.map((c) => colorName(neo, c))).toEqual(['Silver', 'Blush', 'Citrus', 'Indigo'])
  const watch = catalogs.find((c) => c.id === 'watch')!
  const color = nextQuestion({ ...watch, questions: [] }, [])!
  expect(color).toMatchObject({ id: COLOR, text: 'What color is the device?' })
  expect(color.options.map((o) => o.label)).toContain('Silver')
  const shade = nextQuestion({ ...watch, questions: [] }, [{ questionId: COLOR, value: 'gray' }])!
  expect(shade.id).toBe(SHADE)
  expect(shade.options[0].label).toMatch(/Space Gray \(Aluminum\)/)
  expect(getCandidates(watch, []).length).toBe(watch.devices.length)
})
it('meldet Fehler im Formular auf Englisch', () => {
  expect(checkSubmission({ series: 'xbox', name: 'Xbox One' }).errors).toContain('“Xbox One” already exists.')
  expect(checkSubmission({}).errors).toEqual(['Choose a series.'])
})
