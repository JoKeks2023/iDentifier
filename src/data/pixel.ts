import { pixelQuestions } from './pixel-questions'
import type { Catalog, ColorFamily, Device, DeviceColor } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
/** Farbige Einschalttaste, je nach Gehäusefarbe */
const button = (x: DeviceColor, value: string): DeviceColor => ({ ...x, traits: { button: value } })

type Traits = Device['traits']

// Merkmale, die sich ganze Baureihen teilen
const early: Traits = { front: 'plain', camera: 'single', lenses: '1', curved: 'no' }
const first: Traits = { ...early, sensor: 'glass', jack: 'yes', grille: 'no', back: 'metal', sim: 'left' }
const second: Traits = { ...early, sensor: 'below', jack: 'no', grille: 'yes', finish: 'matte', back: 'metal', sim: 'left' }
const third: Traits = { ...early, sensor: 'below', jack: 'no', grille: 'yes', finish: 'matte', back: 'glass', sim: 'bottom' }
const thirdA: Traits = { ...early, sensor: 'below', jack: 'yes', grille: 'no', finish: 'matte', back: 'plastic', sim: 'left' }
const fourth: Traits = { front: 'plain', camera: 'square-dual', lenses: '2', sensor: 'none', jack: 'no', grille: 'no', back: 'glass', sim: 'left', curved: 'no' }
const fifth: Traits = { front: 'hole-left', camera: 'square-dual', lenses: '2', sensor: 'below', grille: 'no', finish: 'matte', sim: 'left', curved: 'no' }
const modern: Traits = { front: 'hole', sensor: 'none', jack: 'no', grille: 'no', curved: 'no' }
const sixth: Traits = { ...modern, camera: 'bar-black', finish: 'glossy', sim: 'left', temp: 'no' }
const visor: Traits = { ...modern, camera: 'bar-metal', lenses: '2', opening: 'yes', sim: 'left', temp: 'no' }
const island: Traits = { ...modern, camera: 'pill', opening: 'yes', back: 'glass' }
const flush: Traits = { ...modern, camera: 'flush', lenses: '2', opening: 'yes', finish: 'matte', back: 'plastic', temp: 'no' }
const fold: Traits = { front: 'fold', lenses: '3', sensor: 'none', jack: 'no', back: 'glass', finish: 'matte' }

const justBlack = c('Just Black', '#2a2a2c', 'black')
const clearlyWhite = c('Clearly White', '#f3f3f1', 'white')
const obsidian = c('Obsidian', '#34363a', 'black', 'gray')
const porcelain = c('Porcelain', '#eee6da', 'white', 'gold')
const snow = c('Snow', '#f1f2f0', 'white')
const hazel = c('Hazel', '#8f958a', 'gray', 'green')
const mint = c('Mint', '#cfe8d6', 'green')
const bay = c('Bay', '#8fbde6', 'blue')

const gen1 = [c('Quite Black', '#38393c', 'black', 'gray'), c('Very Silver', '#d6d8da', 'silver', 'white'), c('Really Blue', '#2f6fd8', 'blue')]
const gen3 = [button(justBlack, 'same'), button(clearlyWhite, 'mint'), button(c('Not Pink', '#ecd6cf', 'pink'), 'orange')]
const gen3a = [button(justBlack, 'same'), button(clearlyWhite, 'orange'), button(c('Purple-ish', '#dcd8ea', 'purple', 'white'), 'yellow')]
const gen4 = [justBlack, button(clearlyWhite, 'orange'), c('Oh So Orange', '#f28c70', 'orange', 'pink')]
const gen9Pro = [obsidian, porcelain, c('Hazel', '#9aa19a', 'gray', 'green'), c('Rose Quartz', '#e8c9c8', 'pink')]
const gen10Pro = [obsidian, porcelain, c('Moonstone', '#7f8896', 'gray', 'blue'), c('Jade', '#dde3c6', 'green', 'white')]
const gen11Pro = [obsidian, c('Fog', '#dfe2e0', 'white', 'silver'), c('Canyon', '#c98a6b', 'orange', 'gold'), c('Olive', '#70735a', 'green', 'gray')]

