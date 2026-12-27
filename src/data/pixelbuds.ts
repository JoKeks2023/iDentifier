import type { Catalog, ColorFamily, DeviceColor } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]

const white = c('Clearly White', '#f4f4f2', 'white')
const charcoal = c('Charcoal', '#3a3b3e', 'black', 'gray')
const porcelain = c('Porcelain', '#efe9df', 'white', 'gold')
const hazel = c('Hazel', '#5d625c', 'gray', 'green')
const TIP_2020_A = 'Bei den Pixel Buds von 2020 ist das Case innen immer schwarz, bei den A-Series passt es innen zur Farbe der Ohrhörer. Die A-Series lassen sich nicht kabellos laden.'
const TIP_PRO2_2A = 'Bei den Pixel Buds Pro 2 ist nur die Außenseite farbig, der Rest ist mattschwarz. Die Pixel Buds 2a sind ganz in ihrer Farbe.'

export const pixelBudsCatalog: Catalog = {
  id: 'pixelbuds',
  label: 'Pixel Buds',
  plural: 'Pixel-Buds-Modelle',
  isPlural: true,
  colorHelp: 'Gemeint ist die Außenseite der Ohrhörer mit dem „G“, nicht das Case.',
  numberHelp: 'Sie steht auf der Verpackung und in der Pixel-Buds-App unter „Weitere Einstellungen“ > „Sicherheit, Garantie und rechtliche Hinweise“. Sie hat fünf Zeichen und beginnt mit „G“.',
  questions: [
    {
      id: 'cord',
      text: 'Sind die beiden Ohrhörer mit einer Schnur verbunden?',
      topic: 'Schnur',
      ease: 0.8,
      error: 0.01,
      options: [
        { value: 'yes', label: 'Ja', hint: 'Eine Stoffschnur im Nacken' },
        { value: 'no', label: 'Nein', hint: 'Beide sind einzeln' },
      ],
    },
    {
      id: 'wing',
      text: 'Womit halten die Ohrhörer im Ohr?',
      topic: 'Halt',
      help: 'Schau, ob oben am Ohrhörer etwas absteht.',
      ease: 1,
      options: [
        { value: 'arc', label: 'Dünner Bogen', hint: 'Steht weit ab und ist biegsam' },
        { value: 'nub', label: 'Kleiner Höcker', hint: 'Kurz und fest, sitzt oben auf' },
        { value: 'none', label: 'Nichts steht ab', hint: 'Rund und glatt, höchstens mit Silikonaufsatz' },
      ],
    },
    {
      id: 'body',
      text: 'Welche Farbe hat die Innenseite der Ohrhörer?',
      topic: 'Innenseite',
      help: 'Der Teil, der im Ohr sitzt, ohne den Silikonaufsatz.',
      ease: 0.95,
      options: [
        { value: 'black', label: 'Mattschwarz', hint: 'Nur außen farbig' },
        { value: 'color', label: 'Wie die Außenseite' },
      ],
    },
    {
      id: 'inside',
      text: 'Welche Farbe hat das Case innen?',
      topic: 'Case innen',
      ease: 0.95,
      options: [
        { value: 'black', label: 'Schwarz' },
        { value: 'color', label: 'Weiß oder farbig', hint: 'Passend zu den Ohrhörern' },
      ],
    },
    {
      id: 'speaker',
      text: 'Hat das Ladecase unten einen kleinen Lautsprecher?',
      topic: 'Case klingelt',
      help: 'Ein paar kleine Löcher beim Ladeanschluss. Das Case klingelt dann, wenn man es über „Mein Gerät finden“ sucht.',
      ease: 0.8,
      options: yesNo,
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
    { id: 'pixel-buds-2017', name: 'Pixel Buds (2017)', year: 2017, modelNumbers: ['G015B'], colors: [c('Just Black', '#2a2b2d', 'black'), white, c('Kinda Blue', '#6f8fae', 'blue')], traits: { cord: 'yes', wing: 'none', speaker: 'no', wireless: 'no', anc: 'no' } },
    { id: 'pixel-buds-2020', name: 'Pixel Buds (2020)', year: 2020, modelNumbers: ['G1007', 'G1008'], caseNumbers: ['G1013'], colors: [white, c('Almost Black', '#2f3033', 'black'), c('Quite Mint', '#bfe0cf', 'green'), c('Oh So Orange', '#ee7b55', 'orange', 'red')], traits: { cord: 'no', wing: 'arc', inside: 'black', speaker: 'no', wireless: 'yes', anc: 'no' }, tip: TIP_2020_A },
    { id: 'pixel-buds-a', name: 'Pixel Buds A-Series', year: 2021, modelNumbers: ['GPQY2', 'G7YPJ'], caseNumbers: ['G7T9J'], colors: [white, c('Dark Olive', '#5b6253', 'green', 'gray'), charcoal, c('Sea', '#c3dce6', 'blue')], traits: { cord: 'no', wing: 'arc', inside: 'color', speaker: 'no', wireless: 'no', anc: 'no' }, tip: TIP_2020_A },
    { id: 'pixel-buds-pro', name: 'Pixel Buds Pro', year: 2022, modelNumbers: ['GA34L', 'GQGM1', 'GPX4H'], colors: [charcoal, c('Fog', '#ccd6dc', 'blue', 'gray', 'white'), c('Coral', '#ef6f61', 'red', 'orange', 'pink'), c('Lemongrass', '#e4e2a6', 'yellow', 'green'), c('Bay', '#a5c8ea', 'blue'), porcelain], traits: { cord: 'no', wing: 'none', body: 'black', speaker: 'no', wireless: 'yes', anc: 'yes' }, tip: 'Die Pixel Buds Pro 2 sind deutlich kleiner und haben oben einen kleinen Höcker, der sich im Ohr festdreht.' },
    { id: 'pixel-buds-pro-2', name: 'Pixel Buds Pro 2', year: 2024, modelNumbers: ['GD3B4', 'GW8XE'], caseNumbers: ['G0DNE'], colors: [porcelain, hazel, c('Peony', '#ef7f9f', 'pink'), c('Wintergreen', '#bfe3cb', 'green'), c('Moonstone', '#6f7c8f', 'blue', 'gray'), c('Olive', '#737a5f', 'green', 'gray')], traits: { cord: 'no', wing: 'nub', body: 'black', speaker: 'yes', wireless: 'yes', anc: 'yes' }, tip: TIP_PRO2_2A },
    { id: 'pixel-buds-2a', name: 'Pixel Buds 2a', year: 2025, modelNumbers: ['G3UGY', 'G76LT'], caseNumbers: ['GNN2Z'], colors: [hazel, c('Iris', '#7f93d6', 'blue', 'purple'), c('Fog', '#d5dade', 'gray', 'white'), c('Berry', '#d8506e', 'red', 'pink')], traits: { cord: 'no', wing: 'nub', body: 'color', speaker: 'no', wireless: 'no', anc: 'yes' }, tip: TIP_PRO2_2A },
  ],
}
