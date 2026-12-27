import type { Catalog, ColorFamily, Device, DeviceColor, TraitQuestion } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]
type Traits = Device['traits']

const all: TraitQuestion[] = [
  {
    id: 'held',
    text: 'Wie ist es gebaut?',
    label: 'Bauform',
    ease: 1,
    error: 0.02,
    options: [
      { value: 'tall', label: 'Hochkant', hint: 'Bildschirm oben, Tasten darunter' },
      { value: 'wide', label: 'Quer', hint: 'Tasten links und rechts vom Bildschirm' },
      { value: 'clam', label: 'Zum Aufklappen' },
      { value: 'slab', label: 'Zwei Bildschirme, nicht klappbar', hint: 'Flach wie ein Keil' },
      { value: 'goggles', label: 'Wie eine Brille auf einem Ständer', hint: 'Man schaut von vorne hinein' },
    ],
  },
  {
    id: 'media',
    text: 'Womit startet man ein Spiel?',
    label: 'Spiele',
    ease: 1,
    error: 0.06,
    options: [
      { value: 'cart', label: 'Mit einem Modul', hint: 'Eine dicke Kassette aus Kunststoff' },
      { value: 'disc', label: 'Mit einer Disc' },
      { value: 'none', label: 'Spiele sind schon drauf', hint: 'Es gibt keinen Einschub' },
    ],
  },
  {
    id: 'box',
    text: 'Welcher Konsole sieht sie am ähnlichsten?',
    label: 'Bauform',
    help: 'Die Farbe ist hier noch egal.',
    ease: 0.8,
    error: 0.08,
    options: [
      { value: 'nes', label: 'Eckige Kiste', hint: 'Zweifarbig grau, vorne eine Klappe' },
      { value: 'nestop', label: 'Klein mit rundem Buckel', hint: 'Module stecken oben, zwei rote Schalter' },
      { value: 'snes', label: 'Flach und abgerundet', hint: 'Module stecken oben' },
      { value: 'snesus', label: 'Kantig mit lila Schiebern', hint: 'Module stecken oben, zwei Stufen' },
      { value: 'snesjr', label: 'Klein und rundlich mit lila Tasten', hint: 'Beide Tasten sitzen links' },
      { value: 'n64', label: 'Geschwungen', hint: 'Vier Controller-Buchsen vorne' },
      { value: 'cube', label: 'Würfel mit Griff' },
      { value: 'wii', label: 'Schmal wie ein Buch', hint: 'Schlitz für die Disc vorne' },
      { value: 'wiimini', label: 'Rot-schwarz mit Klappdeckel' },
      { value: 'wiiu', label: 'Lang und rundlich', hint: 'Dazu gehört ein Controller mit Bildschirm' },
    ],
  },
  {
    id: 'screens',
    text: 'Wie viele Bildschirme hat es?',
    topic: 'Bildschirme',
    ease: 1,
    error: 0.01,
    options: [
      { value: '1', label: 'Einen' },
      { value: '2', label: 'Zwei übereinander' },
    ],
  },
  {
    id: 'cams',
    text: 'Wie viele Kameras sind außen auf dem Deckel?',
    topic: 'Kameras außen',
    ease: 0.97,
    options: [
      { value: '0', label: 'Keine' },
      { value: '1', label: 'Eine' },
      { value: '2', label: 'Zwei nebeneinander' },
    ],
  },
  {
    id: 'nub',
    text: 'Gibt es rechts über den Tasten einen winzigen zweiten Stick?',
    topic: 'Kleiner C-Stick',
    help: 'Ein grauer oder bunter Knubbel, kaum größer als eine Erbse.',
    ease: 0.95,
    options: yesNo,
  },
  {
    id: 'slider',
    text: 'Gibt es neben dem oberen Bildschirm einen 3D-Regler?',
    topic: '3D-Regler',
    ease: 0.95,
    options: yesNo,
  },
  {
    id: 'width',
    text: 'Wie breit ist es zugeklappt?',
    topic: 'Breite',
    help: 'Miss die lange Seite. Ein Geldschein über 50 Euro ist 14 cm lang.',
    ease: 0.85,
    options: [
      { value: 's', label: 'Unter 14,5 cm' },
      { value: 'l', label: 'Über 14,5 cm' },
    ],
  },
  {
    id: 'lcd',
    text: 'Zeigt der Bildschirm Farben?',
    topic: 'Farbdisplay',
    ease: 0.9,
    options: yesNo,
  },
  {
    id: 'batt',
    text: 'Welche Batterien gehören hinein?',
    label: 'Batterien',
    help: 'Öffne die Klappe auf der Rückseite.',
    ease: 0.93,
    options: [
      { value: '4aa', label: 'Vier große (AA)' },
      { value: '2aa', label: 'Zwei große (AA)' },
      { value: '2aaa', label: 'Zwei kleine (AAA)' },
      { value: 'akku', label: 'Keine, es hat einen Akku' },
    ],
  },
  {
    id: 'lamp',
    text: 'Was macht die Taste mit der Sonne?',
    topic: 'Licht-Taste',
    help: 'Sie sitzt in der Mitte über den Tasten.',
    ease: 0.85,
    error: 0.06,
    options: [
      { value: 'off', label: 'Licht an und aus' },
      { value: 'bright', label: 'Heller und dunkler', hint: 'Ganz aus geht das Licht nicht' },
    ],
  },
  {
    id: 'joycon',
    text: 'Lassen sich die Controller links und rechts abnehmen?',
    topic: 'Controller abnehmbar',
    ease: 0.98,
    error: 0.02,
    options: yesNo,
  },
  {
    id: 'stand',
    text: 'Wie sieht der Ständer auf der Rückseite aus?',
    topic: 'Ständer',
    ease: 0.95,
    options: [
      { value: 'narrow', label: 'Schmale Klappe', hint: 'Nur an einer Ecke, darunter der Kartenschlitz' },
      { value: 'wide', label: 'Breite Klappe', hint: 'Über die ganze Breite' },
      { value: 'bar', label: 'Schmaler Bügel', hint: 'U-förmig, über die ganze Breite' },
    ],
  },
  {
    id: 'tiny',
    text: 'Ist es nur etwa 10 cm breit?',
    topic: 'Winzig',
    help: 'Das Gerät ist kaum breiter als eine Bankkarte (8,6 cm) und nur etwa halb so hoch wie breit.',
    ease: 0.93,
    error: 0.03,
    options: yesNo,
  },
  {
    id: 'mini',
    text: 'Passt die ganze Konsole auf eine Hand?',
    topic: 'Mini-Ausgabe',
    ease: 0.97,
    error: 0.02,
    options: yesNo,
  },
  {
    id: 'gcports',
    text: 'Sind unter einer Klappe vier runde Buchsen für alte Controller?',
    topic: 'GameCube-Buchsen',
    help: 'Wenn die Konsole steht, oben. Wenn sie liegt, an der Seite.',
    ease: 0.93,
    options: yesNo,
  },
  {
    id: 'digital',
    text: 'Wie viele Bildanschlüsse sind auf der Rückseite?',
    topic: 'Videoanschlüsse',
    help: 'Neben „ANALOG AV OUT“ steht bei älteren Geräten auch „DIGITAL AV OUT“.',
    ease: 0.85,
    options: [
      { value: 'yes', label: 'Zwei', hint: 'Analog und digital' },
      { value: 'no', label: 'Einer', hint: 'Nur analog' },
    ],
  },
]

