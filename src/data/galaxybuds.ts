import type { Catalog, ColorFamily, Device, DeviceColor } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
/** Das Case hat die Farbe der Ohrhörer. Nur zu weißen gehört also ein weißes. */
const matching = (...colors: DeviceColor[]) => colors.map((x) => ({ ...x, traits: { whiteCase: x.families[0] === 'white' ? 'yes' : 'no' } }))
const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]

type Traits = Device['traits']

// Merkmale, die sich ganze Baureihen teilen
const both = ['yes', 'no']
const first: Traits = { form: 'wing', case: 'long', lid: 'solid', wireless: 'yes', anc: 'no', whiteCase: both }
const round: Traits = { form: 'round', case: 'square', lid: 'solid', wireless: 'yes', anc: 'yes' }
const budget: Traits = { form: 'wing', case: 'square', lid: 'solid', mics: '2', wireless: 'no', anc: 'yes' }
const blade: Traits = { form: 'stem', stalk: 'angular', case: 'tall', lid: 'clear', anc: 'yes' }
const metal: Traits = { form: 'stem', stalk: 'metal', case: 'square', lid: 'clear', wireless: 'yes', anc: 'yes' }

const white = c('White', '#f3f3f1', 'white')
const black = c('Black', '#2a2b2e', 'black')
const graphite = c('Graphite', '#45464a', 'black', 'gray')

const TIP_FIRST = 'Galaxy Buds und Buds+ sehen fast gleich aus. Die Buds+ haben außen zwei Mikrofonlöcher je Ohrhörer, die ersten Buds nur eines. Rot, Rosa und Blau gibt es nur bei den Buds+, Gelb und schillerndes Silber nur bei den ersten.'
const TIP_BUDGET = 'Bei den Buds FE ist das Case außen immer weiß, auch wenn die Ohrhörer dunkel sind. Bei den schwarzen Buds Core ist es schwarz.'
const TIP_ROUND = 'Bei den Buds2 ist das Case außen immer glänzend weiß. Bei den Buds Pro und Buds2 Pro hat es die Farbe der Ohrhörer. Glänzen die Ohrhörer außen, sind es die Buds Pro, sind sie matt, die Buds2 Pro.'
const TIP_BLADE = 'Nur bei den Buds3 Pro leuchtet ein Streifen am Stiel. Die Buds3 haben keinen Silikonaufsatz, die Buds3 FE gibt es nur in Schwarz und Grau.'
const TIP_METAL = 'Die Buds4 Pro haben einen Silikonaufsatz, die Buds4 nicht.'

