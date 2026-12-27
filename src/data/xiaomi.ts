import type { Catalog, ColorFamily, Device, DeviceColor } from './types'
import { xiaomiQuestions } from './xiaomi-questions'

type Traits = Device['traits']

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
/** Rückseite, wenn sie sich bei diesem Modell nach der Farbe richtet */
const finish = (value: 'glossy' | 'matte' | 'leather' | 'clear', x: DeviceColor): DeviceColor => ({ ...x, traits: { ...x.traits, finish: value } })
const leather = (x: DeviceColor) => finish('leather', x)

// Merkmale, die sich ganze Baureihen teilen
/** Auf älteren Handys steht das Zeichen „mi“, später der volle Name. Wo der Wechsel nicht belegt ist, gilt beides. */
const name = ['mi', 'xiaomi']
const base: Traits = { leica: 'no', androidone: 'no', mini: 'no', port: 'usbc' }
const androidOne: Traits = { ...base, brand: name, androidone: 'yes', edge: 'flat' }
const mi8: Traits = { ...base, brand: name, front: 'notch', lenses: '2', edge: 'flat' }
const mi9: Traits = { ...base, brand: 'mi', front: 'drop', camera: 'strip', lenses: '3', sensor: 'display', jack: 'no', infrared: 'yes', edge: 'flat', back: 'glass', material: 'metal', finish: 'glossy' }
const popUp: Traits = { ...base, front: 'full', popup: 'pop', sensor: 'display', jack: 'top', edge: 'flat', back: 'glass', material: 'metal' }
const note10: Traits = { ...base, brand: name, front: 'drop', camera: 'strip', sensor: 'display', jack: 'bottom', infrared: 'yes', edge: 'curved', back: 'glass', material: 'metal', size: 's' }
const mi10: Traits = { ...base, brand: name, front: 'hole-left', camera: 'strip', lenses: '4', sensor: 'display', jack: 'no', infrared: 'yes', edge: 'curved', back: 'glass', material: 'metal', size: 'm' }
const mi10t: Traits = { ...base, brand: name, front: 'hole-left', camera: 'rect', lenses: '3', sensor: 'side', jack: 'no', infrared: 'yes', edge: 'flat', back: 'glass', material: 'metal', size: 'l' }
const mi11: Traits = { ...base, brand: 'xiaomi', front: 'hole-left', lenses: '3', sensor: 'display', jack: 'no', infrared: 'yes', edge: 'curved', material: 'metal', size: 'l' }
const lite11: Traits = { ...base, brand: 'xiaomi', front: 'hole-left', camera: 'rect', lenses: '3', sensor: 'side', jack: 'no', infrared: 'yes', edge: 'flat', back: 'glass', size: 'm' }
const hole: Traits = { ...base, brand: 'xiaomi', front: 'hole', selfie: 'one', camera: 'rect', lenses: '3', jack: 'no' }
const t11: Traits = { ...hole, sensor: 'side', infrared: 'yes', edge: 'flat', back: 'glass', size: 'l' }
const x12: Traits = { ...hole, sensor: 'display', edge: 'curved', back: 'glass', material: 'metal', finish: 'matte' }
const t12: Traits = { ...hole, sensor: 'display', infrared: 'yes', edge: 'flat', back: 'glass', material: 'plastic', size: ['m', 'l'] }
const leica: Traits = { ...hole, leica: 'yes', sensor: 'display', edge: 'flat', material: 'metal' }
const small: Traits = { ...leica, frame: 'flat', size: 'xs' }
const ultra: Traits = { ...leica, camera: 'circle', lenses: '4' }
const t13: Traits = { ...leica, infrared: 'yes', material: 'plastic', size: 'm' }
const mix: Traits = { ...base, brand: ['mix', 'xiaomi'], front: 'full', sensor: 'back', jack: 'no', edge: 'flat', material: 'metal', finish: 'glossy' }
const poco: Traits = { ...base, brand: 'poco', edge: 'flat' }
const pocoHole: Traits = { ...poco, front: 'hole', selfie: 'one' }
const pocoF: Traits = { ...pocoHole, lenses: '3', jack: 'no' }
const pocoX: Traits = { ...pocoHole, lenses: '3', jack: 'top', back: 'plastic', material: 'plastic' }
const pocoM: Traits = { ...poco, camera: 'across', lenses: '3', sensor: 'side', back: 'plastic', material: 'plastic' }
const x3: Traits = { ...pocoHole, camera: ['middle', 'circle'], lenses: '4', sensor: 'side', jack: 'bottom', infrared: 'yes', back: 'plastic', material: 'plastic', size: 'l' }

const black = c('Black', '#25262a', 'black')
const white = c('White', '#f1f1ef', 'white')
const blue = c('Blue', '#5b86b8', 'blue')
const gray = c('Gray', '#7d8086', 'gray')
const green = c('Green', '#7fa08c', 'green')
const silver = c('Silver', '#c3c7cc', 'silver', 'gray')
const purple = c('Purple', '#b3a3cc', 'purple')
const cosmicBlack = c('Cosmic Black', '#222428', 'black')
const lunarSilver = c('Lunar Silver', '#c6cad0', 'silver', 'gray')
const mint = c('Mint Green', '#bfe0d2', 'green')
const bubblegum = c('Bubblegum Blue', '#a9cfe6', 'blue')
const peach = c('Peach Pink', '#f3c3b8', 'pink', 'orange')
const pocoYellow = c('Poco Yellow', '#f5c92c', 'yellow')
const powerBlack = c('Power Black', '#33353a', 'black', 'gray')
const coolBlue = c('Cool Blue', '#3f7dc4', 'blue')

