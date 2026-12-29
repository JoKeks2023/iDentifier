import type { Catalog, ColorFamily, Device, DeviceColor, TraitQuestion } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
const rare = (color: DeviceColor): DeviceColor => ({ ...color, rare: true })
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
    error: 0.01,
    options: [
      { value: 'speaker', label: 'Lautsprecher', hint: 'Ohne Bildschirm' },
      { value: 'display', label: 'Bildschirm', hint: 'Steht auf einem Fuß aus Stoff' },
      { value: 'router', label: 'WLAN-Gerät', hint: 'Router oder Zugangspunkt' },
      { value: 'thermostat', label: 'Thermostat', hint: 'Rund, an der Wand' },
      { value: 'smoke', label: 'Rauchmelder', hint: 'Hängt an der Decke' },
      { value: 'camera', label: 'Kamera' },
      { value: 'bell', label: 'Türklingel', hint: 'Mit Kamera' },
    ],
  },
  {
    id: 'form',
    text: 'Welche Form hat der Lautsprecher?',
    label: 'Form',
    ease: 1,
    error: 0.015,
    options: [
      { value: 'vase', label: 'Wie eine kleine Vase', hint: 'Etwa 14 cm hoch, oben schräg' },
      { value: 'puck', label: 'Flacher Kiesel', hint: 'Knapp 10 cm breit, 4 cm hoch' },
      { value: 'wide', label: 'Großer Kasten', hint: 'Gut 33 cm breit und schwer' },
      { value: 'pillow', label: 'Stehendes Kissen', hint: 'Gut 17 cm hoch, rundum Stoff' },
      { value: 'ball', label: 'Flache Kugel aus Stoff', hint: 'Knapp 11 cm breit, 9 cm hoch' },
      { value: 'dome', label: 'Glatter Knubbel', hint: 'Aus Kunststoff, Löcher nur am unteren Rand' },
    ],
  },
  {
    id: 'power',
    text: 'Wie kommt das Stromkabel in das Gerät?',
    label: 'Stromkabel',
    help: 'Zieh das Kabel ab und schau in die Buchse. Beim Google Home zählt die kleine Buchse unter dem Fuß nicht.',
    ease: 0.95,
    error: 0.025,
    options: [
      { value: 'round', label: 'Runde Buchse', hint: 'Mit einem Stift in der Mitte' },
      { value: 'micro', label: 'Micro-USB', hint: 'Klein, unten schmaler als oben' },
      { value: 'mains', label: 'Netzkabel', hint: 'Direkt in die Steckdose, ohne Netzteil' },
      { value: 'fixed', label: 'Fest dran', hint: 'Es lässt sich nicht abziehen' },
    ],
  },
  {
    id: 'wall',
    text: 'Ist unten ein Loch zum Aufhängen an einer Schraube?',
    topic: 'Loch zum Aufhängen',
    help: 'Dreh den Lautsprecher um.',
    ease: 0.97,
    error: 0.025,
    options: yesNo,
  },
  {
    id: 'inch',
    text: 'Wie groß ist der Bildschirm?',
    label: 'Bildschirmgröße',
    help: 'Miss schräg von Ecke zu Ecke.',
    ease: 0.97,
    error: 0.02,
    ordered: true,
    options: [
      { value: '7', label: 'Klein', hint: '18 cm, das Gerät ist auch etwa so breit' },
      { value: '10', label: 'Groß', hint: '25 cm, wie ein Tablet' },
    ],
  },
  {
    id: 'eye',
    text: 'Ist über dem Bildschirm eine Kamera?',
    topic: 'Kamera',
    help: 'Der winzige Lichtsensor in der Mitte zählt nicht. Eine Kamera hat eine deutlich sichtbare Linse.',
    ease: 0.93,
    error: 0.04,
    options: yesNo,
  },
  {
    id: 'rim',
    text: 'Steht um das Glas ein feiner Rand vor?',
    topic: 'Rand steht vor',
    help: 'Fahr mit dem Finger von der Seite auf das Glas.',
    ease: 0.88,
    error: 0.07,
    options: [
      { value: 'yes', label: 'Ja', hint: 'Man bleibt kurz hängen' },
      { value: 'no', label: 'Nein', hint: 'Das Glas geht bis ganz außen' },
    ],
  },
  {
    id: 'mics',
    text: 'Wie viele Mikrofonlöcher sind im Rand um den Bildschirm?',
    label: 'Mikrofonlöcher',
    help: 'Winzige Löcher, so groß wie ein Nadelstich. Der Lichtsensor ist größer und zählt nicht.',
    ease: 0.85,
    error: 0.08,
    options: [
      { value: '2', label: 'Zwei' },
      { value: '3', label: 'Drei' },
    ],
  },
  {
    id: 'shell',
    text: 'Welche Form hat das WLAN-Gerät?',
    label: 'Gehäuse',
    ease: 0.98,
    error: 0.03,
    options: [
      { value: 'can', label: 'Flache Dose', hint: 'Gerade Seiten, rundum eine Rille' },
      { value: 'dome', label: 'Runder Knubbel', hint: 'Matt, etwa so hoch wie breit' },
      { value: 'egg', label: 'Hoch und oval', hint: 'Glänzt stark, 13 cm hoch' },
    ],
  },
  {
    id: 'lan',
    text: 'Wo steckt man das Netzwerkkabel ein?',
    label: 'Netzwerkbuchse',
    help: 'Die Buchse ist fast quadratisch, der Stecker rastet mit einem Klick ein.',
    ease: 0.97,
    error: 0.025,
    options: [
      { value: 'bottom', label: 'Unten' },
      { value: 'back', label: 'Hinten' },
      { value: 'none', label: 'Es gibt keine Buchse' },
    ],
  },
  {
    id: 'ring',
    text: 'Wie sieht der Rand des Thermostats aus?',
    label: 'Rand',
    ease: 0.97,
    error: 0.035,
    options: [
      { value: 'metal', label: 'Breiter Metallring', hint: 'Dreht sich, das Glas liegt flach darin' },
      { value: 'plastic', label: 'Weißer Kunststoffring', hint: 'Dreht sich, der Bildschirm ist milchig weiß' },
      { value: 'touch', label: 'Dreht sich nicht', hint: 'Das Glas spiegelt, man wischt rechts am Rand' },
      { value: 'dome', label: 'Gewölbtes Glas', hint: 'Bis zum Rand, dahinter ein drehbarer Ring' },
    ],
  },
  {
    id: 'seam',
    text: 'Hat der Metallring eine feine Naht?',
    topic: 'Naht im Ring',
    help: 'Such rundum nach einem dünnen Strich quer über das Metall.',
    ease: 0.88,
    error: 0.06,
    options: yesNo,
  },
  {
    id: 'level',
    text: 'Zieh das Display ab: Wo sitzt die kleine Wasserwaage?',
    label: 'Wasserwaage',
    help: 'Das Display geht gerade nach vorne ab. An der Wand bleibt der Sockel. Darin steckt ein Röhrchen mit einer Luftblase.',
    ease: 0.88,
    error: 0.025,
    options: [
      { value: 'yellow-top', label: 'Gelb, oben' },
      { value: 'yellow-bottom', label: 'Gelb, unten' },
      { value: 'blue-top', label: 'Blau, oben' },
      { value: 'green-top', label: 'Grün, oben' },
    ],
  },
  {
    id: 'edge',
    text: 'Wie sieht der Rauchmelder von der Seite aus?',
    label: 'Kante',
    ease: 0.97,
    error: 0.03,
    options: [
      { value: 'straight', label: 'Gerade Kanten' },
      { value: 'round', label: 'Runde Kanten' },
    ],
  },
  {
    id: 'plate',
    text: 'Welche Form hat die Halterung an der Decke?',
    label: 'Halterung',
    help: 'Dreh den Rauchmelder dafür von der Decke ab.',
    ease: 0.93,
    error: 0.025,
    options: [
      { value: 'square', label: 'Eckig' },
      { value: 'round', label: 'Rund' },
    ],
  },
  {
    id: 'hatch',
    text: 'Hat er hinten eine Klappe für die Batterien?',
    topic: 'Batterieklappe',
    ease: 0.93,
    error: 0.03,
    options: yesNo,
  },
  {
    id: 'mount',
    text: 'Wie ist die Kamera befestigt?',
    label: 'Befestigung',
    ease: 0.98,
    error: 0.03,
    options: [
      { value: 'foot', label: 'Eigener Standfuß', hint: 'Für drinnen, steht zum Beispiel im Regal' },
      { value: 'wall', label: 'Runder Halter an der Wand', hint: 'Für draußen' },
      { value: 'flood', label: 'Zwischen zwei Strahlern', hint: 'Mit hellem Licht links und rechts' },
    ],
  },
  {
    id: 'cord',
    text: 'Wie kommt der Strom in die Kamera?',
    label: 'Strom der Kamera',
    help: 'Schau hinten an der Kamera, nicht am Netzteil.',
    ease: 0.94,
    error: 0.035,
    options: [
      { value: 'micro', label: 'Micro-USB', hint: 'Klein, unten schmaler als oben' },
      { value: 'usbc', label: 'USB-C', hint: 'Oval, passt in beide Richtungen' },
      { value: 'fixed', label: 'Kabel fest dran', hint: 'Es lässt sich nicht abziehen' },
      { value: 'none', label: 'Mit Akku', hint: 'Hinten sind nur kleine Metallkontakte' },
    ],
  },
  {
    id: 'plug',
    text: 'Welcher Stecker ist am anderen Ende des Kabels?',
    label: 'Stecker am Kabel',
    help: 'Zieh das Kabel aus dem Netzteil.',
    ease: 0.95,
    error: 0.025,
    options: [
      { value: 'usba', label: 'USB-A', hint: 'Breit und eckig' },
      { value: 'usbc', label: 'USB-C', hint: 'Klein und oval' },
    ],
  },
  {
    id: 'length',
    text: 'Wie lang ist die Kamera?',
    label: 'Länge der Kamera',
    help: 'Miss von der Linse nach hinten, ohne den Halter.',
    ease: 0.9,
    error: 0.06,
    ordered: true,
    options: [
      { value: 's', label: 'Rund 8 cm', hint: 'Eher kurz' },
      { value: 'm', label: '9 cm' },
      { value: 'l', label: 'Fast 13 cm', hint: 'Sehr groß und schwer' },
    ],
  },
  {
    id: 'face',
    text: 'Wie sieht die Klingel von vorne aus?',
    label: 'Vorderseite',
    ease: 0.98,
    error: 0.02,
    options: [
      { value: 'black', label: 'Ganz schwarz', hint: 'Mit weißem Rand' },
      { value: 'half', label: 'Oben schwarz, unten farbig', hint: 'Die Taste hat die Farbe der Klingel' },
    ],
  },
  {
    id: 'tall',
    text: 'Wie hoch ist die Klingel?',
    label: 'Höhe der Klingel',
    ease: 0.95,
    error: 0.03,
    ordered: true,
    options: [
      { value: 's', label: 'Knapp 12 cm' },
      { value: 'm', label: '13 cm', hint: 'Kürzer als ein Handy' },
      { value: 'l', label: '16 cm', hint: 'Wie ein großes Handy' },
    ],
  },
]

