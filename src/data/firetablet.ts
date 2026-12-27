import type { Catalog, ColorFamily, Device, DeviceColor } from './types'

type Traits = Device['traits']
const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })

const black = c('Black', '#2a2b2d', 'black')
const white = c('White', '#f1f1ee', 'white')
const slate = c('Slate', '#55585c', 'gray', 'black')
const colors2014 = [black, white, c('Cobalt', '#2f56a8', 'blue'), c('Magenta', '#b9266f', 'pink', 'purple'), c('Citron', '#c9d23f', 'yellow', 'green')]
const colors2015 = [black, c('Magenta', '#b32a6b', 'pink', 'purple'), c('Blue', '#2c6fb7', 'blue'), c('Tangerine', '#ee6a34', 'orange', 'red')]
const colors2017 = [black, c('Marine Blue', '#2c5f8c', 'blue'), c('Punch Red', '#cf3a3c', 'red', 'orange')]
const yellow = c('Canary Yellow', '#f0c52e', 'yellow')
const plum = c('Plum', '#6a4258', 'purple', 'red')
const twilight = c('Twilight Blue', '#3f5a72', 'blue')
const denim = c('Denim', '#4e6580', 'blue')
const rose = c('Rose', '#d99a9b', 'pink')

// Merkmale, die sich ganze Baureihen teilen
const first: Traits = { size: '7', length: '19', width: '12', depth: 'fat', weight: '400', camera: 'no', frontCamera: 'none', keys: 'none', speakers: 'edge', usb: 'micro', hdmi: 'no', jack: 'yes', shape: 'plain', sd: 'no', qi: 'no' }
const strip: Traits = { camera: 'no', keys: 'edge', speakers: 'back', usb: 'micro', hdmi: 'yes', jack: 'yes', shape: 'strip', sd: 'no', qi: 'no' }
const angled: Traits = { keys: 'back', speakers: 'edge', usb: 'micro', hdmi: 'no', jack: 'yes', shape: 'angled', qi: 'no' }
const plain: Traits = { camera: 'yes', keys: 'edge', usb: 'micro', hdmi: 'no', jack: 'yes', shape: 'plain', sd: 'yes', qi: 'no' }
const fire7: Traits = { ...plain, size: '7', length: '19', width: '11.5', depth: 'mid', frontCamera: 'short' }
const hd8: Traits = { ...plain, size: '8', length: '21.5', depth: 'mid', frontCamera: 'short', speakers: 'edge' }
const hd8wide: Traits = { ...plain, size: '8', length: '20', depth: 'mid', frontCamera: 'long', usb: 'c' }
const hd10: Traits = { ...plain, size: '10', length: '26', depth: 'mid', frontCamera: 'short' }
const hd10wide: Traits = { ...plain, size: '10', length: '24.5', depth: 'mid', frontCamera: 'long', usb: 'c' }

const TIP_FIRST = 'Der Kindle Fire von 2012 sieht fast genauso aus wie der von 2011. Beide haben keine Kamera und keine Tasten für die Lautstärke. Sicher ist die Modellnummer.'
const TIP_HDX = 'Der Fire HDX 8.9 von 2014 sieht aus wie der Kindle Fire HDX 8.9 von 2013. Nur das Innere ist neuer. Sicher ist die Angabe in den Einstellungen.'
const TIP_FIRE7 = 'Fire 7 von 2017 und 2019 sind genau gleich groß. Rot, Gelb und Marineblau gibt es nur beim älteren, Pflaume, Salbeigrün und Dunkelblau nur beim neueren.'
const TIP_HD8 = 'Fire HD 8 von 2017 und 2018 haben dasselbe Gehäuse und dieselben Farben. Der von 2018 hat die bessere Frontkamera. Sicher ist die Angabe in den Einstellungen.'
const TIP_HD8_WIDE = 'Fire HD 8 von 2020, 2022 und 2024 sind fast gleich groß. Am besten hilft die Farbe. Bei Schwarz hilft die Angabe in den Einstellungen.'
const TIP_PLUS = 'Die Plus-Modelle sind grau und laden auch kabellos. Sonst sehen sie aus wie das normale Modell aus demselben Jahr.'
const TIP_HD10 = 'Fire HD 10 von 2017 und 2019 sind gleich groß. Der von 2017 hat Micro-USB, der von 2019 USB-C.'
const TIP_HD10_WIDE = 'Fire HD 10 von 2021 und 2023 sind fast gleich groß. Der von 2023 ist gut 30 Gramm leichter. Bei Schwarz hilft die Angabe in den Einstellungen.'

