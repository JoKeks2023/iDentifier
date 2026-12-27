import type { Catalog, ColorFamily, Device, DeviceColor } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
type Traits = Device['traits']

const graphite = c('Graphite', '#4a4b4f', 'gray', 'black')
const gray = c('Gray', '#606266', 'gray', 'black')
const silver = c('Silver', '#d5d7da', 'silver', 'white')
const gold = c('Gold', '#e3cdb4', 'gold', 'pink')
const pinkGold = c('Pink Gold', '#e6c5ba', 'pink', 'gold')
const beige = c('Beige', '#e6dccb', 'gold', 'white')
const moonstone = c('Moonstone Gray', '#5b5d62', 'gray', 'black')
const platinum = c('Platinum Silver', '#d3d4d5', 'silver', 'white')
const mystic = [c('Mystic Black', '#2f3033', 'black', 'gray'), c('Mystic Silver', '#cfd1d4', 'silver', 'white'), c('Mystic Bronze', '#d3ab97', 'pink', 'gold', 'orange'), c('Mystic Navy', '#33415e', 'blue')]
const fan = [gray, silver, c('Mint', '#c5dccd', 'green'), c('Lavender', '#d2c8de', 'purple')]
const fan10 = [gray, silver, c('Blue', '#5d7892', 'blue', 'gray')]
const liteColors = [c('Oxford Gray', '#5a5c61', 'gray', 'black'), c('Angora Blue', '#a9c1d6', 'blue'), c('Chiffon Pink', '#ecc8c4', 'pink')]

// Merkmale, die sich ganze Baureihen teilen
const top: Traits = { jack: 'no', usb: 'c', notch: 'none', speakers: '4', flash: 'yes', pen: 'back' }
const field: Traits = { ...top, camera: 'field', frontCamera: 'long' }
const rings: Traits = { ...top, camera: 'rings', finger: 'screen' }
const ultra: Traits = { ...rings, notch: 'wide', frontCamera: 'long', size: 'xl', depth: 'thin' }
const fe: Traits = { jack: 'no', usb: 'c', notch: 'none', pen: 'back', speakers: '2', finger: 'button', depth: 'mid' }
const lite: Traits = { jack: 'yes', usb: 'c', frontCamera: 'short', notch: 'none', camera: 'single', flash: 'no', pen: 'side', finger: 'none', speakers: '2', size: 'm', width: '15', depth: 'thick' }
const basic: Traits = { jack: 'yes', usb: 'c', notch: 'none', camera: 'single', pen: 'none', depth: 'thick' }
const small: Traits = { ...basic, size: 's' }
const big: Traits = { ...basic, size: 'm', speakers: '4' }

const TIP_LITE = 'Das Galaxy Tab S6 Lite gab es 2020, 2022 und 2024 fast unverändert. Mint ist immer das von 2024, Blau nie. Sonst hilft nur die Modellnummer.'
const TIP_S7 = 'Tab S7 und S8 sehen fast gleich aus. Bronze und Navy gibt es nur beim S7, Pink Gold nur beim S8.'
const TIP_S7_PLUS = 'Tab S7+ und S8+ sehen fast gleich aus. Bronze und Navy gibt es nur beim S7+, Pink Gold nur beim S8+.'
const TIP_PLUS = 'Beim Tab S9+ heißen die Farben Graphite und Beige, beim S10+ Grau und Silber. Das S12+ hat nur noch eine Kamera.'
const TIP_ULTRA = 'Die Einkerbung verrät viel: Bis zum S10 Ultra ist sie breit und hat zwei Kameras, ab dem S11 Ultra ist sie klein.'
const TIP_FE = 'Tab S9 FE und S10 FE sehen fast gleich aus. Das S10 FE ist mit 6 mm etwas dünner. Mint und Lavendel gibt es nur beim S9 FE, Blau nur beim S10 FE.'
const TIP_SMALL = 'Tab A7 Lite, A9 und A11 sind fast gleich groß. Navy gibt es nur beim A9. Sicher ist die Modellnummer.'
const TIP_A9_PLUS = 'Tab A9+ und A11+ haben genau die gleichen Maße. Navy gibt es nur beim A9+. Sonst hilft nur die Modellnummer.'

const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]