const chalk = c('Chalk', '#d9d8d4', 'gray', 'white')
const charcoal = c('Charcoal', '#4a4b4e', 'black', 'gray')
const snow = c('Snow', '#f1f2f0', 'white')
const linen = c('Linen', '#d9cfc0', 'gold', 'white')
const nestWhite = c('Weiß', '#f2f3f2', 'white')
const hazel = c('Hazel', '#8b9088', 'gray', 'green')
const berry = c('Berry', '#d8584f', 'red', 'pink')
const ash = c('Ash', '#5a5d5f', 'gray', 'black')
const ivy = c('Ivy', '#4e5f56', 'green', 'gray')
const steel = c('Edelstahl', '#c3c6ca', 'silver', 'gray')

const TIP_MINI = 'Home Mini und Nest Mini sehen von oben gleich aus. Dreh ihn um: Nur der neuere Nest Mini hat ein Loch zum Aufhängen und eine runde Strombuchse.'
const TIP_HUB = 'Nest Hub 1 und 2 sind fast gleich. Beim ersten steht um das Glas ein feiner Rand vor, beim zweiten ist es glatt bis außen. Sicher ist die Nummer unten: H1A beim ersten, GUIK2 beim zweiten.'
const TIP_BELL = 'Die 2. und 3. Generation sind gleich groß und sehen fast gleich aus. Hazel gab es nur bei der 3., Ash und Ivy nur bei der 2. Sicher ist die Nummer: G28DR bei der 2., G6PPP bei der 3.'
const TIP_CAM = 'Die 2. und 3. Generation sehen gleich aus. Am Kabel der 2. ist ein breiter USB-A-Stecker, an dem der 3. ein kleiner USB-C-Stecker. Hazel und Berry gab es nur bei der 3.'
const TIP_OUTDOOR = 'Die weißen Außenkameras ähneln sich. Nur die Nest Cam (mit Akku) läuft ohne Kabel. Die erste Nest Cam Outdoor ist 9 cm lang, die neuere mit Kabel knapp 8 cm.'
const TIP_LEARNING = 'Die ersten drei Learning Thermostate erkennst du am Sockel hinter dem Display: Die Wasserwaage ist beim ersten gelb und oben, beim zweiten gelb und unten, beim dritten blau und oben.'

