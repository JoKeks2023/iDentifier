import type { Catalog, ColorFamily, Device, DeviceColor, TraitQuestion } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]

const questions: TraitQuestion[] = [
  {
    id: 'kind',
    text: 'Was ist es?',
    label: 'Art',
    ease: 1,
    error: 0.005,
    options: [
      { value: 'tablet', label: 'Tablet mit Ständer', hint: 'Hinten klappt ein Ständer aus, die Tastatur ist nur angesteckt' },
      { value: 'laptop', label: 'Laptop', hint: 'Bildschirm und Tastatur gehören fest zusammen' },
      { value: 'book', label: 'Laptop zum Trennen', hint: 'Der Bildschirm lässt sich abnehmen, das Scharnier ist eine dicke Rolle' },
      { value: 'pc', label: 'Großer Bildschirm-PC', hint: '28 Zoll, auf einem kleinen Kasten' },
      { value: 'duo', label: 'Handy zum Aufklappen', hint: 'Mit zwei Bildschirmen, wie ein Buch' },
      { value: 'over', label: 'Kopfhörer mit Bügel' },
      { value: 'buds', label: 'Ohrhörer', hint: 'Außen große, runde Scheiben' },
    ],
  },
  {
    id: 'plug',
    text: 'Wo steckt man das Ladekabel ein?',
    label: 'Ladeanschluss',
    help: 'Viele Modelle laden auch über USB-C. Gibt es dazu einen Magnetanschluss, zählt der.',
    ease: 0.97,
    error: 0.03,
    options: [
      { value: 'connect', label: 'Schmaler Schlitz mit Magnet', hint: 'Gut 2 cm lang, mit vielen feinen Kontakten' },
      { value: 'dots', label: 'Schräge Kante mit Magnet', hint: 'Mit fünf runden Kontakten' },
      { value: 'usbc', label: 'Nur USB-C', hint: 'Klein und rundum oval' },
      { value: 'micro', label: 'Micro-USB', hint: 'Klein, unten schmaler als oben' },
      { value: 'pin', label: 'Rundes Loch', hint: 'Ohne Magnet' },
    ],
  },
  {
    id: 'breadth',
    text: 'Wie breit ist das Tablet?',
    label: 'Breite',
    help: 'Miss die lange Seite, ohne Tastatur.',
    ease: 0.96,
    error: 0.03,
    ordered: true,
    options: [
      { value: 's', label: 'Klein', hint: 'Knapp 25 cm' },
      { value: 'm', label: 'Mittel', hint: 'Etwa 27 cm' },
      { value: 'l', label: 'Groß', hint: 'Etwa 29 cm' },
    ],
  },
  {
    id: 'wide',
    text: 'Wie breit ist der Laptop?',
    label: 'Breite des Laptops',
    help: 'Miss zugeklappt die lange Seite.',
    ease: 0.96,
    error: 0.03,
    ordered: true,
    options: [
      { value: 's', label: 'Klein', hint: 'Unter 29 cm' },
      { value: 'm', label: 'Mittel', hint: '30 bis 31 cm' },
      { value: 'l', label: 'Groß', hint: '32 bis 35 cm' },
    ],
  },
  {
    id: 'usb',
    text: 'Welche USB-Buchsen sind an den Seiten?',
    label: 'USB-Buchsen',
    help: 'Groß ist die alte, eckige Buchse. Klein ist USB-C, rundum oval. Micro-USB und die Buchse für den Bildschirm zählen nicht.',
    ease: 0.96,
    error: 0.03,
    options: [
      { value: 'a', label: 'Nur große', hint: 'Beim Laptop zum Trennen sind es zwei' },
      { value: 'c1', label: 'Nur eine kleine' },
      { value: 'c2', label: 'Nur zwei kleine' },
      { value: 'ac', label: 'Große und eine kleine' },
      { value: 'acc', label: 'Eine große und zwei kleine' },
      { value: 'accc', label: 'Eine große und drei kleine' },
    ],
  },
  {
    id: 'jack',
    text: 'Hat das Tablet eine Kopfhörerbuchse?',
    topic: 'Kopfhörerbuchse',
    help: 'Ein rundes Loch am Rand, 3,5 mm groß.',
    ease: 0.98,
    error: 0.02,
    options: yesNo,
  },
  {
    id: 'win',
    text: 'Ist neben dem Bildschirm ein Windows-Zeichen im Glas?',
    label: 'Windows-Taste im Glas',
    help: 'Halte das Tablet quer. Das Zeichen ist eine Taste zum Tippen.',
    ease: 0.98,
    error: 0.02,
    options: [
      { value: 'bottom', label: 'Unten in der Mitte' },
      { value: 'side', label: 'Rechts am Rand' },
      { value: 'none', label: 'Nein' },
    ],
  },
  {
    id: 'stand',
    text: 'Wie stellt sich der Ständer hinten auf?',
    label: 'Ständer',
    ease: 0.95,
    error: 0.03,
    options: [
      { value: 'one', label: 'Eine Stellung', hint: 'Er klappt nur ganz auf' },
      { value: 'two', label: 'Zwei Stellungen', hint: 'Er rastet zweimal ein' },
      { value: 'three', label: 'Drei Stellungen', hint: 'Er rastet dreimal ein' },
      { value: 'free', label: 'Stufenlos', hint: 'Er hält in jeder Schräge' },
    ],
  },
  {
    id: 'thick',
    text: 'Wie dick ist das Tablet?',
    label: 'Dicke',
    ease: 0.95,
    error: 0.03,
    options: [
      { value: 'thin', label: 'Dünn', hint: 'Unter 1 cm' },
      { value: 'thick', label: 'Dick', hint: 'Etwa 1,3 cm' },
    ],
  },
  {
    id: 'vents',
    text: 'Läuft oben um den Rand ein schmaler Schlitz?',
    topic: 'Lüftungsschlitz',
    help: 'Durch ihn bläst der Lüfter. Schau von der Seite auf die Kante hinter dem Glas.',
    ease: 0.93,
    error: 0.05,
    options: yesNo,
  },
  {
    id: 'print',
    text: 'Was steht hinten auf dem Tablet?',
    label: 'Aufdruck hinten',
    ease: 0.97,
    error: 0.03,
    options: [
      { value: 'surface', label: 'Das Wort Surface' },
      { value: 'windows', label: 'Das Windows-Zeichen', hint: 'Vier Quadrate' },
    ],
  },
  {
    id: 'door',
    text: 'Ist unter dem Ständer eine kleine Klappe?',
    topic: 'Klappe unter dem Ständer',
    help: 'Dahinter steckt der Speicher. Ein Schlitz für eine Speicherkarte zählt nicht.',
    ease: 0.92,
    error: 0.05,
    options: yesNo,
  },
  {
    id: 'crease',
    text: 'Läuft außen quer über den Deckel ein Knick?',
    topic: 'Knick im Deckel',
    help: 'Dort klappt der Bildschirm nach vorn, bis über die Tastatur.',
    ease: 0.98,
    error: 0.02,
    options: yesNo,
  },
  {
    id: 'deck',
    text: 'Woraus ist die Fläche neben dem Touchpad?',
    label: 'Handauflage',
    ease: 0.97,
    error: 0.03,
    options: [
      { value: 'fabric', label: 'Stoff', hint: 'Weich, wie Wildleder' },
      { value: 'metal', label: 'Metall', hint: 'Glatt und kühl' },
      { value: 'plastic', label: 'Kunststoff' },
    ],
  },
  {
    id: 'corners',
    text: 'Wie sind die Ecken vom Bild?',
    label: 'Ecken vom Bild',
    help: 'Das geht nur mit eingeschaltetem Bildschirm.',
    ease: 0.9,
    error: 0.04,
    options: [
      { value: 'square', label: 'Eckig' },
      { value: 'round', label: 'Rund' },
    ],
  },
  {
    id: 'copilot',
    text: 'Ist rechts neben der Leertaste eine Taste mit einer Schleife?',
    topic: 'Copilot-Taste',
    help: 'Die Copilot-Taste zeigt ein Band mit zwei Bögen.',
    ease: 0.95,
    error: 0.04,
    options: yesNo,
  },
  {
    id: 'card',
    text: 'Gibt es am Rand einen Schlitz für Speicherkarten?',
    label: 'Speicherkarte',
    ease: 0.95,
    error: 0.04,
    options: [
      { value: 'none', label: 'Nein' },
      { value: 'micro', label: 'Kleiner Schlitz', hint: 'Für microSD, gut 1 cm breit' },
      { value: 'sd', label: 'Großer Schlitz', hint: 'Für SD-Karten, gut 2 cm breit' },
    ],
  },
  {
    id: 'rear',
    text: 'Welche USB-Buchsen sind hinten am Kasten?',
    label: 'Buchsen hinten',
    help: 'Groß ist die alte, eckige Buchse. Klein ist USB-C, rundum oval.',
    ease: 0.97,
    error: 0.02,
    options: [
      { value: 'a4', label: 'Vier große' },
      { value: 'a4c1', label: 'Vier große, eine kleine' },
      { value: 'a2c3', label: 'Zwei große, drei kleine' },
    ],
  },
  {
    id: 'lens',
    text: 'Ist außen auf der Rückseite eine Kamera?',
    topic: 'Kamera außen',
    ease: 0.99,
    error: 0.01,
    options: [
      { value: 'yes', label: 'Ja', hint: 'Drei Linsen in einem Block' },
      { value: 'no', label: 'Nein', hint: 'Die einzige Kamera ist innen über dem Bildschirm' },
    ],
  },
  {
    id: 'turn',
    text: 'Lassen sich die Ohrmuscheln ganz umdrehen?',
    topic: 'Muscheln drehbar',
    help: 'Eine halbe Drehung, bis die Polster nach außen zeigen.',
    ease: 0.93,
    error: 0.05,
    options: yesNo,
  },
]