const NUMBER = 'Sicher ist die Modellnummer in den Einstellungen unter „Über das Telefon“.'
const TIP_2_3 = `Pixel 2 und 3 haben Lautsprecher über und unter dem Display. Beim Pixel 2 ist die Rückseite aus Metall, beim Pixel 3 aus Glas. ${NUMBER}`
const TIP_7_8 = `Beim Pixel 8 sind die schwarzen Öffnungen um die Linsen größer und die Gehäuseecken runder als beim Pixel 7. ${NUMBER}`
const TIP_9_10 = `Das Pixel 9 hat zwei Kameras, das Pixel 10 drei. Bei den Pro-Modellen wanderte der SIM-Einschub mit dem Pixel 10 von unten nach oben, in den USA fehlt er dort ganz. ${NUMBER}`
const TIP_11 = `Beim Pixel 11 ist die Kamerainsel ganz mit Glas bedeckt, beim Pixel 10 ist rechts Metall. ${NUMBER}`
const TIP_A = `Beim Pixel 9a steht das Kamerafeld einen Hauch vor, beim 10a ist es bündig. Schwarz heißt bei beiden Obsidian. ${NUMBER}`
const TIP_FOLD = `Pixel 9 Pro Fold und 10 Pro Fold sehen fast gleich aus, aber keine Farbe gab es bei beiden. ${NUMBER}`

const d = (id: string, name: string, year: number, modelNumbers: string[], colors: DeviceColor[], traits: Traits, tip?: string): Device => ({ id, name: `Pixel ${name}`.trim(), year, modelNumbers, colors, traits, tip })

