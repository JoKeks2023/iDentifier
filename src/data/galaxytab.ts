import type { Catalog, ColorFamily, Device, DeviceColor } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
const rare = (color: DeviceColor): DeviceColor => ({ ...color, rare: true })
type Traits = Device['traits']

const graphite = c('Graphite', '#4a4b4f', 'gray', 'black')
const gray = c('Gray', '#606266', 'gray', 'black')
const silver = c('Silver', '#d5d7da', 'silver', 'white')
const gold = c('Gold', '#e3cdb4', 'gold', 'pink')
const green = c('Green', '#4b5548', 'green', 'gray')
const newGray = c('Gray', '#74787b', 'gray')
const black = c('Black', '#2a2b2e', 'black')
const white = c('White', '#f1f1ee', 'white')
const pinkGold = c('Pink Gold', '#e6c5ba', 'pink', 'gold')
const beige = c('Beige', '#d2c5b8', 'gold', 'white')
const moonstone = c('Moonstone Gray', '#5b5d62', 'gray', 'black')
const platinum = c('Platinum Silver', '#d3d4d5', 'silver', 'white')
const mystic = [c('Mystic Black', '#2f3033', 'black', 'gray'), c('Mystic Silver', '#cfd1d4', 'silver', 'white'), c('Mystic Bronze', '#bc9f97', 'pink', 'gold', 'orange'), c('Mystic Navy', '#263145', 'blue', 'black')]
const fan = [gray, silver, c('Mint', '#c1d1a6', 'green'), c('Lavender', '#dcced9', 'purple', 'pink')]
const fan10 = [gray, silver, c('Blue', '#5d7892', 'blue', 'gray')]
const liteColors = [c('Oxford Gray', '#5a5c61', 'gray', 'black'), c('Angora Blue', '#9cbcc9', 'blue'), c('Chiffon Pink', '#ecc8c4', 'pink')]

// Merkmale, die sich ganze Baureihen teilen
const top: Traits = { home: 'none', jack: 'no', usb: 'c', notch: 'none', speakers: '4', flash: 'yes', pen: 'back' }
const field: Traits = { ...top, camera: 'field', frontCamera: 'long' }
const rings: Traits = { ...top, camera: 'rings', finger: 'screen' }
const ultra: Traits = { ...rings, notch: 'wide', frontCamera: 'long', size: 'xl', depth: 'thin' }
const fe: Traits = { home: 'none', jack: 'no', usb: 'c', notch: 'none', pen: 'back', speakers: '2', finger: 'button', depth: 'mid' }
const lite: Traits = { home: 'none', jack: 'yes', usb: 'c', frontCamera: 'short', notch: 'none', camera: 'single', flash: 'no', pen: 'side', finger: 'none', speakers: '2', size: 'm', width: '15', depth: 'thick' }
const basic: Traits = { home: 'none', jack: 'yes', usb: 'c', notch: 'none', camera: 'single', pen: 'none', depth: 'thick' }
const small: Traits = { ...basic, size: 's', width: '12.5', speakers: '2' }
const big: Traits = { ...basic, size: 'm', speakers: '4' }
// Mehrere Werte heißen: nicht gesichert. Gezeichnet wird der erste, bei den alten Modellen ist das die Kamera in der Mitte.
const old: Traits = { home: 'short', jack: 'yes', usb: 'micro', notch: 'none', camera: ['center', 'single'], depth: 'thick' }
const active: Traits = { jack: 'yes', usb: 'c', notch: 'none', camera: ['single', 'center'], flash: 'yes', depth: 'fat' }

const TIP_LITE = 'Das Galaxy Tab S6 Lite gab es 2020, 2022 und 2024 fast unverändert. Mint ist immer das von 2024, Blau nie. Sonst hilft nur die Modellnummer.'
const TIP_S7 = 'Tab S7 und S8 sehen fast gleich aus. Bronze und Navy gibt es nur beim S7, Pink Gold nur beim S8.'
const TIP_S7_PLUS = 'Tab S7+ und S8+ sehen fast gleich aus. Bronze und Navy gibt es nur beim S7+, Pink Gold nur beim S8+.'
const TIP_PLUS = 'Beim Tab S9+ heißen die Farben Graphite und Beige, beim S10+ Grau und Silber. Das S12+ hat nur noch eine Kamera.'
const TIP_ULTRA = 'Die Einkerbung verrät viel: Bis zum S10 Ultra ist sie breit und hat zwei Kameras, ab dem S11 Ultra ist sie klein.'
const TIP_FE = 'Tab S9 FE und S10 FE sehen fast gleich aus. Das S10 FE ist mit 6 mm etwas dünner. Mint und Lavendel gibt es nur beim S9 FE, Blau nur beim S10 FE.'
const TIP_SMALL = 'Tab A7 Lite, A9 und A11 sind fast gleich groß. Navy gibt es nur beim A9. Sicher ist die Modellnummer.'
const TIP_A9_PLUS = 'Tab A9+ und A11+ haben genau die gleichen Maße. Navy gibt es nur beim A9+. Sonst hilft nur die Modellnummer.'

