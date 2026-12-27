import type { Catalog, ColorFamily, Device, DeviceColor, TraitQuestion } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
type Traits = Device['traits']
const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]

const questions: TraitQuestion[] = [
  {
    id: 'look',
    text: 'Was für ein Mac ist es?',
    label: 'Bauform',
    ease: 1,
    error: 0.02,
    options: [
      { value: 'laptop', label: 'Notebook' },
      { value: 'tube', label: 'Röhrenbildschirm', hint: 'Alles in einem dicken Gehäuse' },
      { value: 'lamp', label: 'Halbkugel mit Bildschirm', hint: 'Das Display sitzt an einem Metallarm' },
      { value: 'tower', label: 'Turm mit vier Griffen', hint: 'Kunststoff, abgerundete Ecken' },
      { value: 'cube', label: 'Würfel', hint: 'Schwebt in durchsichtigem Kunststoff' },
    ],
  },
  {
    id: 'shell',
    text: 'Wie sieht das Gehäuse aus?',
    topic: 'Gehäuse',
    ease: 1,
    options: [
      { value: 'clam', label: 'Rund und farbig', hint: 'Mit ausklappbarem Tragegriff' },
      { value: 'white', label: 'Weißer Kunststoff', hint: 'Eckig, schlicht' },
      { value: 'curved', label: 'Schwarzer Kunststoff', hint: 'Geschwungen, vor 2001' },
      { value: 'metal', label: 'Metall', hint: 'Silbern oder grau' },
    ],
  },
  {
    id: 'size',
    text: 'Wie groß ist das Display?',
    label: 'Displaygröße',
    help: 'Miss die Bildfläche schräg von Ecke zu Ecke.',
    ease: 0.85,
    ordered: true,
    options: [
      { value: '12', label: '12 Zoll', hint: 'etwa 31 cm' },
      { value: '14', label: '14 Zoll', hint: 'etwa 36 cm' },
      { value: '15', label: '15 Zoll', hint: 'etwa 38 cm' },
      { value: '17', label: '17 Zoll', hint: 'etwa 43 cm' },
      { value: '20', label: '20 Zoll', hint: 'etwa 51 cm' },
    ],
  },
  {
    id: 'cd',
    text: 'Wie kommt die CD hinein?',
    topic: 'CD',
    ease: 0.95,
    options: [
      { value: 'tray', label: 'In eine Schublade', hint: 'Sie fährt heraus oder wird gezogen' },
      { value: 'slot', label: 'In einen schmalen Schlitz' },
    ],
  },
  {
    id: 'front',
    text: 'Wie sieht die Vorderseite aus?',
    topic: 'Vorderseite',
    ease: 0.9,
    options: [
      { value: 'g3', label: 'Blau und weiß', hint: 'An der Seite steht groß „G3“' },
      { value: 'graphite', label: 'Grau, matt', hint: 'Laufwerke hinter grauen Klappen' },
      { value: 'silver', label: 'Glatt und silbern', hint: 'Laufwerke ohne sichtbare Kanten' },
      { value: 'mirror', label: 'Verspiegelte Klappen', hint: 'Darunter vier runde Löcher' },
    ],
  },
  {
    id: 'frame',
    text: 'Woraus ist das Metallgehäuse?',
    topic: 'Metall',
    ease: 0.7,
    options: [
      { value: 'titan', label: 'Titan', hint: 'Dunkler, mit hellem Kunststoffrand, schwarze Tasten' },
      { value: 'alu', label: 'Aluminium', hint: 'Heller, silberne Tasten' },
    ],
  },
  {
    id: 'firewire',
    text: 'Gibt es einen FireWire-Anschluss?',
    topic: 'FireWire',
    help: 'Etwa so groß wie USB, eine Seite ist abgerundet. Daneben steht ein Symbol wie ein dreiarmiger Stern.',
    ease: 0.8,
    options: yesNo,
  },
  {
    id: 'usb',
    text: 'Gibt es USB-Anschlüsse?',
    topic: 'USB',
    ease: 0.9,
    options: yesNo,
  },
]

