import { ipodQuestions } from './ipod-questions'
import type { Catalog, ColorFamily, Device, DeviceColor } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
type Traits = Device['traits']

const white = c('Weiß', '#f6f6f4', 'white')
const black = c('Schwarz', '#232326', 'black')
const silver = c('Silber', '#d6d8db', 'silver', 'white')
const spaceGray = c('Space Grau', '#66676b', 'gray', 'black')
const slate = c('Graphit', '#47494e', 'gray', 'black')
const gold = c('Gold', '#e6d3b5', 'gold')
const red = c('(PRODUCT)RED', '#d2233a', 'red')

// Farben, die sich mehrere Modelle teilen
const nine = [silver, black, c('Violett', '#7c50a4', 'purple'), c('Blau', '#2e86c8', 'blue'), c('Grün', '#6fb53f', 'green'), c('Gelb', '#f0d02c', 'yellow'), c('Orange', '#ee7f2d', 'orange'), c('Pink', '#e2468c', 'pink'), red]
const bright2012 = [silver, slate, c('Violett', '#a37fb8', 'purple'), c('Pink', '#ee6d86', 'pink', 'red'), c('Gelb', '#e4e052', 'yellow', 'green'), c('Grün', '#79cfa0', 'green'), c('Blau', '#5ab6d6', 'blue'), red]
/** Im September 2013 löste Space Grau das Graphit ab. */
const since2013 = [...bright2012, spaceGray]
const late2015 = [spaceGray, silver, gold, c('Pink', '#ef4f7b', 'pink', 'red'), c('Blau', '#2d6fc0', 'blue'), red]

// Merkmale, die sich ganze Baureihen teilen
const touch35: Traits = { kind: 'touch', screen: '3', loop: 'no', camera: 'no', volume: 'yes' }
const touch4in: Traits = { kind: 'touch', screen: '4', loop: 'no', camera: 'yes', volume: 'yes' }
const big: Traits = { kind: 'wheel', body: 'big', camera: 'no', portrait: 'no', redwheel: 'no', shell: 'plastic', wide: 'no', display: 'no', controls: 'on' }
const video: Traits = { ...big, wide: 'yes', display: 'yes' }
const classic: Traits = { ...video, shell: 'metal' }
const mini: Traits = { ...big, body: 'mini', shell: 'metal' }
const nano: Traits = { kind: 'wheel', body: 'slim', camera: 'no', portrait: 'no', display: 'yes', controls: 'on', shell: 'metal' }
const clip = (value: string): Traits => ({ kind: 'none', clip: value })

const TIP_NUMBER = 'Die Modellnummer steht winzig auf der Rückseite.'
const TIP_TOUCH_2_3 = `iPod touch 2 und 3 sehen gleich aus. ${TIP_NUMBER}`
const TIP_TOUCH_6_7 = `iPod touch 6 und 7 sehen gleich aus. ${TIP_NUMBER}`
const TIP_CAPACITY = 'Bei diesen Modellen verrät am ehesten die Speichergröße auf der Rückseite den Jahrgang.'
const TIP_CLASSIC = 'Der iPod classic mit 160 GB von 2007 ist gut 13 mm dick, der von 2009 nur gut 10 mm.'
const TIP_COLOR = 'Diese Jahrgänge unterscheiden sich nur in den Farben.'

const d = (id: string, name: string, year: number, modelNumbers: string[], colors: DeviceColor[], traits: Traits, tip?: string): Device => ({
  id, name, year, modelNumbers, colors, traits, tip,
})

