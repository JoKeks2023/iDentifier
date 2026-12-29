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
    id: 'middle',
    text: 'Was sitzt in der Mitte?',
    label: 'Mitte',
    ease: 0.97,
    error: 0.02,
    options: [
      { value: 'emblem', label: 'Rundes Schild', hint: 'Man kann es nicht drücken' },
      { value: 'ring', label: 'Silberne Taste mit Leuchtring', hint: 'Der Ring ist in vier Viertel geteilt' },
      { value: 'gloss', label: 'Taste auf einem eigenen Stück', hint: 'Es glänzt und ist vom Gehäuse abgesetzt' },
      { value: 'flush', label: 'Taste direkt im Gehäuse', hint: 'Rundherum die gleiche Farbe und ohne Fuge' },
      { value: 'domes', label: 'Zwei riesige schwarze Tasten', hint: 'Auf einem flachen Brett' },
    ],
  },
  {
    id: 'extra',
    text: 'Sitzt unter den beiden kleinen Tasten noch etwas?',
    label: 'Kleine Taste',
    help: 'Gemeint ist die Stelle in der Mitte, etwas unterhalb der Xbox-Taste.',
    ease: 0.97,
    error: 0.02,
    options: [
      { value: 'none', label: 'Nein, nichts' },
      { value: 'share', label: 'Taste zum Teilen', hint: 'Mit einem Pfeil nach oben' },
      { value: 'profile', label: 'Taste mit drei Lämpchen', hint: 'Die Lämpchen sind winzig' },
      { value: 'switch', label: 'Kleiner Schieber' },
    ],
  },
  {
    id: 'cross',
    text: 'Wie sieht das Steuerkreuz aus?',
    label: 'Steuerkreuz',
    ease: 0.94,
    error: 0.03,
    options: [
      { value: 'disc', label: 'Kreuz auf einer Scheibe', hint: 'Alles ist ein Stück' },
      { value: 'lift', label: 'Silberne Scheibe zum Drehen', hint: 'Beim Drehen hebt sich das Kreuz' },
      { value: 'plus', label: 'Einfaches Kreuz' },
      { value: 'dish', label: 'Kreuz in einer Schale', hint: 'Rund und nach innen gewölbt' },
    ],
  },
  {
    id: 'jack',
    text: 'Welche Buchse sitzt unten für das Headset?',
    label: 'Buchse unten',
    help: 'Schau auf die Kante, die beim Spielen zu dir zeigt.',
    ease: 0.94,
    error: 0.03,
    options: [
      { value: 'none', label: 'Keine runde Buchse' },
      { value: 'small', label: 'Sehr kleine runde Buchse', hint: 'Zu klein für übliche Kopfhörer (2,5 mm)' },
      { value: 'normal', label: 'Übliche Kopfhörerbuchse', hint: 'Klinke, 3,5 mm' },
    ],
  },
  {
    id: 'usb',
    text: 'Welche USB-Buchse sitzt oben zwischen den Schultertasten?',
    label: 'USB-Buchse',
    ease: 0.93,
    error: 0.03,
    options: [
      { value: 'none', label: 'Keine' },
      { value: 'micro', label: 'Micro-USB', hint: 'Sehr flach, unten schmaler' },
      { value: 'usbc', label: 'USB-C', hint: 'Oval' },
    ],
  },
  {
    id: 'wire',
    text: 'Hat er ein festes Kabel?',
    topic: 'Festes Kabel',
    help: 'Ein Ladekabel, das du abziehen kannst, zählt nicht.',
    ease: 1,
    error: 0.02,
    options: [
      { value: 'yes', label: 'Ja' },
      { value: 'no', label: 'Nein, er ist kabellos' },
    ],
  },
  {
    id: 'bw',
    text: 'Wo sitzen die schwarze und die weiße Taste?',
    label: 'Schwarz-weiße Tasten',
    help: 'Gemeint sind zwei kleine Tasten neben A, B, X und Y.',
    ease: 0.96,
    error: 0.02,
    options: [
      { value: 'above', label: 'Über den bunten Tasten' },
      { value: 'below', label: 'Unter den bunten Tasten' },
    ],
  },
  {
    id: 'accent',
    text: 'Welche Farbe haben die Sticks und das Steuerkreuz?',
    label: 'Farbe der Sticks',
    ease: 0.95,
    error: 0.03,
    options: [
      { value: 'gray', label: 'Grau' },
      { value: 'same', label: 'Wie das Gehäuse' },
    ],
  },
  {
    id: 'rear',
    text: 'Hat er hinten Metallhebel oder Löcher dafür?',
    topic: 'Hebel hinten',
    help: 'Die vier Hebel lassen sich abnehmen. Dann bleiben kleine Öffnungen.',
    ease: 0.97,
    error: 0.02,
    options: yesNo,
  },
]

