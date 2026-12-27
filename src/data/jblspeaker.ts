import type { Catalog, ColorFamily, Device, DeviceColor, TraitQuestion } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]

const questions: TraitQuestion[] = [
  {
    id: 'form',
    text: 'Welche Form hat er?',
    label: 'Form',
    ease: 1,
    error: 0.015,
    options: [
      { value: 'roll', label: 'Liegende Rolle', hint: 'Wie eine dicke Trinkflasche' },
      { value: 'handle', label: 'Rolle mit großem Griff', hint: 'Fast 50 cm breit' },
      { value: 'block', label: 'Kleiner Block', hint: 'Passt in eine Hand' },
      { value: 'clip', label: 'Mit Haken oder Karabiner', hint: 'Klein, zum Anhängen' },
      { value: 'light', label: 'Leuchtet fast rundum', hint: 'Bunte Lichter in der ganzen Hülle' },
      { value: 'can', label: 'Schmale Dose', hint: 'Steht aufrecht, Licht nur hinten' },
    ],
  },
  {
    id: 'length',
    text: 'Wie lang ist die Rolle?',
    label: 'Länge der Rolle',
    help: 'Miss von einem Ende zum anderen. Ein Blatt Papier ist quer knapp 30 cm lang.',
    ease: 0.95,
    error: 0.04,
    ordered: true,
    options: [
      { value: 'xs', label: '16 cm' },
      { value: 's', label: '17 bis 18,5 cm', hint: 'Etwas länger als ein Handy' },
      { value: 'm', label: '21 bis 23 cm', hint: 'So hoch wie ein Schulheft' },
      { value: 'l', label: '28 bis 30 cm', hint: 'Wie ein Blatt Papier' },
      { value: 'xl', label: 'Rund 35 cm' },
    ],
  },
  {
    id: 'socket',
    text: 'Wie wird er aufgeladen?',
    label: 'Ladebuchse',
    help: 'Schau in die Buchse, in die das Ladekabel kommt. Manchmal steckt sie hinter einer Klappe. Eine Buchse, an der du nur das Handy lädst, zählt nicht.',
    ease: 0.95,
    error: 0.02,
    options: [
      { value: 'usbc', label: 'USB-C', hint: 'Oval, passt in beide Richtungen' },
      { value: 'micro', label: 'Micro-USB', hint: 'Klein, unten schmaler als oben' },
      { value: 'adapter', label: 'Netzteil oder Netzkabel', hint: 'Kein USB-Kabel' },
    ],
  },
  {
    id: 'connect',
    text: 'Welches Zeichen ist auf der Taste zum Verbinden mehrerer Lautsprecher?',
    label: 'Zeichen zum Koppeln',
    help: 'Such bei den Tasten nach einem dieser Zeichen. Das Bluetooth-Zeichen und die Wiedergabetaste zählen nicht.',
    ease: 0.93,
    error: 0.035,
    options: [
      { value: 'infinity', label: 'Liegende Acht' },
      { value: 'triangle', label: 'Dreieck', hint: 'Aus einer Linie gewickelt, Spitze nach oben' },
      { value: 'hourglass', label: 'Liegende Sanduhr' },
      { value: 'plus', label: 'Sanduhr mit Plus', hint: 'Das Plus ist klein oben rechts' },
      { value: 'none', label: 'Nichts davon' },
    ],
  },
  {
    id: 'jack',
    text: 'Hat er eine runde Buchse für ein Audiokabel?',
    topic: 'Audiobuchse',
    help: 'So groß wie eine Kopfhörerbuchse. Oft sitzt sie hinter einer Klappe.',
    ease: 0.93,
    error: 0.03,
    options: yesNo,
  },
  {
    id: 'usb',
    text: 'Wie viele große USB-Buchsen hat er?',
    label: 'Große USB-Buchsen',
    help: 'Gemeint ist die breite, eckige Buchse, an der du dein Handy laden kannst.',
    ease: 0.93,
    error: 0.03,
    options: [
      { value: '0', label: 'Keine' },
      { value: '1', label: 'Eine' },
      { value: '2', label: 'Zwei' },
    ],
  },
  {
    id: 'cover',
    text: 'Woraus ist er rundum?',
    label: 'Hülle',
    ease: 0.95,
    error: 0.035,
    options: [
      { value: 'fabric', label: 'Stoff', hint: 'Fühlt sich gewebt an' },
      { value: 'hard', label: 'Glattes Gehäuse', hint: 'Mit einem harten Gitter vorne' },
    ],
  },
  {
    id: 'logo',
    text: 'Wie groß ist das JBL-Logo vorne?',
    label: 'Logo',
    ease: 0.9,
    error: 0.05,
    options: [
      { value: 'small', label: 'Klein', hint: 'Ein kleines Schild in der Mitte' },
      { value: 'large', label: 'Groß', hint: 'Fällt sofort auf, fast so hoch wie die Vorderseite' },
    ],
  },
  {
    id: 'flap',
    text: 'Wie sind die Anschlüsse geschützt?',
    label: 'Schutz der Anschlüsse',
    ease: 0.96,
    error: 0.02,
    options: [
      { value: 'flap', label: 'Unter einer Gummiklappe' },
      { value: 'zip', label: 'Hinter einem Reißverschluss' },
      { value: 'open', label: 'Gar nicht', hint: 'Sie liegen offen' },
    ],
  },
  {
    id: 'loop',
    text: 'Wie ist die Trageschlaufe befestigt?',
    label: 'Trageschlaufe',
    ease: 0.95,
    error: 0.03,
    options: [
      { value: 'fixed', label: 'Fest dran' },
      { value: 'push', label: 'Zum Abnehmen' },
      { value: 'none', label: 'Es gibt keine' },
    ],
  },
  {
    id: 'lights',
    text: 'Hat er bunte Lichtstreifen?',
    topic: 'Lichtstreifen',
    help: 'Kleine Lämpchen für Akku oder Bluetooth zählen nicht.',
    ease: 0.97,
    error: 0.015,
    options: yesNo,
  },
  {
    id: 'thick',
    text: 'Wie dick ist er?',
    label: 'Dicke',
    help: 'Miss von vorne nach hinten.',
    ease: 0.95,
    error: 0.03,
    options: [
      { value: 's', label: 'Etwa 3 cm', hint: 'Knapp zwei Finger breit' },
      { value: 'l', label: 'Gut 4 cm', hint: 'Etwa drei Finger breit' },
    ],
  },
  {
    id: 'width',
    text: 'Wie breit ist er?',
    label: 'Breite',
    help: 'Leg ihn quer hin und miss die lange Seite.',
    ease: 0.9,
    error: 0.05,
    ordered: true,
    options: [
      { value: 's', label: '8 bis 9 cm', hint: 'Wie eine Bankkarte' },
      { value: 'm', label: 'Gut 9 cm' },
      { value: 'l', label: 'Gut 10 cm' },
    ],
  },
  {
    id: 'hook',
    text: 'Wie sieht der Haken aus?',
    label: 'Haken',
    ease: 0.97,
    error: 0.02,
    options: [
      { value: 'fixed', label: 'Kleiner Haken oben', hint: 'Fest am Gehäuse' },
      { value: 'loose', label: 'Loser Karabiner', hint: 'Hängt an einer Gummischlaufe' },
      { value: 'frame', label: 'Bügel rundherum', hint: 'Umschließt den Lautsprecher' },
    ],
  },
  {
    id: 'shape',
    text: 'Welche Form hat der Lautsprecher ohne Haken?',
    label: 'Form der Vorderseite',
    ease: 0.95,
    error: 0.03,
    options: [
      { value: 'round', label: 'Kreisrund' },
      { value: 'oval', label: 'Oval' },
    ],
  },
  {
    id: 'pulse',
    text: 'Was fällt dir an der Hülle auf?',
    label: 'Besonderheit',
    ease: 0.95,
    error: 0.03,
    options: [
      { value: 'strip', label: 'Gummistreifen der Länge nach' },
      { value: 'lens', label: 'Gitter mit kleiner Linse', hint: 'Die Linse liest Farben ab' },
      { value: 'cloth', label: 'Ring aus Stoff am unteren Ende' },
      { value: 'plain', label: 'Ganz glatt', hint: 'Ohne Stoff und ohne Griff' },
      { value: 'strap', label: 'Schlaufe zum Tragen' },
      { value: 'grip', label: 'Leuchtender Griff' },
    ],
  },
  {
    id: 'grip',
    text: 'Woraus ist der Griff?',
    label: 'Griff',
    ease: 0.93,
    error: 0.03,
    options: [
      { value: 'metal', label: 'Metall', hint: 'Innen mit orangem Gummi' },
      { value: 'plastic', label: 'Kunststoff' },
    ],
  },
]

