import type { Catalog, ColorFamily, Device, DeviceColor } from './types'

type Traits = Device['traits']
const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
/** Farbe, bei der auch der Rand um das Display anders aussieht */
const rim = (color: DeviceColor, value: string): DeviceColor => ({ ...color, traits: { rim: value } })

const black = c('Black', '#2a2b2d', 'black')
const white = c('White', '#f1f1ee', 'white')
const graphite = c('Graphite', '#48494c', 'gray', 'black')
const darkRim = ['gray', 'black']
const silverGray = c('Silver-Gray', '#a9abad', 'gray', 'silver')
const tungsten = c('Tungsten', '#6b6c6e', 'gray')
const paperwhite6 = [black, c('Raspberry', '#a8405c', 'pink', 'red'), c('Jade', '#6d9284', 'green')]
const metallic6 = [c('Metallic Black', '#35363a', 'black', 'gray'), c('Metallic Jade', '#74988a', 'green'), c('Metallic Raspberry', '#a5486a', 'pink', 'red')]
const paperwhite5 = [black, c('Denim', '#4e6580', 'blue'), c('Agave Green', '#6f8274', 'green')]
const seaglass = rim(c('Seaglass Green', '#a9c4b6', 'green'), 'color')
const fig = rim(c('Fig', '#75505f', 'purple', 'red'), 'color')

// Merkmale, die sich ganze Baureihen teilen
const old: Traits = { front: 'deep', light: 'no', warm: 'no', auto: 'no', qi: 'no', screen: 'mono' }
const board: Traits = { ...old, type: 'keyboard', jack: 'yes', usb: 'micro', rim: 'white' }
const dx: Traits = { ...board, size: 'l', length: '26', power: 'top', surface: 'metal' }
const pad: Traits = { ...old, type: 'pad', size: 's', length: '17', jack: 'no', usb: 'micro', power: 'bottom', grip: 'no', surface: 'plastic' }
const basic: Traits = { ...old, type: 'touch', size: 's', jack: 'no', usb: 'micro', power: 'bottom', grip: 'no', surface: 'plastic', rim: 'black' }
const basic11: Traits = { ...basic, length: '16', light: 'yes', usb: 'c' }
const paper: Traits = { ...basic, length: '17', light: 'yes' }
const flush: Traits = { ...paper, front: 'flush' }
const paper5: Traits = { ...flush, size: 'm', length: '17.5', usb: 'c', warm: 'yes', back: 'smile' }
const paper6: Traits = { ...flush, size: 'm', length: '17.5', usb: 'c', warm: 'yes' }
const oasis: Traits = { type: 'side', front: 'flush', light: 'yes', jack: 'no', usb: 'micro', power: 'top', grip: 'yes', screen: 'mono', qi: 'no', rim: 'black' }
const oasis7: Traits = { ...oasis, size: 'm', length: '16', surface: 'metal', auto: 'yes' }
const scribe: Traits = { type: 'touch', size: 'l', length: '23', front: 'flush', light: 'yes', warm: 'yes', jack: 'no', usb: 'c', grip: 'yes', screen: 'mono', surface: 'metal' }
const scribe3: Traits = { ...scribe, size: 'xl', length: '24.5', grip: 'no', power: 'side' }
const new26: Traits = { type: 'touch', front: 'flush', light: 'yes', jack: 'no', usb: 'c', power: 'side', grip: 'no', qi: 'no', screen: 'mono', rim: darkRim }
const small26: Traits = { ...new26, size: 's', length: '15', warm: 'no', auto: 'no' }
const big26: Traits = { ...new26, size: 'm', length: '17.5', warm: 'yes', auto: 'no' }
const signature26: Traits = { ...big26, auto: 'yes', surface: 'metal' }