const black = c('Schwarz', '#2a2b2e', 'black')
const white = c('Weiß', '#f1f1f0', 'white')

const first: Traits = { middle: 'emblem', extra: 'none', cross: 'disc', jack: 'none', usb: 'none', wire: 'yes', rear: 'no' }
const x360: Traits = { middle: 'ring', extra: 'none', cross: 'disc', jack: 'small', usb: 'none', wire: 'no', rear: 'no' }
const one: Traits = { middle: 'gloss', extra: 'none', cross: 'plus', usb: 'micro', wire: 'no', rear: 'no' }
const elite: Traits = { cross: ['dish', 'plus'], jack: 'normal', wire: 'no', rear: 'yes' }

const TIP_FIRST = 'Der erste Controller ist sehr groß und hat ein großes rundes Schild in der Mitte. Der Controller S ist deutlich kleiner. Beim ersten sitzen Schwarz und Weiß über den bunten Tasten, beim Controller S darunter.'
const TIP_360 = 'Beim normalen Controller der Xbox 360 sind Sticks und Steuerkreuz grau. Bei der Ausgabe zur Xbox 360 S hat alles die gleiche Farbe und die Xbox-Taste spiegelt. Lässt sich die Scheibe unter dem Steuerkreuz drehen, ist es die Ausführung von 2010.'
const TIP_ONE = 'Die Nummer steht im Batteriefach unter den Batterien. 1537 ist die erste Ausführung ohne Kopfhörerbuchse, 1697 die zweite mit Buchse.'
const TIP_ONE_S = 'Bei diesem Controller sind Gehäuse und Xbox-Taste nicht durch ein glänzendes Stück getrennt. Der Nachfolger von 2020 hat in der Mitte zusätzlich eine Taste zum Teilen und USB-C.'
const TIP_ELITE = 'Beim ersten Elite sitzt in der Mitte ein kleiner Schieber, beim Elite 2 eine Taste mit drei Lämpchen. Der Elite 2 lädt über USB-C und hat einen festen Akku.'
const TIP_CORE = 'Elite 2 und Elite 2 Core sind baugleich und tragen beide die Nummer 1797. Der Core kam nur ohne Hebel, Ersatzsticks und Tasche und nicht ganz in Schwarz.'

const d = (id: string, name: string, year: number, modelNumbers: string[], colors: DeviceColor[], traits: Traits, tip?: string): Device => ({ id, name, year, modelNumbers, colors, traits, ...(tip && { tip }) })