const NUMBER = 'Sicher ist die Modellnummer in den Einstellungen unter „Über das Telefon“.'
const TIP_A2 = 'Mi A1 und Mi A2 sind aus Metall. Das Mi A1 hat eine Kopfhörerbuchse und drei Zeichen unter dem Display, das Mi A2 nicht.'
const TIP_8 = 'Beim Mi 8 sitzt der Fingerabdrucksensor hinten, beim Mi 8 Pro im Display.'
const TIP_9 = 'Mi 9 und Mi 9 SE sehen gleich aus. Das Mi 9 ist 15,8 cm hoch, das Mi 9 SE einen Zentimeter kürzer.'
const TIP_9T = `Mi 9T und Mi 9T Pro sehen gleich aus. ${NUMBER}`
const TIP_N10 = `Mi Note 10 und Mi Note 10 Pro sehen gleich aus. ${NUMBER} Das Mi Note 10 Lite hat eine Linse weniger.`
const TIP_10 = `Mi 10 und Mi 10 Pro haben dieselbe Form, aber andere Farben. ${NUMBER}`
const TIP_10T = `Mi 10T und Mi 10T Pro sehen fast gleich aus. ${NUMBER}`
const TIP_11L = `Die Handys der Reihe 11 Lite haben alle dieselbe Form. ${NUMBER}`
const TIP_11T = `11T und 11T Pro sehen gleich aus. ${NUMBER}`
const TIP_12 = `Xiaomi 12 und 12X sehen gleich aus. ${NUMBER}`
const TIP_12T = `12T und 12T Pro sehen fast gleich aus. ${NUMBER}`
const TIP_13T = `13T und 13T Pro sehen gleich aus. ${NUMBER}`
const TIP_14 = 'Beim Xiaomi 13 teilen feine Linien das Kamerafeld, beim Xiaomi 14 nicht.'
const TIP_14T = 'Das 14T hat einen Rahmen aus Kunststoff, das 14T Pro einen aus Metall.'
const TIP_15T = 'Beim 15T sitzt der Blitz im Kamerafeld unten rechts, beim 15T Pro rechts daneben.'
const TIP_17T = 'Das 17T ist 15,8 cm hoch und hat einen Rahmen aus Kunststoff. Das 17T Pro ist einen halben Zentimeter höher und hat einen Rahmen aus Metall.'
const TIP_MIX3 = `Mi Mix 3 und Mi Mix 3 5G sehen gleich aus. ${NUMBER}`
const TIP_X3 = `Poco X3 NFC und X3 Pro sehen gleich aus, hatten aber andere Farben. ${NUMBER}`
/** Für Handys, die es unter anderem Namen auch von Redmi gab */
const twin = (redmi: string) => `Technisch fast gleich ist das ${redmi}. Hinten steht aber „Redmi“ statt „POCO“.`

const d = (id: string, title: string, year: number, modelNumbers: string[], colors: DeviceColor[], traits: Traits, tip?: string): Device => ({ id, name: title, year, modelNumbers, colors, traits, tip })

const colorsA2 = [c('Black', '#232428', 'black'), c('Gold', '#d9bd92', 'gold'), c('Blue', '#5f7fa8', 'blue')]
const colors9 = [c('Piano Black', '#26282d', 'black', 'gray'), c('Ocean Blue', '#3a63c4', 'blue', 'purple'), c('Lavender Violet', '#c9b3e0', 'purple', 'pink')]
const colors9T = [c('Carbon Black', '#24262b', 'black'), c('Flame Red', '#a5202c', 'red', 'black'), c('Glacier Blue', '#2f63b5', 'blue', 'purple')]
const colorsN10 = [c('Midnight Black', '#1f2126', 'black'), c('Glacier White', '#eef2f3', 'white')]
const colors11T = [c('Meteorite Gray', '#5c6066', 'gray', 'black'), c('Moonlight White', '#eceff2', 'white'), c('Celestial Blue', '#8fb4dc', 'blue')]
const colors12 = [c('Gray', '#5d6167', 'gray', 'black'), c('Blue', '#a5bdd6', 'blue'), c('Purple', '#c8b5d3', 'purple', 'pink')]
const colors13T = [black, c('Meadow Green', '#a9c7a8', 'green'), leather(c('Alpine Blue', '#6f93b9', 'blue'))]
const colorsM4 = [pocoYellow, powerBlack, coolBlue]

