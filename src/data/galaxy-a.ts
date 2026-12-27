import type { ColorFamily, Device, DeviceColor } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })

type Traits = Device['traits']

/** Antwort auf die Frage nach der Höhe; knapp an einer Grenze gelten beide Werte */
const LIMITS: [number, string][] = [[130, 'xxs'], [140, 'xs'], [150, 's'], [157, 'm'], [162, 'l'], [Infinity, 'xl']]
const step = (mm: number) => LIMITS.find(([max]) => mm < max)![1]
function height(mm: number): string | string[] {
  const near = [...new Set([step(mm), step(mm - 0.6), step(mm + 0.6)])]
  return near.length > 1 ? near : near[0]
}

// Merkmale, die sich ganze Baureihen teilen
const flat: Traits = { pen: 'no', edge: 'flat', material: 'plastic' }
const metal: Traits = { material: 'metal' }
const home: Traits = { ...flat, ...metal, front: 'home', camera: 'center', lenses: '1', jack: 'yes' }
const plain: Traits = { ...flat, ...metal, front: 'plain', jack: 'yes' }
// Hinten sitzt der Sensor mittig, schräg unter den Kameras.
const rear: Traits = { sensor: ['below', 'beside'] }
const strip: Traits = { ...flat, front: 'drop', camera: 'strip', port: 'usbc', jack: 'yes' }
const corner: Traits = { ...flat, camera: 'rect', port: 'usbc', jack: 'yes' }
const rings: Traits = { ...flat, front: 'drop', camera: 'loose', port: 'usbc', jack: 'yes' }
/** Die Erhöhung an den Tasten gibt es erst seit dem A15 und A25. */
const before: Traits = { frame: ['round', 'flat'] }
const raised: Traits = { frame: 'island' }
const noJack: Traits = { jack: 'no' }
const hole: Traits = { front: 'hole' }
const round: Traits = { frame: 'round' }
const glossy: Traits = { finish: 'glossy' }
const matte: Traits = { finish: 'matte' }
/** Glänzt und hat dazu ein Muster; genannt wird mal das eine, mal das andere */
const shiny: Traits = { finish: ['glossy', 'pattern'] }
/** Feine Linien auf mattem Kunststoff */
const ribbed: Traits = { finish: ['pattern', 'matte'] }
const lines: Traits = { finish: 'pattern', pattern: 'straight' }

const black = c('Black', '#1d1e21', 'black')
const white = c('White', '#f1f1ef', 'white')
const awesomeBlack = c('Awesome Black', '#2b2c30', 'black')
const awesomeWhite = c('Awesome White', '#f2f2f0', 'white')
const awesomeBlue = c('Awesome Blue', '#a9cbe8', 'blue')
const awesomeViolet = c('Awesome Violet', '#c9bfe6', 'purple')
const awesomePeach = c('Awesome Peach', '#f6cdb4', 'orange', 'pink')
const crushBlack = c('Prism Crush Black', '#26272b', 'black')
const crushWhite = c('Prism Crush White', '#eceef0', 'white', 'silver')
const crushBlue = c('Prism Crush Blue', '#46c3df', 'blue')
const deepCrushBlue = c('Prism Crush Blue', '#333f87', 'blue')
const crushRed = c('Prism Crush Red', '#d8475c', 'red', 'pink')
const blueBlack = c('Blue Black', '#262a36', 'black', 'blue')
const silver = c('Silver', '#cfd2d6', 'silver', 'gray')
const lightGreen = c('Light Green', '#c2d5cf', 'green')
const limeGreen = c('Light Green', '#c9dda2', 'green', 'yellow')
const gold2019 = { ...c('Gold', '#ad8f73', 'gold'), rare: true }