// iMac G3 und iBook gab es in durchscheinenden Farben mit eigenen Namen
const bondi = c('Bondi Blue', '#1f93a8', 'blue', 'green')
const blueberry = c('Blueberry', '#3f7fd6', 'blue')
const fruits = [blueberry, c('Strawberry', '#e14d6b', 'pink', 'red'), c('Lime', '#8cc33f', 'green', 'yellow'), c('Tangerine', '#f28a2e', 'orange'), c('Grape', '#7a56a8', 'purple')]
const graphite = c('Graphite', '#66696f', 'gray', 'black')
const indigo = c('Indigo', '#33539a', 'blue', 'purple')
const snow = c('Snow', '#f3f4f5', 'white')
const white = [c('Weiß', '#f3f4f5', 'white')]
const alu = [c('Silber', '#cfd1d5', 'silver', 'gray')]
const black = [c('Schwarz', '#2a2a2d', 'black')]

const tube: Traits = { look: 'tube', size: '15', cd: 'slot' }
const lamp: Traits = { look: 'lamp', cd: 'tray' }
const tower: Traits = { look: 'tower', firewire: 'yes', usb: 'yes' }
const clam: Traits = { look: 'laptop', shell: 'clam', size: '12', cd: 'tray', usb: 'yes' }
const ibook: Traits = { look: 'laptop', shell: 'white', firewire: 'yes', usb: 'yes' }
const g3Book: Traits = { look: 'laptop', shell: 'curved', size: '14', cd: 'tray' }
const g4Book: Traits = { look: 'laptop', shell: 'metal', cd: 'slot', firewire: 'yes', usb: 'yes' }

const TIP_IMAC = 'Beim iMac G3 verrät die Farbe das Baujahr am besten. Indigo, Graphite und Snow gab es in mehreren Jahren.'
const TIP_BOOK = 'Das iBook G3 hat eine Schublade für CDs, das iBook G4 einen Schlitz.'
const d = (id: string, name: string, year: number, modelNumbers: string[], colors: DeviceColor[], traits: Traits, tip?: string): Device => ({ id, name, year, modelNumbers, colors, traits, tip })

