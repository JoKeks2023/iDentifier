import type { Catalog, ColorFamily, Device, DeviceColor } from './types'
import { watchQuestions } from './watch-questions'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })

type Traits = Device['traits']

// Merkmale, die sich ganze Baureihen teilen
const early: Traits = { front: 'square', crown: 'plain', back: 'glossy', size: ['38', '42'], aod: 'no' }
const rounded: Traits = { front: 'round', crown: ['plain', 'red-ring'], back: 'glossy', border: 'wide' }
const metalBack: Traits = { front: 'round', crown: 'plain', back: 'metal', border: 'thin', size: ['42', '46'], aod: 'yes' }
const ultra: Traits = { front: 'ultra', crown: 'orange-ring', back: 'glossy', size: '49', aod: 'yes' }

// Material und Farbe gehören zusammen: Edelstahl glänzt, Aluminium ist fast immer matt.
const named = (material: string, x: DeviceColor, traits?: Record<string, string>): DeviceColor => ({ ...x, name: `${x.name} (${material})`, traits, rare: material !== 'Aluminium' })
const alu = (...xs: DeviceColor[]) => xs.map((x) => named('Aluminium', x, { finish: 'matte' }))
const brushed = (...xs: DeviceColor[]) => xs.map((x) => named('Titan', x, { finish: 'matte' }))
const polished = (...xs: DeviceColor[]) => xs.map((x) => named('Titan', x, { finish: 'shiny' }))
const shiny = (material: string, ...xs: DeviceColor[]) => xs.map((x) => named(material, x, { finish: 'shiny' }))
const steel = (...xs: DeviceColor[]) => shiny('Edelstahl', ...xs)
const ceramic = (...xs: DeviceColor[]) => shiny('Keramik', ...xs)
/** Diese Ausführungen gab es nur mit Mobilfunk, erkennbar am roten Punkt oder Ring auf der Digital Crown. */
const cellular = (crown: string, xs: DeviceColor[]) => xs.map((x) => ({ ...x, traits: { ...x.traits, crown } }))

const spaceGray = c('Space Grau', '#6b6c71', 'gray', 'black')
const silver = c('Silber', '#dedfe2', 'silver')
const gold = c('Gold', '#e3cda8', 'gold')
const goldPink = c('Gold', '#ecd0bf', 'gold', 'pink')
const goldSteel = c('Gold', '#e2c39a', 'gold')
const roseGold = c('Roségold', '#e8c2b6', 'pink', 'gold')
const spaceBlack = c('Space Schwarz', '#2a2a2c', 'black')
const graphite = c('Graphit', '#56555a', 'gray', 'black')
const midnight = c('Mitternacht', '#272d37', 'black', 'blue')
const starlight = c('Polarstern', '#ece5d9', 'gold', 'silver', 'white')
const white = c('Weiß', '#f6f6f4', 'white')
const natural = c('Natur', '#bdb6ab', 'silver', 'gray', 'gold')
const slate = c('Schiefer', '#4a4a4d', 'gray', 'black')
const blackTitan = c('Schwarz', '#303032', 'black')
const jetBlack = named('Aluminium', c('Diamantschwarz', '#17171a', 'black'), { finish: 'shiny' })
const RED = c('(PRODUCT)RED', '#a8192b', 'red')

const ENGRAVING = 'Lies die winzige Schrift auf der Rückseite, dort steht meist die Serie.'
const TIP_EARLY = `Die ersten Modelle sehen fast gleich aus. ${ENGRAVING}`
const TIP_3 = `Nur die Series 3 mit Mobilfunk hat den roten Punkt auf dem Drehrad. Ohne ihn hilft die Rückseite: ${ENGRAVING}`
const TIP_4_5 = `Series 4, 5, 6 und die erste SE haben dasselbe Gehäuse. ${ENGRAVING}`
const TIP_7_9 = `Series 7, 8 und 9 haben dasselbe Gehäuse. Grün und Blau gibt es in Aluminium nur bei der 7, Rosé nur bei der 9. ${ENGRAVING}`
const TIP_10_11 = `Series 10 und 11 sind fast baugleich. Space Grau gibt es nur bei der 11. ${ENGRAVING}`
const TIP_ULTRA = 'Alle Ultra-Modelle haben dasselbe Gehäuse, Schwarz gibt es erst ab der Ultra 2. Ultra 3 und 4 haben einen etwas schmaleren Displayrand. Sicher ist nur die Modellnummer.'