const mi: Device[] = [
  d('mi-a1', 'Mi A1', 2017, ['MDG2', 'MDI2'], [c('Black', '#232428', 'black'), c('Gold', '#d9bd92', 'gold'), c('Rose Gold', '#e6bfb4', 'pink', 'gold')], { ...androidOne, front: 'keys', camera: 'pair', lenses: '2', sensor: 'back', jack: 'bottom', infrared: 'yes', back: 'metal', material: 'metal', finish: 'matte', size: 's' }, TIP_A2),
  d('mi-a2', 'Mi A2', 2018, ['M1804D2SG', 'M1804D2SI'], [...colorsA2, c('Rose Gold', '#e6bfb4', 'pink', 'gold'), c('Red', '#c42b35', 'red')], { ...androidOne, front: 'plain', camera: 'strip', lenses: '2', sensor: 'back', jack: 'no', infrared: 'yes', back: 'metal', material: 'metal', finish: 'matte', size: 's' }, TIP_A2),
  d('mi-a2-lite', 'Mi A2 Lite', 2018, ['M1805D1SG'], colorsA2, { ...androidOne, front: 'notch', camera: 'strip', lenses: '2', sensor: 'back', jack: ['top', 'bottom'], infrared: 'yes', port: 'micro', back: 'metal', finish: 'matte', size: 'xs' }),
  d('mi-a3', 'Mi A3', 2019, ['M1906F9SH'], [c('Not Just Blue', '#3d6fd0', 'blue', 'purple'), c('More Than White', '#eef0f4', 'white'), c('Kind Of Grey', '#5a5e66', 'gray', 'black')], { ...androidOne, front: 'drop', camera: 'strip', lenses: '3', sensor: 'display', jack: 'top', infrared: 'yes', back: 'glass', material: 'plastic', finish: 'glossy', size: 'xs' }),
  d('mi-8', 'Mi 8', 2018, ['M1803E1A'], [c('Black', '#222328', 'black'), white, c('Blue', '#4b6fb0', 'blue')], { ...mi8, camera: 'strip', sensor: 'back', jack: 'no', back: 'glass', material: 'metal', size: ['xs', 's'] }, TIP_8),
  d('mi-8-pro', 'Mi 8 Pro', 2018, ['M1807E8A'], [finish('clear', c('Transparent Titanium', '#54585f', 'black', 'gray')), c('Meteorite Black', '#26272b', 'black'), c('Twilight Gold', '#d79a7d', 'gold', 'orange', 'pink')], { ...mi8, camera: 'strip', sensor: 'display', jack: 'no', material: 'metal', size: ['xs', 's'] }, TIP_8),
  d('mi-8-lite', 'Mi 8 Lite', 2018, ['M1808D2TG'], [c('Midnight Black', '#1f2126', 'black'), c('Aurora Blue', '#3f62c0', 'blue', 'purple'), c('Twilight Gold', '#dba37f', 'gold', 'pink')], { ...mi8, camera: 'pair', sensor: 'back', jack: 'no', back: 'glass', finish: 'glossy', size: 's' }),
  d('mi-9', 'Mi 9', 2019, ['M1902F1G'], colors9, { ...mi9, size: 's' }, TIP_9),
  d('mi-9-se', 'Mi 9 SE', 2019, ['M1903F2G'], colors9, { ...mi9, size: 'xs' }, TIP_9),
  d('mi-9-lite', 'Mi 9 Lite', 2019, ['M1904F3BG'], [c('Onyx Grey', '#5a5d64', 'gray', 'black'), c('Aurora Blue', '#3a62c9', 'blue', 'purple'), c('Pearl White', '#eef0f4', 'white')], { ...mi9, brand: 'xiaomi', jack: 'top', size: 's' }, 'Der Schriftzug „XIAOMI“ hinten kann leuchten.'),
  d('mi-9t', 'Mi 9T', 2019, ['M1903F10G'], colors9T, { ...popUp, brand: name, camera: 'center', lenses: '3', finish: 'glossy', size: 's' }, TIP_9T),
  d('mi-9t-pro', 'Mi 9T Pro', 2019, ['M1903F11G'], colors9T, { ...popUp, brand: name, camera: 'center', lenses: '3', finish: 'glossy', size: 's' }, TIP_9T),
  d('mi-note-10', 'Mi Note 10', 2019, ['M1910F4G'], [...colorsN10, c('Aurora Green', '#2f7f6d', 'green')], { ...note10, lenses: '5' }, TIP_N10),
  d('mi-note-10-pro', 'Mi Note 10 Pro', 2019, ['M1910F4S'], [...colorsN10, c('Aurora Green', '#2f7f6d', 'green')], { ...note10, lenses: '5' }, TIP_N10),
  d('mi-note-10-lite', 'Mi Note 10 Lite', 2020, ['M2002F4LG'], [...colorsN10, c('Nebula Purple', '#7a5fb5', 'purple')], { ...note10, lenses: '4' }, TIP_N10),
  d('mi-10', 'Mi 10', 2020, ['M2001J2G'], [c('Ice Blue', '#5fb0c4', 'blue', 'green'), c('Peach Gold', '#ecb59d', 'pink', 'gold', 'orange'), c('Titanium Silver', '#8e9197', 'gray', 'silver')], mi10, TIP_10),
  d('mi-10-pro', 'Mi 10 Pro', 2020, ['M2001J1G'], [c('Pearl White', '#eceef0', 'white'), c('Starry Blue', '#34507a', 'blue')], mi10, TIP_10),
  d('mi-10-lite', 'Mi 10 Lite 5G', 2020, ['M2002J9G'], [c('Aurora Blue', '#3f79c9', 'blue'), c('Cosmic Gray', '#5b5e64', 'gray'), c('Dream White', '#eef1f4', 'white')], { ...base, brand: name, front: 'drop', camera: 'rect', lenses: '4', jack: 'top', infrared: 'yes', edge: 'flat', size: 'l' }),
  d('mi-10t', 'Mi 10T', 2020, ['M2007J3SY'], [cosmicBlack, lunarSilver], mi10t, TIP_10T),
  d('mi-10t-pro', 'Mi 10T Pro', 2020, ['M2007J3SG'], [cosmicBlack, lunarSilver, c('Aurora Blue', '#7fa9d6', 'blue')], mi10t, TIP_10T),
  d('mi-10t-lite', 'Mi 10T Lite', 2020, ['M2007J17G'], [c('Pearl Gray', '#7e8187', 'gray'), c('Atlantic Blue', '#3f6fae', 'blue'), c('Rose Gold Beach', '#e9bfae', 'pink', 'gold')], { ...base, brand: name, front: 'hole', selfie: 'one', camera: ['circle', 'middle'], lenses: '4', sensor: 'side', jack: 'bottom', infrared: 'yes', edge: 'flat', back: 'glass', material: 'plastic', size: 'l' }),
]