const platinum = c('Platin', '#d0d2d6', 'silver', 'gray')
const black = c('Schwarz', '#2b2c30', 'black', 'gray')
const matte = c('Mattschwarz', '#26272a', 'black', 'gray')
const sandstone = c('Sandstein', '#cbb1a0', 'gold', 'pink', 'orange')
const iceBlue = c('Eisblau', '#a9b8cc', 'blue', 'gray', 'silver')
const sage = c('Salbei', '#a7b3a0', 'green', 'gray')
const graphite = c('Graphit', '#55575b', 'gray', 'black')
const sapphire = c('Saphir', '#8c9bb8', 'blue', 'gray')
const dune = c('Dune', '#cdbda9', 'gold', 'orange', 'pink')
const ocean = c('Ocean', '#7f97a6', 'blue', 'green', 'gray')
const violet = c('Violet', '#b9b0c8', 'purple', 'pink', 'gray')
const glacier = c('Glacier', '#f0f1f1', 'white', 'silver')
/** Beim 13,5″-Laptop entscheidet die Farbe, ob neben der Tastatur Stoff oder Metall ist. */
const deck = (value: string, color: DeviceColor): DeviceColor => ({ ...color, traits: { deck: value } })

type Traits = Device['traits']
const d = (id: string, name: string, year: number, modelNumbers: string[], colors: DeviceColor[], traits: Traits, tip?: string): Device => ({
  id, name, year, modelNumbers, colors, traits, ...(tip && { tip }),
})