export const galaxyBudsCatalog: Catalog = {
  id: 'galaxybuds',
  label: 'Galaxy Buds',
  plural: 'Galaxy-Buds-Modelle',
  isPlural: true,
  colorHelp: 'Gemeint ist die Außenseite der Ohrhörer, nicht das Case.',
  numberHelp: 'Sie steht in kleiner Schrift am Case und auf der Verpackung. In der App „Galaxy Wearable“ findest du sie unter „Info zu den Ohrhörern“. Sie beginnt mit „SM-R“.',
  questions: [
    {
      id: 'form',
      text: 'Welche Form haben die Ohrhörer?',
      topic: 'Form',
      ease: 1,
      error: 0.03,
      options: [
        { value: 'wing', label: 'Rund mit Flügel', hint: 'Oben steht eine kleine Silikonspitze ab' },
        { value: 'round', label: 'Rund und glatt', hint: 'Nichts steht ab' },
        { value: 'bean', label: 'Wie eine Bohne', hint: 'Ohne Silikonaufsatz' },
        { value: 'stem', label: 'Mit Stiel', hint: 'Er zeigt nach unten' },
        { value: 'clip', label: 'Zum Anklemmen', hint: 'Ein Bügel greift um das Ohr' },
      ],
    },
    {
      id: 'stalk',
      text: 'Wie sieht der Stiel aus?',
      topic: 'Stiel',
      ease: 0.9,
      options: [
        { value: 'angular', label: 'Kantig', hint: 'Fast dreieckig, mit einer Kante in der Mitte' },
        { value: 'metal', label: 'Flach aus Metall', hint: 'Eine glatte, gebürstete Fläche' },
      ],
    },
    {
      id: 'tips',
      text: 'Haben die Ohrhörer einen Aufsatz aus Silikon?',
      topic: 'Silikonaufsatz',
      help: 'Der weiche Stöpsel, der im Ohr sitzt.',
      ease: 0.95,
      options: [
        { value: 'yes', label: 'Ja' },
        { value: 'no', label: 'Nein', hint: 'Nur glatter Kunststoff' },
      ],
    },
    {
      id: 'light',
      text: 'Leuchtet am Stiel ein Lichtstreifen?',
      topic: 'Lichtstreifen',
      help: 'Nimm die Ohrhörer aus dem Case und drück den Stiel kurz zusammen.',
      ease: 0.85,
      options: yesNo,
    },
    {
      id: 'case',
      text: 'Welche Form hat das Ladecase?',
      topic: 'Case',
      ease: 0.95,
      options: [
        { value: 'long', label: 'Länglich', hint: 'Wie eine Pille, 7 cm breit' },
        { value: 'square', label: 'Fast quadratisch', hint: 'Etwa 5 × 5 cm' },
        { value: 'tall', label: 'Rechteckig', hint: 'Etwa 6 × 5 cm und eher flach' },
      ],
    },
    {
      id: 'lid',
      text: 'Kann man durch den Deckel vom Case schauen?',
      topic: 'Case-Deckel',
      ease: 1,
      options: [
        { value: 'clear', label: 'Ja', hint: 'Er ist durchsichtig oder getönt' },
        { value: 'solid', label: 'Nein' },
      ],
    },
    {
      id: 'whiteCase',
      text: 'Ist das Case außen weiß?',
      topic: 'Case außen',
      ease: 1,
      options: yesNo,
    },
    {
      id: 'finish',
      text: 'Glänzen die Ohrhörer außen?',
      topic: 'Oberfläche',
      ease: 0.85,
      options: [
        { value: 'glossy', label: 'Ja, sie spiegeln' },
        { value: 'matte', label: 'Nein, sie sind matt' },
      ],
    },
    {
      id: 'mics',
      text: 'Wie viele Mikrofonlöcher siehst du außen an einem Ohrhörer?',
      topic: 'Mikrofonlöcher',
      help: 'Winzige Löcher am Rand der glänzenden Fläche. Halt sie gegen das Licht.',
      ease: 0.7,
      error: 0.08,
      options: [
        { value: '1', label: 'Eins' },
        { value: '2', label: 'Zwei' },
      ],
    },
    {
      id: 'wireless',
      text: 'Lässt sich das Case kabellos laden?',
      topic: 'Kabellos laden',
      help: 'Leg es auf eine Ladematte oder hinten auf ein passendes Handy. Leuchtet dann das Lämpchen?',
      ease: 0.65,
      options: yesNo,
    },
    {
      id: 'anc',
      text: 'Können sie Umgebungsgeräusche unterdrücken?',
      topic: 'Geräuschunterdrückung',
      help: 'Halte einen Ohrhörer beim Tragen länger gedrückt. Es wird dann deutlich leiser oder lauter um dich herum.',
      ease: 0.6,
      options: yesNo,
    },
  ],
  devices: [
    { id: 'buds-1', name: 'Galaxy Buds', year: 2019, modelNumbers: ['SM-R170'], colors: matching(white, black, c('Yellow', '#efe36b', 'yellow', 'green'), c('Aura Glow Silver', '#cfd2d8', 'silver')), traits: { ...first, tips: 'yes', finish: 'glossy', mics: '1' }, tip: TIP_FIRST },
    { id: 'buds-plus', name: 'Galaxy Buds+', year: 2020, modelNumbers: ['SM-R175'], colors: matching(white, c('Cosmic Black', '#2a2b2e', 'black'), c('Cloud Blue', '#b7d0e2', 'blue'), c('Aura Red', '#b8303a', 'red'), c('Cloud Pink', '#ecc3c6', 'pink'), c('Aura Blue', '#2c4a86', 'blue')), traits: { ...first, tips: 'yes', finish: 'glossy', mics: '2' }, tip: TIP_FIRST },
    { id: 'buds-live', name: 'Galaxy Buds Live', year: 2020, modelNumbers: ['SM-R180'], colors: matching(c('Mystic Bronze', '#c79a80', 'pink', 'gold', 'orange'), c('Mystic White', '#f1f1ef', 'white'), c('Mystic Black', '#242528', 'black'), c('Mystic Blue', '#34466b', 'blue'), c('Mystic Red', '#a42f3a', 'red')), traits: { form: 'bean', tips: 'no', case: 'square', lid: 'solid', wireless: 'yes', anc: 'yes', whiteCase: both }, tip: 'Oben auf dem Case stehen Samsung und AKG, und innen sind ein L und ein R eingeprägt. Das Case glänzt außen.' },
    { id: 'buds-pro', name: 'Galaxy Buds Pro', year: 2021, modelNumbers: ['SM-R190'], colors: matching(c('Phantom Black', '#2b2c2f', 'black'), c('Phantom Silver', '#c9cbcf', 'silver', 'gray'), c('Phantom Violet', '#b3a5c6', 'purple')), traits: { ...round, tips: 'yes', finish: 'glossy', whiteCase: 'no' }, tip: TIP_ROUND },
    { id: 'buds2', name: 'Galaxy Buds2', year: 2021, modelNumbers: ['SM-R177'], colors: [graphite, white, c('Lavender', '#cfc4de', 'purple'), c('Olive', '#7d8264', 'green'), c('Onyx', '#1f2022', 'black')], traits: { ...round, tips: 'yes', finish: 'glossy', whiteCase: 'yes' }, tip: TIP_ROUND },
    { id: 'buds2-pro', name: 'Galaxy Buds2 Pro', year: 2022, modelNumbers: ['SM-R510'], colors: matching(graphite, white, c('Bora Purple', '#b9add0', 'purple')), traits: { ...round, tips: 'yes', finish: 'matte', whiteCase: both }, tip: TIP_ROUND },
    { id: 'buds-fe', name: 'Galaxy Buds FE', year: 2023, modelNumbers: ['SM-R400'], colors: [graphite, white], traits: { ...budget, tips: 'yes', whiteCase: 'yes' }, tip: TIP_BUDGET },
    { id: 'buds3', name: 'Galaxy Buds3', year: 2024, modelNumbers: ['SM-R530'], colors: [c('Silver', '#b9bbbf', 'silver', 'gray'), white], traits: { ...blade, tips: 'no', light: 'no', wireless: 'yes' }, tip: TIP_BLADE },
    { id: 'buds3-pro', name: 'Galaxy Buds3 Pro', year: 2024, modelNumbers: ['SM-R630'], colors: [c('Silver', '#b9bbbf', 'silver', 'gray'), white], traits: { ...blade, tips: 'yes', light: 'yes', wireless: 'yes' }, tip: TIP_BLADE },
    { id: 'buds-core', name: 'Galaxy Buds Core', year: 2025, modelNumbers: ['SM-R410'], colors: matching(white, black), traits: { ...budget, tips: 'yes', whiteCase: both }, tip: TIP_BUDGET },
    { id: 'buds3-fe', name: 'Galaxy Buds3 FE', year: 2025, modelNumbers: ['SM-R420'], colors: [black, c('Gray', '#a3a5a9', 'gray', 'silver')], traits: { ...blade, tips: 'yes', light: 'no', wireless: 'no' }, tip: TIP_BLADE },
    { id: 'buds4', name: 'Galaxy Buds4', year: 2026, modelNumbers: ['SM-R540'], colors: [white, black], traits: { ...metal, tips: 'no' }, tip: TIP_METAL },
    { id: 'buds4-pro', name: 'Galaxy Buds4 Pro', year: 2026, modelNumbers: ['SM-R640'], colors: [white, black, { ...c('Pink Gold', '#e0b9ab', 'pink', 'gold'), rare: true }], traits: { ...metal, tips: 'yes' }, tip: TIP_METAL },
    { id: 'buds-on', name: 'Galaxy Buds On', year: 2026, modelNumbers: [], colors: [black], traits: { form: 'clip', tips: 'no', case: 'square' } },
  ],
}
