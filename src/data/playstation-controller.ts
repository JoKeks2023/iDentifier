import type { Catalog, ColorFamily, Device, DeviceColor, TraitQuestion } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
const seldom = (x: DeviceColor): DeviceColor => ({ ...x, rare: true })
type Traits = Device['traits']
const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]

const questions: TraitQuestion[] = [
  {
    id: 'form',
    text: 'Welche Form hat der Controller?',
    label: 'Form',
    ease: 1,
    error: 0.015,
    options: [
      { value: 'pad', label: 'Zwei Griffe', hint: 'Der übliche Controller' },
      { value: 'wand', label: 'Stab mit Kugel', hint: 'Die Kugel oben ist weich und weiß' },
      { value: 'nav', label: 'Kurzer Griff mit Stick', hint: 'Für eine Hand' },
      { value: 'orb', label: 'Griff mit großem Ring', hint: 'Der Ring geht um die Hand' },
      { value: 'disc', label: 'Runde Scheibe', hint: 'Außen herum große Tasten' },
    ],
  },
  {
    id: 'middle',
    text: 'Was sitzt in der Mitte?',
    label: 'Mitte',
    ease: 0.98,
    error: 0.02,
    options: [
      { value: 'two', label: 'Nur zwei kleine Tasten', hint: 'Select und Start, ohne Sticks darunter' },
      { value: 'analog', label: 'Dazu eine Analog-Taste', hint: 'Unten zwischen den Sticks' },
      { value: 'ps', label: 'Dazu eine runde PS-Taste', hint: 'Unten zwischen den Sticks' },
      { value: 'touch', label: 'Ein großes Tastfeld', hint: 'Breite Fläche, über die man wischen kann' },
    ],
  },
  {
    id: 'bead',
    text: 'Sitzt am Kabel ein dicker Knubbel?',
    topic: 'Knubbel am Kabel',
    help: 'Gemeint ist ein kleiner Zylinder aus Kunststoff, nicht der Stecker.',
    ease: 0.95,
    error: 0.03,
    options: yesNo,
  },
  {
    id: 'tops',
    text: 'Wie fühlen sich die Sticks oben an?',
    label: 'Sticks',
    ease: 0.93,
    error: 0.03,
    options: [
      { value: 'hollow', label: 'Glatt und nach innen gewölbt', hint: 'Harter Kunststoff' },
      { value: 'dome', label: 'Gummi und nach außen gewölbt' },
    ],
  },
  {
    id: 'cable',
    text: 'Welche Farbe hat das Kabel?',
    label: 'Farbe des Kabels',
    help: 'Es zählen Kabel und Stecker.',
    ease: 0.97,
    error: 0.02,
    options: [
      { value: 'gray', label: 'Grau' },
      { value: 'black', label: 'Schwarz' },
    ],
  },
  {
    id: 'mark',
    text: 'Welcher Schriftzug steht auf dem Controller?',
    label: 'Schriftzug',
    help: 'Schau oben in der Mitte und auf die Kante zur Konsole hin.',
    ease: 0.93,
    error: 0.025,
    options: [
      { value: 'ps', label: 'PlayStation' },
      { value: 'psone', label: 'PS one' },
      { value: 'ds2', label: 'DualShock 2', hint: 'In Blau' },
      { value: 'six', label: 'Nur SIXAXIS' },
      { value: 'ds3', label: 'DualShock 3 und SIXAXIS' },
    ],
  },
  {
    id: 'lamp',
    text: 'Wo leuchtet er?',
    label: 'Licht',
    help: 'Die Streifen siehst du auch, wenn er aus ist.',
    ease: 0.93,
    error: 0.03,
    options: [
      { value: 'back', label: 'Hinten', hint: 'Breiter Streifen zwischen den Schultertasten' },
      { value: 'pad', label: 'Links und rechts am Tastfeld', hint: 'Zwei schmale Streifen' },
    ],
  },
  {
    id: 'slit',
    text: 'Ist oben im Tastfeld ein heller Streifen?',
    topic: 'Streifen im Tastfeld',
    help: 'Er ist sehr schmal und sitzt am oberen Rand. Man sieht ihn auch, wenn der Controller aus ist.',
    ease: 0.95,
    error: 0.025,
    options: yesNo,
  },
  {
    id: 'rear',
    text: 'Hat er unter jedem Stick eine kleine Taste?',
    topic: 'Tasten unter den Sticks',
    help: 'Dieser Controller hat hinten auch zwei Löcher für Zusatztasten.',
    ease: 0.97,
    error: 0.02,
    options: yesNo,
  },
  {
    id: 'usb',
    text: 'Welche Ladebuchse hat er?',
    label: 'Ladebuchse',
    ease: 0.94,
    error: 0.025,
    options: [
      { value: 'mini', label: 'Mini-USB', hint: 'Klein und fast eckig' },
      { value: 'micro', label: 'Micro-USB', hint: 'Sehr flach, unten schmaler' },
      { value: 'usbc', label: 'USB-C', hint: 'Oval' },
    ],
  },
]