/** Die ersten vier: breites 16:9-Glas, Ladeanschluss an der schrägen Kante */
const early: Traits = { kind: 'tablet', plug: 'dots', breadth: 'm', usb: 'a', jack: 'yes', win: 'bottom', door: 'no' }
/** Surface Pro 3 bis 7 */
const pro: Traits = { kind: 'tablet', plug: 'connect', breadth: 'l', usb: 'a', jack: 'yes', win: 'none', stand: 'free', thick: 'thin', vents: 'yes', print: 'windows', door: 'no' }
/** 13-Zoll-Bildschirm mit schmalem Rand */
const pro13: Traits = { kind: 'tablet', plug: 'connect', breadth: 'l', usb: 'c2', jack: 'no', win: 'none', stand: 'free', thick: 'thin', vents: 'yes', door: 'yes' }
const pro12: Traits = { kind: 'tablet', plug: 'usbc', breadth: 'm', usb: 'c2', jack: 'no', win: 'none', stand: 'free', thick: 'thin', vents: 'no' }
const go: Traits = { kind: 'tablet', plug: 'connect', breadth: 's', usb: 'c1', jack: 'yes', win: 'none', stand: 'free', thick: 'thin', vents: 'no', print: 'windows', door: 'no' }
/** Surface Laptop 1 bis 5 */
const lap: Traits = { kind: 'laptop', plug: 'connect', wide: 'm', usb: 'ac', crease: 'no', corners: 'square', copilot: 'no', card: 'none' }
const lap15: Traits = { ...lap, wide: 'l', deck: 'metal' }
const lapGo: Traits = { ...lap, wide: 's', deck: 'metal' }
/** Ab 2024: schmaler Rand, runde Ecken im Bild */
const slim: Traits = { ...lap, usb: 'acc', deck: 'metal', corners: 'round', copilot: 'yes' }
const slim15: Traits = { ...slim, wide: 'l', card: 'micro' }
const slim13: Traits = { ...slim, wide: 's', plug: 'usbc' }
const studio: Traits = { kind: 'laptop', plug: 'connect', wide: 'l', crease: 'yes', deck: 'metal', copilot: 'no' }
const book: Traits = { kind: 'book', plug: 'connect', wide: 'm', card: 'sd' }

