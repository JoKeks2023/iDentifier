import { airpodsQuestions } from './airpods-questions'
import type { Catalog, ColorFamily, Device, DeviceColor } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })

type Traits = Device['traits']

// Merkmale, die sich ganze Baureihen teilen
const classic: Traits = { type: 'open', print: 'long', stem: 'long', connector: 'lightning', speaker: 'no', button: 'yes', loop: 'no', anc: 'no', swipe: 'no' }
const short: Traits = { type: 'open', print: 'long', stem: 'short', connector: 'usbc', button: 'no', loop: 'no', light: 'front' }
const pro: Traits = { type: 'tips', speaker: 'yes', button: 'yes', loop: 'yes', light: 'front', anc: 'yes', swipe: 'yes' }
const max: Traits = { type: 'over', anc: 'yes' }

const white = [c('Weiß', '#fafaf9', 'white')]
const maxFirst = [c('Space Grau', '#55565b', 'gray', 'black'), c('Silber', '#e3e4e6', 'silver', 'white'), c('Sky Blau', '#a3bfd4', 'blue'), c('Pink', '#e98f8f', 'pink', 'red'), c('Grün', '#cfe0cd', 'green')]
const maxNew = [c('Mitternacht', '#2c333c', 'black', 'blue'), c('Polarstern', '#e8e1d5', 'silver', 'gold', 'white'), c('Blau', '#b4c6d6', 'blue'), c('Violett', '#cbc4d9', 'purple'), c('Orange', '#ee9068', 'orange', 'pink')]

const ENGRAVING = 'Sicher ist nur die Modellnummer unten am Stiel.'
const TIP_1_2 = `AirPods 1 und 2 sehen gleich aus. Das Case mit Lämpchen außen gab es erst mit der 2. Generation, es passt aber auch zur ersten. ${ENGRAVING}`
const TIP_4_5 = 'AirPods 4 und 5 sehen fast gleich aus. Achte auf die Rückseite des Ladecase: Bei den AirPods 5 steht dort nur „Apple • AirPods“, bei den AirPods 4 noch „Designed by Apple in California“.'
const TIP_PRO = 'Beim Case der AirPods Pro 3 fehlt die Taste auf der Rückseite. Die Pro 2 gab es mit Lightning und mit USB-C, das Case der Pro 1 hat weder Lautsprecherlöcher noch Öse.'
const TIP_MAX = 'AirPods Max mit USB-C und AirPods Max 2 sehen gleich aus, auch die Farben sind dieselben. Die Modellnummer steht hinter dem linken Ohrpolster.'

export const airpods: Device[] = [
  { id: 'airpods-1', name: 'AirPods (1. Generation)', year: 2016, modelNumbers: ['A1523', 'A1722'], caseNumbers: ['A1602', 'A1938'], colors: white, traits: { ...classic, light: 'inside' }, tip: TIP_1_2 },
  { id: 'airpods-2', name: 'AirPods (2. Generation)', year: 2019, modelNumbers: ['A2031', 'A2032'], caseNumbers: ['A1602', 'A1938'], colors: white, traits: { ...classic, light: ['inside', 'front'] }, tip: TIP_1_2 },
  { id: 'airpods-3', name: 'AirPods (3. Generation)', year: 2021, modelNumbers: ['A2564', 'A2565'], caseNumbers: ['A2566', 'A2897'], colors: white, traits: { ...short, connector: 'lightning', button: 'yes', speaker: 'no', anc: 'no', swipe: 'no' } },
  { id: 'airpods-4', name: 'AirPods 4', year: 2024, modelNumbers: ['A3050', 'A3053', 'A3054'], caseNumbers: ['A3058'], colors: white, traits: { ...short, speaker: 'no', anc: 'no', swipe: 'no' }, tip: TIP_4_5 },
  { id: 'airpods-4-anc', name: 'AirPods 4 (ANC)', year: 2024, modelNumbers: ['A3055', 'A3056', 'A3057'], caseNumbers: ['A3059'], colors: white, traits: { ...short, speaker: 'yes', anc: 'yes', swipe: 'no' }, tip: TIP_4_5 },
  { id: 'airpods-5', name: 'AirPods 5', year: 2026, modelNumbers: ['A3531', 'A3532', 'A3533'], caseNumbers: ['A3530'], colors: white, traits: { ...short, print: 'short', speaker: 'no', anc: 'yes', swipe: 'no' }, tip: TIP_4_5 },
  { id: 'airpods-5-wireless', name: 'AirPods 5 (kabelloses Ladecase)', year: 2026, modelNumbers: ['A3439', 'A3440', 'A3441'], caseNumbers: ['A3529'], colors: white, traits: { ...short, print: 'short', speaker: 'yes', anc: 'yes', swipe: 'yes' }, tip: TIP_4_5 },
  { id: 'airpods-pro-1', name: 'AirPods Pro (1. Generation)', year: 2019, modelNumbers: ['A2083', 'A2084'], caseNumbers: ['A2190'], colors: white, traits: { ...pro, print: 'long', connector: 'lightning', speaker: 'no', loop: 'no', swipe: 'no' }, tip: TIP_PRO },
  { id: 'airpods-pro-2-lightning', name: 'AirPods Pro 2 (Lightning)', year: 2022, modelNumbers: ['A2698', 'A2699', 'A2931'], caseNumbers: ['A2700'], colors: white, traits: { ...pro, print: 'long', connector: 'lightning' }, tip: TIP_PRO },
  { id: 'airpods-pro-2-usbc', name: 'AirPods Pro 2 (USB-C)', year: 2023, modelNumbers: ['A3047', 'A3048', 'A3049'], caseNumbers: ['A2968'], colors: white, traits: { ...pro, print: 'long', connector: 'usbc' }, tip: TIP_PRO },
  { id: 'airpods-pro-3', name: 'AirPods Pro 3', year: 2025, modelNumbers: ['A3063', 'A3064', 'A3065'], caseNumbers: ['A3122'], colors: white, traits: { ...pro, connector: 'usbc', button: 'no' }, tip: TIP_PRO },
  { id: 'airpods-max-1', name: 'AirPods Max (Lightning)', year: 2020, modelNumbers: ['A2096'], colors: maxFirst, traits: { ...max, connector: 'lightning' } },
  { id: 'airpods-max-usbc', name: 'AirPods Max (USB-C)', year: 2024, modelNumbers: ['A3184'], colors: maxNew, traits: { ...max, connector: 'usbc' }, tip: TIP_MAX },
  { id: 'airpods-max-2', name: 'AirPods Max 2', year: 2026, modelNumbers: ['A3454'], colors: maxNew, traits: { ...max, connector: 'usbc' }, tip: TIP_MAX },
]

export const airpodsCatalog: Catalog = {
  id: 'airpods',
  label: 'AirPods',
  plural: 'AirPods-Modelle',
  isPlural: true,
  colorHelp: 'Bei AirPods Max zählt die Farbe der Ohrmuscheln.',
  numberHelp: 'Sie steht winzig unten am Stiel jedes Ohrhörers, bei AirPods Max hinter dem linken Ohrpolster. Auch die Nummer im Deckel des Ladecase funktioniert.',
  devices: airpods,
  questions: airpodsQuestions,
}