export const watches: Device[] = [
  { id: 'watch-1gen', name: 'Apple Watch (1. Generation)', year: 2015, modelNumbers: ['A1553', 'A1554'], colors: [...alu(spaceGray, silver, gold, roseGold), ...steel(silver, spaceBlack), ...shiny('18 Karat', gold, roseGold)], traits: { ...early, series: 'none' }, tip: TIP_EARLY },
  { id: 'watch-1', name: 'Apple Watch Series 1', year: 2016, modelNumbers: ['A1802', 'A1803'], colors: alu(spaceGray, silver, gold, roseGold), traits: { ...early, series: '1' }, tip: TIP_EARLY },
  { id: 'watch-2', name: 'Apple Watch Series 2', year: 2016, modelNumbers: ['A1757', 'A1758', 'A1816', 'A1817'], colors: [...alu(spaceGray, silver, gold, roseGold), ...steel(silver, spaceBlack), ...ceramic(white)], traits: { ...early, series: '2' }, tip: TIP_EARLY },
  { id: 'watch-3', name: 'Apple Watch Series 3', year: 2017, modelNumbers: ['A1858', 'A1859', 'A1860', 'A1861', 'A1889', 'A1890', 'A1891', 'A1892'], colors: [...alu(spaceGray, silver, goldPink), ...cellular('red-dot', [...steel(silver, spaceBlack), ...ceramic(white, c('Grau', '#6b6c70', 'gray'))])], traits: { ...early, crown: ['plain', 'red-dot'], series: '3' }, tip: TIP_3 },
  { id: 'watch-4', name: 'Apple Watch Series 4', year: 2018, modelNumbers: ['A1975', 'A1976', 'A1977', 'A1978', 'A2007', 'A2008'], colors: [...alu(spaceGray, silver, goldPink), ...cellular('red-ring', steel(silver, spaceBlack, goldSteel))], traits: { ...rounded, size: ['40', '44'], aod: 'no', series: '4' }, tip: TIP_4_5 },
  { id: 'watch-5', name: 'Apple Watch Series 5', year: 2019, modelNumbers: ['A2092', 'A2093', 'A2094', 'A2095', 'A2156', 'A2157'], colors: [...alu(spaceGray, silver, goldPink), ...cellular('red-ring', [...steel(silver, spaceBlack, goldSteel), ...brushed(natural, spaceBlack), ...ceramic(white)])], traits: { ...rounded, size: ['40', '44'], aod: 'yes', series: '5' }, tip: TIP_4_5 },
  { id: 'watch-se-1', name: 'Apple Watch SE (1. Generation)', year: 2020, modelNumbers: ['A2351', 'A2352', 'A2353', 'A2354', 'A2355', 'A2356'], colors: alu(spaceGray, silver, goldPink), traits: { ...rounded, size: ['40', '44'], aod: 'no', series: 'se' }, tip: TIP_4_5 },
  { id: 'watch-6', name: 'Apple Watch Series 6', year: 2020, modelNumbers: ['A2291', 'A2292', 'A2293', 'A2294', 'A2375', 'A2376'], colors: [...alu(spaceGray, silver, goldPink, c('Blau', '#2f4a68', 'blue'), RED), ...cellular('red-ring', [...steel(silver, graphite, goldSteel, spaceBlack), ...brushed(natural, spaceBlack)])], traits: { ...rounded, size: ['40', '44'], aod: 'yes', series: '6' }, tip: TIP_4_5 },
  { id: 'watch-7', name: 'Apple Watch Series 7', year: 2021, modelNumbers: ['A2473', 'A2474', 'A2475', 'A2476', 'A2477', 'A2478'], colors: [...alu(midnight, starlight, c('Grün', '#3f4a3c', 'green'), c('Blau', '#2d5a78', 'blue'), RED), ...cellular('red-ring', [...steel(silver, graphite, goldSteel, spaceBlack), ...brushed(natural, spaceBlack)])], traits: { ...rounded, border: 'thin', size: ['41', '45'], aod: 'yes', series: '7' }, tip: TIP_7_9 },
  { id: 'watch-8', name: 'Apple Watch Series 8', year: 2022, modelNumbers: ['A2770', 'A2771', 'A2772', 'A2773', 'A2774', 'A2775', 'A2857', 'A2858'], colors: [...alu(midnight, starlight, silver, RED), ...cellular('red-ring', steel(silver, graphite, goldSteel, spaceBlack))], traits: { ...rounded, border: 'thin', size: ['41', '45'], aod: 'yes', series: '8' }, tip: TIP_7_9 },
  { id: 'watch-se-2', name: 'Apple Watch SE (2. Generation)', year: 2022, modelNumbers: ['A2722', 'A2723', 'A2724', 'A2725', 'A2726', 'A2727', 'A2855', 'A2856'], colors: alu(midnight, starlight, silver), traits: { ...rounded, back: 'nylon', size: ['40', '44'], aod: 'no', series: 'se' } },
  { id: 'watch-ultra-1', name: 'Apple Watch Ultra (1. Generation)', year: 2022, modelNumbers: ['A2622', 'A2684', 'A2859'], colors: brushed(natural), traits: { ...ultra }, tip: TIP_ULTRA },
  { id: 'watch-9', name: 'Apple Watch Series 9', year: 2023, modelNumbers: ['A2978', 'A2980', 'A2982', 'A2983', 'A2984', 'A2985'], colors: [...alu(midnight, starlight, silver, c('Rosé', '#f2cfcc', 'pink'), RED), ...cellular('red-ring', steel(silver, graphite, goldSteel, spaceBlack))], traits: { ...rounded, border: 'thin', size: ['41', '45'], aod: 'yes', series: '9' }, tip: TIP_7_9 },
  { id: 'watch-ultra-2', name: 'Apple Watch Ultra 2', year: 2023, modelNumbers: ['A2986', 'A2987'], colors: brushed(natural, blackTitan), traits: { ...ultra }, tip: TIP_ULTRA },
  { id: 'watch-10', name: 'Apple Watch Series 10', year: 2024, modelNumbers: ['A2997', 'A2998', 'A2999', 'A3000', 'A3001', 'A3002', 'A3003', 'A3206'], colors: [jetBlack, ...alu(roseGold, silver), ...polished(natural, slate, goldSteel, silver)], traits: { ...metalBack, series: '10' }, tip: TIP_10_11 },
  { id: 'watch-se-3', name: 'Apple Watch SE 3', year: 2025, modelNumbers: ['A3324', 'A3325', 'A3326', 'A3327', 'A3328', 'A3329', 'A3391', 'A3392'], colors: alu(midnight, starlight), traits: { ...rounded, crown: 'plain', back: 'metal', size: ['40', '44'], aod: 'yes', series: 'se' } },
  { id: 'watch-11', name: 'Apple Watch Series 11', year: 2025, modelNumbers: ['A3331', 'A3333', 'A3335', 'A3337', 'A3450', 'A3451', 'A3452', 'A3453'], colors: [jetBlack, ...alu(spaceGray, roseGold, silver), ...polished(natural, slate, goldSteel, silver)], traits: { ...metalBack, series: '11' }, tip: TIP_10_11 },
  { id: 'watch-ultra-3', name: 'Apple Watch Ultra 3', year: 2025, modelNumbers: ['A3281', 'A3282'], colors: brushed(natural, blackTitan), traits: { ...ultra }, tip: TIP_ULTRA },
  { id: 'watch-12', name: 'Apple Watch Series 12', year: 2026, modelNumbers: ['A3581', 'A3582', 'A3583', 'A3584', 'A3585', 'A3586', 'A3587', 'A3588'], colors: [...alu(spaceGray, c('Lichtgold', '#e6d5bb', 'gold')), named('Aluminium', c('Schwarz', '#232326', 'black')), ...alu(c('Dunkelbronze', '#6a5344', 'orange', 'gold', 'gray')), ...[natural, c('Brillantgold', '#dfc08c', 'gold'), silver].map((x) => named('Titan', x)), ...ceramic(c('Perlweiß', '#f4f2ec', 'white'), c('Nachtblau', '#27324a', 'blue', 'black')).map((x) => ({ ...x, traits: { ...x.traits, back: 'glossy' } }))], traits: { ...metalBack, series: '12' } },
  { id: 'watch-ultra-4', name: 'Apple Watch Ultra 4', year: 2026, modelNumbers: ['A3579', 'A3580'], colors: brushed(natural, blackTitan), traits: { ...ultra }, tip: TIP_ULTRA },
]

export const watchCatalog: Catalog = {
  id: 'watch',
  label: 'Apple Watch',
  plural: 'Apple Watches',
  article: 'eine',
  colorHelp: 'Es zählt das Gehäuse, nicht das Armband.',
  numberHelp: 'Du findest sie in der Watch-App auf dem iPhone: Allgemein > Info, dann auf „Modellnummer“ tippen, bis ein „A“ davorsteht.',
  devices: watches,
  questions: watchQuestions,
}