const TIP_K45 = 'Beide sehen gleich aus und haben dieselbe Modellnummer. Der Kindle von 2011 ist silbergrau, der von 2012 schwarz.'
const TIP_PW = 'Schau auf die Rückseite: Beim Paperwhite 1 steht dort „kindle“, beim Paperwhite 2 „amazon“ in glänzendem Schwarz. Beim Paperwhite 3 ist „amazon“ nur eingeprägt, und die Schrift vorne ist kaum zu sehen.'
const TIP_K78 = 'Der Kindle von 2014 ist kantig und fast 17 cm lang. Der von 2016 ist rundlich und einen knappen Zentimeter kürzer.'
const TIP_K10 = 'Hinten ist nur der Amazon-Pfeil, ohne das Wort „amazon“. Der Kindle von 2016 sieht ähnlich aus, hat aber kein Licht. Diesen Kindle gab es auch für Kinder, mit bunter Hülle.'
const TIP_K11 = 'Den Kindle gab es 2022 und 2024 im gleichen Gehäuse. Blau ist immer der von 2022, grün immer der von 2024. Bei Schwarz hilft nur die Modellnummer.'
const TIP_OASIS = 'Oasis 2 und 3 sehen gleich aus. Nur beim Oasis 3 kannst du das Licht wärmer stellen. Sonst hilft die Modellnummer.'
const TIP_PW5 = 'Die Signature Edition lädt auch kabellos und passt die Helligkeit von selbst an. Von außen sind beide gleich. Die Ausgabe für Kinder ist dasselbe Gerät mit Hülle.'
const TIP_PW6 = 'Die Signature Edition schimmert wie Autolack, der normale Paperwhite ist matt. Gleich groß ist auch der Kindle Colorsoft, der zeigt Farben.'
const TIP_COLOR = 'Der Colorsoft sieht aus wie ein Paperwhite, zeigt Buchcover aber in Farbe. Die Signature Edition passt die Helligkeit von selbst an.'
const TIP_SCRIBE = 'Der Scribe von 2022 und der von 2024 haben dieselbe Modellnummer. Der von 2024 hat einen weißen Rand um das Display.'
const TIP_SCRIBE3 = 'Beim Scribe ohne Licht ist der Rand hellgrau, beim normalen Scribe weiß und beim Scribe Colorsoft dunkelgrau oder feigenfarben.'
const TIP_2026 = 'Seit 2026 sitzt die Einschalttaste rechts am Rand. Bei den älteren Geräten in dieser Größe ist sie unten.'

const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]

