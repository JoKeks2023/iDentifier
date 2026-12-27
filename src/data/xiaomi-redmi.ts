import type { ColorFamily, Device, DeviceColor } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })

type Traits = Device['traits']

/** Antwort auf die Frage nach der Höhe; knapp an einer Grenze gelten beide Werte */
const LIMITS: [number, string][] = [[155, 'xs'], [160, 's'], [163, 'm'], [166, 'l'], [Infinity, 'xl']]
const step = (mm: number) => LIMITS.find(([max]) => mm < max)![1]
function height(mm: number): string | string[] {
  const near = [...new Set([step(mm), step(mm - 0.6), step(mm + 0.6)])]
  return near.length > 1 ? near : near[0]
}

// Merkmale, die sich ganze Baureihen teilen
const all: Traits = { leica: 'no', androidone: 'no', mini: 'no', edge: 'flat', brand: 'redmi' }
/** Bis 2018 trugen die Handys noch das Zeichen von Xiaomi. */
const early: Traits = { ...all, front: 'plain', brand: 'mi', port: 'micro', jack: ['top', 'bottom'], fiveg: 'no' }
const lte: Traits = { ...all, fiveg: 'no', jack: ['top', 'bottom'] }
const five: Traits = { ...all, jack: ['top', 'bottom'] }
const micro: Traits = { port: 'micro' }
const usbc: Traits = { port: 'usbc' }
const drop: Traits = { front: 'drop' }
const hole: Traits = { front: 'hole' }
const holeLeft: Traits = { front: 'hole-left' }
const rear: Traits = { sensor: 'back' }
const side: Traits = { sensor: 'side' }
const inside: Traits = { sensor: 'display' }
const noSensor: Traits = { sensor: 'none' }
const jackTop: Traits = { jack: 'top' }
const jackBottom: Traits = { jack: 'bottom' }
const noJack: Traits = { jack: 'no' }
const ir: Traits = { infrared: 'yes' }
const noIr: Traits = { infrared: 'no' }
const plastic: Traits = { back: 'plastic', material: 'plastic' }
const glass: Traits = { back: 'glass', material: 'plastic' }
const metal: Traits = { back: 'metal', material: 'metal' }
const glossy: Traits = { finish: 'glossy' }
const matte: Traits = { finish: 'matte' }
const leather: Traits = { finish: 'leather' }
const strip: Traits = { camera: 'strip' }
const rect: Traits = { camera: 'rect' }
const loose: Traits = { camera: 'loose' }
const square: Traits = { camera: 'middle' }
const round: Traits = { camera: 'circle' }
const flatFrame: Traits = { frame: 'flat' }
/** Farbe mit eigener Oberfläche */
const finish = (value: string, color: DeviceColor): DeviceColor => ({ ...color, traits: { ...color.traits, finish: value } })

const midnightBlack = c('Midnight Black', '#1f2024', 'black')
const graphiteGray = c('Graphite Gray', '#4a4c52', 'gray', 'black')
const carbonGray = c('Carbon Gray', '#45474c', 'gray', 'black')
const chromeSilver = c('Chrome Silver', '#c9ccd2', 'silver', 'gray')
const pebbleWhite = c('Pebble White', '#eff0ee', 'white')
const oceanBlue = c('Ocean Blue', '#2f5f9e', 'blue')
const mintGreen = c('Mint Green', '#b7dcc9', 'green')
const iceBlue = c('Ice Blue', '#a9cbe4', 'blue')

const gen5 = [c('Black', '#1d1e21', 'black'), c('Gold', '#d3b98c', 'gold'), c('Blue', '#7f9fc0', 'blue'), c('Rose Gold', '#e3bcb1', 'pink', 'gold')]
const gen6 = [c('Black', '#1d1e21', 'black'), c('Grey', '#6c6f76', 'gray'), c('Blue', '#7f9cbd', 'blue'), c('Gold', '#d3b98c', 'gold'), c('Rose Gold', '#e3bcb1', 'pink', 'gold')]
const gen8 = [c('Onyx Black', '#1c1d21', 'black'), c('Ruby Red', '#b3202f', 'red'), c('Sapphire Blue', '#23408f', 'blue')]
const gen9a = [c('Carbon Gray', '#3f4248', 'gray', 'black'), c('Sky Blue', '#3f6fae', 'blue'), c('Ocean Green', '#2f6f68', 'green', 'blue')]
const gen9c = [c('Midnight Gray', '#3f4248', 'gray', 'black'), c('Twilight Blue', '#3a5c9c', 'blue'), c('Sunrise Orange', '#ef7f4a', 'orange')]
const gen10c = [graphiteGray, oceanBlue, mintGreen]
const gen12 = [midnightBlack, c('Sky Blue', '#a5c8e6', 'blue'), c('Polar Silver', '#d6d9de', 'silver', 'white')]
const genA1 = [c('Light Green', '#b5d5c4', 'green'), c('Light Blue', '#a5c4de', 'blue'), c('Black', '#26272b', 'black')]
const genN8 = [c('Neptune Blue', '#2648a5', 'blue'), c('Moonlight White', '#eceef2', 'white'), c('Space Black', '#1b1c20', 'black')]
const genN9 = [c('Glacier White', '#eceff1', 'white'), c('Interstellar Grey', '#5b5e66', 'gray', 'black')]

const N = 'Sicher ist die Modellnummer in den Einstellungen unter „Über das Telefon“.'