const PRO_1_2 = 'Pro 1 und Pro 2 sind gleich dick und beide schwarz. Hinten auf dem ersten ist das Windows-Zeichen, auf dem zweiten steht Surface. Der Ständer rastet beim zweiten zweimal ein.'
const PRO_4_6 = 'Pro 4, das Pro von 2017 und Pro 6 sehen fast gleich aus. Schwarz gab es nur das Pro 6. In Platin hilft die Nummer unter dem Ständer: 1724 ist ein Pro 4. Bei 1796 hilft nur der Name in den Einstellungen unter „System“ und „Info“.'
const PRO_7 = 'Pro 7 und Pro 7+ unterscheidest du unter dem Ständer: Nur das 7+ hat dort eine kleine Klappe für den Speicher. Die Nummer ist 1866 beim Pro 7, 1960 oder 1961 beim 7+.'
const PRO_9_12 = 'Pro 9, 10, 11 und 12 sind außen fast gleich. Graphit und Forest gab es nur beim Pro 9, Dune erst ab dem Pro 11. Sonst hilft die Nummer unter dem Ständer. Pro 11 und 12 teilen sich auch die Nummern, da hilft nur der Name in den Einstellungen.'
const PRO_12 = 'Beide 12-Zoll-Modelle sehen gleich aus. Schwarz gibt es nur beim neueren, Ocean nur beim älteren. Die Nummer unter dem Ständer ist 2109 oder 2110 beim älteren, 2148 bis 2150 beim neueren.'
const GO = 'Das erste Go hat einen breiteren schwarzen Rand um das Bild. Go 2, 3 und 4 sehen gleich aus, Schwarz gab es nur beim Go 3. Die Nummer 2067 gehört zum Go 4. Go 2 und Go 3 teilen sich 1901 und 1926.'
const LAP_1_2 = 'Laptop 1 und 2 sind außen gleich. Graphitgold gab es nur beim ersten, Schwarz nur beim zweiten.'
const LAP_3_5 = 'Laptop 3, 4 und 5 sind außen gleich. Kobaltblau gab es nur beim 3., Eisblau nur beim 4., Salbei nur beim 5. Sonst hilft die Nummer auf der Unterseite. Laptop 4 und 5 teilen sich 1950, 1951 und 1979.'
const LAP_6 = 'Der Laptop 6 sieht aus wie der Laptop 5, ist aber 2 mm dicker. Ihn gab es nur für Firmen, und nicht jeder hat die Copilot-Taste. Die Nummer unten ist 2033 oder 2035.'
const LAP_7_8 = 'Laptop 7 und 8 sehen gleich aus und teilen sich sogar die Nummern. Saphir gab es nur beim 7., Jade nur beim 8. Sicher ist nur der Name in den Einstellungen unter „System“ und „Info“.'
const LAP_13 = 'Die 13-Zoll-Laptops sehen gleich aus. Schwarz gibt es nur beim Modell mit der Nummer 2145, Ocean nur bei dem mit der Nummer 2095. Mit Intel-Chip ist es die 2156.'
const LAP_GO = 'Die drei Laptop Go sehen gleich aus. Salbei gab es erst ab dem Go 2. Das erste hat die Nummer 1943. Go 2 und Go 3 teilen sich die 2013, da hilft nur der Name in den Einstellungen.'
const BOOKS = 'Book 2 und Book 3 sehen gleich aus. Die Nummer steht hinten auf dem abnehmbaren Bildschirm: 1832 oder 1793 beim Book 2, 1900 oder 1899 beim Book 3.'