export const ipods: Device[] = [
  d('ipod-1', 'iPod (1. Generation, Scroll Wheel)', 2001, ['M8541'], [white], { ...big, controls: 'around', turns: 'yes', capacity: ['5', '10'] }),
  d('ipod-2', 'iPod (2. Generation, Touch Wheel)', 2002, ['A1019'], [white], { ...big, controls: 'around', turns: 'no', capacity: ['10', '20'] }),
  d('ipod-3', 'iPod (3. Generation, Dock Connector)', 2003, ['A1040'], [white], { ...big, controls: 'row', capacity: ['10', '15', '20', '30', '40'] }),
  d('ipod-4', 'iPod (4. Generation, Click Wheel)', 2004, ['A1059'], [white], { ...big, capacity: ['20', '40'] }),
  d('ipod-photo', 'iPod photo', 2004, ['A1099'], [white], { ...big, display: 'yes', capacity: ['30', '40', '60'] }, TIP_CAPACITY),
  d('ipod-color', 'iPod mit Farbdisplay', 2005, ['A1099'], [white], { ...big, display: 'yes', capacity: ['20', '60'] }, TIP_CAPACITY),
  d('ipod-u2', 'iPod U2 Special Edition', 2004, ['A1059', 'A1099', 'A1136'], [c('Schwarz mit rotem Rad', '#232326', 'black', 'red')], { ...big, redwheel: 'yes', wide: ['no', 'yes'], display: ['no', 'yes'], capacity: ['20', '30'] }, 'Die U2-Ausgabe gab es dreimal: 2004 mit einfarbigem Display (A1059), 2005 mit Farbdisplay (A1099) und 2006 mit breitem Display (A1136).'),
  d('ipod-5', 'iPod (5. Generation, Video)', 2005, ['A1136', 'A1238'], [white, black], { ...video, capacity: ['30', '60'] }, TIP_CAPACITY),
  d('ipod-5-late', 'iPod (5. Generation, Ende 2006)', 2006, ['A1136', 'A1238'], [white, black], { ...video, capacity: ['30', '80'] }, TIP_CAPACITY),
  d('classic-2007', 'iPod classic (80 GB)', 2007, ['A1238'], [silver, black], { ...classic, capacity: '80', thick: 'thin' }, TIP_CAPACITY),
  d('classic-2007-160', 'iPod classic (160 GB, 2007)', 2007, ['A1238'], [silver, black], { ...classic, capacity: '160', thick: 'thick' }, TIP_CLASSIC),
  d('classic-2008', 'iPod classic (120 GB)', 2008, ['A1238'], [silver, black], { ...classic, capacity: '120', thick: 'thin' }, TIP_CAPACITY),
  d('classic-2009', 'iPod classic (160 GB, Ende 2009)', 2009, ['A1238'], [silver, black], { ...classic, capacity: '160', thick: 'thin' }, TIP_CLASSIC),

  d('mini-1', 'iPod mini (1. Generation)', 2004, ['A1051'], [silver, c('Gold', '#d8c58a', 'gold', 'yellow'), c('Pink', '#dfa3b4', 'pink'), c('Blau', '#93b7cf', 'blue'), c('Grün', '#b5c98f', 'green')], { ...mini, labels: 'gray', engraved: 'no' }, 'Nur beim iPod mini der 2. Generation steht hinten die Speichergröße.'),
  d('mini-2', 'iPod mini (2. Generation)', 2005, ['A1051'], [{ ...silver, traits: { labels: 'gray' } }, c('Pink', '#e58bab', 'pink'), c('Blau', '#6fb0dc', 'blue'), c('Grün', '#a9d162', 'green')], { ...mini, labels: 'match', engraved: 'yes' }, 'Nur beim iPod mini der 2. Generation steht hinten die Speichergröße.'),

  d('nano-1', 'iPod nano (1. Generation)', 2005, ['A1137'], [white, black], { ...nano, shell: 'plastic', capacity: ['1', '2', '4'] }),
  d('nano-2', 'iPod nano (2. Generation)', 2006, ['A1199'], [silver, c('Pink', '#e8569a', 'pink'), c('Grün', '#8fc63f', 'green'), c('Blau', '#3fa9d8', 'blue'), black, red], { ...nano, capacity: ['2', '4', '8'] }),
  d('nano-3', 'iPod nano (3. Generation)', 2007, ['A1236'], [silver, c('Blau', '#a9d5dc', 'blue'), c('Grün', '#b7dcb9', 'green'), black, red, c('Pink', '#eda2bd', 'pink')], { ...nano, body: 'fat', capacity: ['4', '8'] }),
  d('nano-4', 'iPod nano (4. Generation)', 2008, ['A1285'], nine, { ...nano, portrait: 'yes', capacity: ['8', '16'] }),
  d('nano-5', 'iPod nano (5. Generation)', 2009, ['A1320'], nine, { ...nano, portrait: 'yes', camera: 'yes', capacity: ['8', '16'] }),
  d('nano-6', 'iPod nano (6. Generation)', 2010, ['A1366'], [silver, slate, c('Blau', '#3f8fc4', 'blue'), c('Grün', '#8cbf4a', 'green'), c('Orange', '#ef8b3c', 'orange'), c('Pink', '#e55a96', 'pink'), red], { kind: 'tiny', shape: 'square' }),
  d('nano-7', 'iPod nano (7. Generation)', 2012, ['A1446'], since2013, { kind: 'tiny', shape: 'tall' }, TIP_COLOR),
  d('nano-7-2015', 'iPod nano (7. Generation, Mitte 2015)', 2015, ['A1446'], late2015, { kind: 'tiny', shape: 'tall' }, TIP_COLOR),

  d('shuffle-1', 'iPod shuffle (1. Generation)', 2005, ['A1112'], [white], clip('stick')),
  d('shuffle-2', 'iPod shuffle (2. Generation)', 2006, ['A1204'], [silver, c('Pink', '#e8679f', 'pink'), c('Orange', '#ef8436', 'orange'), c('Grün', '#93c84a', 'green'), c('Blau', '#4aa8d8', 'blue'), c('Violett', '#8a78b8', 'purple'), red], clip('wide')),
  d('shuffle-3', 'iPod shuffle (3. Generation)', 2009, ['A1271'], [silver, black], clip('bare'), TIP_COLOR),
  d('shuffle-3-late', 'iPod shuffle (3. Generation, Ende 2009)', 2009, ['A1271'], [silver, black, c('Pink', '#e2578f', 'pink'), c('Blau', '#3c93cc', 'blue'), c('Grün', '#86bf45', 'green'), { ...c('Edelstahl', '#c4c6c9', 'silver', 'gray'), rare: true }], clip('bare'), TIP_COLOR),
  d('shuffle-4', 'iPod shuffle (4. Generation)', 2010, ['A1373'], [silver, c('Blau', '#3f97cf', 'blue'), c('Grün', '#8cc24a', 'green'), c('Orange', '#ef8a38', 'orange'), c('Pink', '#e55b98', 'pink')], clip('square'), TIP_COLOR),
  d('shuffle-4-2012', 'iPod shuffle (4. Generation, Ende 2012)', 2012, ['A1373'], since2013, clip('square'), TIP_COLOR),
  d('shuffle-4-2015', 'iPod shuffle (4. Generation, Mitte 2015)', 2015, ['A1373'], late2015, clip('square'), TIP_COLOR),

  d('touch-1', 'iPod touch (1. Generation)', 2007, ['A1213'], [black], { ...touch35, volume: 'no', capacity: ['8', '16', '32'] }),
  d('touch-2', 'iPod touch (2. Generation)', 2008, ['A1288', 'A1319'], [black], { ...touch35, capacity: ['8', '16', '32'] }, TIP_TOUCH_2_3),
  d('touch-3', 'iPod touch (3. Generation)', 2009, ['A1318'], [black], { ...touch35, capacity: ['32', '64'] }, TIP_TOUCH_2_3),
  d('touch-4', 'iPod touch (4. Generation)', 2010, ['A1367'], [black, white], { ...touch35, camera: 'yes', capacity: ['8', '16', '32', '64'] }),
  d('touch-5', 'iPod touch (5. Generation)', 2012, ['A1421', 'A1509'], [slate, silver, c('Pink', '#ee7d87', 'pink', 'red'), c('Gelb', '#dfe26a', 'yellow', 'green'), c('Blau', '#62b9d3', 'blue'), red, spaceGray], { ...touch4in, loop: 'yes' }),
  d('touch-5-16', 'iPod touch (5. Generation, 16 GB, Mitte 2013)', 2013, ['A1509'], [silver], { ...touch4in, camera: 'no' }),
  d('touch-6', 'iPod touch (6. Generation)', 2015, ['A1574'], late2015, touch4in, TIP_TOUCH_6_7),
  d('touch-7', 'iPod touch (7. Generation)', 2019, ['A2178'], late2015, touch4in, TIP_TOUCH_6_7),
]

export const ipodCatalog: Catalog = {
  id: 'ipod',
  label: 'iPod',
  colorHelp: 'Ist die Rückseite verspiegelt, zählt die Vorderseite.',
  numberHelp: 'Sie steht winzig auf der Rückseite, beim shuffle auf dem Clip.',
  devices: ipods,
  questions: ipodQuestions,
}