const black = c('Schwarz', '#2a2b2e', 'black')
const white = c('Weiß', '#f3f3f1', 'white')
const silver = c('Silber', '#c3c6cb', 'silver', 'gray')
const red = c('Rot', '#c8283a', 'red')
const blue = c('Blau', '#3a63b0', 'blue')
const gray = c('Grau', '#c4c3bf', 'gray', 'white')
const pink = c('Rosa', '#f0b3c4', 'pink')
const neon = c('Neon-Blau und Neon-Rot', '#1fb6d9', 'blue', 'red')

const tall: Traits = { held: 'tall', screens: '1', batt: '2aa' }
const wide: Traits = { tiny: 'no', held: 'wide', screens: '1', lcd: 'yes', joycon: 'no' }
const clam: Traits = { held: 'clam', lcd: 'yes', batt: 'akku' }
const sp: Traits = { ...clam, screens: '1' }
const ds: Traits = { ...clam, screens: '2', cams: '0', nub: 'no', slider: 'no' }
const dsi: Traits = { ...ds, cams: '1' }
const n3ds: Traits = { ...clam, screens: '2', cams: '2', nub: 'no', slider: 'yes' }
const switchTraits: Traits = { ...wide, joycon: 'yes', batt: 'akku' }

const TIP_SWITCH = 'Die Switch von 2017 und die mit längerer Akkulaufzeit von 2019 sehen gleich aus. Auf der Rückseite steht unten winzig HAC-001 oder HAC-001(-01). Die Seriennummer beginnt bei der alten mit XA, bei der neuen mit XK.'
const TIP_SP = 'Auf dem Aufkleber der Rückseite steht AGS-001 oder AGS-101. Der AGS-101 hat das deutlich hellere Display.'
const TIP_WII = 'Bei der Wii Family Edition steht das Logo quer, weil sie liegen soll. GameCube-Spiele laufen darauf nicht.'
const TIP_CUBE = 'Unten auf dem Aufkleber steht DOL-001 oder DOL-101.'