const black = c('Schwarz', '#27282b', 'black')
const white = c('Weiß', '#eceae5', 'white')
const gray = c('Grau', '#80848a', 'gray', 'silver')
const red = c('Rot', '#c4272f', 'red')
const blue = c('Blau', '#2a5aa8', 'blue')
const teal = c('Türkis', '#2fa4a4', 'green', 'blue')
const green = c('Grün', '#5b9a4b', 'green')
const forest = c('Waldgrün', '#43564a', 'green', 'gray')
const yellow = c('Gelb', '#efc02f', 'yellow', 'gold')
const orange = c('Orange', '#ec6b2d', 'orange', 'red')
const pink = c('Rosa', '#e593a6', 'pink')
const purple = c('Lila', '#7d6cb2', 'purple', 'blue')
const sand = c('Sand', '#cfc0a4', 'gold', 'white', 'gray')
const camo = c('Camouflage', '#646a55', 'green', 'gray', 'black')
const darkCamo = c('Schwarzes Camouflage', '#44474a', 'black', 'gray')
const blackOrange = c('Schwarz mit Orange', '#2d2825', 'black', 'orange')
const bluePink = c('Blau mit Rosa', '#35538f', 'blue', 'pink')
const turquoise = c('Türkis', '#49b5b8', 'blue', 'green')
const gunmetal = c('Dunkelgrau', '#4c4f55', 'gray', 'black')