// Hinweise bei Verwechslungsgefahr und bei Handys mit mehreren Namen
const TIP_5 = 'Das Redmi 5 ist 15,2 cm hoch, das Redmi 5 Plus 15,9 cm. In Indien hieß das 5 Plus Redmi Note 5.'
const TIP_N5 = 'Beim Redmi Note 5 sitzen die Kameras oben links in der Ecke, beim Redmi 5 Plus oben in der Mitte. Das Redmi S2 sieht ähnlich aus, ist aber 2 mm höher und hinten ganz aus Kunststoff.'
const TIP_6 = 'Das Redmi 6 und das 6A sind gleich groß. Das Redmi 6 hat hinten zwei Linsen und einen Fingerabdrucksensor, das 6A nur eine Linse.'
const TIP_7A = 'Das Redmi 7A ist mit 9,6 mm gut 1 mm dicker als das 6A und wiegt 20 g mehr.'
const TIP_8 = 'Das Redmi 8 und das 8A sind gleich groß. Das Redmi 8 hat zwei Linsen und darunter einen Fingerabdrucksensor, das 8A eine Linse und keinen Sensor.'
const TIP_9A = 'Das Redmi 9A hat eine Linse und keinen Fingerabdrucksensor. Beim 9C sind es drei Linsen, beim 9C NFC zwei, dazu sitzt mitten auf der Rückseite der Sensor.'
const TIP_10A = 'Das Redmi 10A ist so groß wie das 9C. Orange gibt es nur beim 9C, Silber nur beim 10A.'
const TIP_9T = 'Das Redmi 9T hieß in Indien Redmi 9 Power. Das Poco M3 ist fast baugleich, hat aber hinten oben ein breites dunkles Feld.'
const TIP_10 = 'Das Redmi 10 hat die Kopfhörerbuchse oben, Redmi Note 10 und 10S haben sie unten. Das Redmi 10 2022 sieht genauso aus und hat nur eine andere Modellnummer.'
const TIP_10C = 'Das Redmi 10C hat einen Anschluss für USB-C, das 12C für Micro-USB. Violett gibt es nur beim 12C.'
const TIP_105G = 'Das Poco M4 5G ist technisch fast gleich, hat aber hinten oben einen breiten Balken.'
const TIP_12 = 'Das Redmi 12 hat drei Linsen, das Redmi 12 5G zwei. Sonst sehen beide gleich aus.'
const TIP_13C = 'Das Redmi 13C gibt es mit anderer Rückseite auch als Poco C65.'
const TIP_13 = 'Das Redmi 13 und das Redmi 12 5G sind gleich hoch und haben beide zwei Linsen. Silber gibt es nur beim 12 5G, Gold und Rosa nur beim 13.'
const TIP_14C = 'Beim Redmi 14C sind manche Farben glatt und andere wie Leder. Fast das gleiche Handy gibt es auch als Poco C75.'
const TIP_15 = 'Das Redmi 15 und das 15 5G sind gleich groß. Violett gibt es nur beim 15, Grün nur beim 15 5G.'
const TIP_15C = 'Das Redmi 15C und das 15C 5G sehen fast gleich aus. Orange gibt es nur beim 15C, Violett nur beim 15C 5G.'
const TIP_A1 = 'Redmi A1 und A2 sehen gleich aus. Mit Plus im Namen haben sie hinten einen Fingerabdrucksensor.'
const TIP_A3 = 'Beim Redmi A3 ist die Rückseite aus Glas oder wie Leder, beim A3x aus Kunststoff.'
const TIP_A5 = 'Fast das gleiche Handy gibt es auch als Poco C71.'
const TIP_N7 = 'In Indien hieß das Redmi Note 7 auch Note 7S. Das Redmi 7 sieht ähnlich aus, hat aber Micro-USB statt USB-C.'
const TIP_N8 = 'Das Redmi Note 8 und das Note 8 (2021) sehen gleich aus. Das Note 8T ist 3 mm höher und kann kontaktlos bezahlen.'
const TIP_N9S = 'Das Redmi Note 9S und das 9 Pro sehen gleich aus. Blau gibt es nur beim 9S, Grün nur beim 9 Pro.'
const TIP_N9 = 'Beim Redmi Note 9 sitzt das Loch oben links im Display und der Fingerabdrucksensor hinten. Beim 9S und 9 Pro ist das Loch in der Mitte und der Sensor an der Seite.'
const TIP_N10 = 'Das Redmi Note 10 und das 10S haben das gleiche Gehäuse. Grün gibt es nur beim Note 10, Blau nur beim 10S. Mit anderer Rückseite heißt das 10S Poco M5s.'
const TIP_N105G = 'Das Poco M3 Pro 5G ist technisch gleich, hat aber eine andere Rückseite.'
const TIP_N11 = 'Das Redmi Note 11 und das 11S haben das gleiche Gehäuse. Beim 11S steht die große Linse etwas weiter heraus.'
const TIP_N11P = 'Das Redmi Note 11 Pro hat hinten vier Linsen, das Note 11 Pro 5G drei. Größe und Form sind gleich. Auch das Note 12 Pro mit vier Linsen ist genauso groß.'
const TIP_N11PP = 'In Indien hieß das Redmi Note 11 Pro+ 5G Xiaomi 11i HyperCharge. Dunkelgrün gibt es nur bei diesem Modell der Reihe.'
const TIP_N11S5 = 'Beim Redmi Note 11S 5G ist der Rahmen rund und die Kopfhörerbuchse unten. Beim Note 11 Pro 5G ist der Rahmen flach und die Buchse oben.'
const TIP_N12 = 'Das Redmi Note 12 und das Note 12 5G sind fast gleich groß. Gold gibt es nur beim Note 12.'
const TIP_N12S = 'Das Redmi Note 12S ist mit 16 cm deutlich kleiner als das Note 12 mit 16,6 cm.'
const TIP_N12P = 'Das Redmi Note 12 Pro hat vier Linsen und ist so groß wie das Note 11 Pro. Das Note 12 Pro 5G und das 12 Pro+ haben drei. Beim 12 Pro+ steht „200MP“ an der Kamera, und es ist mit 9 mm am dicksten.'
const TIP_N13 = 'Beim Redmi Note 13 stehen die Linsen einzeln, und die Rückseite glänzt. Das Note 13 5G hat ein Kamerafeld und ist matt.'
const TIP_N13P = 'Beim Redmi Note 13 Pro stehen die Linsen einzeln, beim Note 13 Pro 5G sitzen sie in einem Feld. Beim 13 Pro+ ist das Display an den Seiten gebogen.'
const TIP_N14 = 'Das Redmi Note 14 ist 1 mm höher als das Note 14 5G. Blau und Hellgrün mit Gelbstich gibt es nur beim Note 14.'
const TIP_N14S = 'Das Redmi Note 14S ist so groß wie das Note 13 Pro, hat aber ein Kamerafeld statt einzelner Linsen.'
const TIP_N14P = 'Das Redmi Note 14 Pro hat eine Kopfhörerbuchse, das Note 14 Pro 5G und das 14 Pro+ haben keine. Das 14 Pro+ ist mit 210 g am schwersten.'
const TIP_N15 = 'Das Redmi Note 15 und das Note 15 5G sind gleich groß. Das Note 15 ist mit 7,9 mm etwas dicker als das 5G mit 7,4 mm.'
const TIP_N15P = 'Das Redmi Note 15 Pro, das 15 Pro 5G und das 15 Pro+ sind fast gleich groß. Braun gibt es nur beim 15 Pro+.'