const gen2015 = [c('Pearl White', '#edeeec', 'white'), c('Midnight Black', '#161824', 'black'), c('Champagne Gold', '#c3bdad', 'gold', 'silver')]
const metal2015 = [...gen2015, c('Platinum Silver', '#bbb9bc', 'silver', 'gray'), c('Soft Pink', '#eba8b3', 'pink'), c('Light Blue', '#bfdff4', 'blue')]
const gen2016 = [c('Black', '#1c1c1f', 'black'), c('White', '#f3f3f2', 'white'), c('Gold', '#d9c08f', 'gold'), c('Pink', '#e6b9ab', 'pink', 'gold')]
const gen2017 = [c('Black Sky', '#1b1c20', 'black'), c('Gold Sand', '#d6bd93', 'gold'), c('Blue Mist', '#a9c0d6', 'blue'), c('Peach Cloud', '#ecc5ba', 'pink')]
const gen6 = [c('Black', '#1d1e21', 'black'), c('Gold', '#d8bf92', 'gold'), c('Blue', '#3d5f9e', 'blue'), c('Lavender', '#a9a3c4', 'purple')]
const gen8 = [c('Black', '#1b1c1f', 'black'), c('Orchid Gray', '#8f8c9c', 'gray', 'purple'), c('Gold', '#d6bf98', 'gold'), c('Blue', '#3f6296', 'blue')]
const gen2019 = [black, white, c('Blue', '#4f8fd6', 'blue'), c('Coral', '#f58f78', 'orange', 'pink')]
const gen52 = [awesomeBlack, awesomeWhite, awesomeViolet, awesomeBlue]
const gen53 = [awesomeBlack, awesomeWhite, awesomeBlue, awesomePeach]
const gen13 = [black, white, c('Blue', '#a3c4e0', 'blue'), c('Peach', '#f3cbb3', 'orange', 'pink')]
const gen04 = [black, white, c('Green', '#3f5a50', 'green'), c('Copper', '#d08a6a', 'orange', 'gold')]
const gen14 = [black, silver, limeGreen, c('Dark Red', '#6d2532', 'red')]
const gen15 = [blueBlack, c('Blue', '#7fa9d6', 'blue'), c('Light Blue', '#e1e9f0', 'blue', 'white'), c('Yellow', '#f4f5b3', 'yellow')]
const gen55 = [c('Awesome Navy', '#3e424b', 'blue', 'black', 'gray'), c('Awesome Iceblue', '#cddcea', 'blue', 'white'), c('Awesome Lilac', '#d4c7d9', 'purple', 'pink'), c('Awesome Lemon', '#e7e9a5', 'yellow')]

// Hinweise bei Verwechslungsgefahr
const TIP_20 = 'Das A20 und das A30 sind gleich groß und hinten gleich aufgebaut. Weiß gibt es nur beim A30, Orange nur beim A20.'
const TIP_30S = 'Das A30s und das A50 sind gleich groß. Grün und Violett gibt es nur beim A30s, Blau und Koralle nur beim A50. Das A30s hat hinten ein geometrisches Muster, das im Licht schimmert.'
const TIP_40 = 'Das A20e ist mit 14,7 cm etwas höher als das A40 mit 14,4 cm.'
const TIP_51 = 'Das A51 5G ist mit 8,7 mm fast einen Millimeter dicker als das A51 und hat einen Rahmen aus Metall. Beim A51 ist er aus Kunststoff.'
const TIP_71 = 'Das A71 5G hat einen Rahmen aus Metall, das A71 einen aus Kunststoff.'
const TIP_02S = 'Das A02s und das A03s sehen fast gleich aus. Nur das A03s hat in der Taste an der Seite einen Fingerabdrucksensor.'
const TIP_22 = 'Das A22 hat vier Linsen, und die Rückseite glänzt. Das A22 5G hat drei, ist hinten matt und 8 mm höher.'
const TIP_32 = 'Das A32 5G ist 5 mm höher als das A32 und hat den Fingerabdrucksensor in der Taste an der Seite statt im Display.'
const TIP_52 = 'Das A52, das A52 5G und das A52s sehen gleich aus. Blau gibt es nur beim A52, Mint nur beim A52s.'
const TIP_13 = 'Das A13 hat vier Linsen und eine glänzende Rückseite. Beim A13 5G sind es drei Linsen, und die Rückseite ist matt.'
const TIP_23 = 'Beim A23 glänzt die Rückseite, beim A23 5G ist sie matt.'
const TIP_14 = 'Beim A14 hat die Rückseite feine gerade Streifen, beim A14 5G ist das Muster wellig.'
const TIP_05 = 'Das A05 ist mit 16,9 cm rund 4 mm höher als das A04.'
const TIP_04S = 'Das A05s ist mit 16,8 cm rund 3 mm höher als das A04s.'
const TIP_04E = 'Das A04e und das A04 sehen fast gleich aus. Hellblau gibt es nur beim A04e, Weiß und Grün nur beim A04.'
const TIP_02 = 'Das A02 hat hinten zwei Linsen, das A02s hat drei.'
const TIP_10E = 'Das A10e hat hinten eine Linse. Das A20e ist genauso groß, hat aber zwei Linsen und einen Fingerabdrucksensor.'
const TIP_21 = 'Beim A21 sitzen alle vier Linsen untereinander, beim A21s im Rechteck. Das A21 wurde in den USA verkauft.'
const TIP_2015 = 'Beim A3 und A5 von 2015 ist auch die Rückseite aus Metall, bei den Nachfolgern von 2016 ist sie aus Glas.'
const TIP_15 = 'Beim A15 glänzt die Rückseite, beim A15 5G ist sie matt. Das A25 ist knapp 1 mm höher als beide.'
const TIP_55 = 'Das A55 hat einen Rahmen aus Metall, das A35 einen aus Kunststoff.'
const TIP_06 = 'Hellblau und Gold gibt es nur beim A06, Hellgrau nur beim A06 5G.'
const TIP_16 = 'Beim A16 ist die Rückseite matt, beim A16 5G glänzt sie.'
const TIP_56 = 'Das A56 und das A57 haben einen Rahmen aus Metall, das A36 und das A37 einen aus Kunststoff. Das A57 ist mit 6,9 mm am dünnsten.'
const TIP_07 = 'Das A07 ist 7,6 mm dick, das A08 8,0 mm und das A07 5G 8,2 mm.'
const TIP_17 = 'Beim A17 spiegelt die Rückseite leicht, beim A17 5G ist sie matt. Das A18 ist mit 7,7 mm etwas dicker als beide.'
const NUMBER = 'Sicher ist die Modellnummer in den Einstellungen unter „Telefoninfo“.'