const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]

export const fireTabletCatalog: Catalog = {
  id: 'firetablet',
  label: 'Fire Tablet',
  hint: 'Kindle Fire, Fire 7, HD 8, HD 10 und Max 11',
  colorHelp: 'Schau auf die Rückseite, am besten bei Tageslicht. Die dicke bunte Hülle der Kinder-Ausgabe zählt nicht, nimm sie kurz ab.',
  numberHelp: 'Sie steht klein auf der Rückseite. Sicher ist auch dieser Weg: Unter Einstellungen > Geräteoptionen nennt das Tablet seinen Namen und die Generation.',
  questions: [
    {
      id: 'size',
      text: 'Wie groß ist das Display?',
      label: 'Display',
      help: 'Miss schräg von Ecke zu Ecke, ohne den Rand.',
      ease: 0.95,
      ordered: true,
      error: 0.05,
      options: [
        { value: '6', label: '15 cm', hint: '6 Zoll, wie ein großes Handy' },
        { value: '7', label: '18 cm', hint: '7 Zoll' },
        { value: '8', label: '20 cm', hint: '8 Zoll' },
        { value: '9', label: '23 cm', hint: '8,9 Zoll' },
        { value: '10', label: '26 cm', hint: '10,1 Zoll' },
        { value: '11', label: '28 cm', hint: '11 Zoll' },
      ],
    },
    {
      id: 'camera',
      text: 'Gibt es hinten eine Kamera?',
      topic: 'Kamera hinten',
      ease: 1,
      error: 0.02,
      options: yesNo,
    },
    {
      id: 'usb',
      text: 'Welcher Ladeanschluss ist am Gerät?',
      label: 'Ladeanschluss',
      ease: 0.95,
      error: 0.03,
      options: [
        { value: 'c', label: 'USB-C', hint: 'Oval, der Stecker passt in beide Richtungen' },
        { value: 'micro', label: 'Micro-USB', hint: 'Oben breiter als unten' },
      ],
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
        { value: 'none', label: 'Es gibt keine' },
      ],
    },
    {
      id: 'keys',
      text: 'Wo sind die Tasten für die Lautstärke?',
      topic: 'Lautstärketasten',
      ease: 0.95,
      options: [
        { value: 'edge', label: 'Am schmalen Rand' },
        { value: 'back', label: 'Hinten', hint: 'An der schrägen Kante' },
        { value: 'none', label: 'Es gibt keine' },
      ],
    },
    {
      id: 'shape',
      text: 'Wie sieht die Rückseite aus?',
      label: 'Form hinten',
      ease: 0.95,
      options: [
        { value: 'plain', label: 'Einfach und glatt', hint: 'Mit runden Kanten' },
        { value: 'strip', label: 'Mit einem Querstreifen', hint: 'Er geht von Rand zu Rand, darin sind die Lautsprecher' },
        { value: 'angled', label: 'Mit schrägen Kanten', hint: 'Sie laufen rundum zur Mitte hin zu' },
      ],
    },
    {
      id: 'speakers',
      text: 'Wo sind die Lautsprecher?',
      topic: 'Lautsprecher',
      help: 'Such nach kleinen Löchern oder Schlitzen.',
      ease: 0.9,
      options: [
        { value: 'back', label: 'Hinten' },
        { value: 'edge', label: 'Am schmalen Rand' },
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
      id: 'hdmi',
      text: 'Gibt es neben dem Ladeanschluss noch einen zweiten flachen Anschluss?',
      topic: 'Zweiter Anschluss',
      help: 'Er ist für den Fernseher und etwas breiter als Micro-USB.',
      ease: 0.9,
      options: yesNo,
    },
    {
      id: 'sd',
      text: 'Gibt es am Rand eine kleine Klappe für eine Speicherkarte?',
      topic: 'Klappe für Speicherkarte',
      ease: 0.9,
      options: yesNo,
    },
    {
      id: 'length',
      text: 'Wie lang ist die lange Seite?',
      label: 'Länge',
      help: 'Miss das ganze Gerät ohne Hülle.',
      ease: 0.5,
      ordered: true,
      options: [
        { value: '16', label: '16 cm' },
        { value: '18', label: '18 bis 18,6 cm' },
        { value: '19', label: '19 bis 19,3 cm' },
        { value: '20', label: '20,2 cm' },
        { value: '21.5', label: '21,4 cm' },
        { value: '23', label: '23,1 cm' },
        { value: '24', label: '24 cm' },
        { value: '24.5', label: '24,6 oder 24,7 cm' },
        { value: '26', label: '25,9 bis 26,2 cm' },
      ],
    },
    {
      id: 'width',
      text: 'Wie lang ist die kurze Seite genau?',
      label: 'Breite',
      help: 'Miss ohne Hülle mit einem Lineal.',
      ease: 0.5,
      ordered: true,
      error: 0.08,
      options: [
        { value: '10', label: '10,3 cm' },
        { value: '11.5', label: '11,5 bis 11,8 cm' },
        { value: '12', label: '12 cm' },
        { value: '13', label: '12,7 oder 12,8 cm' },
        { value: '13.5', label: '13,7 cm' },
      ],
    },
    {
      id: 'depth',
      text: 'Wie dick ist es?',
      topic: 'Dicke',
      help: 'Miss mit einem Lineal. Vier gestapelte 1-Euro-Münzen sind gut 9 mm hoch.',
      ease: 0.5,
      ordered: true,
      error: 0.1,
      options: [
        { value: 'thin', label: 'Dünner als der Stapel', hint: 'Knapp 8 mm' },
        { value: 'mid', label: 'Etwa so dick', hint: '8,6 bis 9,8 mm' },
        { value: 'fat', label: 'Dicker als der Stapel', hint: '10,3 bis 11,5 mm' },
      ],
    },
    {
      id: 'weight',
      text: 'Wie viel wiegt es?',
      topic: 'Gewicht',
      help: 'Leg es ohne Hülle auf die Küchenwaage.',
      ease: 0.4,
      ordered: true,
      error: 0.08,
      options: [
        { value: '290', label: '280 bis 305 g' },
        { value: '315', label: '310 bis 320 g' },
        { value: '340', label: '335 bis 346 g' },
        { value: '365', label: '354 bis 375 g' },
        { value: '400', label: '390 bis 415 g' },
        { value: '433', label: '430 bis 435 g' },
        { value: '470', label: '465 bis 470 g' },
        { value: '500', label: '490 bis 505 g' },
        { value: '550', label: '545 bis 570 g' },
      ],
    },
    {
      id: 'qi',
      text: 'Lädt es kabellos?',
      topic: 'Kabelloses Laden',
      help: 'Leg es auf ein Ladegerät für Handys, falls du eins hast.',
      ease: 0.45,
      options: yesNo,
    },
  ],
  devices: [
    { id: 'kindle-fire-1', name: 'Kindle Fire (1. Generation)', year: 2011, modelNumbers: ['D01400'], colors: [black], traits: first, tip: TIP_FIRST },
    { id: 'kindle-fire-2', name: 'Kindle Fire (2. Generation)', year: 2012, modelNumbers: ['KFOT'], colors: [black], traits: first, tip: TIP_FIRST },
    { id: 'kindle-fire-hd-7-2012', name: 'Kindle Fire HD 7 (2012)', year: 2012, modelNumbers: ['KFTT', 'X43Z60'], colors: [black], traits: { ...strip, size: '7', length: '19', width: '13.5', depth: 'fat', weight: '400' } },
    { id: 'kindle-fire-hd-8-9', name: 'Kindle Fire HD 8.9 (2012)', year: 2012, modelNumbers: ['KFJWI', 'KFJWA', '3HT7G'], colors: [black], traits: { ...strip, size: '9', length: '24', depth: 'mid', weight: '550' } },
    { id: 'kindle-fire-hd-7-2013', name: 'Kindle Fire HD 7 (2013)', year: 2013, modelNumbers: ['KFSOWI', 'P48WVB4'], colors: [black], traits: { ...angled, sd: 'no', camera: 'no', frontCamera: 'none', size: '7', length: '19', width: '13', depth: 'fat', weight: '340' }, tip: 'Er ist so kantig wie der teurere Kindle Fire HDX 7, hat aber gar keine Kamera.' },
    { id: 'kindle-fire-hdx-7', name: 'Kindle Fire HDX 7 (2013)', year: 2013, modelNumbers: ['C9R6QM'], colors: [black], traits: { ...angled, camera: 'no', frontCamera: 'long', size: '7', length: '18', width: '13', depth: 'mid', weight: '290' }, tip: 'Er ist so kantig wie der Kindle Fire HD 7 aus demselben Jahr, hat aber eine Frontkamera.' },
    { id: 'kindle-fire-hdx-8-9', name: 'Kindle Fire HDX 8.9 (2013)', year: 2013, modelNumbers: ['GU045RW'], colors: [black], traits: { ...angled, camera: 'yes', size: '9', length: '23', depth: 'thin', weight: '365' }, tip: TIP_HDX },
    { id: 'fire-hdx-8-9', name: 'Fire HDX 8.9 (2014)', year: 2014, modelNumbers: [], colors: [black], traits: { ...angled, camera: 'yes', size: '9', length: '23', depth: 'thin' }, tip: TIP_HDX },
    { id: 'fire-hd-6', name: 'Fire HD 6 (2014)', year: 2014, modelNumbers: ['KFARWI', 'PW98VM'], colors: colors2014, traits: { ...plain, sd: 'no', size: '6', length: '16', width: '10', depth: 'fat', weight: '290', speakers: 'back' }, tip: 'Das kleinste Fire Tablet. Der Fire HD 7 aus demselben Jahr hat dieselben Farben.' },
    { id: 'fire-hd-7', name: 'Fire HD 7 (2014)', year: 2014, modelNumbers: ['KFASWI', 'SQ46CW'], colors: colors2014, traits: { ...plain, sd: 'no', size: '7', length: '19', width: '13', depth: 'fat', weight: '340', speakers: 'back' } },
    { id: 'fire-2015', name: 'Fire (2015)', year: 2015, modelNumbers: ['KFFOWI', 'SV98LN'], colors: colors2015, traits: { ...fire7, depth: 'fat', weight: '315', speakers: 'back' }, tip: 'Das Tablet heißt nur „Fire“, oft auch „Fire 7 von 2015“. Zuerst gab es nur Schwarz, die anderen Farben kamen 2016.' },
    { id: 'fire-hd-8-2015', name: 'Fire HD 8 (2015)', year: 2015, modelNumbers: ['KFMEWI', 'SG98EG'], colors: colors2015, traits: { ...hd8, depth: 'thin', weight: '315' }, tip: 'Er hat dieselben Farben wie der Fire HD 8 von 2016, ist aber mit knapp 8 mm deutlich dünner.' },
    { id: 'fire-hd-10-2015', name: 'Fire HD 10 (2015)', year: 2015, modelNumbers: ['KFTBWI', 'SR87CV'], colors: [black, white, c('Silver Aluminum', '#c9cbcd', 'silver', 'gray')], traits: { ...hd10, depth: 'thin', weight: '433' }, tip: 'Schwarz und Weiß sind aus glänzendem Kunststoff. 2016 kam eine Ausgabe mit silberner Rückseite aus Aluminium dazu.' },
    { id: 'fire-hd-8-2016', name: 'Fire HD 8 (2016)', year: 2016, modelNumbers: ['KFGIWI', 'PR53DC'], colors: colors2015, traits: { ...hd8, weight: '340' } },
    { id: 'fire-7-2017', name: 'Fire 7 (2017)', year: 2017, modelNumbers: ['KFAUWI', 'SR043KL'], colors: [...colors2017, yellow], traits: { ...fire7, weight: '290', speakers: 'back' }, tip: TIP_FIRE7 },
    { id: 'fire-hd-8-2017', name: 'Fire HD 8 (2017)', year: 2017, modelNumbers: ['KFDOWI', 'SX034QT'], colors: [...colors2017, yellow], traits: { ...hd8, weight: '365' }, tip: TIP_HD8 },
    { id: 'fire-hd-10-2017', name: 'Fire HD 10 (2017)', year: 2017, modelNumbers: ['KFSUWI', 'SL056ZE'], colors: colors2017, traits: { ...hd10, weight: '500', speakers: 'edge' }, tip: TIP_HD10 },
    { id: 'fire-hd-8-2018', name: 'Fire HD 8 (2018)', year: 2018, modelNumbers: ['KFKAWI', 'L5S83A'], colors: [...colors2017, yellow], traits: { ...hd8, weight: '365' }, tip: TIP_HD8 },
    { id: 'fire-7-2019', name: 'Fire 7 (2019)', year: 2019, modelNumbers: ['KFMUWI', 'M8S26G'], colors: [black, twilight, plum, c('Sage', '#8a9a83', 'green')], traits: { ...fire7, weight: '290' }, tip: TIP_FIRE7 },
    { id: 'fire-hd-10-2019', name: 'Fire HD 10 (2019)', year: 2019, modelNumbers: ['KFMAWI'], colors: [black, plum, twilight, white], traits: { ...hd10, usb: 'c', weight: '500' }, tip: TIP_HD10 },
    { id: 'fire-hd-8-2020', name: 'Fire HD 8 (2020)', year: 2020, modelNumbers: ['KFONWI', 'K72LL4'], colors: [black, twilight, plum, white], traits: { ...hd8wide, weight: '365', speakers: 'edge' }, tip: TIP_HD8_WIDE },
    { id: 'fire-hd-8-plus-2020', name: 'Fire HD 8 Plus (2020)', year: 2020, modelNumbers: ['KFONWI', 'K72LL3'], colors: [slate], traits: { ...hd8wide, weight: '365', speakers: 'edge', qi: 'yes' }, tip: TIP_PLUS },
    { id: 'fire-hd-10-2021', name: 'Fire HD 10 (2021)', year: 2021, modelNumbers: ['KFTRWI', 'T76N2B'], colors: [black, denim, c('Olive', '#7c7f63', 'green', 'gray'), c('Lavender', '#b5a9c9', 'purple')], traits: { ...hd10wide, weight: '470' }, tip: TIP_HD10_WIDE },
    { id: 'fire-hd-10-plus-2021', name: 'Fire HD 10 Plus (2021)', year: 2021, modelNumbers: ['KFTRPWI', 'T76N2P'], colors: [slate], traits: { ...hd10wide, weight: '470', qi: 'yes' }, tip: TIP_PLUS },
    { id: 'fire-7-2022', name: 'Fire 7 (2022)', year: 2022, modelNumbers: ['KFQUWI', 'P8AT8Z'], colors: [black, denim, rose], traits: { ...plain, size: '7', length: '18', width: '11.5', depth: 'mid', weight: '290', usb: 'c' }, tip: 'Der erste Fire 7 mit USB-C. Er ist gut einen Zentimeter kürzer als seine Vorgänger.' },
    { id: 'fire-hd-8-2022', name: 'Fire HD 8 (2022)', year: 2022, modelNumbers: ['KFRAWI', 'R2SP8T'], colors: [black, denim, rose], traits: { ...hd8wide, weight: '340' }, tip: TIP_HD8_WIDE },
    { id: 'fire-hd-8-plus-2022', name: 'Fire HD 8 Plus (2022)', year: 2022, modelNumbers: ['KFRAPWI', 'R2SP9T'], colors: [c('Gray', '#66696d', 'gray')], traits: { ...hd8wide, weight: '340', qi: 'yes' }, tip: TIP_PLUS },
    { id: 'fire-max-11', name: 'Fire Max 11 (2023)', year: 2023, modelNumbers: ['KFSNWI', 'SU8NST'], colors: [c('Gray', '#8b8e92', 'gray', 'silver')], traits: { ...plain, size: '11', length: '26', depth: 'thin', weight: '500', usb: 'c', jack: 'no' }, tip: 'Das größte Fire Tablet ist hinten aus Aluminium. An der langen Seite sind Kontakte für eine Tastatur, und die Einschalttaste erkennt deinen Fingerabdruck.' },
    { id: 'fire-hd-10-2023', name: 'Fire HD 10 (2023)', year: 2023, modelNumbers: ['KFTUWI'], colors: [black, c('Lilac', '#b9aacb', 'purple'), c('Ocean', '#6f94ad', 'blue')], traits: { ...hd10wide, weight: '433' }, tip: TIP_HD10_WIDE },
    { id: 'fire-hd-8-2024', name: 'Fire HD 8 (2024)', year: 2024, modelNumbers: ['KFRASWI', 'KFRAPWI'], colors: [black, c('Emerald', '#3f6f64', 'green'), c('Hibiscus', '#c4506b', 'pink', 'red')], traits: { ...hd8wide, weight: '340' }, tip: TIP_HD8_WIDE },
  ],
}