const d = (id: string, name: string, year: number, modelNumbers: string[], mm: number | undefined, colors: DeviceColor[], traits: Traits, tip?: string): Device => ({
  id: `redmi-${id}`,
  name: `Redmi ${name}`,
  year,
  modelNumbers,
  colors,
  traits: mm ? { ...traits, size: height(mm) } : traits,
  tip: tip && `${tip} ${N}`,
})

export const redmi: Device[] = [
  // 2018
  d('5', '5', 2018, ['MDG1', 'MDE1', 'MDI1', 'MDT1'], 151.8, gen5, { ...early, ...rear, ...metal, camera: 'center', lenses: '1' }, TIP_5),
  d('5-plus', '5 Plus', 2018, ['MEG7', 'MEE7', 'MET7'], 158.5, gen5, { ...early, ...rear, ...metal, camera: 'center', lenses: '1', ...jackTop, ...ir }, TIP_5),
  d('note-5', 'Note 5', 2018, ['M1803E7SG', 'M1803E7SH', 'MEE7S', 'MET7S', 'MEC7S'], 158.6, [c('Black', '#1d1e21', 'black'), c('Gold', '#d3b98c', 'gold'), c('Rose Gold', '#e3bcb1', 'pink', 'gold'), c('Blue', '#8fb0cd', 'blue'), c('Flame Red', '#b8222f', 'red')], { ...early, ...rear, ...metal, ...strip, ...jackBottom, ...ir, lenses: '2' }, TIP_N5),
  d('s2', 'S2', 2018, ['M1803E6G', 'M1803E6C', 'M1803E6E', 'M1803E6H', 'M1803E6I', 'M1803E6T'], 160.7, [c('Gray', '#5b5e64', 'gray', 'black'), c('Gold', '#d9c39b', 'gold'), c('Rose Gold', '#e8c3ba', 'pink', 'gold')], { ...early, ...rear, ...plastic, ...strip, lenses: '2', ...jackTop, ...ir }, TIP_N5),
  d('6', '6', 2018, ['M1804C3DG', 'M1804C3DC', 'M1804C3DE', 'M1804C3DH', 'M1804C3DI', 'M1804C3DT'], 147.5, gen6, { ...early, ...rear, ...plastic, camera: 'pair', lenses: '2' }, TIP_6),
  d('6a', '6A', 2018, ['M1804C3CG', 'M1804C3CC', 'M1804C3CE', 'M1804C3CH', 'M1804C3CI', 'M1804C3CT'], 147.5, gen6, { ...early, ...noSensor, ...plastic, camera: 'single', lenses: '1', ...jackTop, ...noIr }, TIP_6),
  d('note-6-pro', 'Note 6 Pro', 2018, ['M1806E7TG', 'M1806E7TH', 'M1806E7TI'], 157.9, [c('Black', '#1c1d20', 'black'), c('Blue', '#6f94bb', 'blue'), c('Rose Gold', '#e6bfb3', 'pink', 'gold'), c('Red', '#b8222f', 'red')], { ...early, ...rear, ...metal, ...strip, front: 'notch', lenses: '2', ...jackTop, ...ir }),
  // 2019
  d('go', 'Go', 2019, ['M1903C3GG', 'M1903C3GH', 'M1903C3GI'], 140.4, [c('Black', '#2a2b2f', 'black', 'gray'), c('Blue', '#4f7fb5', 'blue')], { ...early, ...noSensor, ...plastic, front: 'keys', camera: 'single', lenses: '1' }),
  d('7', '7', 2019, ['M1810F6LG', 'M1810F6LH', 'M1810F6LI'], 158.7, [c('Eclipse Black', '#1c1d21', 'black'), c('Comet Blue', '#24479d', 'blue'), c('Lunar Red', '#b52a5c', 'red', 'pink')], { ...lte, ...micro, ...drop, ...rear, ...plastic, ...strip, ...jackTop, ...ir, ...glossy, lenses: '2' }, TIP_N7),
  d('7a', '7A', 2019, ['M1903C3EG', 'M1903C3EH', 'M1903C3EI'], 146.3, [finish('matte', c('Matte Black', '#2b2c30', 'black')), finish('matte', c('Matte Blue', '#5c7fae', 'blue')), finish('glossy', c('Gem Blue', '#2d55a8', 'blue')), finish('glossy', c('Gem Red', '#b3293c', 'red'))], { ...lte, ...micro, ...noSensor, ...plastic, front: 'plain', camera: ['single', 'strip'], lenses: '1', ...jackTop }, TIP_7A),
  d('8', '8', 2019, ['M1908C3IG', 'M1908C3IC', 'M1908C3IE', 'M1908C3IH', 'M1908C3II'], 156.5, gen8, { ...lte, ...usbc, ...drop, ...rear, ...plastic, ...jackBottom, ...ir, ...glossy, camera: 'center', lenses: '2' }, TIP_8),
  d('8a', '8A', 2019, ['M1908C3KG', 'M1908C3KE', 'M1908C3KH', 'M1908C3KI'], 156.5, [c('Midnight Black', '#24252a', 'black'), c('Ocean Blue', '#2c5596', 'blue'), c('Sunset Red', '#bd3440', 'red')], { ...lte, ...usbc, ...drop, ...noSensor, ...plastic, ...jackBottom, ...ir, camera: 'center', lenses: '1' }, TIP_8),
  d('note-7', 'Note 7', 2019, ['M1901F7G', 'M1901F7H', 'M1901F7E', 'M1901F7C', 'M1901F7I'], 159.2, [c('Space Black', '#1b1c20', 'black'), c('Neptune Blue', '#2553b3', 'blue', 'purple'), c('Nebula Red', '#b32a63', 'red', 'pink', 'purple')], { ...lte, ...usbc, ...drop, ...rear, ...strip, ...ir, ...glossy, back: 'glass', lenses: '2', ...jackTop }, TIP_N7),
  d('note-8', 'Note 8', 2019, ['M1908C3JG', 'M1908C3JH', 'M1908C3JI'], 158.3, [...genN8, c('Nebula Purple', '#6a4fb0', 'purple', 'blue')], { ...lte, ...usbc, ...drop, ...rear, ...glass, ...strip, ...glossy, lenses: '4', ...jackBottom, ...ir }, TIP_N8),
  d('note-8t', 'Note 8T', 2019, ['M1908C3XG'], 161.1, [c('Starscape Blue', '#2b4f9f', 'blue'), c('Moonlight White', '#eceef2', 'white'), c('Moonshadow Grey', '#4b4e55', 'gray', 'black')], { ...lte, ...usbc, ...drop, ...rear, ...glass, ...strip, ...glossy, lenses: '4', ...jackBottom, ...ir }, TIP_N8),
  d('note-8-pro', 'Note 8 Pro', 2019, ['M1906G7G', 'M1906G7E', 'M1906G7I', 'M1906G7T'], 161.3, [c('Mineral Grey', '#3a3d43', 'gray', 'black'), c('Pearl White', '#eceeee', 'white'), c('Forest Green', '#1d4a40', 'green'), c('Ocean Blue', '#2a5a9e', 'blue')], { ...lte, ...usbc, ...drop, ...rear, ...glass, ...glossy, camera: 'center', lenses: '4', ...jackBottom, ...ir }),
  // 2020
  d('9', '9', 2020, ['M2004J19G', 'M2004J19AG', 'M2004J19C'], 163.3, [carbonGray, c('Sunset Purple', '#8f5fa8', 'purple', 'pink'), c('Ocean Green', '#2f7f78', 'green', 'blue')], { ...lte, ...usbc, ...drop, ...rear, ...plastic, ...ir, ...matte, camera: ['center', 'circle'], lenses: '4', ...jackBottom }),
  d('9a', '9A', 2020, ['M2006C3LG', 'M2006C3LI', 'M2006C3LC', 'M2006C3LVG'], 164.9, gen9a, { ...lte, ...micro, ...drop, ...noSensor, ...plastic, ...jackTop, ...noIr, camera: ['single', 'strip'], lenses: '1' }, TIP_9A),
  d('9c', '9C', 2020, ['M2006C3MG', 'M2006C3MT'], 164.9, gen9c, { ...lte, ...micro, ...drop, ...rear, ...plastic, ...rect, ...jackTop, ...noIr, lenses: '3' }, TIP_9A),
  d('9c-nfc', '9C NFC', 2020, ['M2006C3MNG'], 164.9, gen9c, { ...lte, ...micro, ...drop, ...rear, ...plastic, ...rect, ...jackTop, ...noIr, lenses: '2' }, TIP_9A),
  d('note-9', 'Note 9', 2020, ['M2003J15SS', 'M2003J15SG', 'M2003J15SI'], 162.3, [c('Forest Green', '#2f5f55', 'green'), c('Midnight Grey', '#45484f', 'gray', 'black'), c('Polar White', '#edeff1', 'white')], { ...lte, ...usbc, ...holeLeft, ...rear, ...square, ...jackBottom, ...ir, ...glossy, material: 'plastic', lenses: '4' }, TIP_N9),
  d('note-9s', 'Note 9S', 2020, ['M2003J6A1G'], 165.8, [c('Aurora Blue', '#4f8fc9', 'blue'), ...genN9], { ...lte, ...usbc, ...hole, ...side, ...glass, ...square, ...jackBottom, ...ir, ...glossy, lenses: '4' }, TIP_N9S),
  d('note-9-pro', 'Note 9 Pro', 2020, ['M2003J6B2G'], 165.8, [c('Tropical Green', '#2f7d6c', 'green'), ...genN9], { ...lte, ...usbc, ...hole, ...side, ...glass, ...square, ...jackBottom, ...ir, ...glossy, lenses: '4' }, TIP_N9S),
  // 2021
  d('9t', '9T', 2021, ['M2010J19SG', 'M2010J19SY', 'M2010J19SL', 'M2010J19SR', 'M2010J19ST'], 162.3, [carbonGray, c('Twilight Blue', '#355c97', 'blue'), c('Sunrise Orange', '#f0834a', 'orange'), c('Ocean Green', '#2f8078', 'green', 'blue')], { ...lte, ...usbc, ...drop, ...side, ...plastic, ...jackBottom, ...ir, ...matte, camera: ['rect', 'strip'], lenses: '4' }, TIP_9T),
  d('note-9t', 'Note 9T', 2021, ['M2007J22G', 'M2007J22R'], 162, [c('Nightfall Black', '#2a2b30', 'black'), c('Daybreak Purple', '#a58fc9', 'purple', 'blue')], { ...five, ...usbc, ...holeLeft, ...side, ...plastic, ...round, lenses: '3', ...jackBottom, ...ir }),
  d('note-10', 'Note 10', 2021, ['M2101K7AG', 'M2101K7AI'], 160.5, [c('Onyx Gray', '#4a4c52', 'gray', 'black'), pebbleWhite, c('Lake Green', '#a5d5cf', 'green', 'blue')], { ...lte, ...usbc, ...hole, ...side, ...plastic, ...rect, ...ir, biglens: 'one', lenses: '4', ...jackBottom, ...matte }, TIP_N10),
  d('note-10s', 'Note 10S', 2021, ['M2101K7BG', 'M2101K7BNY', 'M2101K7BI', 'M2101K7BL'], 160.5, [c('Onyx Gray', '#4a4c52', 'gray', 'black'), pebbleWhite, c('Ocean Blue', '#5a86c4', 'blue')], { ...lte, ...usbc, ...hole, ...side, ...plastic, ...rect, ...ir, ...glossy, biglens: 'one', lenses: '4', ...jackBottom }, TIP_N10),
  d('note-10-5g', 'Note 10 5G', 2021, ['M2103K19G', 'M2103K19I'], 161.8, [chromeSilver, graphiteGray, c('Nighttime Blue', '#3a5d97', 'blue'), c('Aurora Green', '#a7d3c2', 'green')], { ...five, ...usbc, ...hole, ...side, ...plastic, ...rect, ...jackTop, ...ir, ...matte, lenses: '3' }, TIP_N105G),
  d('note-10-pro', 'Note 10 Pro', 2021, ['M2101K6G', 'M2101K6P', 'M2101K6R', 'M2101K6T'], 164, [finish('glossy', c('Onyx Gray', '#45474d', 'gray', 'black')), c('Glacier Blue', '#a8c8e2', 'blue'), c('Gradient Bronze', '#c79c7f', 'gold', 'orange')], { ...lte, ...usbc, ...hole, ...side, ...glass, ...rect, ...jackTop, ...ir, biglens: 'one', lenses: '4' }),
  d('note-8-2021', 'Note 8 (2021)', 2021, ['M1908C3JGG'], 158.3, genN8, { ...lte, ...usbc, ...drop, ...rear, ...glass, ...strip, ...glossy, lenses: '4', ...jackBottom, ...ir }, TIP_N8),
  d('10', '10', 2021, ['21061119AG', '21061119DG', '21061119AL', '21121119SG', '21121119VL', '22011119UY'], 162, [carbonGray, pebbleWhite, c('Sea Blue', '#7fa9dc', 'blue')], { ...lte, ...usbc, ...hole, ...side, ...plastic, ...rect, ...jackTop, ...ir, biglens: 'one', lenses: '4' }, TIP_10),
  // 2022
  d('10a', '10A', 2022, ['220233L2G', '220233L2C', '220233L2I'], 164.9, [graphiteGray, chromeSilver, c('Sky Blue', '#6f9fd2', 'blue')], { ...lte, ...micro, ...drop, ...rear, ...plastic, ...rect, lenses: '2' }, TIP_10A),
  d('10c', '10C', 2022, ['220333QAG', '220333QNY', '220333QL'], 169.6, gen10c, { ...lte, ...usbc, ...drop, ...rear, ...plastic, ...rect, ...jackTop, ...noIr, lenses: '2' }, TIP_10C),
  d('10-5g', '10 5G', 2022, ['22041219G', '22041219NY'], 164, [graphiteGray, chromeSilver, c('Aurora Green', '#a9d3c0', 'green')], { ...five, ...usbc, ...drop, ...side, ...plastic, ...jackTop, ...ir, camera: ['rect', 'strip'], biglens: ['two', 'same'], lenses: '2' }, TIP_105G),
  d('a1', 'A1', 2022, ['220733SG', '220733SI', '220733SL'], 164.9, genA1, { ...lte, ...micro, ...drop, ...noSensor, ...plastic, ...rect, ...jackBottom, ...noIr, ...leather, lenses: '2' }, TIP_A1),
  d('a1-plus', 'A1+', 2022, ['220733SFG'], 164.9, genA1, { ...lte, ...micro, ...drop, ...rear, ...plastic, ...rect, ...jackBottom, ...noIr, ...leather, lenses: '2' }, TIP_A1),
  d('note-11', 'Note 11', 2022, ['2201117TG', '2201117TY', '2201117TI', '2201117TL'], 159.9, [graphiteGray, c('Pearl White', '#eff0ef', 'white'), c('Star Blue', '#b4cbe4', 'blue', 'purple')], { ...lte, ...usbc, ...hole, ...side, ...plastic, ...rect, ...jackBottom, ...ir, ...matte, ...flatFrame, biglens: 'one', lenses: '4' }, TIP_N11),
  d('note-11s', 'Note 11S', 2022, ['2201117SG', '2201117SY', '2201117SI', '2201117SL'], 159.9, [graphiteGray, c('Pearl White', '#eff0ef', 'white'), c('Twilight Blue', '#4d6fa5', 'blue')], { ...lte, ...usbc, ...hole, ...side, ...plastic, ...rect, ...jackBottom, ...ir, ...matte, ...flatFrame, biglens: 'one', lenses: '4' }, TIP_N11),
  d('note-11s-5g', 'Note 11S 5G', 2022, ['22031116BG'], 163.6, [midnightBlack, c('Twilight Blue', '#4d6fa5', 'blue'), c('Star Blue', '#b4cbe4', 'blue', 'purple')], { ...five, ...usbc, ...hole, ...side, ...plastic, ...rect, ...jackBottom, ...ir, frame: 'round', lenses: '3' }, TIP_N11S5),
  d('note-11-pro', 'Note 11 Pro', 2022, ['2201116TG', '2201116TI'], 164.2, [graphiteGray, c('Polar White', '#f0f1f1', 'white'), c('Star Blue', '#b4cbe4', 'blue', 'purple')], { ...lte, ...usbc, ...hole, ...side, ...glass, ...rect, ...jackTop, ...ir, ...matte, ...flatFrame, biglens: 'one', lenses: '4' }, TIP_N11P),
  d('note-11-pro-5g', 'Note 11 Pro 5G', 2022, ['2201116SG'], 164.2, [graphiteGray, c('Polar White', '#f0f1f1', 'white'), c('Atlantic Blue', '#6f9ccc', 'blue')], { ...five, ...usbc, ...hole, ...side, ...glass, ...rect, ...jackTop, ...ir, ...matte, ...flatFrame, megapixel: '108', biglens: 'one', lenses: '3' }, TIP_N11P),
  d('note-11-pro-plus-5g', 'Note 11 Pro+ 5G', 2022, ['21091116UG', '21091116UC'], 163.7, [c('Graphite Gray', '#4a4c52', 'gray', 'black'), c('Forest Green', '#3d5f52', 'green'), c('Star Blue', '#b4cbe4', 'blue', 'purple')], { ...five, ...usbc, ...hole, ...side, ...glass, ...rect, ...jackTop, ...ir, ...flatFrame, lenses: '3' }, TIP_N11PP),
  // 2023
  d('12c', '12C', 2023, ['22120RN86G', '2212ARNC4L', '22120RN86H', '22120RN86C', '22120RN86I', '22126RN91Y'], 168.8, [graphiteGray, oceanBlue, mintGreen, c('Lavender Purple', '#b9a8dc', 'purple')], { ...lte, ...micro, ...drop, ...rear, ...plastic, ...rect, ...jackTop, ...noIr, ...matte, lenses: '2' }, TIP_10C),
  d('a2', 'A2', 2023, ['22026RN54G', '23026RN54G'], undefined, genA1, { ...lte, ...micro, ...drop, ...noSensor, ...plastic, ...rect, ...leather, lenses: '2', ...jackBottom }, TIP_A1),
  d('a2-plus', 'A2+', 2023, ['22026RN4DG', '22026RN4DH', '22026RN4DI'], undefined, genA1, { ...lte, ...micro, ...drop, ...rear, ...plastic, ...rect, ...leather, lenses: '2', ...jackBottom }, TIP_A1),
  d('12', '12', 2023, ['23053RN02A', '23053RN02Y', '23053RN02I', '23053RN02L'], 168.6, gen12, { ...lte, ...usbc, ...hole, ...side, ...glass, ...loose, ...jackTop, ...ir, ...glossy, ...flatFrame, lenses: '3' }, TIP_12),
  d('12-5g', '12 5G', 2023, ['23076RN8DY', '23076RN4BI', '23076RA4BR'], 168.6, gen12, { ...five, ...usbc, ...hole, ...side, ...glass, ...loose, ...jackTop, ...ir, ...glossy, ...flatFrame, lenses: '2' }, TIP_12),
  d('13c', '13C', 2023, ['23106RN0DA', '23108RN04Y', '23100RN82L'], 168, [midnightBlack, c('Navy Blue', '#33548c', 'blue'), c('Glacier White', '#e9edf1', 'white', 'silver'), c('Clover Green', '#a9d6bd', 'green')], { ...lte, ...usbc, ...drop, ...side, ...plastic, ...rect, ...jackTop, ...noIr, ...matte, lenses: ['2', '3'] }, TIP_13C),
  d('note-12', 'Note 12', 2023, ['23021RAAEG', '23021RAA2Y', '23028RA60L'], 165.7, [c('Onyx Gray', '#45474d', 'gray', 'black'), iceBlue, mintGreen, c('Sunrise Gold', '#ecd0ab', 'gold', 'orange')], { ...lte, ...usbc, ...hole, ...side, ...plastic, ...rect, ...jackTop, ...ir, ...matte, ...flatFrame, lenses: '3' }, TIP_N12),
  d('note-12-5g', 'Note 12 5G', 2023, ['22111317G', '22111317I'], 165.9, [c('Matte Black', '#2b2c30', 'black'), c('Mystique Blue', '#8fb0dc', 'blue', 'purple'), c('Frosted Green', '#a9cfbe', 'green')], { ...five, ...usbc, ...hole, ...side, ...plastic, ...rect, ...jackTop, ...ir, ...matte, ...flatFrame, lenses: '3' }, TIP_N12),
  d('note-12s', 'Note 12S', 2023, ['2303CRA44A', '23030RAC7Y', '2303ERA42L'], 159.9, [c('Onyx Black', '#222327', 'black'), iceBlue, c('Pearl Green', '#c3ddcf', 'green')], { ...lte, ...usbc, ...hole, ...side, ...plastic, ...rect, ...jackTop, ...ir, ...flatFrame, lenses: '3' }, TIP_N12S),
  d('note-12-pro', 'Note 12 Pro', 2023, ['2209116AG'], 164.2, [c('Star Blue', '#b4cbe4', 'blue', 'purple'), graphiteGray, c('Polar White', '#f0f1f1', 'white'), iceBlue], { ...lte, ...usbc, ...hole, ...side, ...glass, ...rect, ...jackTop, ...ir, ...flatFrame, lenses: '4' }, TIP_N12P),
  d('note-12-pro-5g', 'Note 12 Pro 5G', 2023, ['22101316G', '22101316C', '22101316I'], 162.9, [c('Midnight Black', '#1c1d21', 'black'), c('Sky Blue', '#a8cbe8', 'blue'), c('Polar White', '#f1f2f2', 'white'), { ...c('Stardust Purple', '#b8a8dc', 'purple'), rare: true }], { ...five, ...usbc, ...hole, ...side, ...glass, ...rect, ...jackTop, ...ir, ...glossy, ...flatFrame, biglens: 'two', lenses: '3' }, TIP_N12P),
  d('note-12-pro-plus', 'Note 12 Pro+', 2023, ['22101316UG', '22101316UCP', '22101316UP'], 162.9, [c('Midnight Black', '#1c1d21', 'black'), c('Sky Blue', '#a8cbe8', 'blue'), c('Polar White', '#f1f2f2', 'white')], { ...five, ...usbc, ...hole, ...side, ...glass, ...rect, ...jackTop, ...ir, ...flatFrame, lenses: '3', megapixel: '200' }, TIP_N12P),
  // 2024
  d('a3', 'A3', 2024, ['23129RN51X', '23129RN51H', '2312CRNCCL'], 168.4, [finish('glossy', { ...midnightBlack, traits: { back: 'glass' } }), finish('glossy', { ...c('Star Blue', '#b8d0e4', 'blue'), traits: { back: 'glass' } }), finish('leather', c('Forest Green', '#5f6f55', 'green'))], { ...lte, ...usbc, ...drop, ...side, ...round, ...jackTop, ...noIr, material: 'plastic', lenses: '2' }, TIP_A3),
  d('a3x', 'A3x', 2024, ['24048RN6CG', '24048RN6CI'], 168.4, [midnightBlack, c('Moonlight White', '#ecedec', 'white'), c('Aurora Green', '#a9cfbb', 'green')], { ...lte, ...usbc, ...drop, ...side, ...plastic, ...round, ...jackTop, ...noIr, lenses: '2' }, TIP_A3),
  d('13', '13', 2024, ['24049RN28L', '2404ARN45A', '24040RN64Y'], 168.6, [midnightBlack, c('Sandy Gold', '#e6d6b8', 'gold'), c('Ocean Blue', '#9cc3e4', 'blue'), c('Pearl Pink', '#f0cdd2', 'pink')], { ...lte, ...usbc, ...hole, ...side, ...glass, ...loose, ...ir, lenses: '2', ...jackTop }, TIP_13),
  d('14c', '14C', 2024, ['2409BRN2CA', '2409BRN2CY', '2409BRN2CG', '2409BRN2CI', '2409BRN2CL'], 171.9, [midnightBlack, c('Sage Green', '#9fb29a', 'green'), c('Dreamy Purple', '#b7a6d9', 'purple'), c('Starry Blue', '#6d8fbd', 'blue')], { ...lte, ...usbc, ...drop, ...side, ...round, ...jackTop, finish: ['glossy', 'leather'], lenses: ['2', '3'] }, TIP_14C),
  d('note-13', 'Note 13', 2024, ['23129RAA4G', '23124RA7EO', '23129RA5FL'], 162.3, [midnightBlack, mintGreen, iceBlue, c('Ocean Sunset', '#e6b98c', 'gold', 'orange', 'pink')], { ...lte, ...usbc, ...hole, ...inside, ...plastic, ...loose, ...jackTop, ...ir, ...glossy, ...flatFrame, lenses: '3' }, TIP_N13),
  d('note-13-5g', 'Note 13 5G', 2024, ['2312DRAABG', '2312DRAABI'], 161.1, [c('Graphite Black', '#2c2d32', 'black'), c('Arctic White', '#f1f2f2', 'white'), c('Ocean Teal', '#8cbfc9', 'blue', 'green')], { ...five, ...usbc, ...hole, ...side, ...plastic, ...rect, ...jackTop, ...matte, ...flatFrame, biglens: 'two', lenses: '3' }, TIP_N13),
  d('note-13-pro', 'Note 13 Pro', 2024, ['23117RA68G'], 161.1, [midnightBlack, c('Forest Green', '#5a7a68', 'green'), c('Lavender Purple', '#bcaedd', 'purple')], { ...lte, ...usbc, ...hole, ...inside, ...plastic, ...loose, ...jackTop, ...matte, ...flatFrame, lenses: '3' }, TIP_N13P),
  d('note-13-pro-5g', 'Note 13 Pro 5G', 2024, ['2312DRA50G', '2312DRA50C', '2312DRA50I', '2312CRAD3C'], 161.2, [midnightBlack, c('Ocean Teal', '#8dbdcb', 'blue', 'green'), c('Aurora Purple', '#b9a9dd', 'purple'), c('Olive Green', '#8c9478', 'green')], { ...five, ...usbc, ...hole, ...inside, ...glass, ...rect, ...jackTop, ...matte, ...flatFrame, lenses: '3' }, TIP_N13P),
  d('note-13-pro-plus', 'Note 13 Pro+', 2024, ['23090RA98G', '23090RA98C', '23090RA98I'], 161.4, [midnightBlack, c('Moonlight White', '#eff0f0', 'white'), finish('matte', c('Aurora Purple', '#b3a4d8', 'purple', 'blue')), { ...c('Mystic Silver', '#c9ccd1', 'silver'), rare: true }], { ...five, ...usbc, ...hole, ...inside, ...glass, ...loose, ...noJack, edge: 'curved', lenses: '3' }, TIP_N13P),
  // 2025
  d('a5', 'A5', 2025, ['25028RN03A', '25028RN03Y', '25028RN03G', '25028RN03I', '25028RN03L'], 171.7, [midnightBlack, c('Sandy Gold', '#e2d3b5', 'gold'), c('Lake Green', '#a8cfc0', 'green'), c('Ocean Blue', '#5f86b8', 'blue')], { ...lte, ...usbc, ...drop, ...side, ...plastic, ...flatFrame }, TIP_A5),
  d('note-14', 'Note 14', 2025, ['24117RN76G', '24117RN76E', '24117RN76O', '24117RN76L'], 163.3, [midnightBlack, c('Lime Green', '#cfe0a5', 'green', 'yellow'), c('Ocean Blue', '#7fa3d1', 'blue'), c('Mist Purple', '#c0b2de', 'purple')], { ...lte, ...usbc, ...hole, ...inside, ...plastic, ...rect, ...matte, ...flatFrame, lenses: '3', ...jackTop, ...ir }, TIP_N14),
  d('note-14-5g', 'Note 14 5G', 2025, ['24094RAD4G'], 162.4, [midnightBlack, c('Coral Green', '#a5d3c4', 'green'), c('Lavender Purple', '#c0b2e2', 'purple')], { ...five, ...usbc, ...hole, ...inside, ...plastic, ...rect, ...jackTop, ...ir, lenses: '3' }, TIP_N14),
  d('note-14-pro', 'Note 14 Pro', 2025, ['24116RACCG'], 162.2, [midnightBlack, c('Ocean Blue', '#6d95c8', 'blue'), c('Aurora Purple', '#b5a5dc', 'purple'), c('Sand Gold', '#e3cfae', 'gold')], { ...lte, ...usbc, ...hole, ...inside, ...square, ...ir, edge: ['flat', 'curved'], lenses: '3' }, TIP_N14P),
  d('note-14-pro-5g', 'Note 14 Pro 5G', 2025, ['24090RA29G'], 162.3, [midnightBlack, c('Coral Green', '#a5d0c2', 'green'), finish('leather', c('Lavender Purple', '#bfb1e0', 'purple'))], { ...five, ...usbc, ...hole, ...inside, ...square, ...noJack, back: 'plastic', edge: 'curved', lenses: '3' }, TIP_N14P),
  d('note-14-pro-plus', 'Note 14 Pro+', 2025, ['24115RA8EG'], 162.5, [midnightBlack, c('Frost Blue', '#a9c5de', 'blue'), finish('leather', c('Lavender Purple', '#bfb1e0', 'purple')), c('Sand Gold', '#e3cfae', 'gold')], { ...five, ...usbc, ...hole, ...inside, ...square, ...noJack, edge: 'curved', frame: 'round', lenses: '3' }, TIP_N14P),
  d('note-14s', 'Note 14S', 2025, ['2502FRA65G'], 161.1, [midnightBlack, c('Ocean Blue', '#7fa3d1', 'blue'), c('Aurora Purple', '#b9aade', 'purple')], { ...lte, ...usbc, ...hole, ...inside, ...plastic, ...rect, ...ir, lenses: '3' }, TIP_N14S),
  d('15', '15', 2025, ['25062RN2DE', '25062RN2DA', '25062RN2DY', '25062RN2DL'], 169.5, [midnightBlack, c('Titan Gray', '#8d9096', 'gray', 'silver'), c('Sandy Purple', '#c3b2cf', 'purple', 'pink')], { ...lte, ...usbc, ...hole, ...side, ...plastic, ...rect, ...noJack, ...ir, ...matte, lenses: ['2', '3'] }, TIP_15),
  d('15-5g', '15 5G', 2025, ['25057RN09E', '25057RN09G', '25057RN09I'], 169.5, [midnightBlack, c('Titan Gray', '#8d9096', 'gray', 'silver'), c('Ripple Green', '#a9cdb9', 'green')], { ...five, ...usbc, ...hole, ...side, ...plastic, ...rect, ...noJack, ...ir, ...matte, lenses: ['2', '3'] }, TIP_15),
  d('15c', '15C', 2025, ['25078RA3EY', '25078RA3EA', '25078RA3EL'], 171.6, [c('Midnight Gray', '#3f4147', 'gray', 'black'), c('Moonlight Blue', '#9db9da', 'blue'), mintGreen, c('Twilight Orange', '#eb8c5a', 'orange')], { ...lte, ...usbc, ...drop, ...side, ...plastic, ...rect, ...jackBottom, ...noIr }, TIP_15C),
  d('15c-5g', '15C 5G', 2025, ['2508CRN2BE', '2508CRN2BG', '2508CRN2BC'], 172, [midnightBlack, mintGreen, c('Dusk Purple', '#a995c4', 'purple')], { ...five, ...usbc, ...drop, ...side, ...plastic, ...rect, ...jackBottom, ...noIr }, TIP_15C),
  // 2026, vorgestellt im Dezember 2025
  d('note-15', 'Note 15', 2025, ['2510DRA23G', '2510DRA23E'], 164, [c('Black', '#1f2024', 'black'), c('Glacier Blue', '#a9c8e2', 'blue'), c('Purple', '#b7a8d8', 'purple'), c('Forest Green', '#4d6a5c', 'green')], { ...lte, ...usbc, ...hole, ...inside, ...square, ...noJack, ...ir, edge: 'curved', lenses: ['2', '3'] }, TIP_N15),
  d('note-15-5g', 'Note 15 5G', 2025, ['25098RA98G', '25096RA9BG'], 164, [c('Black', '#1f2024', 'black'), c('Glacier Blue', '#a9c8e2', 'blue'), c('Mist Purple', '#bfb2dc', 'purple')], { ...five, ...usbc, ...hole, ...inside, ...plastic, ...square, ...noJack, edge: 'curved', lenses: ['2', '3'] }, TIP_N15),
  d('note-15-pro', 'Note 15 Pro', 2025, [], 163.2, [c('Black', '#1f2024', 'black'), c('Glacier Blue', '#a9c8e2', 'blue'), c('Titanium', '#a59d93', 'gray', 'gold')], { ...lte, ...usbc, ...hole, ...inside, ...square, ...noJack, edge: ['curved', 'flat'], lenses: ['2', '3'] }, TIP_N15P),
  d('note-15-pro-5g', 'Note 15 Pro 5G', 2025, ['25080RABDG', '25080RABDT'], 163.6, [c('Black', '#1f2024', 'black'), c('Glacier Blue', '#a9c8e2', 'blue'), c('Titanium', '#a59d93', 'gray', 'gold')], { ...five, ...usbc, ...hole, ...inside, ...square, ...noJack, back: 'plastic', edge: ['curved', 'flat'], lenses: ['2', '3'] }, TIP_N15P),
  d('note-15-pro-plus', 'Note 15 Pro+', 2025, [], 163.3, [c('Black', '#1f2024', 'black'), c('Glacier Blue', '#a9c8e2', 'blue'), c('Mocha Brown', '#8a6a55', 'orange', 'gray', 'red')], { ...five, ...usbc, ...hole, ...inside, ...square, ...noJack, ...flatFrame, edge: 'curved', lenses: ['2', '3'] }, TIP_N15P),
]