const d = (id: string, name: string, year: number, modelNumbers: string[], mm: number, colors: DeviceColor[], traits: Traits, tip?: string): Device => ({
  id: `a${id}`,
  name: `Galaxy A${name}`,
  year,
  modelNumbers: modelNumbers.map((n) => `SM-A${n}`),
  colors,
  traits: { ...traits, size: height(mm) },
  tip: tip && `${tip} ${NUMBER}`,
})

export const galaxyA: Device[] = [
  // 2015 bis 2017: Taste unter dem Display
  d('3-2015', '3 (2015)', 2015, ['300'], 130.1, metal2015, { ...home, port: 'micro', sensor: 'none' }, TIP_2015),
  d('5-2015', '5 (2015)', 2015, ['500'], 139.3, metal2015, { ...home, port: 'micro', sensor: 'none' }, TIP_2015),
  d('7-2015', '7 (2015)', 2015, ['700'], 151, gen2015, { ...home, port: 'micro', sensor: 'none' }),
  d('3-2016', '3 (2016)', 2016, ['310'], 134.5, gen2016, { ...home, port: 'micro', sensor: 'none' }),
  d('5-2016', '5 (2016)', 2016, ['510'], 144.8, gen2016, { ...home, port: 'micro', sensor: 'home' }),
  d('7-2016', '7 (2016)', 2016, ['710'], 151.5, gen2016, { ...home, port: 'micro', sensor: 'home' }),
  d('3-2017', '3 (2017)', 2017, ['320'], 135.4, gen2017, { ...home, port: 'usbc', sensor: 'home' }),
  d('5-2017', '5 (2017)', 2017, ['520'], 146.1, gen2017, { ...home, port: 'usbc', sensor: 'home' }),
  d('7-2017', '7 (2017)', 2017, ['720'], 156.8, gen2017, { ...home, port: 'usbc', sensor: 'home' }),
  // 2018
  d('6-2018', '6 (2018)', 2018, ['600'], 149.9, gen6, { ...plain, ...matte, camera: 'center', lenses: '1', port: 'micro', sensor: 'below' }),
  d('6-plus-2018', '6+ (2018)', 2018, ['605'], 160.2, gen6, { ...plain, ...matte, camera: 'center', lenses: '2', port: 'micro', sensor: 'below' }),
  d('7-2018', '7 (2018)', 2018, ['750'], 159.8, [c('Black', '#1e1f23', 'black'), c('Blue', '#2f63b5', 'blue'), c('Gold', '#dcc49b', 'gold'), c('Pink', '#ecc3cc', 'pink')], { ...plain, ...glossy, camera: 'strip', lenses: '3', port: 'micro', sensor: 'side', material: 'plastic' }),
  d('8-2018', '8 (2018)', 2018, ['530'], 149.2, gen8, { ...plain, camera: 'center', lenses: '1', port: 'usbc', sensor: 'below' }),
  d('8-plus-2018', '8+ (2018)', 2018, ['730'], 159.9, gen8, { ...plain, camera: 'center', lenses: '1', port: 'usbc', sensor: 'below' }),
  d('9-2018', '9 (2018)', 2018, ['920'], 162.5, [c('Caviar Black', '#202126', 'black'), c('Lemonade Blue', '#6fb6e0', 'blue', 'green'), c('Bubblegum Pink', '#f0a9bd', 'pink')], { ...plain, ...rear, ...glossy, camera: 'strip', lenses: '4', port: 'usbc' }),
  // 2019
  d('10', '10', 2019, ['105'], 155.6, [black, c('Blue', '#2b57b0', 'blue'), c('Red', '#c22534', 'red'), gold2019], { ...strip, ...before, camera: 'single', lenses: '1', port: 'micro', sensor: 'none', finish: 'glossy' }),
  d('10e', '10e', 2019, ['102'], 147.3, [black], { ...strip, ...glossy, ...before, camera: 'single', lenses: '1', sensor: 'none' }, TIP_10E),
  d('20e', '20e', 2019, ['202'], 147.4, [black, white, c('Blue', '#28559e', 'blue'), c('Coral', '#f58f78', 'orange', 'pink')], { ...strip, ...before, ...rear, ...glossy, lenses: '2' }, TIP_40),
  d('20', '20', 2019, ['205'], 158.4, [black, c('Deep Blue', '#28559e', 'blue'), c('Red', '#c22534', 'red'), c('Coral Orange', '#f58f78', 'orange', 'pink'), gold2019], { ...strip, ...before, ...rear, ...glossy, lenses: '2' }, TIP_20),
  d('20s', '20s', 2019, ['207'], 163.3, [black, c('Blue', '#2f5fae', 'blue'), c('Red', '#bf2737', 'red'), c('Green', '#2f6f68', 'green')], { ...strip, ...before, ...rear, ...glossy, lenses: '3' }),
  d('30', '30', 2019, ['305'], 158.5, [black, white, c('Blue', '#3a78c9', 'blue'), c('Red', '#c22534', 'red')], { ...strip, ...before, ...rear, ...glossy, lenses: '2' }, TIP_20),
  d('30s', '30s', 2019, ['307'], 158.5, [crushBlack, crushWhite, c('Prism Crush Green', '#2f7f74', 'green'), c('Prism Crush Violet', '#8d7fd0', 'purple')], { ...strip, ...before, ...shiny, lenses: '3', sensor: 'display' }, TIP_30S),
  d('40', '40', 2019, ['405'], 144.4, gen2019, { ...strip, ...before, ...rear, ...glossy, lenses: '2' }, TIP_40),
  d('50', '50', 2019, ['505'], 158.5, gen2019, { ...strip, ...before, ...glossy, lenses: '3', sensor: 'display' }, TIP_30S),
  d('70', '70', 2019, ['705'], 164.3, gen2019, { ...strip, ...before, ...glossy, lenses: '3', sensor: 'display' }),
  d('80', '80', 2019, ['805'], 165.2, [c('Phantom Black', '#26272c', 'black'), c('Ghost White', '#d6d7da', 'white', 'silver'), c('Angel Gold', '#e8c6b4', 'gold', 'pink')], { ...flat, ...before, ...noJack, front: 'full', camera: 'slider', lenses: '3', port: 'usbc', sensor: 'display', material: 'metal' }),
  d('90', '90 5G', 2019, ['908'], 164.8, [c('Classic Black', '#232428', 'black'), c('Classic White', '#eceef0', 'white')], { ...strip, ...before, ...noJack, ...shiny, lenses: '3', sensor: 'display', material: 'metal' }),
  // 2020
  d('01', '01', 2020, ['015'], 146.3, [black, c('Blue', '#2f62ad', 'blue'), c('Red', '#c0303c', 'red')], { ...strip, ...before, lenses: '2', port: 'micro', sensor: 'none' }),
  d('11', '11', 2020, ['115'], 161.4, [black, white, c('Blue', '#9aa9c7', 'blue', 'gray'), c('Red', '#c9343f', 'red')], { ...strip, ...before, ...rear, front: 'hole-left', lenses: '3', finish: 'glossy' }),
  d('21', '21', 2020, ['215'], 167.8, [black], { ...strip, ...glossy, ...before, ...rear, front: 'hole-left', lenses: '4' }, TIP_21),
  d('21s', '21s', 2020, ['217'], 163.6, [black, white, c('Blue', '#333f87', 'blue'), c('Red', '#d9455a', 'red')], { ...corner, ...before, ...rear, ...glossy, front: 'hole-left', lenses: '4' }),
  d('31', '31', 2020, ['315'], 159.3, [crushBlack, crushWhite, deepCrushBlue, crushRed], { ...corner, ...before, ...glossy, front: 'drop', lenses: '4', sensor: 'display' }),
  d('41', '41', 2020, ['415'], 149.9, [crushBlack, crushWhite, deepCrushBlue, crushRed], { ...corner, ...before, ...glossy, front: 'drop', camera: ['rect', 'strip'], lenses: '3', sensor: 'display' }),
  d('42', '42 5G', 2020, ['426'], 164.4, [c('Prism Dot Black', '#25262a', 'black'), c('Prism Dot White', '#eceeef', 'white'), c('Prism Dot Gray', '#bbb9bc', 'gray', 'silver')], { ...corner, ...before, ...shiny, front: 'drop', lenses: '4', sensor: 'display' }),
  d('51', '51', 2019, ['515'], 158.5, [crushBlack, crushWhite, crushBlue, c('Prism Crush Pink', '#f3b8c6', 'pink'), c('Haze Crush Silver', '#c5cbd6', 'silver', 'blue')], { ...corner, ...hole, ...before, lenses: '4', sensor: 'display', finish: 'glossy' }, TIP_51),
  d('51-5g', '51 5G', 2020, ['516'], 158.9, [c('Prism Cube Black', '#2b2c31', 'black'), c('Prism Cube White', '#e6e9ee', 'white', 'silver'), c('Prism Cube Pink', '#f0bfc9', 'pink')], { ...corner, ...hole, ...before, ...shiny, lenses: '4', sensor: 'display', material: 'metal' }, TIP_51),
  d('71', '71', 2020, ['715'], 163.6, [crushBlack, c('Prism Crush Silver', '#d3d8e0', 'silver', 'white'), crushBlue, c('Prism Crush Pink', '#f3b8c6', 'pink'), c('Haze Crush Silver', '#c5cbd6', 'silver', 'blue')], { ...corner, ...hole, ...before, lenses: '4', sensor: 'display', finish: 'glossy' }, TIP_71),
  d('71-5g', '71 5G', 2020, ['716'], 162.5, [c('Prism Cube Black', '#2b2c31', 'black'), c('Prism Cube Silver', '#c9ced6', 'silver', 'white'), c('Prism Cube Blue', '#7fa9da', 'blue')], { ...corner, ...hole, ...before, lenses: '4', sensor: 'display', material: 'metal', finish: 'glossy' }, TIP_71),
  // 2021
  d('02', '02', 2021, ['022'], 164, [black, c('Gray', '#d0d1d3', 'gray', 'silver'), c('Blue', '#3b5d95', 'blue'), c('Red', '#b8323c', 'red')], { ...corner, ...ribbed, ...before, pattern: 'diagonal', front: 'drop', camera: ['strip', 'rect'], lenses: '2', port: 'micro', sensor: 'none' }, TIP_02),
  d('02s', '02s', 2021, ['025'], 164.2, [black, white, c('Blue', '#3b5d95', 'blue'), c('Red', '#b8323c', 'red')], { ...corner, ...before, ...ribbed, front: 'drop', lenses: '3', sensor: 'none' }, TIP_02S),
  d('12', '12', 2020, ['125', '127'], 164, [black, white, c('Blue', '#3f6fae', 'blue'), c('Red', '#c23a44', 'red')], { ...corner, ...before, front: 'drop', lenses: '4', sensor: 'side', finish: 'pattern', pattern: 'diagonal' }),
  d('22', '22', 2021, ['225'], 159.3, [black, white, c('Mint', '#c4e3d8', 'green'), c('Violet', '#c4b7e6', 'purple')], { ...corner, ...before, ...glossy, front: 'drop', lenses: '4', sensor: 'side' }, TIP_22),
  d('22-5g', '22 5G', 2021, ['226'], 167.2, [c('Gray', '#55585e', 'gray', 'black'), white, c('Mint', '#c4e3d8', 'green'), c('Violet', '#c4b7e6', 'purple')], { ...corner, ...before, ...matte, front: 'drop', lenses: '3', sensor: 'side' }, TIP_22),
  d('32', '32', 2021, ['325'], 158.9, gen52, { ...rings, ...before, ...glossy, lenses: '4', sensor: 'display' }, TIP_32),
  d('32-5g', '32 5G', 2021, ['326'], 164.2, gen52, { ...rings, ...before, ...glossy, lenses: '4', sensor: 'side' }, TIP_32),
  d('52', '52', 2021, ['525', '526'], 159.9, gen52, { ...corner, ...hole, ...before, lenses: '4', sensor: 'display', finish: 'matte' }, TIP_52),
  d('52s', '52s 5G', 2021, ['528'], 159.9, [awesomeBlack, awesomeWhite, awesomeViolet, c('Awesome Mint', '#c5e4d6', 'green')], { ...corner, ...hole, ...before, lenses: '4', sensor: 'display', finish: 'matte' }, TIP_52),
  d('72', '72', 2021, ['725'], 165, gen52, { ...corner, ...hole, ...before, lenses: '4', sensor: 'display', finish: 'matte' }),
  // 2022
  d('03', '03', 2022, ['035'], 164.2, [black, c('Blue', '#3a5f99', 'blue'), c('Red', '#bb3640', 'red')], { ...corner, ...before, ...ribbed, front: 'drop', camera: ['strip', 'rect'], lenses: '2', port: 'micro', sensor: 'none' }),
  d('03s', '03s', 2021, ['037'], 164.2, [black, white, c('Blue', '#3d5f92', 'blue'), c('Red', '#bb3640', 'red')], { ...corner, ...before, ...matte, front: 'drop', lenses: '3', sensor: 'side' }, TIP_02S),
  d('13', '13', 2022, ['135', '137'], 165.1, gen13, { ...rings, ...before, lenses: '4', sensor: 'side', finish: 'glossy' }, TIP_13),
  d('13-5g', '13 5G', 2021, ['136'], 164.5, gen13, { ...rings, ...before, lenses: '3', sensor: 'side', finish: 'matte' }, TIP_13),
  d('23', '23', 2022, ['235'], 165.4, gen13, { ...corner, ...round, front: 'drop', lenses: '4', sensor: 'side', finish: 'glossy' }, TIP_23),
  d('23-5g', '23 5G', 2022, ['236'], 165.4, gen13, { ...corner, ...round, front: 'drop', lenses: '4', sensor: 'side', finish: 'matte' }, TIP_23),
  d('33', '33 5G', 2022, ['336'], 159.7, gen53, { ...corner, ...round, ...noJack, front: 'drop', lenses: '4', sensor: 'display', finish: 'matte' }),
  d('53', '53 5G', 2022, ['536'], 159.6, gen53, { ...corner, ...hole, ...before, ...noJack, lenses: '4', sensor: 'display', finish: 'matte' }),
  d('73', '73 5G', 2022, ['736'], 163.7, [c('Awesome Gray', '#5d6066', 'gray', 'black'), awesomeWhite, c('Awesome Mint', '#cde6dc', 'green')], { ...corner, ...hole, ...before, ...noJack, lenses: '4', sensor: 'display', finish: 'matte' }),
  d('04', '04', 2022, ['045'], 164.4, gen04, { ...rings, ...glossy, ...before, lenses: '2', sensor: 'none' }, `${TIP_04E} ${TIP_05}`),
  d('04e', '04e', 2022, ['042'], 164.2, [black, c('Light Blue', '#9aa9c7', 'blue', 'gray'), c('Copper', '#d08a6a', 'orange', 'gold')], { ...rings, ...glossy, ...before, lenses: '2', sensor: 'none' }, TIP_04E),
  d('04s', '04s', 2022, ['047'], 164.7, gen04, { ...rings, ...round, ...glossy, lenses: '3', sensor: 'side' }, TIP_04S),
  // 2023
  d('14', '14', 2023, ['145'], 167.7, gen14, { ...rings, ...round, lenses: '3', sensor: 'side', finish: 'pattern', pattern: 'straight' }, TIP_14),
  d('14-5g', '14 5G', 2023, ['146'], 167.7, gen14, { ...rings, ...round, lenses: '3', sensor: 'side', finish: 'pattern', pattern: 'waves' }, TIP_14),
  d('24', '24', 2023, ['245'], 162.1, gen14, { ...rings, ...round, lenses: '3', sensor: 'side', finish: 'glossy' }),
  d('34', '34 5G', 2023, ['346'], 161.3, [c('Awesome Graphite', '#3b3c40', 'black', 'gray'), c('Awesome Silver', '#d5d8de', 'silver', 'white'), c('Awesome Lime', '#e2ecb8', 'green', 'yellow'), c('Awesome Violet', '#d9cfe9', 'purple')], { ...rings, ...round, ...noJack, lenses: '3', sensor: 'display' }),
  d('54', '54 5G', 2023, ['546'], 158.2, [c('Awesome Graphite', '#3b3c40', 'black', 'gray'), awesomeWhite, c('Awesome Lime', '#e2ecb8', 'green', 'yellow'), c('Awesome Violet', '#d9cfe9', 'purple')], { ...rings, ...round, ...hole, ...noJack, lenses: '3', sensor: 'display', finish: 'glossy' }),
  d('05', '05', 2023, ['055'], 168.8, [black, silver, limeGreen], { ...rings, ...before, lenses: '2', sensor: 'none', finish: ['pattern', 'glossy'], pattern: 'straight' }, TIP_05),
  d('05s', '05s', 2023, ['057'], 168, [black, silver, limeGreen, c('Light Violet', '#d3cbe6', 'purple')], { ...rings, ...before, lenses: '3', sensor: 'side', finish: 'matte' }, TIP_04S),
  d('15', '15', 2023, ['155'], 160.1, gen15, { ...rings, ...raised, lenses: '3', sensor: 'side', finish: 'glossy' }, TIP_15),
  d('15-5g', '15 5G', 2023, ['156'], 160.1, gen15, { ...rings, ...raised, lenses: '3', sensor: 'side', finish: 'matte' }, TIP_15),
  d('25', '25 5G', 2023, ['256'], 161, gen15, { ...rings, ...raised, lenses: '3', sensor: 'side', finish: ['glossy', 'pattern'] }, TIP_15),
  // 2024
  d('35', '35 5G', 2024, ['356'], 161.7, gen55, { ...rings, ...hole, ...raised, ...noJack, ...glossy, lenses: '3', sensor: 'display' }, TIP_55),
  d('55', '55 5G', 2024, ['556'], 161.1, gen55, { ...rings, ...hole, ...raised, ...noJack, ...glossy, lenses: '3', sensor: 'display', material: 'metal' }, TIP_55),
  d('06', '06', 2024, ['065'], 167.3, [black, c('Light Blue', '#c6dbea', 'blue'), c('Gold', '#dfcd9b', 'gold', 'yellow'), lightGreen], { ...rings, ...raised, ...lines, lenses: '2', sensor: 'side' }, TIP_06),
  d('16', '16', 2024, ['165'], 164.4, [black, c('Gray', '#c3c7cc', 'gray', 'silver'), lightGreen], { ...rings, ...raised, ...noJack, lenses: '3', sensor: 'side', finish: 'matte' }, TIP_16),
  d('16-5g', '16 5G', 2024, ['166'], 164.4, [c('Blue Black', '#444e5a', 'black', 'blue', 'gray'), c('Light Gray', '#d7dade', 'silver', 'gray'), c('Gold', '#e9e4c5', 'gold', 'yellow'), lightGreen], { ...rings, ...raised, ...noJack, lenses: '3', sensor: 'side', finish: 'glossy' }, TIP_16),
  // 2025
  d('06-5g', '06 5G', 2025, ['066'], 167.3, [black, c('Light Gray', '#d3d6da', 'gray', 'silver'), lightGreen], { ...flat, front: 'drop', port: 'usbc', jack: 'yes', lenses: '2', sensor: 'side' }, TIP_06),
  d('26', '26 5G', 2025, ['266'], 164, [black, white, c('Mint', '#d3e8da', 'green'), c('Peach Pink', '#f4cdc2', 'pink', 'orange')], { ...rings, ...raised, ...noJack, ...glossy, camera: 'strip', lenses: '3', sensor: 'side' }),
  d('36', '36 5G', 2025, ['366'], 162.9, [awesomeBlack, awesomeWhite, c('Awesome Lavender', '#c6cce7', 'purple', 'blue'), c('Awesome Lime', '#dfefdb', 'green', 'white')], { ...rings, ...hole, ...raised, ...noJack, ...glossy, camera: 'strip', lenses: '3', sensor: 'display' }, TIP_56),
  d('56', '56 5G', 2025, ['566'], 162.2, [c('Awesome Graphite', '#555557', 'gray', 'black'), c('Awesome Light Gray', '#cfd1d1', 'silver', 'gray'), c('Awesome Olive', '#9eada4', 'green', 'gray'), c('Awesome Pink', '#eddee5', 'pink')], { ...rings, ...hole, ...raised, ...noJack, ...glossy, camera: 'strip', lenses: '3', sensor: 'display', material: 'metal' }, TIP_56),
  d('07', '07', 2025, ['075', '077'], 167.4, [c('Black', '#23272a', 'black'), c('Green', '#34504e', 'green', 'black'), c('Light Violet', '#c0c3e8', 'purple', 'blue')], { ...rings, ...raised, ...lines, camera: 'strip', lenses: '2', sensor: 'side' }, TIP_07),
  d('17', '17', 2025, ['175'], 164.4, [black, c('Gray', '#b9bdc2', 'gray', 'silver'), c('Light Blue', '#bcd3e6', 'blue')], { ...rings, ...raised, ...noJack, camera: 'strip', lenses: '3', sensor: 'side', finish: ['glossy', 'matte'] }, TIP_17),
  d('17-5g', '17 5G', 2025, ['176'], 164.4, [black, c('Gray', '#b9bdc2', 'gray', 'silver'), c('Blue', '#304561', 'blue')], { ...rings, ...raised, ...noJack, camera: 'strip', lenses: '3', sensor: 'side', finish: 'matte' }, TIP_17),
  // 2026
  d('07-5g', '07 5G', 2026, ['076'], 167.4, [c('Black', '#23272a', 'black'), c('Light Violet', '#c0c3e8', 'purple', 'blue'), c('Light Green', '#c9dfd0', 'green')], { ...rings, ...lines, camera: 'strip', lenses: '2', sensor: 'side' }, TIP_07),
  d('27', '27 5G', 2026, ['276'], 162.4, [black, c('Blue', '#3c5b8a', 'blue'), c('Light Green', '#c5e9ea', 'green', 'blue'), c('Light Pink', '#f1d3d6', 'pink')], { ...rings, ...raised, ...hole, ...noJack, ...glossy, camera: 'strip', lenses: '3', sensor: 'side' }),
  d('37', '37 5G', 2026, ['376'], 162.9, [c('Awesome Charcoal', '#4a4a4f', 'gray', 'black'), awesomeWhite, c('Awesome Graygreen', '#2d3a35', 'green', 'gray', 'black'), c('Awesome Lavender', '#c4bad8', 'purple')], { ...rings, ...raised, ...hole, ...noJack, ...glossy, camera: 'strip', lenses: '3', sensor: 'display' }, TIP_56),
  d('57', '57 5G', 2026, ['576'], 161.5, [c('Awesome Navy', '#304561', 'blue', 'black'), c('Awesome Icyblue', '#afc7d3', 'blue', 'gray'), c('Awesome Gray', '#59565d', 'gray', 'black'), c('Awesome Lilac', '#b8bce6', 'purple', 'blue')], { ...rings, ...hole, ...raised, ...noJack, ...glossy, camera: 'strip', lenses: '3', sensor: 'display', material: 'metal' }, TIP_56),
  d('08', '08', 2026, ['085'], 167.4, [c('Dark Blue', '#041e42', 'blue', 'black'), c('Silver', '#cbd3ea', 'silver', 'blue'), c('Green', '#477a7b', 'green')], { ...strip, lenses: '2', sensor: 'side' }, TIP_07),
  d('18', '18', 2026, ['185'], 164.4, [black, silver, c('Light Blue', '#a9cae0', 'blue')], { ...rings, ...raised, ...noJack, camera: 'strip', lenses: '3', sensor: 'side' }, TIP_17),
]