export const pixels: Device[] = [
  d('pixel-1', '(2016)', 2016, ['G-2PW4100', 'G-2PW4200'], gen1, { ...first, size: 's', width: 's' }),
  d('pixel-1-xl', 'XL (2016)', 2016, ['G-2PW2100', 'G-2PW2200'], gen1, { ...first, size: 'm', width: 'l' }),
  d('pixel-2', '2', 2017, ['G011A'], [justBlack, clearlyWhite, c('Kinda Blue', '#b9cbdc', 'blue')], { ...second, size: 's', width: 's' }, TIP_2_3),
  d('pixel-2-xl', '2 XL', 2017, ['G011C'], [justBlack, button(c('Black & White', '#efefed', 'white', 'black'), 'orange')], { ...second, size: 'l', width: 'l' }, TIP_2_3),
  d('pixel-3', '3', 2018, ['G013A'], gen3, { ...third, size: 's', width: 's' }, TIP_2_3),
  d('pixel-3-xl', '3 XL', 2018, ['G013C'], gen3, { ...third, front: 'notch', size: 'l', width: 'l' }),
  d('pixel-3a', '3a', 2019, ['G020E', 'G020F', 'G020G', 'G020H'], gen3a, { ...thirdA, size: 'm', width: 's' }),
  d('pixel-3a-xl', '3a XL', 2019, ['G020A', 'G020B', 'G020C', 'G020D'], gen3a, { ...thirdA, size: ['xl', 'l'], width: 'l' }),
  d('pixel-4', '4', 2019, ['G020I', 'G020M', 'G020N'], gen4, { ...fourth, size: 's', width: 's' }),
  d('pixel-4-xl', '4 XL', 2019, ['G020P'], gen4, { ...fourth, size: 'xl', width: 'l' }),
  d('pixel-4a', '4a', 2020, ['G025J', 'G025M', 'G025N'], [justBlack, c('Barely Blue', '#c3d6e4', 'blue')], { ...fifth, camera: 'square-single', lenses: '1', jack: 'yes', back: 'plastic', size: 's', width: 's' }),
  d('pixel-4a-5g', '4a (5G)', 2020, ['G025E', 'G025H', 'G025I', 'G6QU3'], [justBlack, clearlyWhite], { ...fifth, jack: 'yes', back: 'plastic', size: 'm' }),
  d('pixel-5', '5', 2020, ['GD1YQ', 'GTT9Q', 'G5NZ6'], [justBlack, c('Sorta Sage', '#b9c4b6', 'green', 'gray')], { ...fifth, jack: 'no', size: 's', width: 's' }),
  d('pixel-5a', '5a', 2021, ['G1F8F', 'G4S1M'], [c('Mostly Black', '#30332f', 'black', 'green')], { ...fifth, jack: 'yes', size: 'l' }),
  d('pixel-6', '6', 2021, ['G9S9B', 'GB7N6', 'GR1YH'], [c('Stormy Black', '#55575a', 'black', 'gray'), c('Kinda Coral', '#f0a493', 'pink', 'orange'), c('Sorta Seafoam', '#cfdcd2', 'green', 'white')], { ...sixth, lenses: '2', back: 'glass', size: 'l' }),
  d('pixel-6-pro', '6 Pro', 2021, ['G8V0U', 'GF5KQ', 'GLU0G'], [c('Stormy Black', '#55575a', 'black', 'gray'), c('Cloudy White', '#dfe0de', 'white', 'silver'), c('Sorta Sunny', '#f3dba9', 'gold', 'yellow')], { ...sixth, lenses: '3', back: 'glass', size: 'xl', width: 'l', curved: 'yes' }),
  d('pixel-6a', '6a', 2022, ['GB62Z', 'GX7AS', 'G1AZG', 'GB17L'], [c('Charcoal', '#47494b', 'black', 'gray'), c('Chalk', '#eceeed', 'white'), c('Sage', '#c3cdbd', 'green')], { ...sixth, lenses: '2', back: 'plastic', size: 'm', width: 's' }),
  d('pixel-7', '7', 2022, ['GVU6C', 'GQML3', 'G03Z5'], [obsidian, snow, c('Lemongrass', '#e5e6c0', 'yellow', 'green')], { ...visor, finish: 'glossy', back: 'glass', size: ['l', 'm'], width: 's' }, TIP_7_8),
  d('pixel-7-pro', '7 Pro', 2022, ['GP4BC', 'GE2AE', 'GFE4J'], [obsidian, snow, hazel], { ...visor, lenses: '3', opening: 'no', finish: 'glossy', back: 'glass', size: 'xl', width: 'l', curved: 'yes' }),
  d('pixel-7a', '7a', 2023, ['GWKK3', 'GHL1X', 'G82U8', 'G0DZQ'], [c('Charcoal', '#3d3f42', 'black', 'gray'), snow, c('Sea', '#b9d6e6', 'blue'), c('Coral', '#ff7f5c', 'orange', 'red')], { ...visor, finish: 'glossy', back: 'plastic', size: 'm', width: 's' }),
  d('pixel-fold', 'Fold', 2023, ['G9FPL'], [obsidian, porcelain], { ...fold, camera: 'pill', size: 's', width: 'l' }),
  d('pixel-8', '8', 2023, ['GKWS6', 'G9BQD', 'GZPFO', 'GPJ41'], [obsidian, c('Hazel', '#8b918b', 'gray', 'green'), c('Rose', '#efcfc6', 'pink'), mint], { ...visor, finish: 'glossy', back: 'glass', size: 'm', width: 's' }, TIP_7_8),
  d('pixel-8-pro', '8 Pro', 2023, ['G1MNW', 'GC3VE'], [obsidian, porcelain, bay, mint], { ...visor, lenses: '3', finish: 'matte', back: 'glass', size: 'xl', width: 'l', temp: 'yes' }),
  d('pixel-8a', '8a', 2024, ['GKV4X', 'G6GPR', 'G8HHN', 'G576D'], [obsidian, porcelain, bay, c('Aloe', '#b5e3b5', 'green')], { ...visor, finish: 'matte', back: 'plastic', size: 'm', width: 's' }),
  d('pixel-9', '9', 2024, ['G2YBB', 'GUR25', 'G1B60'], [obsidian, porcelain, c('Wintergreen', '#c2dfcd', 'green'), c('Peony', '#f0718f', 'pink', 'red')], { ...island, lenses: '2', bar: 'part', finish: 'glossy', temp: 'no', sim: 'bottom', size: 'm', width: 's' }, TIP_9_10),
  d('pixel-9-pro', '9 Pro', 2024, ['GEC77', 'GR83Y', 'GWVK6'], gen9Pro, { ...island, lenses: '3', bar: 'part', finish: 'matte', temp: 'yes', sim: 'bottom', size: 'm', width: 's' }, TIP_9_10),
  d('pixel-9-pro-xl', '9 Pro XL', 2024, ['GGX8B', 'GZC4K', 'GQ57S'], gen9Pro, { ...island, lenses: '3', bar: 'part', finish: 'matte', temp: 'yes', sim: 'bottom', size: 'xl', width: 'l' }, TIP_9_10),
  d('pixel-9-pro-fold', '9 Pro Fold', 2024, ['GGH2X', 'GC15S'], [obsidian, porcelain], { ...fold, camera: 'block', flash: 'beside', size: ['l', 'm'], width: 'l' }, TIP_FOLD),
  d('pixel-9a', '9a', 2025, ['GXQ96', 'GTF7P', 'G3Y12'], [obsidian, porcelain, c('Iris', '#a9aee0', 'purple', 'blue'), c('Peony', '#f2788f', 'pink', 'red')], { ...flush, size: 'm', width: 's' }, TIP_A),
  d('pixel-10', '10', 2025, ['GLBW0', 'GK2MP', 'GL066'], [obsidian, c('Frost', '#c9d0ea', 'blue', 'purple'), c('Lemongrass', '#dfe58f', 'yellow', 'green'), c('Indigo', '#5468b8', 'blue')], { ...island, lenses: '3', bar: 'part', finish: 'glossy', temp: 'no', sim: ['top', 'none'], size: 'm', width: 's' }, TIP_9_10),
  d('pixel-10-pro', '10 Pro', 2025, ['G4QUR', 'GEHN3', 'GN4F5'], gen10Pro, { ...island, lenses: '3', bar: 'part', finish: 'matte', temp: 'yes', sim: ['top', 'none'], size: 'm', width: 's' }, TIP_9_10),
  d('pixel-10-pro-xl', '10 Pro XL', 2025, ['GUL82', 'G45RY', 'GYPW4'], gen10Pro, { ...island, lenses: '3', bar: 'part', finish: 'matte', temp: 'yes', sim: ['top', 'none'], size: 'xl', width: 'l' }, TIP_9_10),
  d('pixel-10-pro-fold', '10 Pro Fold', 2025, ['GU0NP', 'GM66V'], [c('Moonstone', '#7f8896', 'gray', 'blue'), c('Jade', '#dde3c6', 'green', 'white')], { ...fold, camera: 'block', flash: 'beside', size: ['l', 'm'], width: 'l' }, TIP_FOLD),
  d('pixel-10a', '10a', 2026, ['GE1GQ', 'G4H7L', 'GV0BP'], [obsidian, c('Fog', '#dbe1dd', 'white', 'gray'), c('Lavender', '#a3a8e0', 'purple', 'blue'), c('Berry', '#e8505f', 'red', 'pink')], { ...flush, size: 'm', width: 's' }, TIP_A),
  d('pixel-11', '11', 2026, ['GPQQ7', 'GUJ0N'], [obsidian, c('Frost', '#ccd3e4', 'blue', 'silver'), c('Pistachio', '#c3cf9a', 'green'), c('Hibiscus', '#e2447f', 'pink', 'red')], { ...island, lenses: '3', bar: 'full', finish: 'glossy', temp: 'no', size: 'm', width: 's' }, TIP_11),
  d('pixel-11-pro', '11 Pro', 2026, ['G7SWN', 'GM45K'], gen11Pro, { ...island, lenses: '3', bar: 'full', finish: 'matte', temp: 'no', sim: 'top', size: 'm', width: 's' }, TIP_11),
  d('pixel-11-pro-xl', '11 Pro XL', 2026, ['GBC0H', 'G4HCD'], gen11Pro, { ...island, lenses: '3', bar: 'full', finish: 'matte', temp: 'no', sim: 'top', size: 'xl', width: 'l' }, TIP_11),
  d('pixel-11-pro-fold', '11 Pro Fold', 2026, ['GZDQ6'], [obsidian, c('Olive', '#70735a', 'green', 'gray')], { ...fold, camera: 'block', flash: 'inside', size: ['l', 'm'], width: 'l' }),
]

export const pixelCatalog: Catalog = {
  id: 'pixel',
  label: 'Pixel',
  hint: 'Handy',
  plural: 'Pixel-Handys',
  colorHelp: 'Gemeint ist die Farbe der Rückseite, ohne Hülle.',
  numberHelp: 'Sie steht in den Einstellungen unter „Über das Telefon“ und auf der Verpackung.',
  devices: pixels,
  questions: pixelQuestions,
}