const xiaomi: Device[] = [
  d('mi-11', 'Mi 11', 2021, ['M2011K2G'], [c('Black', '#4d5056', 'black', 'gray'), white, c('Blue', '#7fa9d8', 'blue'), leather(c('Smoky Purple', '#a596b8', 'purple')), leather(c('Honey Beige', '#c0a27c', 'gold'))], { ...mi11, camera: 'rect', back: ['glass', 'plastic'], finish: 'matte' }),
  d('mi-11-ultra', 'Mi 11 Ultra', 2021, ['M2102K1G'], [c('Ceramic Black', '#1d1e21', 'black'), c('Ceramic White', '#f2f2f0', 'white')], { ...mi11, camera: 'across', mini: 'yes', finish: 'glossy' }),
  d('mi-11i', 'Mi 11i', 2021, ['M2012K11G'], [cosmicBlack, c('Frosty White', '#eef1f4', 'white'), c('Celestial Silver', '#b9c4d4', 'silver', 'blue')], { ...hole, camera: ['rect', 'strip'], sensor: 'side', infrared: 'yes', edge: 'flat', back: 'glass', size: 'l' }, `Fast gleich ist das Poco F3. Dort steht hinten „POCO“. ${NUMBER}`),
  d('mi-11-lite', 'Mi 11 Lite', 2021, ['M2101K9AG'], [finish('glossy', c('Boba Black', '#2b2d32', 'black')), finish('matte', bubblegum), finish('matte', peach)], lite11, TIP_11L),
  d('mi-11-lite-5g', 'Mi 11 Lite 5G', 2021, ['M2101K9G'], [c('Truffle Black', '#2e3035', 'black'), mint, c('Citrus Yellow', '#f3dd7e', 'yellow')], { ...lite11, finish: 'matte' }, TIP_11L),
  d('11-lite-5g-ne', '11 Lite 5G NE', 2021, ['2109119DG'], [c('Truffle Black', '#2e3035', 'black'), bubblegum, peach, mint, c('Snowflake White', '#f0f2f4', 'white')], lite11, TIP_11L),
  d('11t', '11T', 2021, ['21081111RG'], colors11T, t11, TIP_11T),
  d('11t-pro', '11T Pro', 2021, ['2107113SG'], colors11T, t11, TIP_11T),
  d('12', '12', 2021, ['2201123G'], colors12, { ...x12, size: 'xs' }, TIP_12),
  d('12x', '12X', 2021, ['2112123AG'], colors12, { ...x12, size: 'xs' }, TIP_12),
  d('12-pro', '12 Pro', 2021, ['2201122G'], colors12, { ...x12, size: 'l' }),
  d('12-lite', '12 Lite', 2022, ['2203129G'], [black, c('Lite Green', '#cfe5cf', 'green'), c('Lite Pink', '#f0ccd2', 'pink')], { ...hole, sensor: 'display', edge: 'flat', frame: 'flat', back: 'glass', material: 'plastic', size: 's' }),
  d('12t', '12T', 2022, ['22071212AG'], [black, silver, blue], t12, TIP_12T),
  d('12t-pro', '12T Pro', 2022, ['22081212UG'], [black, silver, blue], t12, TIP_12T),
  d('13', '13', 2022, ['2211133G'], [black, white, c('Flora Green', '#b9cbb3', 'green'), leather(c('Mountain Blue', '#a9c3dc', 'blue'))], small, TIP_14),
  d('13-pro', '13 Pro', 2022, ['2210132G'], [c('Ceramic Black', '#1f2023', 'black'), c('Ceramic White', '#f2f2f0', 'white'), c('Ceramic Flora Green', '#9fb59b', 'green'), leather(c('Mountain Blue', '#a9c3dc', 'blue'))], { ...leica, edge: 'curved', size: ['m', 'l'] }),
  d('13-lite', '13 Lite', 2023, ['2210129SG'], [black, c('Lite Blue', '#b8d3ea', 'blue'), c('Lite Pink', '#efc9cf', 'pink')], { ...hole, selfie: 'two', sensor: 'display', edge: 'curved', size: 's' }),
  d('13-ultra', '13 Ultra', 2023, ['2304FPN6DG'], [black, c('Olive Green', '#5a6350', 'green'), white], { ...ultra, finish: 'leather', edge: 'curved', size: ['m', 'l'] }),
  d('13t', '13T', 2023, ['2306EPN60G'], colors13T, { ...t13, leica: ['yes', 'no'] }, TIP_13T),
  d('13t-pro', '13T Pro', 2023, ['23078PND5G'], colors13T, { ...t13, leica: ['yes', 'no'] }, TIP_13T),
  d('14', '14', 2023, ['23127PN0CG'], [black, white, c('Jade Green', '#7f9a86', 'green')], { ...small, back: 'glass', finish: 'glossy' }, TIP_14),
  d('14-ultra', '14 Ultra', 2024, ['24030PN60G'], [black, white], { ...ultra, finish: 'leather', edge: 'curved', size: 'm' }),
  d('14t', '14T', 2024, ['2406APNFAG'], [c('Titan Black', '#2e3034', 'black'), c('Titan Gray', '#8f9196', 'gray'), c('Titan Blue', '#6f8197', 'blue', 'gray'), leather(c('Lemon Green', '#cdd99a', 'green', 'yellow'))], t13, TIP_14T),
  d('14t-pro', '14T Pro', 2024, ['2407FPN8EG'], [c('Titan Black', '#2e3034', 'black'), c('Titan Gray', '#8f9196', 'gray'), c('Titan Blue', '#6f8197', 'blue', 'gray')], { ...t13, material: 'metal', back: 'glass' }, TIP_14T),
  d('15', '15', 2024, ['24129PN74G'], [black, white, c('Green', '#a9bfa9', 'green'), c('Liquid Silver', '#c9ccd1', 'silver', 'gray')], small),
  d('15-ultra', '15 Ultra', 2025, ['25010PN30G'], [black, white, c('Silver Chrome', '#c4c6c9', 'silver', 'black')], { ...ultra, size: 'm' }, 'Bei der Farbe Silver Chrome ist der obere Teil silbern und der Rest schwarz.'),
  d('15t', '15T', 2025, ['25069PTEBG'], [black, gray, c('Rose Gold', '#dcb9ad', 'pink', 'gold')], { ...leica, infrared: 'no', material: 'plastic', size: ['m', 'l'] }, TIP_15T),
  d('15t-pro', '15T Pro', 2025, ['2506BPN68G'], [black, gray, c('Mocha Gold', '#b89c84', 'gold')], { ...leica, infrared: 'no', size: 'm' }, TIP_15T),
  d('17', '17', 2025, ['25113PN0EG'], [black, c('Venture Green', '#5f7a68', 'green'), c('Alpine Pink', '#e8c5c8', 'pink'), c('Ice Blue', '#bcd2e2', 'blue')], { ...small, back: 'glass' }),
  d('17-ultra', '17 Ultra', 2025, ['25128PNA1G', '2512BPNDAG'], [black, white, c('Starlit Green', '#4d6b58', 'green')], { ...ultra, lenses: '3', size: ['m', 'l'] }),
  d('17t', '17T', 2026, ['2602DPT53G'], [c('Violet', '#b5a6cf', 'purple'), c('Blue', '#7fa3cc', 'blue'), c('Opal White', '#f0f0ec', 'white'), black], { ...leica, material: 'plastic', size: 's' }, TIP_17T),
  d('17t-pro', '17T Pro', 2026, ['2602EPTC0G'], [c('Deep Blue', '#34507e', 'blue'), c('Deep Violet', '#5b4a78', 'purple'), black], { ...leica, back: 'glass', size: 'm' }, TIP_17T),
].map((x) => (x.name.startsWith('Mi ') ? x : { ...x, name: `Xiaomi ${x.name}` }))