export const retroCatalog: Catalog = {
  id: 'retro',
  label: 'Retro-Mac',
  hint: 'iMac G3, iBook, PowerBook',
  colorHelp: 'Gemeint ist das Gehäuse. Alter Kunststoff vergilbt mit den Jahren.',
  numberHelp: 'Sie steht auf der Unterseite oder Rückseite, bei iBook und PowerBook manchmal im Akkufach. Vor 2003 begann sie mit „M“ statt „A“.',
  questions,
  devices: [
    d('imac-g3-1998', 'iMac G3 (1998)', 1998, ['M4984'], [bondi], { ...tube, cd: 'tray', firewire: 'no' }),
    d('imac-g3-early-1999', 'iMac G3 (Anfang 1999)', 1999, ['M4984'], fruits, { ...tube, cd: 'tray', firewire: 'no' }),
    d('imac-g3-late-1999', 'iMac G3 (Ende 1999)', 1999, ['M5521'], [...fruits, graphite], { ...tube, firewire: ['yes', 'no'] }, TIP_IMAC),
    d('imac-g3-2000', 'iMac G3 (Sommer 2000)', 2000, ['M5521'], [indigo, c('Ruby', '#a32a45', 'red', 'pink'), c('Sage', '#6d9a80', 'green'), graphite, snow], { ...tube, firewire: ['yes', 'no'] }, TIP_IMAC),
    d('imac-g3-early-2001', 'iMac G3 (Anfang 2001)', 2001, ['M5521'], [indigo, graphite, c('Blue Dalmatian', '#7fa3d8', 'blue', 'white'), c('Flower Power', '#e9d5e2', 'white', 'pink')], { ...tube, firewire: 'yes' }, TIP_IMAC),
    d('imac-g3-mid-2001', 'iMac G3 (Sommer 2001)', 2001, ['M5521'], [indigo, graphite, snow], { ...tube, firewire: 'yes' }, TIP_IMAC),
    d('emac', 'eMac (2002 bis 2005)', 2002, ['A1002'], white, { ...tube, cd: 'tray', firewire: 'yes', size: '17' }),
    d('imac-g4-15', 'iMac G4 (15″)', 2002, ['M6498'], white, { ...lamp, size: '15' }),
    d('imac-g4-17', 'iMac G4 (17″)', 2002, ['M6498'], white, { ...lamp, size: '17' }),
    d('imac-g4-20', 'iMac G4 (20″)', 2003, ['A1065'], white, { ...lamp, size: '20' }),

    d('powermac-g3', 'Power Mac G3 (blau-weiß)', 1999, ['M5183'], [c('Blau und Weiß', '#4d8fc0', 'blue', 'white')], { ...tower, front: 'g3' }),
    d('powermac-g4', 'Power Mac G4 (Graphite)', 1999, ['M5183'], [graphite], { ...tower, front: 'graphite' }),
    d('powermac-g4-qs', 'Power Mac G4 (Quicksilver)', 2001, ['M8493'], [c('Silber', '#b9bdc4', 'silver', 'gray')], { ...tower, front: 'silver' }),
    d('powermac-g4-mdd', 'Power Mac G4 (Mirrored Drive Doors)', 2002, ['M8570'], [c('Silber', '#b9bdc4', 'silver', 'gray')], { ...tower, front: 'mirror' }),
    d('cube', 'Power Mac G4 Cube', 2000, ['M7886'], [c('Silber', '#c4c7cc', 'silver', 'gray', 'white')], { look: 'cube', cd: 'slot' }),

    d('ibook-clam-1999', 'iBook G3 (rund, 1999)', 1999, ['M2453'], [c('Blueberry', '#4aa3d6', 'blue'), c('Tangerine', '#f28a2e', 'orange'), graphite], { ...clam, firewire: 'no' }, 'Indigo und Key Lime gab es nur 2000, Blueberry und Tangerine nur davor. In Graphite hilft der FireWire-Anschluss.'),
    d('ibook-clam-2000', 'iBook G3 (rund, FireWire, 2000)', 2000, ['M6411'], [indigo, c('Key Lime', '#c4dd4a', 'green', 'yellow'), graphite], { ...clam, firewire: 'yes' }, 'Indigo und Key Lime gab es nur 2000, Blueberry und Tangerine nur davor. In Graphite hilft der FireWire-Anschluss.'),
    d('ibook-g3-12', 'iBook G3 (12″, weiß)', 2001, ['M6497', 'A1005'], white, { ...ibook, size: '12', cd: 'tray' }, TIP_BOOK),
    d('ibook-g3-14', 'iBook G3 (14″, weiß)', 2002, ['A1007'], white, { ...ibook, size: '14', cd: 'tray' }, TIP_BOOK),
    d('ibook-g4-12', 'iBook G4 (12″)', 2003, ['A1054', 'A1133'], white, { ...ibook, size: '12', cd: 'slot' }, TIP_BOOK),
    d('ibook-g4-14', 'iBook G4 (14″)', 2003, ['A1055', 'A1134'], white, { ...ibook, size: '14', cd: 'slot' }, TIP_BOOK),
    d('pb-g3-1998', 'PowerBook G3 (1998)', 1998, ['M4753'], black, { look: 'laptop', shell: 'curved', cd: 'tray', usb: 'no', firewire: 'no' }),
    d('pb-g3-1999', 'PowerBook G3 (1999)', 1999, ['M5343'], black, { ...g3Book, usb: 'yes', firewire: 'no' }),
    d('pb-g3-2000', 'PowerBook G3 (FireWire, 2000)', 2000, ['M7572'], black, { ...g3Book, usb: 'yes', firewire: 'yes' }),
    d('pb-g4-titan', 'PowerBook G4 (15″, Titan)', 2001, ['M5884', 'M8407', 'A1001', 'A1025'], [c('Titan', '#a3a6ab', 'silver', 'gray')], { ...g4Book, size: '15', frame: 'titan' }),
    d('pb-g4-12', 'PowerBook G4 (12″)', 2003, ['A1010', 'A1104'], alu, { ...g4Book, size: '12', frame: 'alu' }),
    d('pb-g4-15', 'PowerBook G4 (15″, Aluminium)', 2003, ['A1046', 'A1095', 'A1106', 'A1138'], alu, { ...g4Book, size: '15', frame: 'alu' }),
    d('pb-g4-17', 'PowerBook G4 (17″)', 2003, ['A1013', 'A1052', 'A1085', 'A1107', 'A1139'], alu, { ...g4Book, size: '17', frame: 'alu' }),
  ],
}
