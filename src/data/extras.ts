import type { Catalog, ColorFamily, Device, DeviceColor, TraitQuestion } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
type Traits = Device['traits']
const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]

const questions: TraitQuestion[] = [
  {
    id: 'thing',
    text: 'Was ist es?',
    label: 'Art',
    ease: 1,
    error: 0.01,
    options: [
      { value: 'pencil', label: 'Stift' },
      { value: 'tag', label: 'Kleiner runder Anhänger' },
      { value: 'mouse', label: 'Maus' },
      { value: 'trackpad', label: 'Trackpad' },
      { value: 'keyboard', label: 'Tastatur' },
      { value: 'headset', label: 'Brille mit Display' },
    ],
  },
  {
    id: 'end',
    text: 'Wie sieht das stumpfe Ende aus?',
    topic: 'Ende',
    ease: 0.95,
    options: [
      { value: 'cap', label: 'Abnehmbare Kappe', hint: 'Glänzend, darunter ein Lightning-Stecker' },
      { value: 'slide', label: 'Verschiebbares Ende', hint: 'Darunter ein USB-C-Anschluss' },
      { value: 'plain', label: 'Aus einem Stück', hint: 'Kein Anschluss zu finden' },
    ],
  },
  {
    id: 'pencilText',
    text: 'Was steht klein auf dem Stift?',
    topic: 'Aufschrift',
    help: 'Der graue Schriftzug hinter dem Apple-Logo.',
    ease: 0.95,
    options: [
      { value: 'pencil', label: 'Nur „Pencil“' },
      { value: 'pro', label: '„Pencil Pro“' },
    ],
  },
  {
    id: 'tagText',
    text: 'Wie ist der Text auf der Metallseite geschrieben?',
    topic: 'Aufschrift',
    help: 'Gemeint ist die kleine Schrift am Rand, nicht das Wort „AirTag“.',
    ease: 0.95,
    options: [
      { value: 'mixed', label: 'Groß und klein', hint: 'Zum Beispiel „Designed by Apple in California“' },
      { value: 'caps', label: 'Alles in Großbuchstaben', hint: 'Zum Beispiel „FIND MY“ und „IP67“' },
    ],
  },
  {
    id: 'power',
    text: 'Woher kommt der Strom?',
    topic: 'Strom',
    ease: 0.95,
    error: 0.08,
    options: [
      { value: 'usbc', label: 'Akku, USB-C', hint: 'Ovaler Anschluss' },
      { value: 'lightning', label: 'Akku, Lightning', hint: 'Schmaler Anschluss wie bei älteren iPhones' },
      { value: 'cells', label: 'Batterien' },
      { value: 'cable', label: 'Fest angebrachtes Kabel' },
    ],
  },
  {
    id: 'ball',
    text: 'Ist oben eine winzige Kugel zum Scrollen?',
    topic: 'Scrollkugel',
    ease: 1,
    options: yesNo,
  },
  {
    id: 'numpad',
    text: 'Gibt es rechts einen Ziffernblock?',
    topic: 'Ziffernblock',
    ease: 1,
    error: 0.04,
    options: yesNo,
  },
  {
    id: 'body',
    text: 'Woraus ist das Gehäuse?',
    topic: 'Gehäuse',
    ease: 0.95,
    options: [
      { value: 'plastic', label: 'Kunststoff', hint: 'Dick, weiß oder durchsichtig' },
      { value: 'metal', label: 'Aluminium', hint: 'Dünn und flach' },
    ],
  },
  {
    id: 'corner',
    text: 'Was ist ganz oben rechts?',
    topic: 'Taste oben rechts',
    ease: 0.9,
    error: 0.08,
    options: [
      { value: 'touch', label: 'Fingerabdrucksensor', hint: 'Touch ID' },
      { value: 'lock', label: 'Schloss-Symbol' },
      { value: 'eject', label: 'Auswurf-Symbol', hint: 'Dreieck mit Strich darunter' },
    ],
  },
  {
    id: 'cells',
    text: 'Wie viele Batterien passen hinein?',
    topic: 'Batterien',
    ease: 0.9,
    ordered: true,
    options: [
      { value: '2', label: 'Zwei' },
      { value: '3', label: 'Drei' },
      { value: '4', label: 'Vier' },
    ],
  },
  {
    id: 'radius',
    text: 'Wie rund sind die Ecken?',
    topic: 'Ecken',
    help: 'Zum Vergleich: Ein 1-Cent-Stück ist gut 16 mm breit.',
    ease: 0.65,
    options: [
      { value: 'tight', label: 'Fast spitz', hint: 'Nur ganz leicht abgerundet' },
      { value: 'round', label: 'Deutlich rund', hint: 'Wie beim farbigen iMac' },
    ],
  },
  {
    id: 'band',
    text: 'Wie ist das Kopfband aufgebaut?',
    topic: 'Kopfband',
    help: 'Die Bänder lassen sich tauschen. Antworte nur, wenn es das ursprüngliche ist.',
    ease: 0.7,
    error: 0.15,
    options: [
      { value: 'dual', label: 'Zwei gestrickte Bänder', hint: 'Eins oben, eins hinten, fest verbunden (Dual Knit)' },
      { value: 'solo', label: 'Ein breites gestricktes Band', hint: 'Nur am Hinterkopf (Solo Knit)' },
    ],
  },
]