type Traits = Device['traits']
const speaker: Traits = { kind: 'speaker' }
const display: Traits = { kind: 'display', power: 'round' }
const learning: Traits = { kind: 'thermostat', ring: 'metal' }
const camera: Traits = { kind: 'camera' }
const bell: Traits = { kind: 'bell', face: 'half' }

const d = (id: string, name: string, year: number, modelNumbers: string[], colors: DeviceColor[], traits: Traits, tip?: string): Device => ({ id, name, year, modelNumbers, colors, traits, tip })

export const nestCatalog: Catalog = {
  id: 'nest',
  label: 'Nest & Google Home',
  hint: 'Lautsprecher, Bildschirm, WLAN, Thermostat und Kamera',
  plural: 'Nest- und Home-Geräte',
  colorHelp: 'Bei Lautsprechern und Bildschirmen zählt der Stoff, beim Thermostat der Ring. Beim ersten Google Home ist es der untere Teil.',
  numberHelp: 'Sie steht ganz klein auf der Unterseite oder hinten, meist fünf Zeichen wie GXCA6. Beim Thermostat musst du dafür das Display abziehen.',
  questions,
  devices: [
    d('home', 'Google Home', 2016, ['H0ME'], [
      c('Slate', '#8f959b', 'gray', 'white'),
      ...[
        c('Mango', '#f0785a', 'orange', 'red'), c('Marine', '#2f8fa3', 'blue', 'green'), c('Violet', '#7a6aa8', 'purple'),
        c('Carbon', '#3b3d41', 'black', 'gray'), c('Copper', '#c98a6b', 'orange', 'gold'), c('Snow', '#eceeee', 'white'),
      ].map(rare),
    ], { ...speaker, form: 'vase', power: 'round' }, 'Den unteren Teil konnte man tauschen. Deshalb gibt es ihn in vielen Farben, oben ist er immer weiß.'),
    d('home-mini', 'Google Home Mini', 2017, ['H0A'], [chalk, charcoal, c('Coral', '#ee7f6d', 'red', 'orange', 'pink'), c('Aqua', '#9fd0cf', 'blue', 'green')], { ...speaker, form: 'puck', power: 'micro', wall: 'no' }, TIP_MINI),
    d('home-max', 'Google Home Max', 2017, [], [chalk, charcoal], { ...speaker, form: 'wide', power: 'mains' }),
    d('nest-mini', 'Google Nest Mini (2. Generation)', 2019, ['H2C'], [chalk, charcoal, c('Coral', '#ee7f6d', 'red', 'orange', 'pink'), c('Sky', '#a5c3d6', 'blue')], { ...speaker, form: 'puck', power: 'round', wall: 'yes' }, TIP_MINI),
    d('nest-audio', 'Google Nest Audio', 2020, ['GXCA6'], [chalk, charcoal, c('Sage', '#b3bfae', 'green', 'gray'), c('Sand', '#e9c9b8', 'pink', 'orange'), c('Sky', '#a5c3d6', 'blue')], { ...speaker, form: 'pillow', power: 'round' }),
    d('home-speaker', 'Google Home Speaker', 2026, ['G99E5'], [c('Porcelain', '#e6e2d9', 'white', 'gray'), hazel, berry, c('Jade', '#b9cdb8', 'green')], { ...speaker, form: 'ball', power: 'fixed' }),

    d('nest-hub', 'Google Nest Hub (1. Generation)', 2018, ['H1A'], [chalk, charcoal, c('Sand', '#e9c9b8', 'pink', 'orange'), c('Aqua', '#9fd0cf', 'blue', 'green')], { ...display, inch: '7', eye: 'no', rim: 'yes', mics: '2' }, TIP_HUB),
    d('nest-hub-max', 'Google Nest Hub Max', 2019, ['H2A'], [chalk, charcoal], { ...display, inch: '10', eye: 'yes', mics: '2' }),
    d('nest-hub-2', 'Google Nest Hub (2. Generation)', 2021, ['GUIK2'], [chalk, charcoal, c('Sand', '#e9c9b8', 'pink', 'orange'), c('Mist', '#b4cbd3', 'blue')], { ...display, inch: '7', eye: 'no', rim: 'no', mics: '3' }, TIP_HUB),

    d('wifi', 'Google Wifi', 2016, ['NLS-1304-25', 'AC-1304', 'GJ2CQ'], [nestWhite], { kind: 'router', shell: 'can', lan: 'bottom' }),
    d('nest-wifi-router', 'Google Nest Wifi (Router)', 2019, ['H2D'], [snow], { kind: 'router', shell: 'dome', lan: 'bottom', power: 'round' }, 'Router und Zugangspunkt sehen fast gleich aus. Der Router hat unten zwei Buchsen für Netzwerkkabel und oben ein Logo.'),
    d('nest-wifi-point', 'Google Nest Wifi (Zugangspunkt)', 2019, ['H2E'], [snow, c('Sand', '#e9c9b8', 'pink', 'orange'), c('Mist', '#b4cbd3', 'blue')], { kind: ['router', 'speaker'], form: 'dome', shell: 'dome', lan: 'none', power: 'round' }, 'Router und Zugangspunkt sehen fast gleich aus. Der Zugangspunkt ist auch ein Lautsprecher: Rund um den unteren Rand sind kleine Löcher, und oben ist kein Logo.'),
    d('nest-wifi-pro', 'Google Nest Wifi Pro', 2022, ['G6ZUC'], [snow, linen, c('Fog', '#c3d3dc', 'blue', 'gray'), c('Lemongrass', '#e3e0a6', 'yellow', 'green')], { kind: 'router', shell: 'egg', lan: 'back' }),

    d('learning-1', 'Nest Learning Thermostat (1. Generation)', 2011, [], [steel], { ...learning, seam: 'yes', level: 'yellow-top' }, TIP_LEARNING),
    d('learning-2', 'Nest Learning Thermostat (2. Generation)', 2012, [], [steel], { ...learning, seam: 'no', level: 'yellow-bottom' }, TIP_LEARNING),
    d('learning-3', 'Nest Learning Thermostat (3. Generation)', 2015, ['A0001', 'A0003', 'A0103'], [
      steel, c('Copper', '#c98a6b', 'orange', 'gold'), c('White', '#eeefee', 'white'), c('Black', '#35373b', 'black'),
      c('Brass', '#c9ab6b', 'gold', 'yellow'), c('Polished Steel', '#dadde1', 'silver', 'gray'), c('Mirror Black', '#1f2125', 'black'),
    ], { ...learning, seam: 'no', level: 'blue-top' }, TIP_LEARNING),
    d('thermostat-e', 'Nest Thermostat E', 2017, ['A0131', 'A0132'], [nestWhite], { kind: 'thermostat', ring: 'plastic', level: 'blue-top' }),
    d('thermostat', 'Google Nest Thermostat', 2020, ['G4CVZ'], [snow, c('Sand', '#e3cdbf', 'pink', 'orange'), c('Fog', '#b7c9cf', 'blue', 'gray'), charcoal], { kind: 'thermostat', ring: 'touch', level: 'blue-top' }, 'Ihn gab es nur in Nordamerika.'),
    d('learning-4', 'Google Nest Learning Thermostat (4. Generation)', 2024, ['GJQ8U'], [c('Polished Silver', '#d3d6da', 'silver', 'gray'), c('Polished Gold', '#d8bd8c', 'gold', 'yellow'), c('Polished Obsidian', '#3a3c41', 'black', 'gray')], { kind: 'thermostat', ring: 'dome', level: 'green-top' }),

    d('protect-1', 'Nest Protect (1. Generation)', 2013, [], [nestWhite, rare(c('Schwarz', '#2b2c2f', 'black'))], { kind: 'smoke', edge: 'straight', plate: 'square', hatch: 'no' }, 'Es gibt ihn mit Batterien und mit festem Stromanschluss. Leuchtet vorne über dem Logo ein kleines grünes Licht, hängt er am Strom.'),
    d('protect-2', 'Google Nest Protect (2. Generation)', 2015, ['A13', 'A14'], [nestWhite], { kind: 'smoke', edge: 'round', plate: 'round', hatch: 'yes' }, 'Es gibt ihn mit Batterien und mit festem Stromanschluss. Leuchtet vorne über dem Logo ein kleines grünes Licht, hängt er am Strom.'),

    d('cam-indoor-1', 'Nest Cam Indoor', 2015, [], [c('Schwarz', '#2b2c2f', 'black')], { ...camera, mount: 'foot', cord: 'micro' }),
    d('cam-outdoor-1', 'Nest Cam Outdoor', 2016, [], [nestWhite], { ...camera, mount: 'wall', cord: 'fixed', plug: 'usba', length: 'm' }, TIP_OUTDOOR),
    d('cam-iq-indoor', 'Nest Cam IQ Indoor', 2017, [], [nestWhite], { ...camera, mount: 'foot', cord: 'usbc' }),
    d('cam-iq-outdoor', 'Nest Cam IQ Outdoor', 2017, [], [nestWhite], { ...camera, mount: 'wall', cord: 'usbc', length: 'l' }),
    d('cam-battery', 'Google Nest Cam (mit Akku)', 2021, ['G3AL9'], [snow], { ...camera, mount: 'wall', cord: 'none', length: 's' }, TIP_OUTDOOR),
    d('cam-floodlight', 'Google Nest Cam mit Flutlicht', 2021, ['GM493'], [snow], { ...camera, mount: 'flood' }),
    d('cam-indoor-2', 'Google Nest Cam (Indoor, mit Kabel, 2. Generation)', 2021, ['GJQ9T'], [snow, linen, c('Fog', '#b7c9cf', 'blue', 'gray'), c('Sand (Fuß aus Ahornholz)', '#e3cdbf', 'pink', 'orange')], { ...camera, mount: 'foot', cord: 'fixed', plug: 'usba' }, TIP_CAM),
    d('cam-indoor-3', 'Google Nest Cam (Indoor, mit Kabel, 3. Generation)', 2025, ['G1NRR'], [snow, hazel, berry], { ...camera, mount: 'foot', cord: 'fixed', plug: 'usbc' }, TIP_CAM),
    d('cam-outdoor-2', 'Google Nest Cam (Outdoor, mit Kabel, 2. Generation)', 2025, ['G7LYP'], [snow, hazel], { ...camera, mount: 'wall', cord: 'fixed', length: 's' }, TIP_OUTDOOR),

    d('hello', 'Nest Hello / Google Nest Doorbell (mit Kabel, 1. Generation)', 2018, ['A0077'], [c('Schwarz und Weiß', '#2b2c2f', 'black', 'white')], { kind: 'bell', face: 'black', tall: 's' }),
    d('doorbell-battery', 'Google Nest Doorbell (mit Akku)', 2021, ['GWX3T'], [snow, linen, ash, ivy], { ...bell, tall: 'l' }),
    d('doorbell-2', 'Google Nest Doorbell (mit Kabel, 2. Generation)', 2022, ['G28DR'], [snow, linen, ash, ivy], { ...bell, tall: 'm' }, TIP_BELL),
    d('doorbell-3', 'Google Nest Doorbell (mit Kabel, 3. Generation)', 2025, ['G6PPP'], [snow, linen, hazel], { ...bell, tall: 'm' }, TIP_BELL),
  ],
}