const black = c('Schwarz', '#2a2b2e', 'black')
const white = c('Weiß', '#f1f1f0', 'white')

const pad: Traits = { form: 'pad' }
const wired: Traits = { ...pad, middle: 'analog' }
const ps3: Traits = { ...pad, middle: 'ps', tops: 'dome', usb: 'mini' }
const ps4: Traits = { ...pad, middle: 'touch', lamp: 'back', rear: 'no', usb: 'micro' }
const ps5: Traits = { ...pad, middle: 'touch', lamp: 'pad', slit: 'no', usb: 'usbc' }

const TIP_PS1 = 'Die erste Ausführung aus Japan (SCPH-1010) ist etwas kleiner. Die spätere (SCPH-1080) ist rund 10 % größer und hat am Kabel einen dicken Knubbel.'
const TIP_ANALOG = 'Der Dual Analog hat längere Griffe als der DualShock, harte Sticks mit einer Mulde und eine Analog-Taste, die leicht hervorsteht. Beim DualShock liegt sie etwas tiefer.'
const TIP_PS3 = 'Beim Sixaxis steht oben nur SIXAXIS und das Gehäuse scheint leicht durch. Beim DualShock 3 steht dort DualShock 3. Er ist mit 192 g auch deutlich schwerer, denn der Sixaxis (137 g) kann nicht vibrieren.'
const TIP_PS4 = 'Die neuere Ausführung von 2016 hat oben im Tastfeld einen schmalen hellen Streifen. Bei Blau (Wave Blue) und Rot (Magma Red) ist die Rückseite der ersten Ausführung schwarz, bei der neueren so bunt wie vorne.'
const TIP_MOVE = 'Die erste Ausführung lädt über Mini-USB und hat unten einen zweiten Anschluss für Zubehör. Die neuere von 2017 lädt über Micro-USB und läuft nicht an der PS3.'

const d = (id: string, name: string, year: number, modelNumbers: string[], colors: DeviceColor[], traits: Traits, tip?: string): Device => ({ id, name, year, modelNumbers, colors, traits, ...(tip && { tip }) })