const TIP_USA = 'Dieses Modell gab es offiziell nur in Nord- und Südamerika. In Europa sah das Super Nintendo runder aus und hatte bunte Tasten am Controller.'

export const nintendoHomeCatalog: Catalog = {
  id: 'nintendo-home',
  label: 'Konsole',
  hint: 'Für den Fernseher',
  plural: 'Konsolen',
  colorHelp: 'Es zählt das Gehäuse.',
  numberHelp: 'Sie steht auf dem Aufkleber hinten oder unten und sieht aus wie DOL-001 oder RVL-001.',
  questions: all.filter((q) => ['media', 'box', 'mini', 'gcports', 'digital'].includes(q.id)),
  devices: [
    { id: 'nes', name: 'Nintendo Entertainment System', year: 1987, modelNumbers: ['NES-001', 'NESE-001'], colors: [gray], traits: { media: 'cart', box: 'nes', mini: 'no' } },
    { id: 'snes', name: 'Super Nintendo', year: 1992, modelNumbers: ['SNSP-001', 'SNSP-001A'], colors: [gray], traits: { media: 'cart', box: 'snes', mini: 'no' } },
    { id: 'nes-101', name: 'Nintendo Entertainment System (Modell von 1993)', year: 1993, modelNumbers: ['NES-101'], colors: [gray], traits: { media: 'cart', box: 'nestop', mini: 'no' }, tip: 'Dieses Modell kam nie nach Europa. Unten auf dem Aufkleber steht NES-101.' },
    { id: 'snes-us', name: 'Super Nintendo (USA)', year: 1991, modelNumbers: ['SNS-001'], colors: [c('Grau und Lila', '#c9c8ce', 'gray', 'white', 'purple')], traits: { media: 'cart', box: 'snesus', mini: 'no' }, tip: TIP_USA },
    { id: 'snes-101', name: 'Super Nintendo (kleines Modell von 1997)', year: 1997, modelNumbers: ['SNS-101'], colors: [c('Grau und Lila', '#c9c8ce', 'gray', 'white', 'purple')], traits: { media: 'cart', box: 'snesjr', mini: 'no' }, tip: TIP_USA },
    { id: 'n64', name: 'Nintendo 64', year: 1997, modelNumbers: ['NUS-001'], colors: [c('Anthrazit', '#4a4b4f', 'gray', 'black'), c('Smoke Gray', '#6d7076', 'gray', 'black'), c('Jungle Green', '#2f8f62', 'green'), c('Ice Blue', '#5fb4d6', 'blue'), c('Grape Purple', '#6a4b9b', 'purple'), c('Fire Orange', '#ec7a35', 'orange'), c('Watermelon Red', '#d3404f', 'red', 'pink'), c('Gold', '#c9a24e', 'gold')], traits: { media: 'cart', box: 'n64', mini: 'no' } },
    { id: 'gamecube', name: 'GameCube (DOL-001)', year: 2002, modelNumbers: ['DOL-001'], colors: [c('Indigo', '#5a5596', 'purple', 'blue'), black, c('Platin', '#c2c5ca', 'silver', 'gray')], traits: { media: 'disc', box: 'cube', mini: 'no', digital: 'yes' }, tip: TIP_CUBE },
    { id: 'gamecube-2', name: 'GameCube (DOL-101)', year: 2004, modelNumbers: ['DOL-101'], colors: [c('Indigo', '#5a5596', 'purple', 'blue'), black, c('Platin', '#c2c5ca', 'silver', 'gray')], traits: { media: 'disc', box: 'cube', mini: 'no', digital: 'no' }, tip: TIP_CUBE },
    { id: 'wii', name: 'Wii', article: 'eine', year: 2006, modelNumbers: ['RVL-001'], colors: [white, black, red], traits: { media: 'disc', box: 'wii', mini: 'no', gcports: 'yes' }, tip: TIP_WII },
    { id: 'wii-family', name: 'Wii Family Edition', article: 'eine', year: 2011, modelNumbers: ['RVL-101'], colors: [white, black, c('Hellblau', '#7fc6e0', 'blue')], traits: { media: 'disc', box: 'wii', mini: 'no', gcports: 'no' }, tip: TIP_WII },
    { id: 'wii-mini', name: 'Wii mini', article: 'eine', year: 2012, modelNumbers: ['RVL-201'], colors: [c('Rot und Schwarz', '#c8283a', 'red', 'black')], traits: { media: 'disc', box: 'wiimini', mini: 'no', gcports: 'no' } },
    { id: 'wii-u', name: 'Wii U', article: 'eine', year: 2012, modelNumbers: ['WUP-001', 'WUP-101'], colors: [black, white], traits: { media: 'disc', box: 'wiiu', mini: 'no', gcports: 'no' } },
    { id: 'nes-mini', name: 'NES Classic Mini', year: 2016, modelNumbers: ['CLV-001'], colors: [gray], traits: { media: 'none', box: 'nes', mini: 'yes' } },
    { id: 'snes-mini', name: 'SNES Classic Mini', year: 2017, modelNumbers: ['CLV-301'], colors: [gray], traits: { media: 'none', box: 'snes', mini: 'yes' } },
  ],
}