const devices: Device[] = [
  d('rt', 'Surface RT', 2012, ['1516'], [c('Dunkles Titan', '#3a3b3f', 'black', 'gray')], { ...early, stand: 'one', thick: 'thin', vents: 'no' }, 'Verkauft wurde es nur als „Surface“. Es ist so breit wie das erste Pro, aber viel dünner.'),
  d('pro-1', 'Surface Pro (2013)', 2013, ['1514'], [c('Schwarz', '#303135', 'black', 'gray')], { ...early, stand: 'one', thick: 'thick', vents: 'yes', print: 'windows' }, PRO_1_2),
  d('surface-2', 'Surface 2', 2013, ['1572'], [c('Silber', '#c9cbcf', 'silver', 'gray')], { ...early, stand: 'two', thick: 'thin', vents: 'no', print: 'surface' }),
  d('pro-2', 'Surface Pro 2', 2013, ['1601'], [c('Schwarz', '#303135', 'black', 'gray')], { ...early, stand: 'two', thick: 'thick', vents: 'yes', print: 'surface' }, PRO_1_2),
  d('pro-3', 'Surface Pro 3', 2014, ['1631'], [c('Silber', '#c6c8cc', 'silver', 'gray')], { ...pro, win: 'side', print: 'surface' }),
  d('surface-3', 'Surface 3', 2015, ['1645', '1657'], [c('Silber', '#c6c8cc', 'silver', 'gray')], { kind: 'tablet', plug: 'micro', breadth: 'm', usb: 'a', jack: 'yes', win: 'side', stand: 'three', thick: 'thin', vents: 'no', door: 'no' }),
  d('pro-4', 'Surface Pro 4', 2015, ['1724'], [platinum], pro, PRO_4_6),
  d('pro-5', 'Surface Pro (2017)', 2017, ['1796', '1807'], [platinum], pro, PRO_4_6),
  d('pro-6', 'Surface Pro 6', 2018, ['1796'], [platinum, black], pro, PRO_4_6),
  d('pro-7', 'Surface Pro 7', 2019, ['1866'], [platinum, black], { ...pro, usb: 'ac' }, PRO_7),
  d('pro-7-plus', 'Surface Pro 7+', 2021, ['1960', '1961'], [platinum, black], { ...pro, usb: 'ac', door: 'yes' }, PRO_7),
  d('pro-x', 'Surface Pro X', 2019, ['1876', '2010'], [black, platinum], { ...pro13, vents: 'no' }, 'Das Pro X ist mit gut 7 mm das dünnste mit 13 Zoll und hat keinen Lüftungsschlitz. Platin gab es erst ab 2020.'),
  d('pro-8', 'Surface Pro 8', 2021, ['1983', '1982'], [platinum, graphite], { ...pro13, jack: 'yes' }, 'Das Pro 8 ist das letzte Surface Pro mit Kopfhörerbuchse. Sonst sieht es aus wie das Pro 9.'),
  d('pro-9', 'Surface Pro 9', 2022, ['2038'], [platinum, graphite, sapphire, c('Forest', '#656e54', 'green', 'gray')], pro13, PRO_9_12),
  d('pro-9-5g', 'Surface Pro 9 mit 5G', 2022, ['1996', '1997'], [platinum], pro13, 'Außen sieht es aus wie das Pro 9 mit Intel-Chip. Sicher ist die Nummer unter dem Ständer: 1996 oder 1997 mit 5G, 2038 mit Intel.'),
  d('pro-10', 'Surface Pro 10 for Business', 2024, ['2079', '2077'], [platinum, black], pro13, PRO_9_12),
  d('pro-11', 'Surface Pro 11', 2024, ['2076', '2085', '2077', '2103'], [platinum, black, sapphire, dune], pro13, PRO_9_12),
  d('pro-12-inch', 'Surface Pro (12″, 2025)', 2025, ['2109', '2110'], [platinum, ocean, violet], pro12, PRO_12),
  d('pro-12', 'Surface Pro 12 (13″, 2026)', 2026, ['2076', '2085', '2077', '2078', '2103'], [platinum, black, dune], pro13, PRO_9_12),
  d('pro-12-inch-2', 'Surface Pro (12″, 2026)', 2026, ['2148', '2149', '2150'], [platinum, black, violet], pro12, PRO_12),
  d('go', 'Surface Go', 2018, ['1824', '1825'], [platinum], go, GO),
  d('go-2', 'Surface Go 2', 2020, ['1901', '1926', '1927'], [platinum], go, GO),
  d('go-3', 'Surface Go 3', 2021, ['1901', '1926', '2022'], [platinum, matte], go, GO),
  d('go-4', 'Surface Go 4', 2023, ['2067'], [platinum], go, GO),

  d('book', 'Surface Book', 2015, ['1703'], [platinum], { ...book, usb: 'a' }, 'Die Nummer steht hinten auf dem abnehmbaren Bildschirm. Es gab auch eine etwas dickere Tastatur mit stärkerer Grafik.'),
  d('book-2-13', 'Surface Book 2 (13,5″)', 2017, ['1832'], [platinum], { ...book, usb: 'ac' }, BOOKS),
  d('book-2-15', 'Surface Book 2 (15″)', 2017, ['1793'], [platinum], { ...book, wide: 'l', usb: 'ac' }, BOOKS),
  d('book-3-13', 'Surface Book 3 (13,5″)', 2020, ['1900'], [platinum], { ...book, usb: 'ac' }, BOOKS),
  d('book-3-15', 'Surface Book 3 (15″)', 2020, ['1899'], [platinum], { ...book, wide: 'l', usb: 'ac' }, BOOKS),

  d('laptop-1', 'Surface Laptop', 2017, ['1769', '1782'], [platinum, c('Burgunder', '#7b2d3b', 'red', 'purple'), c('Kobaltblau', '#3f5578', 'blue', 'gray'), c('Graphitgold', '#b5a88f', 'gold', 'gray')], { ...lap, usb: 'a', deck: 'fabric' }, LAP_1_2),
  d('laptop-2', 'Surface Laptop 2', 2018, ['1769'], [platinum, black, c('Burgunder', '#7b2d3b', 'red', 'purple'), c('Kobaltblau', '#3f5578', 'blue', 'gray')], { ...lap, usb: 'a', deck: 'fabric' }, LAP_1_2),
  d('laptop-3-13', 'Surface Laptop 3 (13,5″)', 2019, ['1867', '1868'], [deck('fabric', platinum), deck('metal', matte), deck('metal', sandstone), deck('fabric', c('Kobaltblau', '#3f5578', 'blue', 'gray'))], { ...lap, deck: ['fabric', 'metal'] }, LAP_3_5),
  d('laptop-3-15', 'Surface Laptop 3 (15″)', 2019, ['1872', '1873'], [platinum, matte], lap15, LAP_3_5),
  d('laptop-4-13', 'Surface Laptop 4 (13,5″)', 2021, ['1950', '1951', '1958', '1959'], [deck('fabric', platinum), deck('fabric', iceBlue), deck('metal', matte), deck('metal', sandstone)], { ...lap, deck: ['fabric', 'metal'] }, LAP_3_5),
  d('laptop-4-15', 'Surface Laptop 4 (15″)', 2021, ['1952', '1953', '1978', '1979'], [platinum, matte], lap15, LAP_3_5),
  d('laptop-5-13', 'Surface Laptop 5 (13,5″)', 2022, ['1950', '1951'], [deck('fabric', platinum), deck('metal', matte), deck('metal', sage), deck('metal', sandstone)], { ...lap, deck: ['fabric', 'metal'] }, LAP_3_5),
  d('laptop-5-15', 'Surface Laptop 5 (15″)', 2022, ['1979'], [platinum, matte], lap15, LAP_3_5),
  d('laptop-6-13', 'Surface Laptop 6 (13,5″)', 2024, ['2033'], [platinum, black], { ...lap, deck: 'metal', copilot: ['yes', 'no'] }, LAP_6),
  d('laptop-6-15', 'Surface Laptop 6 (15″)', 2024, ['2035'], [platinum, black], { ...lap15, usb: 'acc', copilot: ['yes', 'no'] }, LAP_6),
  d('laptop-7-13', 'Surface Laptop 7 (13,8″)', 2024, ['2036', '2107', '2119'], [platinum, black, sapphire, dune], slim, LAP_7_8),
  d('laptop-7-15', 'Surface Laptop 7 (15″)', 2024, ['2037', '2108'], [platinum, black], slim15, LAP_7_8),
  d('laptop-13', 'Surface Laptop (13″, 2025)', 2025, ['2095'], [platinum, ocean, violet], slim13, LAP_13),
  d('laptop-8-13', 'Surface Laptop 8 (13,8″)', 2026, ['2036', '2107'], [platinum, black, dune, c('Jade', '#8fa596', 'green', 'gray')], slim, LAP_7_8),
  d('laptop-8-15', 'Surface Laptop 8 (15″)', 2026, ['2037', '2108'], [platinum, black], slim15, LAP_7_8),
  d('laptop-13-intel', 'Surface Laptop (13″, Intel, 2026)', 2026, ['2156'], [platinum], slim13, LAP_13),
  d('laptop-13-2', 'Surface Laptop (13″, 2026)', 2026, ['2145'], [platinum, black, violet], slim13, LAP_13),
  d('laptop-ultra', 'Surface Laptop Ultra', 2026, ['2115'], [platinum, c('Nightfall', '#23262d', 'black', 'blue', 'gray')], { kind: 'laptop', plug: 'usbc', wide: 'l', usb: 'accc', crease: 'no', deck: 'metal', copilot: 'yes', card: 'sd' }, 'Das Ladekabel hält mit einem Magneten, der Anschluss ist trotzdem USB-C. Es ist das einzige Surface mit großer HDMI-Buchse.'),
  d('laptop-go', 'Surface Laptop Go', 2020, ['1943'], [platinum, iceBlue, sandstone], lapGo, LAP_GO),
  d('laptop-go-2', 'Surface Laptop Go 2', 2022, ['2013'], [platinum, iceBlue, sandstone, sage], lapGo, LAP_GO),
  d('laptop-go-3', 'Surface Laptop Go 3', 2023, ['2013'], [platinum, iceBlue, sandstone, sage], lapGo, LAP_GO),
  d('laptop-se', 'Surface Laptop SE', 2022, ['2016'], [c('Glacier', '#e3e5e8', 'white', 'silver', 'gray')], { ...lapGo, plug: 'pin', deck: 'plastic' }, 'Ihn gab es nur für Schulen. Er ist ganz aus Kunststoff.'),
  d('laptop-studio', 'Surface Laptop Studio', 2021, ['1964'], [platinum], { ...studio, usb: 'c2', card: 'none' }),
  d('laptop-studio-2', 'Surface Laptop Studio 2', 2023, ['2029'], [platinum], { ...studio, usb: 'acc', card: 'micro' }),

  d('studio-1', 'Surface Studio', 2016, [], [platinum], { kind: 'pc', rear: 'a4' }),
  d('studio-2', 'Surface Studio 2', 2018, ['1707'], [platinum], { kind: 'pc', rear: 'a4c1' }),
  d('studio-2-plus', 'Surface Studio 2+', 2022, ['2028'], [platinum], { kind: 'pc', rear: 'a2c3' }),

  d('duo', 'Surface Duo', 2020, ['1930'], [glacier], { kind: 'duo', plug: 'usbc', lens: 'no' }),
  d('duo-2', 'Surface Duo 2', 2021, ['1968'], [glacier, c('Obsidian', '#26272b', 'black', 'gray')], { kind: 'duo', plug: 'usbc', lens: 'yes' }),

  d('headphones', 'Surface Headphones', 2018, ['1830'], [c('Hellgrau', '#d3d5d7', 'gray', 'silver', 'white')], { kind: 'over', plug: 'usbc', turn: 'no' }),
  d('headphones-2', 'Surface Headphones 2', 2020, ['1919'], [c('Hellgrau', '#d3d5d7', 'gray', 'silver', 'white'), matte], { kind: 'over', plug: 'usbc', turn: 'yes' }),
  d('earbuds', 'Surface Earbuds', 2020, ['1852', '1938'], [glacier, c('Graphit', '#55575b', 'gray', 'black')], { kind: 'buds', plug: 'usbc' }),
]

export const surfaceCatalog: Catalog = {
  id: 'surface',
  label: 'Surface',
  hint: 'Tablet, Laptop, PC, Handy und Kopfhörer',
  plural: 'Surface-Geräte',
  colorHelp: 'Es zählt die Farbe vom Gehäuse. Eine angesteckte Tastatur kann eine andere Farbe haben.',
  numberHelp: 'Vier Ziffern wie 1796, meist hinter dem Wort „Model“. Beim Tablet stehen sie unter dem aufgeklappten Ständer, beim Laptop auf der Unterseite.',
  devices,
  questions,
}