const mixes: Device[] = [
  d('mi-mix-2', 'Mi Mix 2', 2017, [], [c('Black', '#1c1d20', 'black'), white], { ...mix, popup: 'below', camera: 'center', lenses: '1', size: 'xs' }, 'Beim Mi Mix 2 sitzt hinten eine Linse in der Mitte, beim Mi Mix 2S sind es zwei links.'),
  d('mi-mix-2s', 'Mi Mix 2S', 2018, ['M1803D5XA'], [c('Black', '#1c1d20', 'black'), white], { ...mix, popup: 'below', camera: 'strip', lenses: '2', size: 'xs' }),
  d('mi-mix-3', 'Mi Mix 3', 2018, ['M1810E5A'], [c('Onyx Black', '#1c1d20', 'black'), c('Sapphire Blue', '#23407e', 'blue'), c('Jade Green', '#4f8a76', 'green')], { ...mix, popup: 'slide', lenses: '2', size: 's' }, TIP_MIX3),
  d('mi-mix-3-5g', 'Mi Mix 3 5G', 2019, ['M1810E5GG'], [c('Onyx Black', '#1c1d20', 'black'), c('Sapphire Blue', '#23407e', 'blue')], { ...mix, popup: 'slide', lenses: '2', size: 's' }, TIP_MIX3),
  d('mix-flip', 'Xiaomi Mix Flip', 2024, ['2405CPX3DG'], [black, purple], { ...base, leica: 'yes', front: 'flip', lenses: '2', jack: 'no', size: 'xl' }),
]