export const playstationControllerCatalog: Catalog = {
  id: 'playstation-controller',
  label: 'Controller',
  hint: 'Von der PS1 bis zur PS5',
  plural: 'Controller und Gamepads',
  colorHelp: 'Es zählt das Gehäuse. Beim DualSense der PS5 sind das die großen Schalen außen.',
  numberHelp: 'Sie steht hinten auf dem Controller und beginnt mit SCPH, CECH, CUH oder CFI, zum Beispiel CUH-ZCT2E. Der letzte Buchstabe steht nur für das Land.',
  questions,
  devices: [
    d('ps1-1010', 'PlayStation-Controller (SCPH-1010)', 1994, ['SCPH-1010'], [c('Grau', '#c3c3c0', 'gray', 'silver', 'white')], { ...pad, middle: 'two', bead: 'no', mark: 'ps' }, TIP_PS1),
    d('ps1-1080', 'PlayStation-Controller (SCPH-1080)', 1995, ['SCPH-1080'], [c('Grau', '#c3c3c0', 'gray', 'silver', 'white')], { ...pad, middle: 'two', bead: 'yes', mark: 'ps' }, TIP_PS1),
    d('dual-analog', 'Dual Analog Controller', 1997, ['SCPH-1150', 'SCPH-1180'], [c('Grau', '#c3c3c0', 'gray', 'silver', 'white')], { ...wired, tops: 'hollow', cable: 'gray', mark: 'ps' }, TIP_ANALOG),
    d('dualshock', 'DualShock', 1998, ['SCPH-1200'], [c('Grau', '#c3c3c0', 'gray', 'silver', 'white'), c('Dunkelgrau', '#55575b', 'gray', 'black'), c('Durchsichtig', '#dfe3e6', 'white', 'silver'), c('Island Blue', '#3f78c0', 'blue')], { ...wired, tops: 'dome', cable: 'gray', mark: 'ps' }, TIP_ANALOG),
    d('dualshock-psone', 'DualShock für die PS one', 2000, ['SCPH-110'], [c('Weiß', '#e9e9e6', 'white', 'gray')], { ...wired, tops: 'dome', mark: 'psone' }, 'Die Tasten und Sticks schimmern leicht lila und der Stecker ist halbrund. Unter dem Zeichen in der Mitte steht PS one statt PlayStation.'),
    d('dualshock-2', 'DualShock 2', 2000, ['SCPH-10010'], [
      black, c('Satin Silver', '#b9bcc1', 'silver', 'gray'), c('Ceramic White', '#ecebe6', 'white'), c('Slate Grey', '#62666d', 'gray'), c('Crystal (durchsichtig)', '#dfe3e6', 'white', 'silver'), c('Ocean Blue', '#2f62b5', 'blue'),
      c('Emerald Green', '#2f9a6a', 'green'), c('Crimson Red', '#b3243a', 'red'), seldom(c('Lemon Yellow', '#f0d63a', 'yellow')), c('Candy Pink', '#f08fb8', 'pink'),
    ], { ...wired, tops: 'dome', cable: 'black', mark: 'ds2' }),
    d('sixaxis', 'Sixaxis', 2007, ['CECHZC1', 'SCPH-98040'], [black], { ...ps3, mark: 'six' }, TIP_PS3),
    d('dualshock-3', 'DualShock 3', 2008, ['CECHZC2', 'SCPH-98050'], [
      black, c('Satin Silver', '#b9bcc1', 'silver', 'gray'), c('Ceramic White', '#ecebe6', 'white'), c('Metallic Blue', '#2c4c86', 'blue'), c('Deep Red', '#a3202c', 'red'), c('Candy Pink', '#f08fb8', 'pink'),
      c('Jungle Green', '#4d6b46', 'green'), c('Candy Blue', '#5fb0de', 'blue'), c('Urban Camouflage', '#8a8d8f', 'gray', 'black', 'white'), seldom(c('Crimson Red (durchscheinend)', '#c43140', 'red')), seldom(c('Cosmic Blue (durchscheinend)', '#3566b8', 'blue')), seldom(c('Metallic Gold', '#c4a566', 'gold', 'yellow')),
    ], { ...ps3, mark: 'ds3' }, TIP_PS3),
    d('move', 'PlayStation Move', 2010, ['CECH-ZCM1'], [black], { form: 'wand', usb: 'mini' }, TIP_MOVE),
    d('move-2', 'PlayStation Move (2017)', 2017, ['CECH-ZCM2'], [black], { form: 'wand', usb: 'micro' }, TIP_MOVE),
    d('move-navigation', 'PlayStation Move Navigation-Controller', 2010, ['CECH-ZCS1'], [black], { form: 'nav', usb: 'mini' }),
    d('dualshock-4', 'DualShock 4 (2013)', 2013, ['CUH-ZCT1'], [
      c('Jet Black', '#2a2b2e', 'black'), c('Glacier White', '#ecebe8', 'white'), c('Urban Camouflage', '#8a8d8f', 'gray', 'black', 'white'), c('Wave Blue', '#2b62b4', 'blue'), c('Magma Red', '#c22b35', 'red'), c('Gold', '#c9ad72', 'gold', 'yellow'), c('Silber', '#bfc2c6', 'silver', 'gray'), seldom(c('Steel Black', '#5c6068', 'gray', 'black')),
    ], { ...ps4, slit: 'no' }, TIP_PS4),
    d('dualshock-4-v2', 'DualShock 4 (2016)', 2016, ['CUH-ZCT2'], [
      c('Jet Black', '#2a2b2e', 'black'), c('Glacier White', '#ecebe8', 'white'), c('Wave Blue', '#2b62b4', 'blue'), c('Magma Red', '#c22b35', 'red'), c('Gold', '#c9ad72', 'gold', 'yellow'), c('Silber', '#bfc2c6', 'silver', 'gray'), c('Steel Black', '#5c6068', 'gray', 'black'),
      c('Green Camouflage', '#6b7050', 'green', 'gray'), c('Blue Camouflage', '#53657f', 'blue', 'gray'), c('Red Camouflage', '#a83c3c', 'red', 'black'), c('Rose Gold', '#dba79a', 'pink', 'gold'), c('Electric Purple', '#6a4aa0', 'purple'), c('Sunset Orange', '#ea6a35', 'orange', 'red'), c('Midnight Blue', '#2c3a5c', 'blue', 'black'),
      c('Metallic Copper', '#b0714f', 'orange', 'gold'), c('Alpine Green', '#5b7264', 'green', 'gray'), c('Berry Blue', '#4a86c8', 'blue'), c('Crystal', '#dfe3e6', 'white', 'silver'), c('Blue Crystal', '#6aa5e0', 'blue'), c('Red Crystal', '#d9525c', 'red'),
    ], { ...ps4, slit: 'yes' }, TIP_PS4),
    d('dualsense', 'DualSense', 2020, ['CFI-ZCT1'], [
      white, c('Midnight Black', '#2a2b2e', 'black'), c('Cosmic Red', '#b01f35', 'red'), c('Starlight Blue', '#79b4e2', 'blue'), c('Galactic Purple', '#6a4aa8', 'purple'), c('Nova Pink', '#e5559a', 'pink'), c('Gray Camouflage', '#a3a6a8', 'gray', 'white', 'black'),
      c('Volcanic Red', '#a63a32', 'red'), c('Cobalt Blue', '#2f55a5', 'blue'), c('Sterling Silver', '#b7babf', 'silver', 'gray'), c('Chroma Pearl', '#e6d3cf', 'white', 'pink', 'silver'), c('Chroma Indigo', '#4a4f96', 'blue', 'purple'), c('Chroma Teal', '#3f9a94', 'green', 'blue'),
      seldom(c('Techno Red', '#e0344a', 'red', 'black')), seldom(c('Remix Green', '#6fd04a', 'green', 'black')), seldom(c('Rhythm Blue', '#2f7fe0', 'blue', 'black')),
    ], { ...ps5, rear: 'no' }, 'Der DualSense Edge sieht fast genauso aus. Er hat zusätzlich eine kleine Taste unter jedem Stick und hinten Löcher für Zusatztasten.'),
    d('dualsense-edge', 'DualSense Edge', 2023, ['CFI-ZCP1', 'CFI-ZCP2'], [white, c('Midnight Black', '#2a2b2e', 'black')], { ...ps5, rear: 'yes' }, 'Der DualSense Edge hat eine kleine Taste unter jedem Stick. Hinten kannst du zwei Zusatztasten einstecken.'),
    d('vr2-sense', 'PlayStation VR2 Sense Controller', 2023, [], [white], { form: 'orb', usb: 'usbc' }, 'Es gibt einen linken und einen rechten. Zusammen gehören sie zur Brille PlayStation VR2.'),
    d('access', 'Access Controller', 2023, ['CFI-ZAC1'], [white], { form: 'disc', usb: 'usbc' }),
  ],
}