const TIP_A7 = 'Das Tab A7 gab es 2020 und 2022 im selben Gehäuse. In Silber und Gold ist es das von 2020. Sonst hilft nur die Modellnummer.'
const TIP_S2 = 'Das Tab S2 und das Tab S3 sind fast gleich groß. Das S2 hat Micro-USB und keinen Blitz, das S3 hat USB-C und einen Blitz.'
const TIP_ACTIVE = 'Die Active-Modelle sind dicke, robuste Tablets für draußen. Active2 und Active3 sind fast genau gleich groß, sicher ist die Modellnummer. Das Active5 ist grün.'
const TIP_ACTIVE_PRO = 'Die Active-Modelle sind dicke, robuste Tablets für draußen. Active Pro und Active4 Pro sind schwarz und fast gleich groß, sicher ist die Modellnummer. Das Active5 Pro ist grün.'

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
        { value: 's', label: '19 bis 21,5 cm', hint: 'So lang, wie ein A4-Blatt breit ist' },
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
        { value: 'single', label: 'Eine in der Ecke' },
        { value: 'center', label: 'Eine in der Mitte', hint: 'Oben, wenn du es hochkant hältst' },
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
      id: 'home',
      text: 'Gibt es vorne unter dem Display eine Taste zum Drücken?',
      topic: 'Taste vorne',
      ease: 1,
      error: 0.03,
      options: [
        { value: 'short', label: 'Ja, an der kurzen Seite', hint: 'Unten, wenn du es hochkant hältst' },
        { value: 'long', label: 'Ja, an der langen Seite', hint: 'Unten, wenn du es quer hältst' },
        { value: 'none', label: 'Nein', hint: 'Vorne ist nur das Display' },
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
        { value: 'home', label: 'Auf die Taste unter dem Display' },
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
        { value: '1', label: 'Einer' },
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
        { value: '11', label: '11 cm' },
        { value: '12.5', label: '12,4 bis 12,8 cm' },
        { value: '13.5', label: '13,5 bis 13,8 cm' },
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
        { value: 'thick', label: 'Etwa gleich dick', hint: '7 bis 8 mm' },
        { value: 'fat', label: 'Deutlich dicker', hint: '8,5 bis 10 mm' },
      ],
    },
  ],
  devices: [
    { id: 'tab-s2-8', name: 'Galaxy Tab S2 8.0', year: 2015, modelNumbers: ['SM-T710', 'SM-T713', 'SM-T715', 'SM-T719'], colors: [black, white, rare(gold)], traits: { ...old, flash: 'no', finger: 'home', speakers: '2', frontCamera: 'short', size: 's', width: '13.5', depth: 'thin' } },
    { id: 'tab-s2-9', name: 'Galaxy Tab S2 9.7', year: 2015, modelNumbers: ['SM-T810', 'SM-T813', 'SM-T815', 'SM-T819'], colors: [black, white, rare(gold)], traits: { ...old, flash: 'no', finger: 'home', speakers: '2', frontCamera: 'short', size: 'm', width: '17', depth: 'thin' }, tip: TIP_S2 },
    { id: 'tab-s3', name: 'Galaxy Tab S3', year: 2017, modelNumbers: ['SM-T820', 'SM-T825'], colors: [black, silver], traits: { ...old, usb: 'c', flash: 'yes', finger: 'home', speakers: '4', frontCamera: 'short', size: 'm', width: '17', depth: 'mid' }, tip: TIP_S2 },
    { id: 'tab-s4', name: 'Galaxy Tab S4', year: 2018, modelNumbers: ['SM-T830', 'SM-T835'], colors: [black, gray], traits: { home: 'none', jack: 'yes', usb: 'c', notch: 'none', camera: 'center', flash: 'yes', finger: 'none', speakers: '4', frontCamera: 'short', size: 'm', width: '16.5', depth: 'thick' }, tip: 'Die Rückseite ist aus Glas. Das Tab S4 kann dein Auge scannen, aber keinen Fingerabdruck.' },
    { id: 'tab-s5e', name: 'Galaxy Tab S5e', year: 2019, modelNumbers: ['SM-T720', 'SM-T725'], colors: [c('Black', '#3a3b3e', 'black', 'gray'), silver, gold], traits: { jack: 'no', usb: 'c', frontCamera: 'short', notch: 'none', camera: 'single', pen: 'none', finger: 'button', speakers: '4', size: 'm', width: '16', depth: 'thin', flash: 'no', home: 'none' } },
    // Mehrere Werte bei „camera“: Es sind zwei Kameras, ob in einem Feld, ist nicht belegt
    { id: 'tab-s6', name: 'Galaxy Tab S6', year: 2019, modelNumbers: ['SM-T860', 'SM-T865', 'SM-T866'], colors: [c('Mountain Gray', '#8a8990', 'gray'), c('Cloud Blue', '#a2b8c3', 'blue'), c('Rose Blush', '#dfb9ab', 'pink', 'gold')], traits: { ...field, camera: ['field', 'rings'], flash: 'no', frontCamera: 'short', finger: 'screen', size: 'm', width: '16', depth: 'thin' }, tip: 'Hinten liegt der Stift in einer flachen Mulde. Die gibt es nur beim Tab S6.' },
    { id: 'tab-s6-lite-2020', name: 'Galaxy Tab S6 Lite (2020)', year: 2020, modelNumbers: ['SM-P610', 'SM-P615'], colors: liteColors, traits: lite, tip: TIP_LITE },
    { id: 'tab-s6-lite-2022', name: 'Galaxy Tab S6 Lite (2022)', year: 2022, modelNumbers: ['SM-P613', 'SM-P619'], colors: liteColors, traits: lite, tip: TIP_LITE },
    { id: 'tab-s6-lite-2024', name: 'Galaxy Tab S6 Lite (2024)', year: 2024, modelNumbers: ['SM-P620', 'SM-P625'], colors: [liteColors[0], liteColors[2], c('Mint', '#c8d8d7', 'green')], traits: lite, tip: TIP_LITE },
    { id: 'tab-s7', name: 'Galaxy Tab S7', year: 2020, modelNumbers: ['SM-T870', 'SM-T875', 'SM-T878'], colors: mystic, traits: { ...field, finger: 'button', size: 'm', width: '16.5', depth: 'mid' }, tip: TIP_S7 },
    { id: 'tab-s7-plus', name: 'Galaxy Tab S7+', year: 2020, modelNumbers: ['SM-T970', 'SM-T976'], colors: mystic, traits: { ...field, finger: 'screen', size: 'l', width: '18.5', depth: 'thin' }, tip: TIP_S7_PLUS },
    { id: 'tab-s7-fe', name: 'Galaxy Tab S7 FE', year: 2021, modelNumbers: ['SM-T730', 'SM-T733', 'SM-T735', 'SM-T736'], colors: [mystic[0], mystic[1], c('Mystic Green', '#d6e2de', 'green', 'white'), c('Mystic Pink', '#e4d2d0', 'pink')], traits: { ...top, frontCamera: 'long', camera: 'single', flash: 'no', pen: 'side', finger: 'none', speakers: '2', size: 'l', width: '18.5', depth: 'mid' } },
    { id: 'tab-s8', name: 'Galaxy Tab S8', year: 2022, modelNumbers: ['SM-X700', 'SM-X706'], colors: [graphite, silver, pinkGold], traits: { ...field, finger: 'button', size: 'm', width: '16.5', depth: 'mid' }, tip: TIP_S7 },
    { id: 'tab-s8-plus', name: 'Galaxy Tab S8+', year: 2022, modelNumbers: ['SM-X800', 'SM-X806'], colors: [graphite, silver, pinkGold], traits: { ...field, finger: 'screen', size: 'l', width: '18.5', depth: 'thin' }, tip: TIP_S7_PLUS },
    { id: 'tab-s8-ultra', name: 'Galaxy Tab S8 Ultra', year: 2022, modelNumbers: ['SM-X900', 'SM-X906'], colors: [graphite], traits: { ...ultra, camera: 'field' }, tip: TIP_ULTRA },
    { id: 'tab-s9', name: 'Galaxy Tab S9', year: 2023, modelNumbers: ['SM-X710', 'SM-X716'], colors: [graphite, beige], traits: { ...top, camera: 'single', finger: 'screen', size: 'm', width: '16.5', depth: 'mid' } },
    { id: 'tab-s9-plus', name: 'Galaxy Tab S9+', year: 2023, modelNumbers: ['SM-X810', 'SM-X816'], colors: [graphite, beige], traits: { ...rings, size: 'l', width: '18.5', depth: 'thin' }, tip: TIP_PLUS },
    { id: 'tab-s9-ultra', name: 'Galaxy Tab S9 Ultra', year: 2023, modelNumbers: ['SM-X910', 'SM-X916'], colors: [graphite, beige], traits: ultra, tip: TIP_ULTRA },
    { id: 'tab-s9-fe', name: 'Galaxy Tab S9 FE', year: 2023, modelNumbers: ['SM-X510', 'SM-X516'], colors: fan, traits: { ...fe, flash: 'no', frontCamera: 'long', camera: 'single', size: 'm', width: '16.5' }, tip: TIP_FE },
    { id: 'tab-s9-fe-plus', name: 'Galaxy Tab S9 FE+', year: 2023, modelNumbers: ['SM-X610', 'SM-X616'], colors: fan, traits: { ...fe, frontCamera: 'long', camera: ['rings', 'field'], size: 'l', width: '18.5', flash: 'no' } },
    { id: 'tab-s10-plus', name: 'Galaxy Tab S10+', year: 2024, modelNumbers: ['SM-X820', 'SM-X826'], colors: [moonstone, platinum], traits: { ...rings, size: 'l', width: '18.5', depth: 'thin', frontCamera: 'long' }, tip: TIP_PLUS },
    { id: 'tab-s10-ultra', name: 'Galaxy Tab S10 Ultra', year: 2024, modelNumbers: ['SM-X920', 'SM-X926'], colors: [moonstone, platinum], traits: ultra, tip: TIP_ULTRA },
    { id: 'tab-s10-fe', name: 'Galaxy Tab S10 FE', year: 2025, modelNumbers: ['SM-X520', 'SM-X526'], colors: fan10, traits: { ...fe, flash: 'no', camera: 'single', size: 'm', width: '16.5', frontCamera: 'long' }, tip: TIP_FE },
    { id: 'tab-s10-fe-plus', name: 'Galaxy Tab S10 FE+', year: 2025, modelNumbers: ['SM-X620', 'SM-X626'], colors: fan10, traits: { ...fe, flash: 'no', frontCamera: 'long', camera: 'single', size: 'l', width: '19.5' } },
    { id: 'tab-s10-lite', name: 'Galaxy Tab S10 Lite', year: 2025, modelNumbers: ['SM-X400', 'SM-X406'], colors: [newGray, silver, c('Coral Red', '#d85f67', 'red', 'orange', 'pink')], traits: { ...top, camera: 'single', flash: 'no', pen: 'side', finger: 'none', speakers: '2', size: 'm', width: '16.5', depth: 'mid', frontCamera: 'long' } },
    { id: 'tab-s11', name: 'Galaxy Tab S11', year: 2025, modelNumbers: ['SM-X730', 'SM-X736'], colors: [newGray, silver], traits: { ...top, camera: 'single', pen: 'side', finger: 'screen', size: 'm', width: '16.5', depth: 'thin' } },
    { id: 'tab-s11-ultra', name: 'Galaxy Tab S11 Ultra', year: 2025, modelNumbers: ['SM-X930', 'SM-X936'], colors: [newGray, silver], traits: { ...ultra, notch: 'small', pen: 'side' }, tip: 'Tab S11 Ultra und S12 Ultra sind gleich groß und sehen fast gleich aus. Sicher ist nur die Modellnummer.' },
    { id: 'tab-s12-plus', name: 'Galaxy Tab S12+', year: 2026, modelNumbers: ['SM-X840', 'SM-X846'], colors: [newGray, silver], traits: { ...top, camera: 'single', pen: 'side', size: 'l', width: '18.5', depth: 'thin', frontCamera: 'long', finger: 'screen' }, tip: TIP_PLUS },
    { id: 'tab-s12-ultra', name: 'Galaxy Tab S12 Ultra', year: 2026, modelNumbers: ['SM-X940', 'SM-X946'], colors: [newGray, silver], traits: { ...ultra, notch: 'small', pen: 'side' }, tip: 'Tab S11 Ultra und S12 Ultra sind gleich groß und sehen fast gleich aus. Sicher ist nur die Modellnummer.' },

    { id: 'tab-a-8-2015', name: 'Galaxy Tab A 8.0 (2015)', year: 2015, modelNumbers: ['SM-T350', 'SM-T355'], colors: [white, c('Smoky Titanium', '#6b6560', 'gray', 'gold'), c('Smoky Blue', '#33476a', 'blue')], traits: { ...old, size: 's', width: '13.5' } },
    { id: 'tab-a-9', name: 'Galaxy Tab A 9.7', year: 2015, modelNumbers: ['SM-T550', 'SM-T555'], colors: [black, white, c('Smoky Titanium', '#6b6560', 'gray', 'gold'), c('Smoky Blue', '#33476a', 'blue')], traits: { ...old, flash: 'no', size: 'm', width: ['17', '16.5'] } },
    { id: 'tab-e', name: 'Galaxy Tab E 9.6', year: 2015, modelNumbers: ['SM-T560', 'SM-T561'], colors: [black, white], traits: { ...old, flash: 'no', size: 'm', width: '15', depth: 'fat' }, tip: 'Tab E und Tab A 10.1 (2016) sind ähnlich breit. Das Tab E ist gut 1 cm kürzer und hat keinen Blitz.' },
    { id: 'tab-a-7-2016', name: 'Galaxy Tab A 7.0 (2016)', year: 2016, modelNumbers: ['SM-T280', 'SM-T285'], colors: [black, white, silver], traits: { ...old, flash: 'no', finger: 'none', size: 's', width: '11', depth: 'fat' }, tip: 'Der Lautsprecher sitzt hinten neben der Kamera und nicht im Rahmen.' },
    { id: 'tab-a-10-2016', name: 'Galaxy Tab A 10.1 (2016)', year: 2016, modelNumbers: ['SM-T580', 'SM-T585'], colors: [black, white, gray], traits: { ...old, flash: 'yes', finger: 'none', size: 'm', width: '15' } },
    { id: 'tab-a-8-2017', name: 'Galaxy Tab A 8.0 (2017)', year: 2017, modelNumbers: ['SM-T380', 'SM-T385'], colors: [black, silver, gold], traits: { ...old, usb: 'c', flash: 'yes', finger: 'none', size: 's', width: '12.5', depth: 'fat' } },
    { id: 'tab-a-10-2018', name: 'Galaxy Tab A 10.5 (2018)', year: 2018, modelNumbers: ['SM-T590', 'SM-T595'], colors: [black, c('Blue', '#3b4a63', 'blue'), gray], traits: { home: 'none', jack: 'yes', usb: 'c', notch: 'none', camera: ['center', 'single'], flash: 'yes', finger: 'none', speakers: '4', size: 'm', width: '16', depth: 'thick' } },
    { id: 'tab-a-10-2019', name: 'Galaxy Tab A 10.1 (2019)', year: 2019, modelNumbers: ['SM-T510', 'SM-T515'], colors: [c('Black', '#2c2d30', 'black'), silver, gold], traits: { jack: 'yes', usb: 'c', notch: 'none', camera: 'single', pen: 'none', depth: 'thick', frontCamera: 'short', size: 'm', width: '15', speakers: '2', flash: 'no', finger: 'none', home: 'none' } },
    { id: 'tab-a-8-2019', name: 'Galaxy Tab A 8.0 (2019)', year: 2019, modelNumbers: ['SM-T290', 'SM-T295'], colors: [c('Carbon Black', '#2c2d30', 'black'), c('Silver Gray', '#c4c6ca', 'silver', 'gray')], traits: { ...small, usb: 'micro', flash: 'no', finger: 'none' } },
    { id: 'tab-a-8-2020', name: 'Galaxy Tab A 8.4 (2020)', year: 2020, modelNumbers: ['SM-T307'], colors: [c('Mocha', '#75655c', 'gray', 'gold')], traits: { ...small, flash: 'no' }, tip: 'Dieses Tablet gab es vor allem in Nordamerika.' },
    { id: 'tab-a7', name: 'Galaxy Tab A7 (2020)', year: 2020, modelNumbers: ['SM-T500', 'SM-T505'], colors: [c('Dark Gray', '#4b4d52', 'gray', 'black'), silver, gold], traits: { ...big, frontCamera: 'long', width: '16', flash: 'no', finger: 'none' }, tip: TIP_A7 },
    { id: 'tab-a7-2022', name: 'Galaxy Tab A7 (2022)', year: 2022, modelNumbers: ['SM-T503', 'SM-T509'], colors: [c('Dark Gray', '#4b4d52', 'gray', 'black'), { ...silver, rare: true }, { ...gold, rare: true }], traits: { ...big, frontCamera: 'long', flash: 'no', finger: 'none', width: '16' }, tip: TIP_A7 },
    { id: 'tab-a7-lite', name: 'Galaxy Tab A7 Lite', year: 2021, modelNumbers: ['SM-T220', 'SM-T225'], colors: [gray, silver], traits: { ...small, frontCamera: 'short', flash: 'no', finger: 'none' }, tip: TIP_SMALL },
    { id: 'tab-a8', name: 'Galaxy Tab A8', year: 2022, modelNumbers: ['SM-X200', 'SM-X205'], colors: [c('Dark Gray', '#4b4d52', 'gray', 'black'), silver, pinkGold], traits: { ...big, frontCamera: 'long', flash: 'no', finger: 'none', width: '16' } },
    { id: 'tab-a9', name: 'Galaxy Tab A9', year: 2023, modelNumbers: ['SM-X110', 'SM-X115'], colors: [graphite, silver, c('Navy', '#36435c', 'blue')], traits: { ...small, flash: 'no', finger: 'none' }, tip: TIP_SMALL },
    { id: 'tab-a9-plus', name: 'Galaxy Tab A9+', year: 2023, modelNumbers: ['SM-X210', 'SM-X216'], colors: [graphite, silver, c('Navy', '#36435c', 'blue')], traits: { ...big, frontCamera: 'long', flash: 'no', finger: 'none', width: '17' }, tip: TIP_A9_PLUS },
    { id: 'tab-a11', name: 'Galaxy Tab A11', year: 2025, modelNumbers: ['SM-X130', 'SM-X133', 'SM-X135'], colors: [gray, silver], traits: { ...small, flash: 'no', finger: 'none' }, tip: TIP_SMALL },
    { id: 'tab-a11-plus', name: 'Galaxy Tab A11+', year: 2025, modelNumbers: ['SM-X230', 'SM-X236'], colors: [gray, silver], traits: { ...big, finger: 'none', width: '17', flash: 'no' }, tip: TIP_A9_PLUS },

    { id: 'tab-active2', name: 'Galaxy Tab Active2', year: 2017, modelNumbers: ['SM-T390', 'SM-T395'], colors: [black], traits: { ...active, home: ['short', 'long'], finger: ['home', 'button'], size: 's', width: '12.5' }, tip: TIP_ACTIVE },
    { id: 'tab-active-pro', name: 'Galaxy Tab Active Pro', year: 2019, modelNumbers: ['SM-T540', 'SM-T545'], colors: [black], traits: { ...active, home: ['long', 'short'], finger: ['home', 'button'], size: 'm', width: '17' }, tip: TIP_ACTIVE_PRO },
    { id: 'tab-active3', name: 'Galaxy Tab Active3', year: 2020, modelNumbers: ['SM-T570', 'SM-T575'], colors: [black], traits: { ...active, home: ['short', 'long'], finger: ['home', 'button'], size: 's', width: '12.5' }, tip: TIP_ACTIVE },
    { id: 'tab-active4-pro', name: 'Galaxy Tab Active4 Pro', year: 2022, modelNumbers: ['SM-T630', 'SM-T636'], colors: [black], traits: { ...active, home: 'long', finger: 'home', size: 'm', width: '17' }, tip: TIP_ACTIVE_PRO },
    { id: 'tab-active5', name: 'Galaxy Tab Active5', year: 2024, modelNumbers: ['SM-X300', 'SM-X306'], colors: [green], traits: { ...active, home: 'short', finger: 'home', speakers: '1', size: 's', width: '12.5' }, tip: TIP_ACTIVE },
    { id: 'tab-active5-pro', name: 'Galaxy Tab Active5 Pro', year: 2025, modelNumbers: ['SM-X350', 'SM-X356'], colors: [green], traits: { ...active, home: ['long', 'short'], finger: 'home', size: 'm', width: '17' }, tip: TIP_ACTIVE_PRO },
  ],
}