type Traits = Device['traits']
const flip: Traits = { form: 'roll', length: 's', usb: '0' }
const charge: Traits = { form: 'roll', length: 'm', usb: '1' }
const xtreme: Traits = { form: 'roll', length: 'l', lights: 'no', cover: 'fabric' }
const clip: Traits = { form: 'clip' }
const go: Traits = { form: 'block', width: 's', thick: 's', lights: 'no', logo: 'large' }
const pulse: Traits = { form: 'light', lights: 'yes' }
const boombox: Traits = { form: 'handle' }

const TIP_FLIP_12 = 'Die ersten beiden Flip sind gleich lang. Der erste hat ein eigenes Netzteil mit rundem Stecker, der zweite lädt über Micro-USB.'
const TIP_FLIP_34 = 'Flip 3 und Flip 4 unterscheiden sich vor allem am Zeichen auf der Taste: Beim Flip 4 hat die Sanduhr ein kleines Plus. Auf seiner Gummiklappe steht außerdem „FLIP4“.'
const TIP_FLIP_56 = 'Beim Flip 5 ist das Logo klein, beim Flip 6 groß und fett. Sonst sehen sich die beiden sehr ähnlich.'
const TIP_ESSENTIAL = 'Die Essential-Ausgaben sind günstigere Varianten in Dunkelgrau. Eine Taste zum Verbinden mehrerer Lautsprecher haben sie nicht.'
const TIP_CHARGE_2 = 'Charge 2 und Charge 2+ sind fast gleich gebaut. Der Charge 2+ ist gegen Spritzwasser geschützt und hat ein auffälligeres Logo. Lila gab es nur beim Charge 2, Gelb, Orange, Rosa, Grau und Türkis nur beim Charge 2+.'
const TIP_CHARGE_45 = 'Der Charge 4 steht auf einem flachen Fuß und hat eine Buchse für ein Audiokabel. Der Charge 5 steht auf zwei Gummistreifen und hat vorne ein großes Logo.'
const TIP_XTREME = 'Beim ersten Xtreme liegen die Anschlüsse hinter einem Reißverschluss, beim Xtreme 2 unter einer Gummiklappe.'
const TIP_CLIP_1 = 'Clip und Clip+ sehen fast gleich aus. Beim Clip+ ist das Logo ein kleines oranges Schild, beim Clip stehen dort nur Buchstaben. Lila gab es nur beim Clip, Türkis, Gelb, Rosa und Orange nur beim Clip+.'
const TIP_CLIP_45 = 'Beim Clip 5 lässt sich der Karabiner weiter öffnen und an der Seite sitzt eine Taste mit einem Dreieck. Die fehlt beim Clip 4.'
const TIP_GO_2 = 'Go 2, Go Essential und Go Essential 2 sind genau gleich groß. Der Go Essential 2 lädt über USB-C. Den Go Essential gab es nur in Schwarz, Blau und Rot.'
const TIP_BOOMBOX = 'Boombox 1 hat zwei große USB-Buchsen, Boombox 2 nur eine. Außerdem hat der Griff der Boombox 2 Rillen.'