const pocos: Device[] = [
  d('pocophone-f1', 'Pocophone F1', 2018, ['M1805E10A'], [c('Graphite Black', '#2d2f34', 'black', 'gray'), c('Steel Blue', '#33507c', 'blue'), c('Rosso Red', '#a92a35', 'red'), c('Armored Edition', '#2a2b2e', 'black')], { ...poco, front: 'notch', camera: 'center', lenses: '2', sensor: 'back', back: 'plastic', size: 's' }),
  d('poco-f2-pro', 'Poco F2 Pro', 2020, ['M2004J11G'], [c('Neon Blue', '#4f7fc7', 'blue'), c('Phantom White', '#eff0f2', 'white'), c('Electric Purple', '#7a5bb5', 'purple'), c('Cyber Gray', '#6a6d73', 'gray')], { ...popUp, brand: 'poco', camera: 'circle', lenses: '4', infrared: 'yes', finish: 'matte', size: 'l' }),
  d('poco-f3', 'Poco F3', 2021, ['M2012K11AG'], [c('Arctic White', '#eef1f4', 'white'), c('Night Black', '#26282c', 'black'), c('Deep Ocean Blue', '#2c4f86', 'blue'), c('Moonlight Silver', '#bfc6d0', 'silver', 'gray')], { ...pocoF, camera: ['rect', 'strip'], sensor: 'side', infrared: 'yes', back: 'glass', size: 'l' }),
  d('poco-f4', 'Poco F4', 2022, ['22021211RG'], [c('Moonlight Silver', '#bfc6d0', 'silver', 'gray'), c('Night Black', '#26282c', 'black'), c('Nebula Green', '#5f9c86', 'green')], { ...pocoF, camera: 'rect', fiveg: 'yes', sensor: 'side', infrared: 'yes', finish: 'glossy', size: ['m', 'l'] }),
  d('poco-f4-gt', 'Poco F4 GT', 2022, ['21121210G'], [c('Stealth Black', '#2b2d31', 'black'), c('Knight Silver', '#b4b8be', 'silver', 'gray'), c('Cyber Yellow', '#eed231', 'yellow')], { ...pocoF, camera: 'rect', sensor: 'side', back: 'glass', material: 'metal', finish: 'matte', size: 'm' }, 'Der Blitz hat die Form eines Blitzes. Rechts am Rand klappen zwei Tasten für Spiele heraus.'),
  d('poco-f5', 'Poco F5', 2023, ['23049PCD8G'], [c('Carbon Black', '#2c2e33', 'black'), c('Electric Blue', '#5b9ddb', 'blue'), c('Snowstorm White', '#eff1f4', 'white')], { ...pocoF, camera: 'loose', sensor: 'side', jack: ['top', 'bottom'], back: 'plastic', material: 'plastic', size: 'm' }),
  d('poco-f5-pro', 'Poco F5 Pro', 2023, ['23013PC75G'], [black, white], { ...pocoF, camera: 'rect', back: 'glass', size: ['m', 'l'] }),
  d('poco-f6', 'Poco F6', 2024, ['24069PC21G'], [c('Titanium', '#a7a39c', 'gray', 'silver', 'gold'), black, green], { ...pocoF, camera: 'loose', lenses: '2', back: 'plastic', material: 'plastic', size: 'm' }),
  d('poco-f6-pro', 'Poco F6 Pro', 2024, ['23113RKC6G'], [black, white], { ...pocoF, camera: 'across', megapixel: '50', back: 'glass', material: 'metal', finish: 'matte', size: 'm' }, 'Das Glas hinten ist marmoriert.'),
  d('poco-f7', 'Poco F7', 2025, ['25053PC47G'], [black, white, c('Cyber Silver', '#a9adb3', 'silver', 'gray')], { ...pocoF, camera: 'strip', lenses: '2', back: 'glass', material: 'metal', size: ['m', 'l'] }),
  d('poco-f7-pro', 'Poco F7 Pro', 2025, ['24117RK2CG'], [black, blue, silver], { ...pocoF, camera: 'corner', lenses: ['2', '3'], sensor: 'display', size: 'm' }, 'Poco F7 Pro und F7 Ultra haben dieselbe Kameraform. Das Ultra hat eine Linse mehr.'),
  d('poco-f7-ultra', 'Poco F7 Ultra', 2025, ['24122RKC7G'], [black, c('Yellow', '#f0c93a', 'yellow')], { ...pocoF, camera: 'corner', sensor: 'display', size: 'm' }, 'Poco F7 Pro und F7 Ultra haben dieselbe Kameraform. Das Ultra hat eine Linse mehr.'),
  d('poco-f8-pro', 'Poco F8 Pro', 2025, ['2510DPC44G'], [c('Titanium Silver', '#b9bcc0', 'silver', 'gray'), blue, black], { ...pocoF, camera: ['across', 'rect'], back: 'glass', material: 'metal', frame: 'flat', finish: 'matte', size: 's' }),
  d('poco-f8-ultra', 'Poco F8 Ultra', 2025, ['25102PCBEG'], [c('Denim Blue', '#5b7596', 'blue'), black], { ...pocoF, camera: 'across', size: 'l' }, 'Rechts neben den Linsen sitzt ein runder Lautsprecher mit dem Namen Bose.'),
  d('poco-f9-pro', 'Poco F9 Pro', 2026, ['2607APCA5G'], [black, white, c('Aurora Green', '#7fb09c', 'green')], { ...pocoF, camera: 'rect', finish: 'matte', size: 's' }),
  d('poco-f9-ultra', 'Poco F9 Ultra', 2026, ['26077PC53G'], [black, c('Dark Cherry', '#5a2430', 'red')], { ...pocoF, camera: 'across', size: 'l' }, 'Rechts neben den Linsen sitzt ein runder Lautsprecher mit weißem Lichtring.'),
  d('poco-x3-nfc', 'Poco X3 NFC', 2020, ['M2007J20CG'], [c('Cobalt Blue', '#2f68b0', 'blue'), c('Shadow Gray', '#585b61', 'gray', 'black')], x3, TIP_X3),
  d('poco-x3-pro', 'Poco X3 Pro', 2021, ['M2102J20SG'], [c('Phantom Black', '#292b30', 'black'), c('Frost Blue', '#7fa8cf', 'blue'), c('Metal Bronze', '#b08d72', 'gold', 'orange')], x3, TIP_X3),
  d('poco-x4-pro', 'Poco X4 Pro 5G', 2022, ['2201116PG'], [pocoYellow, c('Laser Black', '#2b2d33', 'black'), c('Laser Blue', '#3f7fd0', 'blue')], { ...pocoHole, camera: 'across', lenses: '3', sensor: 'side', jack: ['top', 'bottom'], back: 'glass', size: 'l' }, twin('Redmi Note 11 Pro 5G')),
  d('poco-x4-gt', 'Poco X4 GT', 2022, ['22041216G'], [black, blue, silver], { ...pocoX, camera: 'rect', size: 'l' }),
  d('poco-x5', 'Poco X5 5G', 2023, ['22111317PG'], [blue, black, green], { ...pocoX, camera: 'across', sensor: 'side', infrared: 'yes', size: ['l', 'xl'] }, twin('Redmi Note 12 5G')),
  d('poco-x5-pro', 'Poco X5 Pro 5G', 2023, ['22101320G'], [c('Horizon Blue', '#5d93cf', 'blue'), c('Astral Black', '#2a2c31', 'black'), pocoYellow], { ...pocoX, camera: 'across', sensor: 'side', infrared: 'yes', size: ['m', 'l'] }),
  d('poco-x6', 'Poco X6 5G', 2024, ['23122PCD1G'], [black, white, blue], { ...pocoX, sensor: 'display', infrared: 'yes', megapixel: '64', finish: 'glossy', size: 'm' }, twin('Redmi Note 13 Pro 5G')),
  d('poco-x6-pro', 'Poco X6 Pro 5G', 2024, ['2311DRK48G'], [black, leather(pocoYellow), gray], { ...pocoX, camera: 'across', sensor: 'display', jack: 'no', finish: 'glossy', size: 'm' }),
  d('poco-x7', 'Poco X7 5G', 2025, ['24095PCADG'], [black, green, silver], { ...pocoF, camera: 'middle', edge: 'curved', size: 'm' }, 'Das Poco X7 hat ein gebogenes Display, das Poco X7 Pro ein flaches.'),
  d('poco-x7-pro', 'Poco X7 Pro 5G', 2025, ['2412DPC0AG'], [black, pocoYellow, green], { ...pocoF, camera: 'strip', lenses: '2', size: 'm' }, 'Das Poco X7 hat ein gebogenes Display, das Poco X7 Pro ein flaches.'),
  d('poco-x8-pro', 'Poco X8 Pro 5G', 2026, ['2604DPC0AG'], [black, mint, white, c('Yellow', '#f0c93a', 'yellow')], { ...pocoF, camera: 'strip', lenses: '2' }, 'Das X8 Pro hat ein Display mit 6,6 Zoll, das X8 Pro Max eins mit 6,8 Zoll.'),
  d('poco-x8-pro-max', 'Poco X8 Pro Max 5G', 2026, ['2602BPC18G'], [black, white, blue], { ...pocoF, camera: 'strip', lenses: '2', material: 'metal', size: ['m', 'l'] }, 'Das X8 Pro hat ein Display mit 6,6 Zoll, das X8 Pro Max eins mit 6,8 Zoll.'),
  d('poco-m3', 'Poco M3', 2020, ['M2010J19CG'], colorsM4, { ...pocoM, front: 'drop', finish: 'leather', size: 'm' }, twin('Redmi 9T')),
  d('poco-m3-pro', 'Poco M3 Pro 5G', 2021, ['M2103K19PG'], colorsM4, { ...pocoM, front: 'hole', selfie: 'one', camera: ['strip', 'rect'], jack: 'top', infrared: 'yes', finish: 'glossy', size: 'm' }, twin('Redmi Note 10 5G')),
  d('poco-m4-pro-5g', 'Poco M4 Pro 5G', 2021, ['21091116AG'], colorsM4, { ...pocoM, front: 'hole', selfie: 'one', lenses: '2', jack: 'bottom', size: 'l' }, 'Das Poco M4 Pro 5G hat zwei Linsen, das Poco M4 Pro drei.'),
  d('poco-m4-pro', 'Poco M4 Pro', 2022, ['2201117PG'], colorsM4, { ...pocoM, front: 'hole', selfie: 'one', jack: 'bottom', infrared: 'yes', size: ['s', 'm'] }, 'Das Poco M4 Pro 5G hat zwei Linsen, das Poco M4 Pro drei.'),
  d('poco-m4-5g', 'Poco M4 5G', 2022, ['22041219PG'], colorsM4, { ...pocoM, front: 'drop', lenses: '2' }),
  d('poco-m5', 'Poco M5', 2022, ['22071219CG'], [powerBlack, c('Icy Blue', '#a9d2cb', 'green', 'blue'), pocoYellow], { ...pocoM, front: 'drop', jack: 'top', infrared: 'yes', finish: 'leather', size: 'l' }),
  d('poco-m5s', 'Poco M5s', 2022, ['2207117GCG'], [gray, white, blue, c('Yellow', '#f0c93a', 'yellow')], { ...pocoM, front: 'hole', selfie: 'one', camera: 'rect', lenses: '4', finish: 'matte', size: 'm' }, twin('Redmi Note 10S')),
  d('poco-m6-pro', 'Poco M6 Pro', 2024, ['2312FPCA6G'], [black, blue, purple], { ...pocoHole, camera: 'loose', lenses: '3', sensor: 'display', jack: 'top', back: 'plastic', material: 'plastic', frame: 'flat', size: 'm' }),
  d('poco-m6', 'Poco M6', 2024, ['2404APC5FG'], [black, silver, purple], { ...pocoHole, camera: 'loose', lenses: '2', jack: ['top', 'bottom'], back: 'glass', material: 'plastic', size: 'xl' }, twin('Redmi 13')),
  d('poco-m7-pro', 'Poco M7 Pro 5G', 2024, ['2409FPCC4G'], [c('Olive Twilight', '#6f7a5f', 'green'), c('Lavender Frost', '#c4b8d8', 'purple'), c('Lunar Dust', '#b9bcc0', 'silver', 'gray')], { ...pocoHole, camera: 'rect', lenses: '2', sensor: 'display', jack: 'top', size: 'm' }, 'Fast gleich ist das Redmi Note 14 5G. Es hat drei Linsen, das Poco M7 Pro zwei.'),
  d('poco-m8', 'Poco M8 5G', 2026, ['25118PC98G'], [black, green, silver], { ...pocoHole, camera: 'middle', edge: 'curved' }, twin('Redmi Note 15 5G')),
  d('poco-m8-pro', 'Poco M8 Pro 5G', 2026, ['2510EPC8BG'], [black, green, silver], { ...pocoHole, camera: 'middle', lenses: '2', infrared: 'no', back: 'plastic', size: 'l' }, twin('Redmi Note 15 Pro+')),
  d('poco-c40', 'Poco C40', 2022, ['220333QPG'], [powerBlack, c('Coral Green', '#6fc0a8', 'green'), pocoYellow], { ...poco, front: 'drop', camera: 'across', lenses: '2', sensor: 'back', jack: ['top', 'bottom'], back: 'plastic', finish: 'leather' }),
  d('poco-c65', 'Poco C65', 2023, ['2310FPCA4G'], [black, blue, purple], { ...poco, sensor: 'side', jack: 'top', back: 'plastic', material: 'plastic', size: 'xl' }, twin('Redmi 13C')),
  d('poco-c75', 'Poco C75', 2024, ['2410FPCC5G'], [black, green, c('Gold', '#d9c19a', 'gold')], { ...poco, camera: 'circle', lenses: '2', sensor: 'side', back: 'plastic', size: 'xl' }, twin('Redmi 14C')),
  d('poco-c85', 'Poco C85', 2025, ['25078PC3EG', '25078PC3EE'], [black, purple, green], { ...poco, sensor: 'side', jack: 'bottom', back: 'plastic', material: 'plastic', size: 'xl' }, twin('Redmi 15C')),
]

export const xiaomiCatalog: Catalog = {
  id: 'xiaomi',
  label: 'Xiaomi-Handy',
  hint: 'Xiaomi, Mi und Poco',
  plural: 'Xiaomi-Handys',
  colorHelp: 'Gemeint ist die Farbe der Rückseite, ohne Hülle.',
  numberHelp: 'Sie steht in den Einstellungen unter „Über das Telefon“, je nach Handy erst unter „Detaillierte Infos“. Auch auf der Schachtel steht sie.',
  // Die Redmi-Handys kommen als „...redmi“ aus xiaomi-redmi.ts dazu.
  devices: [...xiaomi, ...mi, ...mixes, ...pocos],
  questions: xiaomiQuestions,
}