export const xboxControllerCatalog: Catalog = {
  id: 'xbox-controller',
  label: 'Controller',
  hint: 'Von der ersten Xbox bis zur Series X',
  plural: 'Controller und Gamepads',
  colorHelp: 'Es zählt die Vorderseite. Bei vielen neueren Farben ist die Rückseite weiß.',
  numberHelp: 'Nimm die Batterien heraus: Im Batteriefach stehen vier Ziffern, zum Beispiel 1914. Beim Elite 2 sind sie unten aufgedruckt.',
  questions,
  devices: [
    d('duke', 'Xbox Controller (Duke)', 2001, [], [black], { ...first, bw: 'above' }, TIP_FIRST),
    d('controller-s', 'Xbox Controller S', 2002, [], [black], { ...first, bw: 'below' }, TIP_FIRST),
    d('360-wired', 'Xbox 360 Controller mit Kabel', 2005, [], [white, black], { ...x360, wire: 'yes' }),
    d('360-wireless', 'Xbox 360 Wireless Controller', 2005, [], [
      white, black, c('Rosa', '#eea0bd', 'pink'), c('Hellblau', '#8dbfe3', 'blue'), seldom(c('Dunkelblau', '#2f4f8f', 'blue')), seldom(c('Rot', '#c1272d', 'red')), seldom(c('Grün', '#6fae3f', 'green')),
    ], { ...x360, accent: 'gray' }, TIP_360),
    d('360-s', 'Xbox 360 S Wireless Controller', 2010, [], [black, white], { ...x360, accent: 'same' }, TIP_360),
    d('360-dpad', 'Xbox 360 Wireless Controller mit drehbarem Steuerkreuz', 2010, [], [
      c('Silber', '#a9acb0', 'silver', 'gray'), seldom(c('Chrom-Rot', '#b0303a', 'red')), seldom(c('Chrom-Blau', '#3565ad', 'blue')), seldom(c('Chrom-Silber', '#cfd3d8', 'silver', 'white')), seldom(c('Chrom-Gold', '#cda94f', 'gold', 'yellow')), seldom(c('Chrom-Lila', '#6d4a9a', 'purple')),
    ], { ...x360, cross: 'lift' }, TIP_360),
    d('one-1537', 'Xbox One Wireless Controller (2013)', 2013, ['1537'], [black, seldom(white), seldom(c('Armed Forces (Camouflage)', '#5f6a4d', 'green', 'gray')), seldom(c('Midnight Forces (Camouflage)', '#3a4a68', 'blue', 'black')), seldom(c('Titanfall', '#dcdad4', 'white', 'orange', 'black'))], { ...one, jack: 'none' }, TIP_ONE),
    d('one-1697', 'Xbox One Wireless Controller (2015)', 2015, ['1697'], [
      black, c('Lunar White', '#ecebe6', 'white', 'gold'), seldom(c('Covert Forces (Camouflage)', '#6d7073', 'gray', 'black')), seldom(c('Armed Forces (Camouflage)', '#5f6a4d', 'green', 'gray')), seldom(c('Copper Shadow', '#a4643f', 'orange', 'black', 'gold')), seldom(c('Dusk Shadow', '#3a5a94', 'blue', 'black')), seldom(c('Halo 5: Master Chief', '#59623f', 'green')), seldom(c('Halo 5: Spartan Locke', '#9da3aa', 'silver', 'blue')), seldom(c('Forza Motorsport 6', '#25407e', 'blue')),
    ], { ...one, jack: 'normal' }, TIP_ONE),
    d('elite', 'Xbox Elite Wireless Controller', 2015, ['1698'], [c('Schwarz mit Silber', '#34363a', 'black', 'silver', 'gray'), seldom(white), seldom(c('Gears of War 4 (Dunkelrot)', '#6b1d1f', 'red', 'black'))], { ...elite, middle: 'gloss', extra: 'switch', usb: 'micro' }, TIP_ELITE),
    d('one-1708', 'Xbox Wireless Controller (2016)', 2016, ['1708'], [
      white, black, c('Rot', '#c2272d', 'red'), c('Blau', '#2f5fb0', 'blue'), c('Grau mit Grün', '#6c7074', 'gray', 'green'), c('Grau mit Blau', '#4d5157', 'gray', 'blue', 'black'), c('Grün mit Orange', '#6a7051', 'green', 'orange'), c('Storm Grey', '#63666b', 'gray'), seldom(c('Deep Blue', '#2f5fa8', 'blue')), seldom(c('Military Green', '#5d6148', 'green')),
      seldom(c('Dawn Shadow', '#a8326e', 'pink', 'purple', 'black')), seldom(c('Ocean Shadow', '#58a7cc', 'blue', 'black')), seldom(c('Volcano Shadow', '#a62e2c', 'red', 'black')), seldom(c('Phantom Black', '#5d5648', 'black', 'gold', 'gray')), seldom(c('Phantom White', '#e2e5e8', 'white', 'silver')), seldom(c('Phantom Magenta', '#c33b86', 'pink', 'purple')),
      seldom(c('Winter Forces (Camouflage)', '#b9bdc1', 'gray', 'white')), seldom(c('Night Ops Camo', '#4e5256', 'gray', 'black')), seldom(c('Arctic Camo', '#d3d6d8', 'white', 'gray')), seldom(c('Midnight Forces II (Camouflage)', '#3a4a68', 'blue', 'black')), seldom(c('Recon Tech', '#77736a', 'gray', 'gold')), seldom(c('Patrol Tech', '#2e3d5c', 'blue', 'black')), seldom(c('Combat Tech', '#686b4b', 'green')),
    ], { middle: 'flush', extra: 'none', cross: 'plus', jack: 'normal', usb: 'micro', wire: 'no', rear: 'no' }, TIP_ONE_S),
    d('adaptive', 'Xbox Adaptive Controller', 2018, [], [white], { middle: 'domes', wire: 'no' }, 'Hinten sitzt eine lange Reihe mit 19 Kopfhörerbuchsen. Dort schließt man eigene Tasten und Hebel an.'),
    d('elite-2', 'Xbox Elite Wireless Controller Series 2', 2019, ['1797'], [black, seldom(c('Halo Infinite', '#5a6148', 'green', 'gray'))], { ...elite, extra: 'profile', usb: 'usbc' }, TIP_CORE),
    d('elite-2-core', 'Xbox Elite Wireless Controller Series 2 Core', 2022, ['1797'], [white, c('Rot', '#c2272d', 'red'), c('Blau', '#2f5fb0', 'blue')], { ...elite, extra: 'profile', usb: 'usbc' }, TIP_CORE),
    d('series', 'Xbox Wireless Controller (2020)', 2020, ['1914'], [
      c('Robot White', '#f1f1f0', 'white'), c('Carbon Black', '#2a2b2e', 'black'), c('Shock Blue', '#2266c8', 'blue'), c('Pulse Red', '#cf2a30', 'red'), c('Electric Volt', '#dcee3c', 'yellow', 'green'), c('Deep Pink', '#ec4b8c', 'pink'), c('Velocity Green', '#3fae49', 'green'), c('Astral Purple', '#6f58a8', 'purple'),
      seldom(c('Daystrike Camo', '#a83a3a', 'red', 'black', 'gray')), seldom(c('Mineral Camo', '#54629a', 'blue', 'purple')), seldom(c('Arctic Camo', '#d3d6d8', 'white', 'gray')), seldom(c('Aqua Shift', '#3f8fb8', 'blue', 'green')), seldom(c('Lunar Shift', '#a9a8a4', 'silver', 'gold', 'gray')), seldom(c('Stellar Shift', '#5b4f9c', 'purple', 'blue')), seldom(c('Stormcloud Vapor', '#4b5668', 'blue', 'black', 'gray')), seldom(c('Gold Shadow', '#b99a52', 'gold', 'black')), seldom(c('Remix', '#6f7450', 'green', 'yellow')), seldom(c('20 Jahre Xbox', '#3b3d42', 'black', 'green')),
    ], { middle: 'flush', extra: 'share', cross: 'dish', jack: 'normal', usb: 'usbc', wire: 'no', rear: 'no' }, TIP_ONE_S),
  ],
}