const d = (id: string, name: string, year: number, colors: DeviceColor[], traits: Traits, tip?: string): Device => ({ id, name, year, modelNumbers: [], colors, traits, ...(name.includes('Boombox') && { article: 'eine' }), ...(tip && { tip }) })

export const jblSpeakerCatalog: Catalog = {
  id: 'jblspeaker',
  label: 'JBL-Lautsprecher',
  hint: 'Flip, Charge, Xtreme, Clip, Go, Pulse und Boombox',
  plural: 'JBL-Lautsprecher',
  colorHelp: 'Gemeint ist die große Fläche vorne, nicht das Logo oder die Enden.',
  numberHelp: 'Bei JBL ist das einfach der Name, zum Beispiel Flip 6. Bei vielen steht er klein am Gerät, oft neben der Ladebuchse oder auf der Gummiklappe. Sonst siehst du ihn in der Bluetooth-Liste deines Handys, sobald der Lautsprecher zum Verbinden bereit ist.',
  questions,
  devices: [
    d('flip-1', 'JBL Flip (1. Generation)', 2012, [black, white, green], { ...flip, length: 'xs', socket: 'adapter', jack: 'yes', logo: 'small', connect: 'none', flap: 'open' }, TIP_FLIP_12),
    d('flip-2', 'JBL Flip 2', 2014, [black, white, red, yellow, blue], { ...flip, length: 'xs', socket: 'micro', jack: 'yes', logo: 'small', connect: 'none' }, TIP_FLIP_12),
    d('flip-3', 'JBL Flip 3', 2015, [black, gray, blue, teal, red, pink, orange, yellow, { ...camo, rare: true }], { ...flip, socket: 'micro', jack: 'yes', cover: 'fabric', logo: 'small', connect: 'hourglass', flap: 'flap' }, TIP_FLIP_34),
    d('flip-4', 'JBL Flip 4', 2017, [black, white, gray, teal, blue, red, { ...camo, rare: true }], { ...flip, socket: 'micro', jack: 'yes', cover: 'fabric', logo: 'small', connect: 'plus', flap: 'flap' }, TIP_FLIP_34),
    d('flip-5', 'JBL Flip 5', 2019, [black, white, gray, blue, teal, forest, red, pink, yellow, sand, camo], { ...flip, socket: 'usbc', jack: 'no', cover: 'fabric', logo: 'small', connect: 'infinity', flap: 'open' }, TIP_FLIP_56),
    d('flip-6', 'JBL Flip 6', 2021, [black, white, gray, blue, teal, forest, red, pink, camo], { ...flip, socket: 'usbc', jack: 'no', cover: 'fabric', logo: 'large', connect: 'infinity', flap: 'open', loop: 'fixed' }, TIP_FLIP_56),
    d('flip-7', 'JBL Flip 7', 2025, [black, white, blue, red, pink, purple, sand, blackOrange, camo], { ...flip, socket: 'usbc', jack: 'no', cover: 'fabric', logo: 'large', connect: 'triangle', flap: 'open', loop: 'push' }, 'Beim Flip 7 nimmst du die Schlaufe per Knopfdruck ab und kannst auch einen kleinen Karabiner einsetzen.'),
    d('flip-essential', 'JBL Flip Essential', 2019, [gunmetal], { ...flip, socket: 'micro', jack: 'yes', cover: 'fabric', logo: 'small', connect: 'none', flap: 'flap' }, TIP_ESSENTIAL),
    d('flip-essential-2', 'JBL Flip Essential 2', 2022, [gunmetal], { ...flip, socket: 'usbc', jack: 'no', cover: 'fabric', logo: 'small', connect: 'none', flap: 'flap' }, TIP_ESSENTIAL),

    d('charge-1', 'JBL Charge (1. Generation)', 2013, [black, gray, green, blue], { ...charge, length: 's', socket: 'micro', jack: 'yes', cover: 'hard', logo: 'small', connect: 'none', flap: ['flap', 'open'] }, 'Beim ersten Charge sitzt die große USB-Buchse an einem Ende unter einer Drehkappe. Ab dem Charge 2 liegen alle Anschlüsse hinten.'),
    d('charge-2', 'JBL Charge 2', 2014, [black, white, red, blue, purple], { ...charge, length: 's', socket: 'micro', jack: 'yes', cover: 'hard', logo: 'small', connect: 'none', flap: 'open' }, TIP_CHARGE_2),
    d('charge-2-plus', 'JBL Charge 2+', 2015, [black, gray, blue, teal, red, pink, orange, yellow], { ...charge, length: 's', socket: 'micro', jack: 'yes', cover: 'hard', logo: 'small', connect: 'none', flap: 'open' }, TIP_CHARGE_2),
    d('charge-3', 'JBL Charge 3', 2016, [black, gray, blue, teal, red], { ...charge, socket: 'micro', jack: 'yes', cover: 'fabric', logo: 'small', connect: 'hourglass', flap: 'flap' }),
    d('charge-4', 'JBL Charge 4', 2018, [black, white, gray, blue, teal, forest, red, pink, yellow, sand, camo], { ...charge, socket: 'usbc', jack: 'yes', cover: 'fabric', logo: 'small', connect: 'plus', flap: 'flap' }, TIP_CHARGE_45),
    d('charge-5', 'JBL Charge 5', 2021, [black, white, gray, blue, teal, forest, red, pink, camo], { ...charge, socket: 'usbc', jack: 'no', cover: 'fabric', logo: 'large', connect: 'infinity', flap: ['flap', 'open'], loop: 'none' }, TIP_CHARGE_45),
    d('charge-6', 'JBL Charge 6', 2025, [black, white, blue, red, pink, purple, sand, blackOrange, camo], { ...charge, usb: '0', socket: 'usbc', jack: 'no', cover: 'fabric', logo: 'large', connect: 'triangle', flap: 'open', loop: 'push' }),
    d('charge-essential-2', 'JBL Charge Essential 2', 2021, [gunmetal], { form: 'roll', length: 'm', usb: '1', socket: 'usbc', jack: 'no', logo: 'small', connect: 'none', flap: 'flap' }, TIP_ESSENTIAL),

    d('xtreme-1', 'JBL Xtreme (1. Generation)', 2015, [black, blue, red, { ...camo, rare: true }], { ...xtreme, usb: '2', socket: 'adapter', jack: 'yes', logo: 'small', connect: 'hourglass', flap: 'zip' }, TIP_XTREME),
    d('xtreme-2', 'JBL Xtreme 2', 2018, [black, blue, forest, red, { ...camo, rare: true }, { ...gunmetal, rare: true }], { ...xtreme, usb: '1', socket: 'adapter', jack: 'yes', logo: 'small', connect: 'plus', flap: 'flap' }, TIP_XTREME),
    d('xtreme-3', 'JBL Xtreme 3', 2020, [black, blue, camo], { ...xtreme, usb: '1', socket: 'usbc', jack: 'yes', logo: 'large', connect: 'infinity', flap: 'flap' }),
    d('xtreme-4', 'JBL Xtreme 4', 2024, [black, blue, darkCamo], { ...xtreme, usb: '0', socket: 'usbc', jack: 'no', logo: 'large', connect: 'triangle', flap: 'open' }, 'Beim Xtreme 4 lässt sich der Akku herausnehmen. Er sitzt hinter einer Platte.'),
    d('xtreme-5', 'JBL Xtreme 5', 2026, [black, blue, camo], { ...xtreme, length: 'xl', lights: 'yes', usb: '0', socket: 'usbc', jack: 'no', logo: 'large', connect: 'triangle', flap: 'open' }),

    d('clip-1', 'JBL Clip (1. Generation)', 2014, [black, gray, blue, red, purple], { ...clip, socket: 'micro', jack: 'yes', hook: 'fixed', shape: 'round', cover: 'hard', connect: 'none' }, TIP_CLIP_1),
    d('clip-plus', 'JBL Clip+', 2015, [black, gray, blue, teal, red, pink, orange, yellow], { ...clip, socket: 'micro', jack: 'yes', hook: 'fixed', shape: 'round', cover: 'hard', logo: 'small', connect: 'none', flap: 'open' }, TIP_CLIP_1),
    d('clip-2', 'JBL Clip 2', 2016, [black, gray, blue, teal, red, { ...camo, rare: true }], { ...clip, socket: 'micro', jack: 'no', hook: 'loose', shape: 'round', cover: 'fabric', logo: 'small', connect: 'none', flap: 'flap' }, 'Beim Clip 2 ist unten ein kurzes Audiokabel eingebaut. Der Clip 3 hat stattdessen eine Buchse.'),
    d('clip-3', 'JBL Clip 3', 2018, [black, white, gray, blue, teal, forest, red, pink, yellow, sand, camo], { ...clip, socket: 'micro', jack: 'yes', hook: ['frame', 'fixed'], shape: 'round', cover: 'fabric', logo: 'small', connect: 'none', flap: 'flap' }),
    d('clip-4', 'JBL Clip 4', 2020, [black, white, gray, blue, teal, green, red, pink, orange, yellow, blackOrange, bluePink, camo], { ...clip, socket: 'usbc', jack: 'no', hook: 'frame', shape: 'oval', cover: 'fabric', logo: 'large', connect: 'none', flap: 'open' }, TIP_CLIP_45),
    d('clip-5', 'JBL Clip 5', 2024, [black, white, blue, red, pink, purple, sand, blackOrange, camo], { ...clip, socket: 'usbc', jack: 'no', hook: 'frame', shape: 'oval', cover: 'fabric', logo: 'large', connect: 'triangle' }, TIP_CLIP_45),

    d('go-1', 'JBL Go (1. Generation)', 2015, [black, gray, blue, teal, red, pink, orange, yellow], { ...go, socket: 'micro', jack: 'yes', cover: 'hard', connect: 'none' }),
    d('go-2', 'JBL Go 2', 2018, [
      black, c('Aschgrau', '#8b8e92', 'gray', 'silver'), c('Mintgrün', '#9fd5c3', 'green', 'blue'), c('Eisblau', '#6fbcd8', 'blue'), c('Moosgrün', '#6b7350', 'green', 'gray'), c('Tiefseeblau', '#23508f', 'blue'),
      c('Korallorange', '#ee6a45', 'orange', 'red'), c('Zitronengelb', '#f1d548', 'yellow'), c('Zimt', '#c98a63', 'orange', 'gold', 'pink'), c('Champagner', '#d8c7ab', 'gold', 'white', 'silver'), c('Schieferblau', '#46546b', 'blue', 'gray'), c('Rubinrot', '#b32233', 'red'),
    ], { ...go, socket: 'micro', jack: 'yes', cover: 'hard', connect: 'none', flap: 'flap' }, TIP_GO_2),
    d('go-3', 'JBL Go 3', 2020, [black, white, gray, blue, teal, green, red, pink, orange, yellow, blackOrange, bluePink, camo], { ...go, thick: 'l', socket: 'usbc', jack: 'no', cover: 'fabric', connect: 'none', flap: 'open' }, 'Beim Go 3 ragen die Tasten oben über den Rand, beim Go 4 gibt es dazu ein Tastenfeld an der Seite mit einem Dreieck.'),
    d('go-4', 'JBL Go 4', 2024, [black, white, blue, red, pink, purple, sand, blackOrange, camo], { ...go, width: 'm', thick: 'l', socket: 'usbc', jack: 'no', cover: 'fabric', connect: 'triangle', flap: 'open' }, 'Go 4 und Go 5 sind sehr ähnlich. Nur der Go 5 hat oben und unten einen bunten Lichtstreifen.'),
    d('go-5', 'JBL Go 5', 2026, [black, white, blue, turquoise, red, pink, orange, yellow, purple, camo], { ...go, width: 'l', thick: 'l', lights: 'yes', socket: 'usbc', jack: 'no', cover: 'fabric', connect: 'triangle', flap: 'open' }),
    d('go-essential', 'JBL Go Essential', 2022, [black, blue, red], { ...go, socket: 'micro', cover: 'hard' }, TIP_GO_2),
    d('go-essential-2', 'JBL Go Essential 2', 2025, [black, blue, red], { ...go, socket: 'usbc', cover: 'hard', flap: 'open' }, TIP_GO_2),

    d('pulse-1', 'JBL Pulse (1. Generation)', 2013, [black], { ...pulse, socket: 'micro', jack: 'yes', connect: 'none', flap: 'open', pulse: 'strip' }),
    d('pulse-2', 'JBL Pulse 2', 2015, [black, c('Silber', '#c3c6ca', 'silver', 'white', 'gray')], { ...pulse, socket: 'micro', jack: 'yes', connect: 'hourglass', flap: 'flap', pulse: 'lens' }),
    d('pulse-3', 'JBL Pulse 3', 2017, [black, white], { ...pulse, socket: 'micro', jack: 'yes', connect: 'plus', flap: 'flap', pulse: 'cloth' }),
    d('pulse-4', 'JBL Pulse 4', 2019, [black, white], { ...pulse, socket: 'usbc', jack: 'no', connect: 'infinity', flap: 'open', pulse: 'plain' }),
    d('pulse-5', 'JBL Pulse 5', 2022, [black], { ...pulse, socket: 'usbc', jack: 'no', connect: 'infinity', flap: 'open', pulse: 'strap' }),
    d('pulse-6', 'JBL Pulse 6', 2026, [black], { ...pulse, socket: 'usbc', jack: 'no', connect: 'triangle', flap: 'open', pulse: 'grip' }),

    d('boombox-1', 'JBL Boombox (1. Generation)', 2017, [black, forest, camo], { ...boombox, grip: 'plastic', usb: '2', socket: 'adapter', jack: 'yes', logo: 'small', connect: 'plus', flap: 'flap' }, TIP_BOOMBOX),
    d('boombox-2', 'JBL Boombox 2', 2020, [black, camo], { ...boombox, usb: '1', socket: 'adapter', jack: 'yes', logo: 'small', connect: 'infinity', flap: 'flap' }, TIP_BOOMBOX),
    d('boombox-3', 'JBL Boombox 3', 2022, [black, camo], { ...boombox, grip: 'metal', usb: '1', socket: 'adapter', jack: 'yes', logo: 'large', connect: 'infinity', flap: 'flap' }),
    d('boombox-4', 'JBL Boombox 4', 2025, [black, white, blue, camo], { ...boombox, grip: 'plastic', usb: '0', socket: 'adapter', jack: 'no', logo: 'large', connect: 'triangle' }),

    d('grip', 'JBL Grip', 2025, [black, white, blue, turquoise, red, pink, c('Pfirsich', '#f2b49a', 'orange', 'pink'), purple, sand, camo], { form: 'can', usb: '0', socket: 'usbc', jack: 'no', cover: 'fabric', logo: 'large', connect: 'triangle', flap: 'open' }),
  ],
}