const white = c('Weiß', '#f4f5f6', 'white', 'silver')
const silver = c('Silber', '#dcdee2', 'silver', 'white')
const black = c('Schwarz', '#2a2a2d', 'black', 'gray')
const spaceGray = c('Space Grau', '#5b5c61', 'gray', 'black')
const imac = [c('Blau', '#8fb2d6', 'blue'), c('Grün', '#9cc7b3', 'green'), c('Rosé', '#ecb3b6', 'pink'), c('Gelb', '#f0d27c', 'yellow'), c('Orange', '#f0ad86', 'orange'), c('Violett', '#b8b4dc', 'purple')]
  // Farbige Ausführungen lagen nur dem iMac bei
  .map((x) => ({ ...x, rare: true }))
// Die Tastatur ohne Touch ID gab es 2021 nur beim iMac mit zwei Anschlüssen, also in weniger Farben
const imac2021 = imac.filter((x) => ['Blau', 'Grün', 'Rosé'].includes(x.name))
// Zum iMac ab dem M4 heißt die Farbe auf Deutsch „Pink“
const imac2024 = imac.map((x) => (x.name === 'Rosé' ? { ...x, name: 'Pink' } : x))

const board: Traits = { thing: 'keyboard', body: 'metal' }
const d = (id: string, name: string, year: number, modelNumbers: string[], colors: DeviceColor[], traits: Traits, extra: Partial<Device> = {}): Device => ({ id, name, year, modelNumbers, colors, traits, ...extra })
const eine = { article: 'eine' }

