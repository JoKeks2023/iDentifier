import type { Catalog, ColorFamily, Device, DeviceColor, TraitQuestion } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
const seldom = (x: DeviceColor): DeviceColor => ({ ...x, rare: true })
type Traits = Device['traits']

const questions: TraitQuestion[] = [
  {
    id: 'drive',
    text: 'Wo kommt die Disc hinein?',
    topic: 'Laufwerk',
    ease: 1,
    options: [
      { value: 'tray', label: 'In eine Schublade', hint: 'Sie fährt vorne heraus' },
      { value: 'slot', label: 'In einen Schlitz', hint: 'Die Disc wird eingezogen' },
      { value: 'none', label: 'Kein Laufwerk' },
    ],
  },
  {
    id: 'box',
    text: 'Welcher Konsole sieht sie am ähnlichsten?',
    label: 'Bauform',
    help: 'Die Farbe ist hier noch egal.',
    ease: 0.7,
    error: 0.05,
    options: [
      { value: 'xbox', label: 'Großes X auf dem Deckel', hint: 'Schwer, mit grünem Kreis in der Mitte' },
      { value: '360', label: 'Nach innen gewölbt', hint: 'Runde Einschalttaste mit Leuchtring' },
      { value: '360s', label: 'Kantig und glänzend', hint: 'Mit großem Lüftungsgitter an der Seite' },
      { value: '360e', label: 'Flach und eckig', hint: 'Vorne zweigeteilt, matt und glänzend' },
      { value: 'one', label: 'Breite schwarze Kiste', hint: 'Halb glänzend, halb Lüftungsschlitze' },
      { value: 'ones', label: 'Kiste mit runden Löchern', hint: 'Eine Hälfte ist gelocht' },
      { value: 'onex', label: 'Kompakt und glatt', hint: 'Schlitz unter einer Kante' },
      { value: 'seriesx', label: 'Turm', hint: 'Oben gewölbtes Gitter' },
      { value: 'seriess', label: 'Schmal mit rundem Gitter', hint: 'Großer Kreis auf einer Seite' },
      { value: 'ally', label: 'Zum Mitnehmen', hint: 'Bildschirm zwischen zwei Griffen' },
    ],
  },
  {
    id: 'usb',
    text: 'Wo ist der erste USB-Anschluss?',
    topic: 'USB',
    ease: 0.75,
    options: [
      { value: 'front', label: 'Vorne' },
      { value: 'side', label: 'An der Seite' },
      { value: 'none', label: 'Es gibt keinen', hint: 'Nur vier große Controller-Buchsen' },
    ],
  },
  {
    id: 'power',
    text: 'Ist das Netzteil ein eigener Kasten im Kabel?',
    topic: 'Netzteil im Kabel',
    ease: 0.88,
    options: [
      { value: 'brick', label: 'Ja' },
      { value: 'inside', label: 'Nein, nur ein Kabel' },
    ],
  },
]
const black = c('Schwarz', '#2a2b2e', 'black')
const white = c('Weiß', '#f1f1f0', 'white')
const box = (drive: string, shape: string, usb: string, power: string): Traits => ({ drive, box: shape, usb, power })
const TIP_X = 'Die Series X in Weiß gibt es nur ohne Laufwerk. Die Modellnummer ist bei beiden 1882.'
const TIP_ONE_S = 'Beide Ausführungen der One S haben dieselbe Modellnummer 1681. Die All-Digital Edition hat keinen Disc-Schlitz.'

export const xboxCatalog: Catalog = {
  id: 'xbox',
  label: 'Konsole',
  hint: 'Auch ROG Xbox Ally',
  plural: 'Konsolen',
  article: 'eine',
  colorHelp: 'Es zählt das Gehäuse.',
  numberHelp: 'Es sind vier Ziffern auf dem Aufkleber hinten oder unten, zum Beispiel 1681. Bei der ersten Xbox und der ersten Xbox 360 hilft sie nicht weiter.',
  questions,
  devices: [
    { id: 'xbox-2001', name: 'Xbox (2001)', year: 2001, modelNumbers: [], colors: [black, seldom(c('Crystal', '#dfe3e6', 'white', 'silver'))], traits: box('tray', 'xbox', 'none', 'inside') },
    { id: 'xbox-360', name: 'Xbox 360', year: 2005, modelNumbers: [], colors: [white, black], traits: box('tray', '360', 'front', 'brick'), tip: 'Schwarz ist meist die Xbox 360 Elite.' },
    { id: 'xbox-360-s', name: 'Xbox 360 S', year: 2010, modelNumbers: ['1439'], colors: [black, seldom(white)], traits: box('tray', '360s', 'front', 'brick'), tip: 'Die Xbox 360 S hat ein großes Gitter an der Seite. Die Xbox 360 E ist flacher und eckiger, ähnlich wie die Xbox One.' },
    { id: 'xbox-360-e', name: 'Xbox 360 E', year: 2013, modelNumbers: ['1538'], colors: [black], traits: box('tray', '360e', 'front', 'brick') },
    { id: 'xbox-one', name: 'Xbox One', year: 2013, modelNumbers: ['1540'], colors: [black, seldom(white)], traits: box('slot', 'one', 'side', 'brick') },
    { id: 'xbox-one-s', name: 'Xbox One S', year: 2016, modelNumbers: ['1681'], colors: [white, seldom(c('Storm Grey', '#63666b', 'gray')), seldom(c('Deep Blue', '#2f5fa8', 'blue')), seldom(c('Military Green', '#5d6148', 'green'))], traits: box('slot', 'ones', 'front', 'inside'), tip: TIP_ONE_S },
    { id: 'xbox-one-s-digital', name: 'Xbox One S All-Digital Edition', year: 2019, modelNumbers: ['1681'], colors: [white], traits: box('none', 'ones', 'front', 'inside'), tip: TIP_ONE_S },
    { id: 'xbox-one-x', name: 'Xbox One X', year: 2017, modelNumbers: ['1787'], colors: [black, seldom(white)], traits: box('slot', 'onex', 'front', 'inside') },
    { id: 'xbox-series-s', name: 'Xbox Series S', year: 2020, modelNumbers: ['1883'], colors: [white, c('Carbon Black', '#2a2b2e', 'black')], traits: box('none', 'seriess', 'front', 'inside') },
    { id: 'xbox-series-x', name: 'Xbox Series X', year: 2020, modelNumbers: ['1882'], colors: [black], traits: box('slot', 'seriesx', 'front', 'inside'), tip: TIP_X },
    { id: 'xbox-series-x-digital', name: 'Xbox Series X Digital Edition', year: 2024, modelNumbers: ['1882'], colors: [c('Robot White', '#f1f1f0', 'white')], traits: box('none', 'seriesx', 'front', 'inside'), tip: TIP_X },
    { id: 'rog-ally', name: 'ROG Xbox Ally', article: 'ein', year: 2025, modelNumbers: ['RC73YA'], colors: [white], traits: { drive: 'none', box: 'ally' } },
    { id: 'rog-ally-x', name: 'ROG Xbox Ally X', article: 'ein', year: 2025, modelNumbers: ['RC73XA'], colors: [black], traits: { drive: 'none', box: 'ally' } },
  ],
}
