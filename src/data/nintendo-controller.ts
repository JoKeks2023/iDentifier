import type { Catalog, ColorFamily, Device, DeviceColor, TraitQuestion } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
const seldom = (x: DeviceColor): DeviceColor => ({ ...x, rare: true })
type Traits = Device['traits']

const questions: TraitQuestion[] = [
  {
    id: 'form',
    text: 'Welche Form hat der Controller?',
    label: 'Form',
    ease: 1,
    error: 0.015,
    options: [
      { value: 'two', label: 'Zwei Griffe', hint: 'Wie ein üblicher Controller' },
      { value: 'three', label: 'Drei Griffe', hint: 'Sieht aus wie ein M' },
      { value: 'brick', label: 'Eckiger Kasten', hint: 'Flach und rechteckig' },
      { value: 'bone', label: 'Flach mit runden Enden', hint: 'Ohne Griffe' },
      { value: 'bow', label: 'Breiter Bogen', hint: 'Die Enden zeigen leicht nach unten' },
      { value: 'strip', label: 'Schmales Stück', hint: 'Passt seitlich an die Switch' },
      { value: 'wand', label: 'Wie eine Fernbedienung', hint: 'Lang und schmal' },
      { value: 'chuk', label: 'Für eine Hand, mit Kabel', hint: 'Ein Stick oben, zwei Tasten vorne' },
      { value: 'screen', label: 'Mit großem Bildschirm' },
      { value: 'desk', label: 'Kasten mit Steuerhebel', hint: 'Steht auf dem Tisch' },
      { value: 'gun', label: 'Wie eine Pistole' },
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
    id: 'keys',
    text: 'Welche Tasten sitzen rechts?',
    label: 'Tasten rechts',
    ease: 0.97,
    error: 0.025,
    options: [
      { value: 'two', label: 'Zwei rote', hint: 'A und B' },
      { value: 'color', label: 'Vier bunte', hint: 'Rot, Gelb, Blau und Grün' },
      { value: 'lilac', label: 'Vier in Lila', hint: 'Zwei helle und zwei dunkle' },
      { value: 'plain', label: 'Vier in einer Farbe', hint: 'Mit A, B, X und Y' },
      { value: 'c', label: 'Vier kleine gelbe und zwei große', hint: 'Auf den gelben sind Pfeile' },
      { value: 'big', label: 'Große grüne in der Mitte', hint: 'Daneben eine kleine rote' },
      { value: 'row', label: 'Drei in einer Reihe', hint: 'A, B und C' },
    ],
  },
  {
    id: 'layout',
    text: 'Wo sitzen die beiden Sticks?',
    label: 'Lage der Sticks',
    ease: 0.98,
    error: 0.02,
    options: [
      { value: 'offset', label: 'Versetzt', hint: 'Links oben, rechts unten' },
      { value: 'up', label: 'Beide oben', hint: 'Über Steuerkreuz und Tasten' },
      { value: 'down', label: 'Beide unten', hint: 'Unter Steuerkreuz und Tasten' },
    ],
  },
  {
    id: 'side',
    text: 'Welche kleine Taste sitzt ganz oben?',
    label: 'Taste ganz oben',
    help: 'Daran erkennst du, ob es der linke oder der rechte ist.',
    ease: 0.98,
    error: 0.02,
    options: [
      { value: 'minus', label: 'Minus', hint: 'Der linke' },
      { value: 'plus', label: 'Plus', hint: 'Der rechte' },
    ],
  },
  {
    id: 'rail',
    text: 'Wie hält er an der Konsole?',
    label: 'Halt an der Konsole',
    help: 'Schau auf die lange, gerade Seite.',
    ease: 0.93,
    error: 0.03,
    options: [
      { value: 'slide', label: 'Mit einer Schiene', hint: 'Eine schwarze Leiste, die man von oben einschiebt' },
      { value: 'magnet', label: 'Mit Magneten', hint: 'Glatte Seite mit zwei breiten Tasten' },
    ],
  },
  {
    id: 'plug',
    text: 'Wie sieht der Stecker am Kabel aus?',
    label: 'Stecker',
    ease: 0.93,
    error: 0.03,
    options: [
      { value: 'old', label: 'Mit sieben runden Löchern', hint: 'Für die alte Konsole' },
      { value: 'wii', label: 'Klein und flach', hint: 'Passt auch in die Wii-Fernbedienung' },
    ],
  },
  {
    id: 'inside',
    text: 'Was steht ganz unten auf der Vorderseite?',
    label: 'Aufdruck unten',
    help: 'Schau unter die Tasten 1 und 2.',
    ease: 0.93,
    error: 0.03,
    options: [
      { value: 'wii', label: 'Nur Wii' },
      { value: 'plus', label: 'Wii und eine Zeile darunter', hint: 'Dort steht „Wii MotionPlus INSIDE“' },
    ],
  },
  {
    id: 'power',
    text: 'Womit läuft er?',
    label: 'Strom',
    ease: 0.93,
    error: 0.03,
    options: [
      { value: 'aa', label: 'Mit Batterien', hint: 'Zwei AA hinter einer Klappe' },
      { value: 'mini', label: 'Akku mit Mini-USB', hint: 'Kleine, fast eckige Buchse' },
      { value: 'usbc', label: 'Akku mit USB-C', hint: 'Ovale Buchse' },
      { value: 'console', label: 'Akku ohne eigene Buchse', hint: 'Lädt an der Konsole' },
    ],
  },
  {
    id: 'ckey',
    text: 'Hat er unten eine Taste mit einem C?',
    topic: 'C-Taste',
    help: 'Eine kleine, eckige Taste für den Sprachchat.',
    ease: 0.95,
    error: 0.025,
    options: [
      { value: 'yes', label: 'Ja' },
      { value: 'no', label: 'Nein' },
    ],
  },
]

const gray = c('Grau', '#c8c5be', 'gray', 'white', 'silver')
const black = c('Schwarz', '#2a2b2e', 'black')
const white = c('Weiß', '#f1f1f0', 'white')
const orange = c('Orange', '#ee6b2d', 'orange', 'red')
const red = c('Rot', '#c8283a', 'red')

const two: Traits = { form: 'two' }
const modern: Traits = { ...two, wire: 'no', keys: 'plain', layout: 'offset', power: 'usbc' }
const joycon = (side: string): Traits => ({ form: 'strip', wire: 'no', side, power: 'console' })
const remote: Traits = { form: 'wand', wire: 'no', power: 'aa' }

const TIP_NES = 'Der Controller der alten Konsole hat einen großen Stecker mit sieben runden Löchern. Beim NES Classic Mini ist der Stecker klein und flach und das Kabel kürzer.'
const TIP_SNES = 'Den Controller des Super Nintendo gibt es in zwei Ausführungen. In Europa und Japan sind die vier Tasten bunt, in den USA lila. Dort sind X und Y außerdem nach innen gewölbt.'
const TIP_REMOTE = 'Bei der Wii-Fernbedienung Plus steht unter dem Schriftzug Wii noch „Wii MotionPlus INSIDE“. Auf der Rückseite steht RVL-036 statt RVL-003. Ist unten ein kleiner Kasten angesteckt, ist es eine normale Fernbedienung mit dem Zusatz Wii MotionPlus.'
const TIP_JOYCON = 'Der Joy-Con der ersten Switch rastet mit einer Schiene ein. Der Joy-Con 2 ist größer, hält mit Magneten und ist fast ganz schwarz. Farbig sind nur der Ring am Stick und die Innenseite.'
const TIP_PRO = 'Der neue Pro Controller hat unten eine Taste mit einem C, eine Kopfhörerbuchse und hinten zwei Tasten namens GL und GR. Dem ersten fehlt das alles.'
const TIP_SWITCH = 'Die Ausgabe für die Switch hat kein Kabel. Verkauft wurde sie nur an Mitglieder von Nintendo Switch Online.'

const d = (id: string, name: string, year: number, modelNumbers: string[], colors: DeviceColor[], traits: Traits, tip?: string, article?: string): Device => ({ id, name, year, modelNumbers, colors, traits, ...(article && { article }), ...(tip && { tip }) })

export const nintendoControllerCatalog: Catalog = {
  id: 'nintendo-controller',
  label: 'Controller',
  hint: 'Vom NES bis zur Switch 2',
  plural: 'Controller und Gamepads',
  colorHelp: 'Es zählt das Gehäuse, nicht die Tasten. Beim Joy-Con 2 zählt der farbige Ring am Stick.',
  numberHelp: 'Sie steht hinten auf dem Controller, manchmal auch im Batteriefach, und sieht aus wie DOL-003 oder HAC-013.',
  questions,
  devices: [
    d('nes', 'NES-Controller', 1987, ['NES-004'], [gray], { form: 'brick', wire: 'yes', keys: 'two', plug: 'old' }, TIP_NES),
    d('nes-dogbone', 'NES-Controller (Dogbone)', 1993, ['NES-039'], [gray], { form: 'bone', wire: 'yes', keys: 'two', plug: 'old' }, 'Diesen Controller gab es zum Modell NES-101. Er kam nie nach Europa. Seinen Spitznamen hat er von der Form eines Hundeknochens.'),
    d('nes-mini', 'Controller des NES Classic Mini', 2016, [], [gray], { form: 'brick', wire: 'yes', keys: 'two', plug: 'wii' }, TIP_NES),
    d('nes-switch', 'NES-Controller für die Switch', 2018, ['HAC-033', 'HAC-034'], [gray], { form: 'brick', wire: 'no', keys: 'two', power: 'console' }, 'Die beiden Controller gab es nur im Paar. Der linke trägt die Nummer HAC-033, der rechte HAC-034. Am Rand sitzt eine Schiene für die Switch.'),
    d('nes-advantage', 'NES Advantage', 1987, ['NES-026'], [gray], { form: 'desk', wire: 'yes' }),
    d('nes-max', 'NES Max', 1988, ['NES-027'], [gray], { form: 'two', wire: 'yes', keys: 'two' }, 'Statt eines Steuerkreuzes hat der NES Max links eine runde Scheibe, die man verschiebt.'),
    d('zapper', 'NES Zapper', 1986, ['NES-005'], [gray, orange], { form: 'gun', wire: 'yes' }, 'Den Zapper gab es zuerst in Grau. Ab 1989 war er orange, damit ihn niemand mit einer echten Waffe verwechselt.'),
    d('snes', 'Super-Nintendo-Controller', 1992, ['SNSP-005', 'SHVC-005'], [gray], { form: 'bone', wire: 'yes', keys: 'color', plug: 'old' }, TIP_SNES),
    d('snes-us', 'Super-Nintendo-Controller (USA)', 1991, ['SNS-005'], [gray], { form: 'bone', wire: 'yes', keys: 'lilac', plug: 'old' }, TIP_SNES),
    d('snes-mini', 'Controller des Super Nintendo Classic Mini', 2017, [], [gray], { form: 'bone', wire: 'yes', keys: ['color', 'lilac'], plug: 'wii' }, 'Der Controller sieht aus wie der alte. Sein Stecker ist aber klein und flach und passt in die Wii-Fernbedienung.'),
    d('snes-switch', 'Super-Nintendo-Controller für die Switch', 2019, ['HAC-042'], [gray], { form: 'bone', wire: 'no', keys: ['color', 'lilac'], power: 'usbc' }, TIP_SWITCH),
    d('n64', 'Nintendo-64-Controller', 1997, ['NUS-005'], [
      c('Grau', '#b9b8b4', 'gray', 'silver'), c('Schwarz', '#2f3034', 'black', 'gray'), c('Rot', '#c5303c', 'red'), c('Blau', '#2f55a4', 'blue'), c('Gelb', '#f0c738', 'yellow'), c('Grün', '#2f8a57', 'green'),
      c('Smoke Black', '#55585c', 'gray', 'black'), c('Watermelon Red', '#e0566a', 'red', 'pink'), c('Jungle Green', '#4fae7e', 'green'), c('Fire Orange', '#f08038', 'orange'), c('Ice Blue', '#7dbfe0', 'blue'), c('Grape Purple', '#6b4f9e', 'purple'),
      seldom(c('Gold', '#c7a14a', 'gold', 'yellow')),
    ], { form: 'three', wire: 'yes', keys: 'c' }, 'Die durchscheinenden Farben kamen erst später dazu. Watermelon Red, Jungle Green, Fire Orange, Ice Blue und Grape Purple gehören zu den Konsolen in den gleichen Farben.'),
    d('n64-switch', 'Nintendo-64-Controller für die Switch', 2021, ['HAC-043'], [c('Grau', '#b9b8b4', 'gray', 'silver')], { form: 'three', wire: 'no', keys: 'c', power: 'usbc' }, `${TIP_SWITCH} Der Schacht auf der Rückseite ist verschlossen.`),
    d('gamecube', 'GameCube-Controller', 2002, ['DOL-003'], [
      c('Indigo', '#5a5596', 'purple', 'blue'), black, c('Platin', '#bfc1c4', 'silver', 'gray'), c('Orange (Spice)', '#ee8a2c', 'orange'), c('Indigo mit klarer Unterseite', '#6a659f', 'purple', 'blue'),
      c('Weiß', '#eeeeea', 'white'), seldom(c('Smaragdblau', '#4fb3b5', 'blue', 'green')), seldom(c('Starlight Gold', '#c9b27c', 'gold')), seldom(c('Symphonic Green', '#a9cdb6', 'green')),
    ], { ...two, wire: 'yes', keys: 'big', layout: 'offset' }, 'Neue Ausgaben gab es 2014 zur Wii U und 2018 zur Switch. In der Mitte tragen sie statt des GameCube-Zeichens das Zeichen von Super Smash Bros.'),
    d('wavebird', 'GameCube WaveBird', 2002, ['DOL-004'], [c('Hellgrau', '#c9cacb', 'gray', 'silver', 'white'), seldom(c('Platin', '#a9acb1', 'silver', 'gray'))], { ...two, wire: 'no', keys: 'big', layout: 'offset', power: 'aa' }, 'Der WaveBird ist größer als der normale Controller. Unten hat er ein Rädchen für den Kanal und einen Schalter zum Einschalten.'),
    d('gamecube-switch', 'GameCube-Controller für die Switch 2', 2025, ['BEE-021'], [c('Indigo', '#5a5596', 'purple', 'blue')], { ...two, wire: 'no', keys: 'big', layout: 'offset', power: 'usbc' }, 'Er sieht aus wie der alte in Indigo, hat aber kein Kabel und oben zusätzliche kleine Tasten.'),
    d('wii-remote', 'Wii-Fernbedienung', 2006, ['RVL-003'], [white, black, c('Blau', '#4fb4de', 'blue'), c('Rosa', '#ee7fa6', 'pink')], { ...remote, inside: 'wii' }, TIP_REMOTE, 'eine'),
    d('wii-remote-plus', 'Wii-Fernbedienung Plus', 2010, ['RVL-036'], [white, black, c('Blau', '#4fb4de', 'blue'), c('Rosa', '#ee7fa6', 'pink'), red, seldom(c('Gold (Zelda)', '#c9a13f', 'gold', 'yellow')), seldom(c('Rot (Mario)', '#d63a35', 'red')), seldom(c('Grün (Luigi)', '#3f9b4a', 'green')), seldom(c('Rosa (Peach)', '#f3a3c2', 'pink'))], { ...remote, inside: 'plus' }, TIP_REMOTE, 'eine'),
    d('nunchuk', 'Wii Nunchuk', 2006, ['RVL-004'], [white, black, seldom(red), seldom(c('Blau', '#3f8fd0', 'blue')), seldom(c('Gold', '#c9a13f', 'gold', 'yellow'))], { form: 'chuk', wire: 'yes' }),
    d('classic', 'Wii Classic Controller', 2006, ['RVL-005'], [white], { form: 'bone', wire: 'yes', keys: 'plain', layout: 'down', plug: 'wii' }, 'Beim Classic Controller kommt das Kabel unten heraus. Der Classic Controller Pro hat Griffe und das Kabel oben.'),
    d('classic-pro', 'Wii Classic Controller Pro', 2009, [], [black, white, seldom(c('Gold (GoldenEye)', '#c9a13f', 'gold', 'yellow'))], { ...two, wire: 'yes', keys: 'plain', layout: 'down', plug: 'wii' }, 'In Europa gab es den Classic Controller Pro einzeln nur in Schwarz.'),
    d('gamepad', 'Wii U GamePad', 2012, ['WUP-010'], [black, white], { form: 'screen', wire: 'no', keys: 'plain', layout: 'up' }, undefined, 'ein'),
    d('wiiu-pro', 'Wii U Pro Controller', 2012, ['WUP-005'], [black, white], { ...two, wire: 'no', keys: 'plain', layout: 'up', power: 'mini', ckey: 'no' }),
    d('joycon-l', 'Joy-Con (links)', 2017, ['HAC-015', 'HAC-015(-01)'], [
      c('Grau', '#808080', 'gray'), c('Neon-Blau', '#00bae4', 'blue'), c('Neon-Rot', '#ff412b', 'red', 'orange'), c('Neon-Gelb', '#f0ff6b', 'yellow', 'green'), c('Neon-Grün', '#00d43b', 'green'), c('Neon-Pink', '#f5377b', 'pink', 'red'),
      c('Rot', '#d8262c', 'red'), c('Blau', '#4260b9', 'blue'), c('Neon-Lila', '#8c31a2', 'purple'), c('Weiß', '#e0e2e1', 'white'), c('Pastell-Rosa', '#f48d9b', 'pink'), c('Pastell-Lila', '#d2a6d5', 'purple', 'pink'),
      seldom(c('Mintgrün (Animal Crossing)', '#6cf0b2', 'green', 'blue')),
    ], { ...joycon('minus'), rail: 'slide', keys: 'plain' }, TIP_JOYCON),
    d('joycon-r', 'Joy-Con (rechts)', 2017, ['HAC-016', 'HAC-016(-01)'], [
      c('Grau', '#808080', 'gray'), c('Neon-Rot', '#ff412b', 'red', 'orange'), c('Neon-Blau', '#00bae4', 'blue'), c('Neon-Gelb', '#f0ff6b', 'yellow', 'green'), c('Neon-Grün', '#00d43b', 'green'), c('Neon-Pink', '#f5377b', 'pink', 'red'),
      c('Rot', '#d8262c', 'red'), c('Neon-Orange', '#fcb540', 'orange', 'yellow'), c('Weiß', '#e0e2e1', 'white'), c('Pastell-Gelb', '#dbcf33', 'yellow'), c('Pastell-Grün', '#84d2a5', 'green'),
      seldom(c('Hellblau (Animal Crossing)', '#61e3ea', 'blue')),
    ], { ...joycon('plus'), rail: 'slide', keys: 'plain' }, TIP_JOYCON),
    d('switch-pro', 'Switch Pro Controller', 2017, ['HAC-013'], [
      c('Schwarz', '#3a3b3f', 'black', 'gray'), seldom(c('Splatoon 2', '#3b3c40', 'black', 'pink', 'green')), seldom(c('Xenoblade Chronicles 2', '#a02c35', 'red')),
    ], { ...modern, ckey: 'no' }, TIP_PRO),
    d('mega-drive', 'Mega-Drive-Controller für die Switch', 2021, ['HAC-046'], [black], { form: 'bow', wire: 'no', keys: 'row', power: 'usbc' }, 'Er ist dem Controller von Sega nachgebaut, kommt aber von Nintendo. Ein altes Original erkennst du am Kabel.'),
    d('joycon-2-l', 'Joy-Con 2 (links)', 2025, ['BEE-012', 'BEE-012(-01)'], [c('Hellblau', '#37b5da', 'blue', 'black'), c('Helllila', '#e8b8f2', 'purple', 'pink', 'black'), c('Blau', '#5798de', 'blue', 'black')], { ...joycon('minus'), rail: 'magnet', keys: 'plain' }, TIP_JOYCON),
    d('joycon-2-r', 'Joy-Con 2 (rechts)', 2025, ['BEE-014', 'BEE-014(-01)'], [c('Hellrot', '#ff7c6a', 'red', 'orange', 'black'), c('Hellgrün', '#9eefbd', 'green', 'black'), c('Hellgelb', '#f7ee5e', 'yellow', 'black')], { ...joycon('plus'), rail: 'magnet', keys: 'plain' }, TIP_JOYCON),
    d('switch-2-pro', 'Switch 2 Pro Controller', 2025, ['BEE-008', 'BEE-008(-01)'], [c('Schwarz', '#2a2b2e', 'black')], { ...modern, ckey: 'yes' }, TIP_PRO),
  ],
}