export const nintendoHandheldCatalog: Catalog = {
  id: 'nintendo-handheld',
  label: 'Handheld',
  hint: 'Mit eigenem Bildschirm',
  plural: 'Handhelds',
  colorHelp: 'Es zählt das Gehäuse. Bei einer Switch mit abnehmbaren Controllern zählt der linke Controller.',
  numberHelp: 'Sie steht auf dem Aufkleber hinten oder unten und sieht aus wie HAC-001 oder NTR-001.',
  questions: all.filter((q) => ['held', 'screens', 'cams', 'nub', 'slider', 'width', 'lcd', 'batt', 'lamp', 'tiny', 'joycon', 'stand'].includes(q.id)),
  devices: [
    { id: 'game-boy', name: 'Game Boy', year: 1990, modelNumbers: ['DMG-01'], colors: [c('Grau', '#cac8c0', 'gray', 'white', 'gold'), c('Rot', '#c5303c', 'red'), c('Gelb', '#f0c738', 'yellow'), c('Grün', '#3f8f5c', 'green'), black, c('Transparent', '#dfe3e6', 'white', 'silver'), c('Blau', '#3b62ab', 'blue'), white], traits: { ...tall, lcd: 'no', batt: '4aa' } },
    { id: 'game-boy-pocket', name: 'Game Boy Pocket', year: 1996, modelNumbers: ['MGB-001'], colors: [silver, black, c('Rot', '#c5303c', 'red'), c('Gelb', '#f0c738', 'yellow'), c('Grün', '#3f8f5c', 'green'), c('Blau', '#3b62ab', 'blue'), pink, c('Transparent', '#dfe3e6', 'white', 'silver')], traits: { ...tall, lcd: 'no', batt: '2aaa' } },
    { id: 'game-boy-light', name: 'Game Boy Light', year: 1998, modelNumbers: ['MGB-101'], colors: [c('Gold', '#cdb27a', 'gold', 'yellow'), silver], traits: { ...tall, lcd: 'no' }, tip: 'Den Game Boy Light gab es nur in Japan. Er sieht aus wie ein Game Boy Pocket, sein Display leuchtet aber blaugrün.' },
    { id: 'virtual-boy', name: 'Virtual Boy', year: 1995, modelNumbers: ['VUE-001'], colors: [c('Rot und Schwarz', '#c8283a', 'red', 'black')], traits: { held: 'goggles' }, tip: 'Den Virtual Boy gab es nur in Japan und Nordamerika.' },
    { id: 'game-boy-color', name: 'Game Boy Color', year: 1998, modelNumbers: ['CGB-001'], colors: [c('Atomic Purple', '#9a86c4', 'purple'), c('Grape', '#5d4a9c', 'purple', 'blue'), c('Berry', '#d43a5e', 'red', 'pink'), c('Teal', '#19a0b4', 'blue', 'green'), c('Kiwi', '#8fc43f', 'green'), c('Dandelion', '#f3c623', 'yellow'), c('Transparent', '#dfe3e6', 'white', 'silver')], traits: { ...tall, lcd: 'yes' } },
    { id: 'gba', name: 'Game Boy Advance', year: 2001, modelNumbers: ['AGB-001'], colors: [c('Indigo', '#5a5596', 'purple', 'blue'), c('Arctic', '#eceef0', 'white'), c('Glacier', '#8fc4dc', 'blue'), c('Fuchsia', '#e58ab4', 'pink'), black, c('Platin', '#c2c5ca', 'silver', 'gray')], traits: { ...wide, batt: '2aa' } },
    { id: 'gba-sp', name: 'Game Boy Advance SP (AGS-001)', year: 2003, modelNumbers: ['AGS-001'], colors: [c('Platin', '#c2c5ca', 'silver', 'gray'), c('Cobalt', '#3f529c', 'blue'), c('Onyx', '#2a2b2e', 'black'), c('Flammenrot', '#c8283a', 'red'), pink], traits: { ...sp, lamp: 'off' }, tip: TIP_SP },
    { id: 'gba-sp-2', name: 'Game Boy Advance SP (AGS-101)', year: 2005, modelNumbers: ['AGS-101'], colors: [c('Pink', '#ee9fbb', 'pink'), c('Surf Blue', '#6fb2dd', 'blue'), c('Graphite', '#53555b', 'gray', 'black')], traits: { ...sp, lamp: 'bright' }, tip: TIP_SP },
    { id: 'gb-micro', name: 'Game Boy Micro', year: 2005, modelNumbers: ['OXY-001'], colors: [silver, c('Pink', '#ee9fbb', 'pink'), c('Blau', '#4f8fd0', 'blue'), c('Grün', '#8cc152', 'green'), black], traits: { ...wide, tiny: 'yes', batt: 'akku' } },
    { id: 'ds', name: 'Nintendo DS', year: 2005, modelNumbers: ['NTR-001'], colors: [c('Silber', '#b9bcc1', 'silver', 'gray'), c('Blau', '#5b83c4', 'blue'), pink, c('Rot', '#c5303c', 'red')], traits: { ...ds, width: 'l' } },
    { id: 'ds-lite', name: 'Nintendo DS Lite', year: 2006, modelNumbers: ['USG-001'], colors: [white, black, pink, silver, red, c('Türkis', '#6cc4cf', 'blue', 'green'), c('Grün', '#9ccb4c', 'green')], traits: { ...ds, width: 's' } },
    { id: 'dsi', name: 'Nintendo DSi', year: 2009, modelNumbers: ['TWL-001'], colors: [white, black, c('Metallic-Blau', '#3f5f94', 'blue'), c('Hellblau', '#9fd0e6', 'blue'), red, pink], traits: { ...dsi, width: 's' } },
    { id: 'dsi-xl', name: 'Nintendo DSi XL', year: 2010, modelNumbers: ['UTL-001'], colors: [c('Weinrot', '#6d2231', 'red', 'purple'), c('Dunkelbraun', '#4b3a33', 'black', 'gray'), c('Gelb', '#f0c738', 'yellow'), c('Grün', '#8cc152', 'green'), blue], traits: { ...dsi, width: 'l' } },
    { id: '3ds', name: 'Nintendo 3DS', year: 2011, modelNumbers: ['CTR-001'], colors: [c('Aqua-Blau', '#2ba3b5', 'blue', 'green'), c('Kosmos-Schwarz', '#2a2b2e', 'black'), c('Metallic-Rot', '#b3283a', 'red'), white, c('Korallenrosa', '#f2a7b4', 'pink')], traits: { ...n3ds, width: 's' } },
    { id: '3ds-xl', name: 'Nintendo 3DS XL', year: 2012, modelNumbers: ['SPR-001'], colors: [c('Blau und Schwarz', '#2f57a4', 'blue'), c('Rot und Schwarz', '#b3283a', 'red'), c('Silber und Schwarz', '#b9bcc1', 'silver', 'gray'), white, c('Rosa und Weiß', '#f2a7b4', 'pink')], traits: { ...n3ds, width: 'l' } },
    { id: '2ds', name: 'Nintendo 2DS', year: 2013, modelNumbers: ['FTR-001'], colors: [c('Weiß und Rot', '#eceae6', 'white', 'red'), c('Schwarz und Blau', '#2a2b2e', 'black', 'blue'), c('Transparent Rot', '#d3404f', 'red'), c('Transparent Blau', '#4f8fd0', 'blue')], traits: { held: 'slab', screens: '2', cams: '2', nub: 'no', slider: 'no', lcd: 'yes', batt: 'akku' } },
    { id: 'new-3ds', name: 'New Nintendo 3DS', year: 2015, modelNumbers: ['KTR-001'], colors: [white, black], traits: { ...n3ds, nub: 'yes', width: 's' } },
    { id: 'new-3ds-xl', name: 'New Nintendo 3DS XL', year: 2015, modelNumbers: ['RED-001'], colors: [c('Metallic-Blau', '#2f57a4', 'blue'), c('Metallic-Schwarz', '#303136', 'black'), c('Perlweiß', '#f3f3f1', 'white'), c('Rosa und Weiß', '#f2a7b4', 'pink')], traits: { ...n3ds, nub: 'yes', width: 'l' } },
    { id: 'new-2ds-xl', name: 'New Nintendo 2DS XL', year: 2017, modelNumbers: ['JAN-001'], colors: [c('Schwarz und Türkis', '#2a2b2e', 'black', 'blue'), c('Weiß und Orange', '#f3f3f1', 'white', 'orange'), c('Weiß und Lavendel', '#eeecf4', 'white', 'purple'), c('Schwarz und Hellgrün', '#2b2d2c', 'black', 'green')], traits: { ...n3ds, nub: 'yes', slider: 'no', width: 'l' } },
    { id: 'switch', name: 'Nintendo Switch', article: 'eine', year: 2017, modelNumbers: ['HAC-001'], colors: [neon, c('Grau', '#77797f', 'gray', 'black')], traits: { ...switchTraits, stand: 'narrow' }, tip: TIP_SWITCH },
    { id: 'switch-2019', name: 'Nintendo Switch (längere Akkulaufzeit)', article: 'eine', year: 2019, modelNumbers: ['HAC-001(-01)'], colors: [neon, c('Grau', '#77797f', 'gray', 'black')], traits: { ...switchTraits, stand: 'narrow' }, tip: TIP_SWITCH },
    { id: 'switch-lite', name: 'Nintendo Switch Lite', article: 'eine', year: 2019, modelNumbers: ['HDH-001'], colors: [c('Grau', '#6f7277', 'gray'), c('Gelb', '#f2c62f', 'yellow'), c('Türkis', '#1fb0b0', 'blue', 'green'), c('Koralle', '#ef8d86', 'pink', 'orange'), c('Blau', '#4a62b5', 'blue'), c('Hyrule Edition', '#c8a85a', 'gold')], traits: { ...wide, batt: 'akku' } },
    { id: 'switch-oled', name: 'Nintendo Switch OLED', article: 'eine', year: 2021, modelNumbers: ['HEG-001'], colors: [white, neon, c('Mario-Rot', '#d2232f', 'red')], traits: { ...switchTraits, stand: 'wide' } },
    { id: 'switch-2', name: 'Nintendo Switch 2', article: 'eine', year: 2025, modelNumbers: ['BEE-001'], colors: [c('Schwarz', '#2f3033', 'black', 'gray')], traits: { ...switchTraits, stand: 'bar' } },
  ],
}