export const galaxyTabCatalog: Catalog = {
  id: 'galaxytab',
  label: 'Galaxy Tab',
  colorHelp: 'Schau auf die Rückseite, am besten bei Tageslicht.',
  numberHelp: 'Sie steht in kleiner Schrift auf der Rückseite und unter Einstellungen > Tablet-Info. Sie beginnt mit SM-X, SM-T oder SM-P.',
  questions: [
    {
      id: 'size',
      text: 'Wie lang ist die lange Seite?',
      label: 'Länge',
      help: 'Miss das ganze Gerät ohne Hülle. Zum Vergleich: Ein A4-Blatt ist 21 cm breit und 29,7 cm hoch.',
      ease: 0.9,
      ordered: true,
      options: [
        { value: 's', label: '20 bis 21 cm', hint: 'So lang, wie ein A4-Blatt breit ist' },
        { value: 'm', label: '24 bis 26 cm', hint: 'Normale Größe' },
        { value: 'l', label: '28 bis 30 cm', hint: 'Etwa so lang wie ein A4-Blatt' },
        { value: 'xl', label: 'Fast 33 cm', hint: 'Länger als ein A4-Blatt' },
      ],
    },
    {
      id: 'camera',
      text: 'Wie sieht die Kamera hinten aus?',
      label: 'Kamera hinten',
      ease: 0.95,
      options: [
        { value: 'single', label: 'Eine Kamera' },
        { value: 'field', label: 'Zwei Kameras in einem Feld' },
        { value: 'rings', label: 'Zwei einzelne Kameras' },
      ],
    },
    {
      id: 'notch',
      text: 'Hat das Display am Rand eine Einkerbung?',
      topic: 'Einkerbung',
      help: 'Halte das Tablet quer und schau oben in die Mitte. Dort sitzt die Frontkamera.',
      ease: 0.95,
      error: 0.02,
      options: [
        { value: 'wide', label: 'Ja, eine breite', hint: 'Mit zwei Kameras' },
        { value: 'small', label: 'Ja, eine kleine', hint: 'Mit einer Kamera' },
        { value: 'none', label: 'Nein' },
      ],
    },
    {
      id: 'jack',
      text: 'Gibt es einen runden Kopfhöreranschluss?',
      topic: 'Kopfhöreranschluss',
      ease: 1,
      error: 0.02,
      options: yesNo,
    },
    {
      id: 'frontCamera',
      text: 'Wo sitzt die Frontkamera?',
      topic: 'Frontkamera',
      help: 'Der kleine Punkt im Displayrand. Leuchte schräg darauf, wenn du ihn nicht siehst.',
      ease: 0.9,
      options: [
        { value: 'short', label: 'An der kurzen Seite', hint: 'Oben, wenn du es hochkant hältst' },
        { value: 'long', label: 'An der langen Seite', hint: 'Oben, wenn du es quer hältst' },
      ],
    },
    {
      id: 'flash',
      text: 'Gibt es hinten einen Blitz?',
      topic: 'Blitz',
      help: 'Ein kleiner heller Punkt neben der Kamera.',
      ease: 0.9,
      options: yesNo,
    },
    {
      id: 'pen',
      text: 'Wo hält der Stift von selbst am Tablet?',
      topic: 'Platz für den Stift',
      help: 'Gemeint ist der S Pen von Samsung. Hast du keinen, überspringe die Frage.',
      ease: 0.65,
      options: [
        { value: 'back', label: 'Hinten neben der Kamera' },
        { value: 'side', label: 'Seitlich am Rand' },
        { value: 'none', label: 'Nirgends', hint: 'Es gibt keinen Stift dafür' },
      ],
    },
    {
      id: 'finger',
      text: 'Wo legst du den Finger zum Entsperren auf?',
      topic: 'Fingerabdruck',
      help: 'Schau in den Einstellungen unter Sicherheit nach, wenn du es noch nie benutzt hast.',
      ease: 0.7,
      options: [
        { value: 'screen', label: 'Unten auf das Display' },
        { value: 'button', label: 'Auf die Taste am Rand' },
        { value: 'none', label: 'Das geht nicht' },
      ],
    },
    {
      id: 'usb',
      text: 'Welcher Ladeanschluss ist unten?',
      label: 'Ladeanschluss',
      ease: 0.95,
      error: 0.02,
      options: [
        { value: 'c', label: 'USB-C', hint: 'Oval, der Stecker passt in beide Richtungen' },
        { value: 'micro', label: 'Micro-USB', hint: 'Oben breiter als unten' },
      ],
    },
    {
      id: 'speakers',
      text: 'Wie viele Lautsprecher sind im Rahmen?',
      topic: 'Lautsprecher',
      help: 'Zähle die Reihen mit kleinen Löchern oder Schlitzen. Ein einzelnes winziges Loch ist ein Mikrofon und zählt nicht.',
      ease: 0.75,
      error: 0.08,
      options: [
        { value: '2', label: 'Zwei' },
        { value: '4', label: 'Vier', hint: 'Zwei an jeder kurzen Seite' },
      ],
    },
    {
      id: 'width',
      text: 'Wie lang ist die kurze Seite genau?',
      label: 'Breite',
      help: 'Miss ohne Hülle mit einem Lineal.',
      ease: 0.65,
      ordered: true,
      error: 0.08,
      options: [
        { value: '15', label: '15 bis 15,5 cm' },
        { value: '16', label: '15,7 bis 16,2 cm' },
        { value: '16.5', label: '16,5 cm' },
        { value: '17', label: '17 cm' },
        { value: '18.5', label: '18,5 bis 19 cm' },
        { value: '19.5', label: '19,5 cm' },
      ],
    },
    {
      id: 'depth',
      text: 'Wie dick ist es?',
      topic: 'Dicke',
      help: 'Leg einen normalen Bleistift daneben, der ist etwa 7 mm dick.',
      ease: 0.6,
      ordered: true,
      error: 0.1,
      options: [
        { value: 'thin', label: 'Viel dünner als der Bleistift', hint: '5 bis 5,7 mm' },
        { value: 'mid', label: 'Etwas dünner', hint: 'Etwa 6 bis 6,5 mm' },
        { value: 'thick', label: 'Gleich dick oder dicker', hint: '7 bis 8 mm' },
      ],
    },
  ],
  devices: [
    { id: 'tab-s5e', name: 'Galaxy Tab S5e', year: 2019, modelNumbers: ['SM-T720', 'SM-T725'], colors: [c('Black', '#3a3b3e', 'black', 'gray'), silver, gold], traits: { jack: 'no', usb: 'c', frontCamera: 'short', notch: 'none', camera: 'single', pen: 'none', finger: 'button', speakers: '4', size: 'm', width: '16', depth: 'thin' } },
    // Mehrere Werte bei „camera“: Es sind zwei Kameras, ob in einem Feld, ist nicht belegt
    { id: 'tab-s6', name: 'Galaxy Tab S6', year: 2019, modelNumbers: ['SM-T860', 'SM-T865', 'SM-T866'], colors: [c('Mountain Gray', '#6a6c70', 'gray'), c('Cloud Blue', '#a9bfd2', 'blue'), c('Rose Blush', '#dfb9ab', 'pink', 'gold')], traits: { ...field, camera: ['field', 'rings'], flash: 'no', frontCamera: 'short', finger: 'screen', size: 'm', width: '16', depth: 'thin' }, tip: 'Hinten liegt der Stift in einer flachen Mulde. Die gibt es nur beim Tab S6.' },
    { id: 'tab-s6-lite-2020', name: 'Galaxy Tab S6 Lite (2020)', year: 2020, modelNumbers: ['SM-P610', 'SM-P615'], colors: liteColors, traits: lite, tip: TIP_LITE },
    { id: 'tab-s6-lite-2022', name: 'Galaxy Tab S6 Lite (2022)', year: 2022, modelNumbers: ['SM-P613', 'SM-P619'], colors: liteColors, traits: lite, tip: TIP_LITE },
    { id: 'tab-s6-lite-2024', name: 'Galaxy Tab S6 Lite (2024)', year: 2024, modelNumbers: ['SM-P620', 'SM-P625'], colors: [liteColors[0], liteColors[2], c('Mint', '#c5dccd', 'green')], traits: lite, tip: TIP_LITE },
    { id: 'tab-s7', name: 'Galaxy Tab S7', year: 2020, modelNumbers: ['SM-T870', 'SM-T875', 'SM-T878'], colors: mystic, traits: { ...field, finger: 'button', size: 'm', width: '16.5', depth: 'mid' }, tip: TIP_S7 },
    { id: 'tab-s7-plus', name: 'Galaxy Tab S7+', year: 2020, modelNumbers: ['SM-T970', 'SM-T976'], colors: mystic, traits: { ...field, finger: 'screen', size: 'l', width: '18.5', depth: 'thin' }, tip: TIP_S7_PLUS },
    { id: 'tab-s7-fe', name: 'Galaxy Tab S7 FE', year: 2021, modelNumbers: ['SM-T730', 'SM-T733', 'SM-T735', 'SM-T736'], colors: [mystic[0], mystic[1], c('Mystic Green', '#a9bfae', 'green'), c('Mystic Pink', '#e3c0bd', 'pink')], traits: { ...top, frontCamera: 'long', camera: 'single', flash: 'no', pen: 'side', finger: 'none', speakers: '2', size: 'l', width: '18.5', depth: 'mid' } },
    { id: 'tab-s8', name: 'Galaxy Tab S8', year: 2022, modelNumbers: ['SM-X700', 'SM-X706'], colors: [graphite, silver, pinkGold], traits: { ...field, finger: 'button', size: 'm', width: '16.5', depth: 'mid' }, tip: TIP_S7 },
    { id: 'tab-s8-plus', name: 'Galaxy Tab S8+', year: 2022, modelNumbers: ['SM-X800', 'SM-X806'], colors: [graphite, silver, pinkGold], traits: { ...field, finger: 'screen', size: 'l', width: '18.5', depth: 'thin' }, tip: TIP_S7_PLUS },
    { id: 'tab-s8-ultra', name: 'Galaxy Tab S8 Ultra', year: 2022, modelNumbers: ['SM-X900', 'SM-X906'], colors: [graphite], traits: { ...ultra, camera: 'field' }, tip: TIP_ULTRA },
    { id: 'tab-s9', name: 'Galaxy Tab S9', year: 2023, modelNumbers: ['SM-X710', 'SM-X716'], colors: [graphite, beige], traits: { ...top, camera: 'single', finger: 'screen', size: 'm', width: '16.5', depth: 'mid' } },
    { id: 'tab-s9-plus', name: 'Galaxy Tab S9+', year: 2023, modelNumbers: ['SM-X810', 'SM-X816'], colors: [graphite, beige], traits: { ...rings, size: 'l', width: '18.5', depth: 'thin' }, tip: TIP_PLUS },
    { id: 'tab-s9-ultra', name: 'Galaxy Tab S9 Ultra', year: 2023, modelNumbers: ['SM-X910', 'SM-X916'], colors: [graphite, beige], traits: ultra, tip: TIP_ULTRA },
    { id: 'tab-s9-fe', name: 'Galaxy Tab S9 FE', year: 2023, modelNumbers: ['SM-X510', 'SM-X516'], colors: fan, traits: { ...fe, flash: 'no', frontCamera: 'long', camera: 'single', size: 'm', width: '16.5' }, tip: TIP_FE },
    { id: 'tab-s9-fe-plus', name: 'Galaxy Tab S9 FE+', year: 2023, modelNumbers: ['SM-X610', 'SM-X616'], colors: fan, traits: { ...fe, frontCamera: 'long', camera: ['rings', 'field'], size: 'l', width: '18.5' } },
    { id: 'tab-s10-plus', name: 'Galaxy Tab S10+', year: 2024, modelNumbers: ['SM-X820', 'SM-X826'], colors: [moonstone, platinum], traits: { ...rings, size: 'l', width: '18.5', depth: 'thin' }, tip: TIP_PLUS },
    { id: 'tab-s10-ultra', name: 'Galaxy Tab S10 Ultra', year: 2024, modelNumbers: ['SM-X920', 'SM-X926'], colors: [moonstone, platinum], traits: ultra, tip: TIP_ULTRA },
    { id: 'tab-s10-fe', name: 'Galaxy Tab S10 FE', year: 2025, modelNumbers: ['SM-X520', 'SM-X526'], colors: fan10, traits: { ...fe, flash: 'no', camera: 'single', size: 'm', width: '16.5' }, tip: TIP_FE },
    { id: 'tab-s10-fe-plus', name: 'Galaxy Tab S10 FE+', year: 2025, modelNumbers: ['SM-X620', 'SM-X626'], colors: fan10, traits: { ...fe, flash: 'no', frontCamera: 'long', camera: 'single', size: 'l', width: '19.5' } },
    { id: 'tab-s10-lite', name: 'Galaxy Tab S10 Lite', year: 2025, modelNumbers: ['SM-X400', 'SM-X406'], colors: [gray, silver, c('Coral Red', '#e2695c', 'red', 'orange', 'pink')], traits: { ...top, camera: 'single', flash: 'no', pen: 'side', finger: 'none', speakers: '2', size: 'm', width: '16.5', depth: 'mid' } },
    { id: 'tab-s11', name: 'Galaxy Tab S11', year: 2025, modelNumbers: ['SM-X730', 'SM-X736'], colors: [gray, silver], traits: { ...top, camera: 'single', pen: 'side', finger: 'screen', size: 'm', width: '16.5', depth: 'thin' } },
    { id: 'tab-s11-ultra', name: 'Galaxy Tab S11 Ultra', year: 2025, modelNumbers: ['SM-X930', 'SM-X936'], colors: [gray, silver], traits: { ...ultra, notch: 'small', pen: 'side' }, tip: 'Tab S11 Ultra und S12 Ultra sind gleich groß und sehen fast gleich aus. Sicher ist nur die Modellnummer.' },
    { id: 'tab-s12-plus', name: 'Galaxy Tab S12+', year: 2026, modelNumbers: ['SM-X840', 'SM-X846'], colors: [gray, silver], traits: { ...top, camera: 'single', pen: 'side', size: 'l', width: '18.5', depth: 'thin' }, tip: TIP_PLUS },
    { id: 'tab-s12-ultra', name: 'Galaxy Tab S12 Ultra', year: 2026, modelNumbers: ['SM-X940', 'SM-X946'], colors: [gray, silver], traits: { ...ultra, notch: 'small', pen: 'side' }, tip: 'Tab S11 Ultra und S12 Ultra sind gleich groß und sehen fast gleich aus. Sicher ist nur die Modellnummer.' },

    { id: 'tab-a-10-2019', name: 'Galaxy Tab A 10.1 (2019)', year: 2019, modelNumbers: ['SM-T510', 'SM-T515'], colors: [c('Black', '#2c2d30', 'black'), silver, gold], traits: { jack: 'yes', usb: 'c', notch: 'none', camera: 'single', pen: 'none', depth: 'thick', frontCamera: 'short', size: 'm', width: '15', speakers: '2' } },
    { id: 'tab-a-8-2019', name: 'Galaxy Tab A 8.0 (2019)', year: 2019, modelNumbers: ['SM-T290', 'SM-T295'], colors: [c('Carbon Black', '#2c2d30', 'black'), c('Silver Gray', '#c4c6ca', 'silver', 'gray')], traits: { ...small, usb: 'micro', flash: 'no', finger: 'none', speakers: '2' } },
    { id: 'tab-a-8-2020', name: 'Galaxy Tab A 8.4 (2020)', year: 2020, modelNumbers: ['SM-T307'], colors: [c('Mocha', '#75655c', 'gray', 'gold')], traits: { ...small, flash: 'no', speakers: '2' }, tip: 'Dieses Tablet gab es vor allem in Nordamerika.' },
    { id: 'tab-a7', name: 'Galaxy Tab A7', year: 2020, modelNumbers: ['SM-T500', 'SM-T505'], colors: [c('Dark Gray', '#4b4d52', 'gray', 'black'), silver, gold], traits: { ...big, frontCamera: 'long', width: '16' } },
    { id: 'tab-a7-lite', name: 'Galaxy Tab A7 Lite', year: 2021, modelNumbers: ['SM-T220', 'SM-T225'], colors: [gray, silver], traits: { ...small, frontCamera: 'short', flash: 'no', finger: 'none', speakers: '2' }, tip: TIP_SMALL },
    { id: 'tab-a8', name: 'Galaxy Tab A8', year: 2022, modelNumbers: ['SM-X200', 'SM-X205'], colors: [c('Dark Gray', '#4b4d52', 'gray', 'black'), silver, pinkGold], traits: { ...big, frontCamera: 'long', flash: 'no', finger: 'none', width: '16' } },
    { id: 'tab-a9', name: 'Galaxy Tab A9', year: 2023, modelNumbers: ['SM-X110', 'SM-X115'], colors: [graphite, silver, c('Navy', '#36435c', 'blue')], traits: small, tip: TIP_SMALL },
    { id: 'tab-a9-plus', name: 'Galaxy Tab A9+', year: 2023, modelNumbers: ['SM-X210', 'SM-X216'], colors: [graphite, silver, c('Navy', '#36435c', 'blue')], traits: { ...big, frontCamera: 'long', flash: 'no', finger: 'none', width: '17' }, tip: TIP_A9_PLUS },
    { id: 'tab-a11', name: 'Galaxy Tab A11', year: 2025, modelNumbers: ['SM-X130', 'SM-X133', 'SM-X135'], colors: [gray, silver], traits: { ...small, flash: 'no', finger: 'none' }, tip: TIP_SMALL },
    { id: 'tab-a11-plus', name: 'Galaxy Tab A11+', year: 2025, modelNumbers: ['SM-X230', 'SM-X236'], colors: [gray, silver], traits: { ...big, finger: 'none', width: '17' }, tip: TIP_A9_PLUS },
  ],
}