export const kindleCatalog: Catalog = {
  id: 'kindle',
  label: 'Kindle',
  hint: 'Lesegeräte, auch Paperwhite, Oasis und Scribe',
  colorHelp: 'Schau auf die Rückseite. Vorne ist der Rand oft schwarz, auch wenn das Gerät bunt ist. Die Hülle zählt nicht.',
  numberHelp: 'Sie steht sehr klein hinten auf dem Gerät, meist ganz unten. Neuere Geräte nennen ihr Modell auch in den Einstellungen unter „Geräteinformationen“.',
  questions: [
    {
      id: 'type',
      text: 'Was gibt es vorne außer dem Display?',
      topic: 'Tasten vorne',
      ease: 1,
      error: 0.03,
      options: [
        { value: 'touch', label: 'Nichts', hint: 'Du tippst nur auf das Display' },
        { value: 'side', label: 'Zwei Tasten daneben', hint: 'Zum Blättern, auf einem breiten Rand' },
        { value: 'marks', label: 'Striche und Punkte daneben', hint: 'Links und rechts, zum Drücken' },
        { value: 'home', label: 'Eine Taste darunter', hint: 'Mit vier kurzen Strichen' },
        { value: 'pad', label: 'Ein paar Tasten darunter', hint: 'In der Mitte eine viereckige' },
        { value: 'keyboard', label: 'Eine Tastatur', hint: 'Mit allen Buchstaben' },
      ],
    },
    {
      id: 'size',
      text: 'Wie groß ist das Display?',
      label: 'Display',
      help: 'Miss schräg von Ecke zu Ecke, ohne den Rand.',
      ease: 0.95,
      ordered: true,
      options: [
        { value: 's', label: '15 cm', hint: '6 Zoll, kleiner als ein Taschenbuch' },
        { value: 'm', label: '17 bis 18 cm', hint: '6,8 oder 7 Zoll' },
        { value: 'l', label: '25 bis 26 cm', hint: 'Etwa 10 Zoll' },
        { value: 'xl', label: '28 cm', hint: '11 Zoll, fast wie ein Blatt Papier' },
      ],
    },
    {
      id: 'front',
      text: 'Ist die Vorderseite ganz glatt?',
      topic: 'Vorderseite',
      help: 'Streich mit dem Finger vom Rand auf das Display.',
      ease: 0.95,
      options: [
        { value: 'flush', label: 'Ja, ganz glatt', hint: 'Der Finger bleibt nirgends hängen' },
        { value: 'deep', label: 'Nein, da ist eine Kante', hint: 'Das Display liegt etwas tiefer' },
      ],
    },
    {
      id: 'usb',
      text: 'Welcher Ladeanschluss ist unten?',
      label: 'Ladeanschluss',
      ease: 0.95,
      error: 0.03,
      options: [
        { value: 'c', label: 'USB-C', hint: 'Oval, der Stecker passt in beide Richtungen' },
        { value: 'micro', label: 'Micro-USB', hint: 'Oben breiter als unten' },
        { value: 'mini', label: 'Mini-USB', hint: 'Fast quadratisch, sehr alt' },
      ],
    },
    {
      id: 'power',
      text: 'Wo ist die Taste zum Einschalten?',
      label: 'Einschalttaste',
      ease: 0.95,
      options: [
        { value: 'bottom', label: 'Unten am Rand', hint: 'Neben dem Ladeanschluss' },
        { value: 'side', label: 'Seitlich am Rand' },
        { value: 'top', label: 'Oben am Rand' },
        { value: 'back', label: 'Hinten' },
      ],
    },
    {
      id: 'light',
      text: 'Hat das Display ein eigenes Licht?',
      topic: 'Displaylicht',
      help: 'Kannst du damit im Dunkeln lesen?',
      ease: 0.9,
      options: yesNo,
    },
    {
      id: 'rim',
      text: 'Welche Farbe hat der Rand um das Display?',
      label: 'Rand vorne',
      ease: 1,
      options: [
        { value: 'black', label: 'Schwarz' },
        { value: 'gray', label: 'Grau' },
        { value: 'white', label: 'Weiß' },
        { value: 'color', label: 'Bunt', hint: 'Zum Beispiel blau, grün oder lila' },
      ],
    },
    {
      id: 'back',
      text: 'Was steht hinten auf dem Gerät?',
      label: 'Aufdruck hinten',
      help: 'Gemeint ist das große Zeichen in der Mitte.',
      ease: 0.9,
      options: [
        { value: 'kindle', label: 'Das Wort „kindle“' },
        { value: 'glossy', label: '„amazon“, glänzend schwarz' },
        { value: 'amazon', label: '„amazon“, eingeprägt', hint: 'In der Farbe der Rückseite' },
        { value: 'smile', label: 'Nur der Pfeil', hint: 'Er sieht aus wie ein Lächeln' },
      ],
    },
    {
      id: 'word',
      text: 'Wie gut siehst du vorne die Schrift „kindle“?',
      topic: 'Schrift vorne',
      help: 'Sie steht unter dem Display.',
      ease: 0.9,
      options: [
        { value: 'bright', label: 'Gut, sie ist hell' },
        { value: 'dark', label: 'Kaum, sie ist dunkel', hint: 'Nur bei schrägem Licht' },
      ],
    },
    {
      id: 'board',
      text: 'Wie sieht die Tastatur aus?',
      label: 'Tastatur',
      ease: 0.95,
      options: [
        { value: 'split', label: 'Schräg geteilt', hint: 'Mit eckigen Tasten in zwei Hälften' },
        { value: 'numbers', label: 'Gerade, mit Zahlen', hint: 'Oben ist eine Reihe mit Ziffern' },
        { value: 'letters', label: 'Gerade, ohne Zahlen', hint: 'Es gibt nur Buchstaben' },
      ],
    },
    {
      id: 'grip',
      text: 'Ist der Rand auf einer Seite viel breiter?',
      topic: 'Breiter Rand',
      help: 'Vergleiche links und rechts vom Display.',
      ease: 1,
      options: yesNo,
    },
    {
      id: 'surface',
      text: 'Wie ist die Rückseite?',
      label: 'Material hinten',
      ease: 0.85,
      options: [
        { value: 'plastic', label: 'Matter Kunststoff', hint: 'Oft leicht gummiert' },
        { value: 'shimmer', label: 'Schimmert wie Autolack', hint: 'Mit feinem Glitzer' },
        { value: 'metal', label: 'Metall', hint: 'Fühlt sich kühl und hart an' },
      ],
    },
    {
      id: 'edges',
      text: 'Wie ist die Rückseite am Rand geformt?',
      label: 'Kanten hinten',
      ease: 0.8,
      options: [
        { value: 'slope', label: 'Kantig und schräg' },
        { value: 'round', label: 'Weich und rund' },
      ],
    },
    {
      id: 'length',
      text: 'Wie lang ist das ganze Gerät?',
      label: 'Länge',
      help: 'Miss die lange Seite ohne Hülle.',
      ease: 0.5,
      ordered: true,
      options: [
        { value: '14', label: '14,3 cm' },
        { value: '15', label: '15,3 cm' },
        { value: '16', label: '15,7 bis 16,2 cm' },
        { value: '17', label: '16,5 bis 17,2 cm' },
        { value: '17.5', label: '17,4 bis 17,7 cm' },
        { value: '19', label: '19 cm' },
        { value: '20', label: '20 cm' },
        { value: '23', label: '23 cm' },
        { value: '24.5', label: '24,5 cm' },
        { value: '26', label: '26 cm' },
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
      id: 'screen',
      text: 'Zeigt das Display Farben?',
      topic: 'Farbdisplay',
      help: 'Zum Beispiel bei Buchcovern. Dafür muss es eingeschaltet sein.',
      ease: 0.85,
      error: 0.03,
      options: [
        { value: 'color', label: 'Ja, Farben' },
        { value: 'mono', label: 'Nein, nur Schwarz und Grau' },
      ],
    },
    {
      id: 'warm',
      text: 'Kannst du das Licht wärmer stellen?',
      topic: 'Warmes Licht',
      help: 'Wische von oben nach unten. Gibt es dort einen zweiten Regler für die Wärme?',
      ease: 0.65,
      options: yesNo,
    },
    {
      id: 'auto',
      text: 'Passt sich die Helligkeit von selbst an?',
      topic: 'Automatische Helligkeit',
      help: 'Wische von oben nach unten. Steht beim Helligkeitsregler „Auto“?',
      ease: 0.6,
      options: yesNo,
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
    { id: 'kindle-1', name: 'Kindle (1. Generation)', year: 2007, modelNumbers: ['D00111'], colors: [white], traits: { ...board, board: 'split', size: 's', length: '20', usb: 'mini', surface: 'plastic' }, tip: 'Der erste Kindle ist hinten gummiert, läuft wie ein Keil zu und hat vorne ein Rädchen zum Blättern durch die Menüs.' },
    { id: 'kindle-2', name: 'Kindle 2', year: 2009, modelNumbers: ['D00511', 'D00701'], colors: [white], traits: { ...board, board: 'numbers', size: 's', length: '20', grip: 'no', power: 'top', surface: 'metal' } },
    { id: 'kindle-dx', name: 'Kindle DX', year: 2009, modelNumbers: ['D00611'], colors: [white], traits: dx, tip: 'Der Kindle DX ist der große mit Tastatur. Er hat nur rechts Tasten zum Blättern. Es gibt ihn in Weiß und seit 2010 in Dunkelgrau.' },
    { id: 'kindle-dx-graphite', name: 'Kindle DX Graphite', year: 2010, modelNumbers: ['D00801'], colors: [graphite], traits: { ...dx, rim: darkRim } },
    { id: 'kindle-keyboard', name: 'Kindle Keyboard (3. Generation)', year: 2010, modelNumbers: ['D00901'], colors: [graphite, rim(white, 'white')], traits: { ...board, rim: darkRim, board: 'letters', size: 's', length: '19', grip: 'no', surface: 'plastic' }, tip: 'Er hieß zuerst einfach „Kindle“, viele nennen ihn auch Kindle 3.' },
    { id: 'kindle-4', name: 'Kindle (4. Generation)', year: 2011, modelNumbers: ['D01100'], colors: [silverGray], traits: { ...pad, rim: 'gray', back: 'kindle' }, tip: TIP_K45 },
    { id: 'kindle-touch', name: 'Kindle Touch (4. Generation)', year: 2011, modelNumbers: ['D01200'], colors: [silverGray], traits: { ...basic, type: 'home', length: '17', jack: 'yes', rim: 'gray' } },
    { id: 'kindle-5', name: 'Kindle (5. Generation)', year: 2012, modelNumbers: ['D01100'], colors: [black], traits: { ...pad, rim: 'black' }, tip: TIP_K45 },
    { id: 'paperwhite-1', name: 'Kindle Paperwhite 1 (5. Generation)', year: 2012, modelNumbers: ['EY21'], colors: [black], traits: { ...paper, back: 'kindle', word: 'bright' }, tip: TIP_PW },
    { id: 'paperwhite-2', name: 'Kindle Paperwhite 2 (6. Generation)', year: 2013, modelNumbers: ['DP75SDI'], colors: [black], traits: { ...paper, back: 'glossy', word: 'bright' }, tip: TIP_PW },
    { id: 'kindle-7', name: 'Kindle (7. Generation)', year: 2014, modelNumbers: ['WP63GW'], colors: [black], traits: { ...basic, length: '17', back: ['amazon', 'glossy'], edges: 'slope' }, tip: TIP_K78 },
    { id: 'voyage', name: 'Kindle Voyage (7. Generation)', year: 2014, modelNumbers: ['NM460GZ'], colors: [black], traits: { ...flush, type: ['marks', 'touch'], length: '16', auto: 'yes', power: 'back', surface: ['plastic', 'metal'] }, tip: 'Der Voyage ist der einzige Kindle mit Strichen und Punkten neben dem Display. Drückst du darauf, blättert er um.' },
    { id: 'paperwhite-3', name: 'Kindle Paperwhite 3 (7. Generation)', year: 2015, modelNumbers: ['DP75SDI'], colors: [{ ...black, traits: { word: 'dark' } }, rim(white, 'white')], traits: { ...paper, back: 'amazon', word: ['dark', 'bright'] }, tip: TIP_PW },
    { id: 'oasis-1', name: 'Kindle Oasis 1 (8. Generation)', year: 2016, modelNumbers: ['SW56RW'], colors: [black], traits: { ...oasis, size: 's', length: '14', warm: 'no' }, tip: 'Der erste Oasis ist fast quadratisch und auf einer Seite nur gut 3 mm dünn. Dazu gehörte eine Hülle mit eigenem Akku.' },
    { id: 'kindle-8', name: 'Kindle (8. Generation)', year: 2016, modelNumbers: ['SY69JL'], colors: [black, rim(white, 'white')], traits: { ...basic, length: '16', back: ['amazon', 'glossy'], edges: 'round' }, tip: TIP_K78 },
    { id: 'oasis-2', name: 'Kindle Oasis 2 (9. Generation)', year: 2017, modelNumbers: ['CW24WI'], colors: [c('Graphite', '#77797d', 'gray', 'silver'), c('Champagne Gold', '#cfb795', 'gold')], traits: { ...oasis7, warm: 'no' }, tip: TIP_OASIS },
    { id: 'paperwhite-4', name: 'Kindle Paperwhite 4 (10. Generation)', year: 2018, modelNumbers: ['PQ94WIF'], colors: [black, c('Twilight Blue', '#3f5c74', 'blue'), c('Plum', '#6c4358', 'purple', 'red'), c('Sage', '#8a9a83', 'green')], traits: { ...flush, back: 'amazon', word: 'bright' }, tip: 'Das ist der erste Paperwhite mit ganz glatter Vorderseite. Beim Nachfolger sitzt unten USB-C, und das Display ist größer.' },
    { id: 'kindle-10', name: 'Kindle (10. Generation)', year: 2019, modelNumbers: ['J9G29R'], colors: [black, rim(white, 'white')], traits: { ...basic, length: '16', light: 'yes', back: 'smile' }, tip: TIP_K10 },
    { id: 'oasis-3', name: 'Kindle Oasis 3 (10. Generation)', year: 2019, modelNumbers: ['S8IN4O'], colors: [c('Graphite', '#77797d', 'gray', 'silver'), c('Champagne Gold', '#cfb795', 'gold')], traits: { ...oasis7, warm: 'yes' }, tip: TIP_OASIS },
    { id: 'paperwhite-5', name: 'Kindle Paperwhite 5 (11. Generation)', year: 2021, modelNumbers: ['M2L3EK'], colors: paperwhite5, traits: paper5, tip: TIP_PW5 },
    { id: 'paperwhite-5-signature', name: 'Kindle Paperwhite 5 Signature Edition (11. Generation)', year: 2021, modelNumbers: ['M2L4EK'], colors: paperwhite5, traits: { ...paper5, auto: 'yes', qi: 'yes' }, tip: TIP_PW5 },
    { id: 'kindle-11', name: 'Kindle (11. Generation, 2022)', year: 2022, modelNumbers: ['C2V2L3'], colors: [black, rim(c('Denim', '#5b7189', 'blue'), 'color')], traits: basic11, tip: TIP_K11 },
    { id: 'scribe-1', name: 'Kindle Scribe (2022)', year: 2022, modelNumbers: ['C4A6T4'], colors: [tungsten], traits: { ...scribe, rim: ['black', 'gray'] }, tip: TIP_SCRIBE },
    { id: 'kindle-11-2024', name: 'Kindle (11. Generation, 2024)', year: 2024, modelNumbers: ['RS23CV'], colors: [black, rim(c('Matcha', '#b3bf97', 'green'), 'color')], traits: basic11, tip: TIP_K11 },
    { id: 'paperwhite-6', name: 'Kindle Paperwhite 6 (12. Generation)', year: 2024, modelNumbers: ['SA568B'], colors: paperwhite6, traits: paper6, tip: TIP_PW6 },
    { id: 'paperwhite-6-signature', name: 'Kindle Paperwhite 6 Signature Edition (12. Generation)', year: 2024, modelNumbers: ['SA569P'], colors: metallic6, traits: { ...paper6, surface: 'shimmer', auto: 'yes', qi: 'yes' }, tip: TIP_PW6 },
    { id: 'colorsoft-signature', name: 'Kindle Colorsoft Signature Edition (2024)', year: 2024, modelNumbers: ['SA59CP'], colors: [metallic6[0]], traits: { ...paper6, surface: 'shimmer', auto: 'yes', qi: 'yes', screen: 'color' }, tip: TIP_COLOR },
    { id: 'scribe-2', name: 'Kindle Scribe (2024)', year: 2024, modelNumbers: ['C4A6T4'], colors: [tungsten, metallic6[1]], traits: { ...scribe, rim: 'white' }, tip: TIP_SCRIBE },
    { id: 'colorsoft', name: 'Kindle Colorsoft (2025)', year: 2025, modelNumbers: ['SA59CP'], colors: [black], traits: { ...paper6, screen: 'color' }, tip: TIP_COLOR },
    { id: 'scribe-3-dark', name: 'Kindle Scribe ohne Displaylicht (2025)', year: 2025, modelNumbers: [], colors: [graphite], traits: { ...scribe3, light: 'no', warm: 'no', auto: 'no', rim: 'gray' }, tip: TIP_SCRIBE3 },
    { id: 'scribe-3', name: 'Kindle Scribe (2025)', year: 2025, modelNumbers: [], colors: [graphite], traits: { ...scribe3, rim: 'white' }, tip: TIP_SCRIBE3 },
    { id: 'scribe-colorsoft', name: 'Kindle Scribe Colorsoft (2025)', year: 2025, modelNumbers: [], colors: [graphite, fig], traits: { ...scribe3, screen: 'color', rim: darkRim }, tip: TIP_SCRIBE3 },
    { id: 'kindle-2026', name: 'Kindle (2026)', year: 2026, modelNumbers: ['Z8PC57'], colors: [graphite, rim(c('Ube', '#a99bc4', 'purple'), 'color')], traits: { ...small26, surface: 'plastic' }, tip: TIP_2026 },
    { id: 'kindle-2026-aluminum', name: 'Kindle Aluminium (2026)', year: 2026, modelNumbers: ['LP38MA'], colors: [rim(c('Alpine Sky', '#a8c0d3', 'blue', 'silver'), 'color'), seaglass], traits: { ...small26, surface: 'metal' }, tip: TIP_2026 },
    { id: 'paperwhite-7', name: 'Kindle Paperwhite 7 (2026)', year: 2026, modelNumbers: ['Z4P32D'], colors: [graphite], traits: { ...big26, surface: 'plastic' }, tip: TIP_2026 },
    { id: 'paperwhite-7-signature', name: 'Kindle Paperwhite 7 Signature Edition (2026)', year: 2026, modelNumbers: ['Z4P36D'], colors: [graphite, seaglass], traits: signature26, tip: TIP_2026 },
    { id: 'colorsoft-2026', name: 'Kindle Colorsoft (2026)', year: 2026, modelNumbers: ['T3R8L5'], colors: [graphite], traits: { ...big26, screen: 'color', surface: 'plastic' }, tip: TIP_2026 },
    { id: 'colorsoft-2026-signature', name: 'Kindle Colorsoft Signature Edition (2026)', year: 2026, modelNumbers: ['T3R8L7'], colors: [graphite, fig], traits: { ...signature26, screen: 'color' }, tip: TIP_2026 },
  ],
}