export const extrasCatalog: Catalog = {
  id: 'extras',
  label: 'Zubehör',
  hint: 'Pencil, AirTag, Vision Pro, Maus …',
  plural: 'Zubehörteile',
  colorHelp: 'Bei Maus, Trackpad und Tastatur zählt das Metall.',
  numberHelp: 'Sie steht klein auf der Unterseite, beim AirTag unter der Batterie, beim Pencil unter der Spitze oder am Stecker.',
  questions,
  devices: [
    d('pencil-1', 'Apple Pencil (1. Generation)', 2015, ['A1603'], [white], { thing: 'pencil', end: 'cap' }),
    d('pencil-2', 'Apple Pencil (2. Generation)', 2018, ['A2051'], [white], { thing: 'pencil', end: 'plain', pencilText: 'pencil' }, { tip: 'Auf dem Pencil Pro steht „Pencil Pro“, auf der 2. Generation nur „Pencil“.' }),
    d('pencil-usbc', 'Apple Pencil (USB-C)', 2023, ['A3085'], [white], { thing: 'pencil', end: 'slide' }),
    d('pencil-pro', 'Apple Pencil Pro', 2024, ['A2538'], [white], { thing: 'pencil', end: 'plain', pencilText: 'pro' }, { tip: 'Auf dem Pencil Pro steht „Pencil Pro“, auf der 2. Generation nur „Pencil“.' }),

    d('airtag-1', 'AirTag (1. Generation)', 2021, ['A2187'], [white], { thing: 'tag', tagText: 'mixed' }),
    d('airtag-2', 'AirTag (2. Generation)', 2026, ['A2937'], [white], { thing: 'tag', tagText: 'caps' }),

    d('vision-m2', 'Apple Vision Pro (M2)', 2024, ['A2117'], [silver], { thing: 'headset', band: 'solo' }, { ...eine, tip: 'Beide Vision Pro sehen gleich aus, und die Bänder lassen sich tauschen. Sicher ist die Modellnummer unter Einstellungen > Allgemein > Info.' }),
    d('vision-m5', 'Apple Vision Pro (M5)', 2025, ['A3416'], [silver], { thing: 'headset', band: 'dual' }, { ...eine, tip: 'Beide Vision Pro sehen gleich aus, und die Bänder lassen sich tauschen. Sicher ist die Modellnummer unter Einstellungen > Allgemein > Info.' }),

    d('mighty', 'Mighty Mouse (mit Kabel)', 2005, ['A1152'], [white], { thing: 'mouse', ball: 'yes', power: 'cable' }, eine),
    d('mighty-wireless', 'Mighty Mouse (kabellos)', 2006, ['A1197'], [white], { thing: 'mouse', ball: 'yes', power: 'cells' }, eine),
    d('mouse-1', 'Magic Mouse (Batterien)', 2009, ['A1296'], [white], { thing: 'mouse', ball: 'no', power: 'cells' }, eine),
    d('mouse-2', 'Magic Mouse 2 (Lightning)', 2015, ['A1657'], [white, black, ...imac], { thing: 'mouse', ball: 'no', power: 'lightning' }, eine),
    d('mouse-usbc', 'Magic Mouse (USB-C)', 2024, ['A3204'], [white, black, ...imac2024], { thing: 'mouse', ball: 'no', power: 'usbc' }, eine),

    d('trackpad-1', 'Magic Trackpad (Batterien)', 2010, ['A1339'], [silver], { thing: 'trackpad', power: 'cells' }),
    d('trackpad-2', 'Magic Trackpad 2 (2015)', 2015, ['A1535'], [white, spaceGray], { thing: 'trackpad', power: 'lightning', radius: 'tight' }),
    d('trackpad-2021', 'Magic Trackpad (Lightning, 2021)', 2021, ['A1535'], [white, black, ...imac], { thing: 'trackpad', power: 'lightning', radius: 'round' }),
    d('trackpad-usbc', 'Magic Trackpad (USB-C)', 2024, ['A3120'], [white, black, ...imac2024], { thing: 'trackpad', power: 'usbc', radius: 'round' }),

    d('kb-white', 'Apple Keyboard (weiß, mit Kabel)', 2003, ['A1048'], [white], { thing: 'keyboard', body: 'plastic', power: 'cable', numpad: 'yes' }),
    d('kb-white-bt', 'Apple Wireless Keyboard (weiß)', 2003, ['A1016'], [white], { thing: 'keyboard', body: 'plastic', power: 'cells', cells: '4', numpad: 'yes' }),
    d('kb-alu', 'Apple Keyboard (Aluminium, mit Ziffernblock)', 2007, ['A1243'], [silver], { ...board, power: 'cable', numpad: 'yes', corner: 'eject' }),
    d('kb-alu-small', 'Apple Keyboard (Aluminium, kompakt)', 2009, ['A1242'], [silver], { ...board, power: 'cable', numpad: 'no', corner: 'eject' }),
    d('kb-bt-3', 'Apple Wireless Keyboard (2007)', 2007, ['A1255'], [silver], { ...board, power: 'cells', cells: '3', numpad: 'no', corner: 'eject' }),
    d('kb-bt-2', 'Apple Wireless Keyboard (2009)', 2009, ['A1314'], [silver], { ...board, power: 'cells', cells: '2', numpad: 'no', corner: 'eject' }),
    d('mk-2015', 'Magic Keyboard (2015)', 2015, ['A1644'], [silver], { ...board, power: 'lightning', numpad: 'no', corner: 'eject' }),
    d('mk-num', 'Magic Keyboard mit Ziffernblock', 2017, ['A1843'], [silver, spaceGray], { ...board, power: 'lightning', numpad: 'yes', corner: 'eject' }),
    d('mk-2021', 'Magic Keyboard (2021)', 2021, ['A2450'], [silver, ...imac2021], { ...board, power: 'lightning', numpad: 'no', corner: 'lock' }),
    d('mk-touch', 'Magic Keyboard mit Touch ID', 2021, ['A2449'], [silver, ...imac], { ...board, power: 'lightning', numpad: 'no', corner: 'touch' }),
    d('mk-touch-num', 'Magic Keyboard mit Touch ID und Ziffernblock', 2021, ['A2520'], [silver, ...imac], { ...board, power: 'lightning', numpad: 'yes', corner: 'touch' }),
    d('mk-usbc', 'Magic Keyboard (USB-C)', 2024, ['A3203'], [silver, ...imac2024], { ...board, power: 'usbc', numpad: 'no', corner: 'lock' }),
    d('mk-usbc-touch', 'Magic Keyboard mit Touch ID (USB-C)', 2024, ['A3118'], [silver, ...imac2024], { ...board, power: 'usbc', numpad: 'no', corner: 'touch' }),
    d('mk-usbc-touch-num', 'Magic Keyboard mit Touch ID und Ziffernblock (USB-C)', 2024, ['A3119'], [silver, ...imac2024], { ...board, power: 'usbc', numpad: 'yes', corner: 'touch' }),
  ],
}
