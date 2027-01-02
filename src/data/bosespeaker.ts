import type { Catalog, ColorFamily, Device, DeviceColor, TraitQuestion } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]

const questions: TraitQuestion[] = [
  {
    id: 'kind',
    text: 'Was für ein Gerät ist es?',
    label: 'Art',
    ease: 1,
    error: 0.015,
    options: [
      { value: 'portable', label: 'Tragbarer Lautsprecher', hint: 'Mit Akku, spielt ohne Kabel' },
      { value: 'home', label: 'Lautsprecher fürs Zimmer', hint: 'Immer am Stromkabel' },
      { value: 'tv', label: 'Lautsprecher für den Fernseher', hint: 'Lange Leiste oder flacher Kasten' },
      { value: 'dock', label: 'Dock für iPhone oder iPod', hint: 'Das Gerät steckt vorne drauf' },
      { value: 'wave', label: 'Radio, auch mit CD', hint: 'Vorne mit Uhr' },
      { value: 'desk', label: 'Zwei kleine Boxen', hint: 'Für den Computer' },
      { value: 'stage', label: 'Große Box für Auftritte', hint: 'Mit Buchsen für Mikrofone' },
    ],
  },
  {
    id: 'form',
    text: 'Welche Form hat er?',
    label: 'Form',
    ease: 1,
    error: 0.02,
    options: [
      { value: 'can', label: 'Rund wie eine Dose', hint: 'Mit Löchern rundherum' },
      { value: 'puck', label: 'Flaches kleines Quadrat', hint: 'Passt auf eine Hand' },
      { value: 'square', label: 'Fast quadratisch, steht aufrecht' },
      { value: 'brick', label: 'Kleiner schwerer Riegel', hint: 'Aus Metall, nur 5 cm hoch' },
      { value: 'pillow', label: 'Breit und rundum weich abgerundet', hint: 'Der Rand ist aus Gummi' },
      { value: 'book', label: 'Flach wie ein Buch', hint: 'Steht auf der langen Seite' },
      { value: 'frame', label: 'Rahmen aus Metall, vorne Stoff', hint: 'Mit breitem Fuß' },
      { value: 'arch', label: 'Front nach vorne gewölbt', hint: 'Wie ein breiter Bogen' },
    ],
  },
  {
    id: 'house',
    text: 'Wie sieht er aus?',
    label: 'Aussehen',
    ease: 1,
    error: 0.02,
    options: [
      { value: 'metal', label: 'Oval, aus Metall', hint: 'Unten ringsum kleine Löcher' },
      { value: 'cloth', label: 'Oval, mit Stoff', hint: 'Der Stoff läuft um die Seiten' },
      { value: 'wide', label: 'Breit mit Display in der Mitte' },
      { value: 'tall', label: 'Hochkant, ohne Display', hint: 'Vorne ein Gitter' },
      { value: 'arch', label: 'Front nach vorne gewölbt', hint: 'Wie ein breiter Bogen' },
    ],
  },
  {
    id: 'width',
    text: 'Wie breit ist das Gerät?',
    label: 'Breite',
    help: 'Miss die lange Seite. Griffe und Schlaufen zählen nicht.',
    ease: 0.92,
    error: 0.04,
    ordered: true,
    options: [
      { value: '10', label: 'Rund 10 cm', hint: 'Etwas breiter als eine Bankkarte' },
      { value: '18', label: 'Rund 18 cm' },
      { value: '20', label: '20 bis 22 cm', hint: 'Wie ein Blatt Papier hochkant' },
      { value: '24', label: '23 bis 25 cm' },
      { value: '26', label: '25,5 bis 27 cm' },
      { value: '30', label: '30 bis 32 cm', hint: 'Wie ein langes Lineal' },
      { value: '43', label: '43 bis 44 cm' },
    ],
  },
  {
    id: 'height',
    text: 'Wie hoch ist er?',
    label: 'Höhe',
    help: 'Der Griff zählt nicht mit.',
    ease: 0.93,
    error: 0.03,
    options: [
      { value: 's', label: '15 bis 16 cm', hint: 'Etwa wie ein Handy' },
      { value: 'l', label: '18 bis 21 cm' },
    ],
  },
  {
    id: 'tvform',
    text: 'Welche Form hat er?',
    label: 'Form',
    ease: 1,
    error: 0.01,
    options: [
      { value: 'bar', label: 'Schmale lange Leiste', hint: 'Liegt vor dem Fernseher oder hängt darunter' },
      { value: 'base', label: 'Breiter flacher Kasten', hint: 'Der Fernseher steht darauf' },
    ],
  },
  {
    id: 'span',
    text: 'Wie breit ist er?',
    label: 'Breite',
    help: 'Miss von einem Ende zum anderen.',
    ease: 0.95,
    error: 0.03,
    ordered: true,
    options: [
      { value: '55', label: '52 bis 55 cm' },
      { value: '60', label: '59 bis 63 cm' },
      { value: '69', label: '67 bis 70 cm' },
      { value: '80', label: 'Rund 80 cm' },
      { value: '97', label: '93 bis 98 cm' },
      { value: '105', label: '104 bis 105 cm' },
      { value: '110', label: 'Rund 110 cm' },
    ],
  },
  {
    id: 'glass',
    text: 'Wie ist die Oberseite?',
    label: 'Oberseite',
    ease: 0.97,
    error: 0.02,
    options: [
      { value: 'glass', label: 'Glänzendes Glas', hint: 'Spiegelt wie ein Handy' },
      { value: 'matt', label: 'Matter Kunststoff' },
    ],
  },
  {
    id: 'hdmi',
    text: 'Gibt es hinten eine HDMI-Buchse?',
    topic: 'HDMI-Buchse',
    help: 'Die Buchse ist flach und breit, mit schrägen Ecken unten. Dort kommt das Kabel zum Fernseher hinein.',
    ease: 0.9,
    error: 0.03,
    options: yesNo,
  },
  {
    id: 'mic',
    text: 'Ist oben eine Taste mit einem Mikrofon?',
    topic: 'Mikrofontaste',
    help: 'Damit schaltest du die Sprachsteuerung stumm.',
    ease: 0.95,
    error: 0.03,
    options: yesNo,
  },
  {
    id: 'grille',
    text: 'Woraus ist das Gitter vorne?',
    label: 'Gitter vorne',
    ease: 0.93,
    error: 0.04,
    options: [
      { value: 'metal', label: 'Metall', hint: 'Hart, mit kleinen Löchern' },
      { value: 'cloth', label: 'Stoff', hint: 'Gibt beim Drücken nach' },
    ],
  },
  {
    id: 'bluetooth',
    text: 'Hat das Gerät Bluetooth?',
    topic: 'Bluetooth',
    help: 'Schau auf der Fernbedienung oder bei den Tasten nach dem Bluetooth-Zeichen. Oder such das Gerät in den Bluetooth-Einstellungen deines Handys.',
    ease: 0.8,
    error: 0.05,
    options: yesNo,
  },
  {
    id: 'charge',
    text: 'Wie wird er aufgeladen?',
    label: 'Ladebuchse',
    help: 'Schau in die Buchse, in die das Ladekabel kommt.',
    ease: 0.96,
    error: 0.02,
    options: [
      { value: 'usbc', label: 'USB-C', hint: 'Oval, passt in beide Richtungen' },
      { value: 'micro', label: 'Micro-USB', hint: 'Klein, unten schmaler als oben' },
      { value: 'round', label: 'Runder Stecker', hint: 'Von einem eigenen Netzteil' },
    ],
  },
  {
    id: 'aux',
    text: 'Hat er eine runde Buchse für ein Audiokabel?',
    topic: 'Audiobuchse',
    help: 'So groß wie eine Kopfhörerbuchse, oft mit „AUX“ beschriftet.',
    ease: 0.94,
    error: 0.025,
    options: yesNo,
  },
  {
    id: 'strap',
    text: 'Woran trägst du ihn?',
    label: 'Zum Tragen',
    ease: 0.97,
    error: 0.02,
    options: [
      { value: 'bow', label: 'Beweglicher Griff oben' },
      { value: 'rope', label: 'Dicke Kordel von Seite zu Seite' },
      { value: 'loop', label: 'Kleine Schlaufe an einem Ende' },
      { value: 'band', label: 'Flaches Band auf der Rückseite' },
      { value: 'none', label: 'Nichts davon' },
    ],
  },
  {
    id: 'mark',
    text: 'Was ist auf der Taste zwischen Minus und Plus?',
    label: 'Mittlere Taste',
    help: 'Gemeint sind die beiden Tasten für die Lautstärke.',
    ease: 0.94,
    error: 0.03,
    options: [
      { value: 'dots', label: 'Drei Punkte' },
      { value: 'play', label: 'Wiedergabe und Pause', hint: 'Dreieck mit zwei Strichen' },
      { value: 'other', label: 'Etwas anderes', hint: 'Oder die Tasten liegen nebeneinander' },
    ],
  },
  {
    id: 'talk',
    text: 'Kannst du über den Lautsprecher telefonieren?',
    topic: 'Telefonieren',
    help: 'Ruf jemanden an und sprich in den Lautsprecher. Hört man dich nur über das Handy, wähle „Nein“.',
    ease: 0.8,
    error: 0.05,
    options: yesNo,
  },
  {
    id: 'flap',
    text: 'Ist eine Klapphülle fest angebracht?',
    topic: 'Feste Klapphülle',
    help: 'Die Hülle schützt die Vorderseite und dient aufgeklappt als Ständer.',
    ease: 0.97,
    error: 0.02,
    options: yesNo,
  },
  {
    id: 'screen',
    text: 'Hat es ein Display?',
    topic: 'Display',
    help: 'Schau auch hinten nach. Kleine Lämpchen zählen nicht.',
    ease: 0.97,
    error: 0.02,
    options: yesNo,
  },
  {
    id: 'pins',
    text: 'Welcher Stecker ist im Dock?',
    label: 'Stecker im Dock',
    ease: 0.98,
    error: 0.01,
    options: [
      { value: 'wide', label: 'Breit und flach', hint: 'Gut 2 cm, für ältere iPods und iPhones' },
      { value: 'lightning', label: 'Lightning', hint: 'Schmal wie ein Fingernagel, ab iPhone 5' },
    ],
  },
  {
    id: 'battery',
    text: 'Hat es hinten einen Akku?',
    topic: 'Akku',
    help: 'Mit Akku spielt es auch ohne Stromkabel.',
    ease: 0.95,
    error: 0.02,
    options: yesNo,
  },
  {
    id: 'disc',
    text: 'Hat es ein Fach für CDs?',
    topic: 'CD-Fach',
    ease: 0.99,
    error: 0.01,
    options: yesNo,
  },
  {
    id: 'lid',
    text: 'Was ist oben auf dem Radio?',
    label: 'Oberseite',
    ease: 0.95,
    error: 0.04,
    options: [
      { value: 'keys', label: 'Viele Tasten' },
      { value: 'pad', label: 'Ein Feld zum Antippen', hint: 'Für Ein, Aus und Schlummern' },
      { value: 'plain', label: 'Gar nichts', hint: 'Alles geht über die Fernbedienung' },
    ],
  },
  {
    id: 'plinth',
    text: 'Steht es auf einem dicken Sockel?',
    topic: 'Sockel',
    help: 'Der Sockel ist ein eigenes, etwa 4 cm hohes Teil unter dem Radio.',
    ease: 0.97,
    error: 0.02,
    options: yesNo,
  },
  {
    id: 'volume',
    text: 'Womit stellst du die Lautstärke ein?',
    label: 'Lautstärke',
    ease: 0.97,
    error: 0.02,
    options: [
      { value: 'knob', label: 'Drehknopf an der rechten Box' },
      { value: 'pod', label: 'Runder Regler am Kabel', hint: 'Liegt auf dem Tisch' },
      { value: 'remote', label: 'Kleine Fernbedienung' },
    ],
  },
  {
    id: 'mesh',
    text: 'Welche Form hat das Gitter vorne?',
    label: 'Form des Gitters',
    ease: 0.98,
    error: 0.015,
    options: [
      { value: 'round', label: 'Rund' },
      { value: 'rect', label: 'Rechteckig' },
    ],
  },
]

const black = c('Schwarz', '#232427', 'black')
const white = c('Weiß', '#eeede9', 'white')
const silver = c('Silber', '#c0c3c7', 'silver', 'gray')
const tripleBlack = c('Triple Black', '#1f2022', 'black')
const luxeSilver = c('Luxe Silver', '#c6c6c4', 'silver', 'gray', 'white')
const arcticWhite = c('Arctic White', '#efeeea', 'white')
const whiteSmoke = c('White Smoke', '#e6e2da', 'white', 'gray')
const stoneBlue = c('Stone Blue', '#5d7f98', 'blue', 'gray')
const blueDusk = c('Blue Dusk', '#44536b', 'blue', 'gray')
const citrus = c('Citrus Yellow', '#e3cf45', 'yellow')
const peach = c('Sunset Peach', '#f0a183', 'orange', 'pink')
const mint = c('Dewdrop Mint', '#b4d9c6', 'green', 'blue')
const sandstone = c('Sandstone', '#cdbda5', 'gold', 'white', 'gray')
const petal = c('Petal Pink', '#e8b4bd', 'pink')
const twilight = c('Twilight Blue', '#7f9cc8', 'blue', 'purple')
const platinumWhite = c('Platinum White', '#e9e6dd', 'white')
const graphite = c('Graphite Gray', '#4b4e53', 'gray', 'black')
const titanium = c('Titanium Silver', '#b3b5b7', 'silver', 'gray')
const espresso = c('Espresso Black', '#29241f', 'black')
const platinumSilver = c('Platinum Silver', '#c9c9c6', 'silver', 'gray', 'white')

type Traits = Device['traits']
const portable: Traits = { kind: 'portable', screen: 'no' }
const mobile: Traits = { ...portable, form: 'book', charge: 'round', aux: 'yes', strap: 'none', mark: 'other', bluetooth: 'yes', grille: 'metal' }
const mini: Traits = { ...portable, form: 'brick', width: '18', aux: 'yes', strap: 'none', bluetooth: 'yes' }
const revolve: Traits = { ...portable, form: 'can', height: 's', charge: 'micro', aux: 'yes', strap: 'none', mark: 'dots', talk: 'yes' }
const revolvePlus: Traits = { ...revolve, height: 'l', strap: 'bow' }
const flex: Traits = { ...portable, form: 'pillow', width: '20', charge: 'usbc', aux: 'no', strap: 'loop' }
const home: Traits = { kind: 'home', screen: 'no', aux: 'yes', bluetooth: 'yes' }
const smart: Traits = { ...home, house: 'metal', mic: 'yes' }
const tv: Traits = { kind: 'tv', tvform: 'bar', glass: 'matt', hdmi: 'yes', bluetooth: 'yes', grille: 'metal' }
const tvBase: Traits = { kind: 'tv', tvform: 'base', hdmi: 'no', mic: 'no' }
const dock: Traits = { kind: 'dock', width: '30', pins: 'wide', battery: 'no', aux: 'yes' }
const wave: Traits = { kind: 'wave', disc: 'no', plinth: 'no' }
const desk: Traits = { kind: 'desk', mesh: 'rect' }

const TIP_MOBILE = 'Die ersten beiden sind gleich groß und haben fast dieselben Tasten. Sicher zeigt es der Name in der Bluetooth-Liste deines Handys. Beim SoundLink III gab es die Hülle nur als Zubehör.'
const TIP_MINI = 'Am schnellsten hilft die Ladebuchse: rund beim ersten Mini, Micro-USB beim Mini II und USB-C bei der Special Edition.'
const TIP_COLOR = 'Der Color II hat eine weiche Hülle aus Silikon und ein Mikrofon zum Telefonieren. Auf der Taste zwischen Minus und Plus sind drei Punkte.'
const TIP_MICRO = 'Der erste Micro lädt über Micro-USB, der zweite über USB-C. Beim zweiten kannst du das Band abnehmen.'
const TIP_REVOLVE = 'Die zweite Ausgabe sieht gleich aus. Sie ist nur besser gegen Wasser und Staub geschützt: IP55 statt IPX4. Das hellere Silber heißt bei der ersten Lux Gray und bei der zweiten Luxe Silver.'
const TIP_FLEX = 'Auf der mittleren Taste sind beim ersten Flex drei Punkte, beim zweiten ein Dreieck mit zwei Strichen. Der zweite hat außerdem eine Taste mehr.'
const TIP_FLEX_SE = 'Der Flex SE ist ein schwarzer Flex ohne Mikrofon. Von außen unterscheidest du die beiden kaum. Klappt Telefonieren über den Lautsprecher, ist es der Flex.'
const TIP_MAX = 'Der Max SE sieht fast gleich aus. Lädt dein Handy, wenn du es an den USB-C-Anschluss steckst, ist es der Max. In der Bose-App steht der genaue Name.'
const TIP_HOME = 'Home Speaker 450 und 500 sind gleich gebaut. Nur der 500 hat vorne ein Farbdisplay. Der 300 ist gut 4 cm niedriger.'
const TIP_ST_SERIES = 'Die drei Ausgaben sehen gleich aus. Erst die Series III kann Bluetooth. Der genaue Name steht hinten auf dem Etikett.'
const TIP_SOLO = 'Solo 5, Solo Soundbar Series II und Solo Soundbar 2 sind gleich groß und haben dieselben Anschlüsse. Der genaue Name steht hinten auf dem Etikett.'
const TIP_SOLO_BASE = 'Solo 15 und Solo 10 sind gleich groß. Der 15 hat vorne ein Gitter aus Metall, der 10 eins aus Stoff. Nur die Series II kann Bluetooth.'
const TIP_69 = 'Soundbar 300, 600 und die Smart Soundbar von 2024 sehen fast gleich aus. Der genaue Name steht in der Bose-App und auf dem Etikett.'
const TIP_550 = 'Die Soundbar 550 gleicht der 600, hat aber keine Mikrofone.'
const TIP_900 = 'Die Smart Ultra Soundbar hat die 900 abgelöst und sieht gleich aus. Der genaue Name steht in der Bose-App.'
const TIP_TV = 'Beide sind fast gleich groß. Die erste hat auch eine runde Audiobuchse, die zweite nicht.'
const TIP_DOCK = 'Der erste SoundDock hat hinten keine Audiobuchse, die Series II schon. Die Series III sieht aus wie die II, hat aber einen Lightning-Stecker.'
const TIP_WAVE = 'Ab Series III gibt es oben ein Feld zum Antippen. Die Series IV hat andere Farben: Espresso Black und Platinum Silver.'
const TIP_WAVE_ST = 'Das Wave SoundTouch ist ein Wave Music System auf einem Sockel für WLAN. Die Farbe verrät die Ausgabe: Espresso Black und Platinum Silver gehören zur Series IV.'
const TIP_COMPANION = 'Beim ersten Companion 2 ist das Gitter rund, danach rechteckig. Series II und III sind sehr ähnlich. Der genaue Name steht unten auf der rechten Box.'

const d = (id: string, name: string, year: number, colors: DeviceColor[], traits: Traits, rest: Pick<Device, 'tip' | 'article'> = {}): Device => ({ id, name: `Bose ${name}`, year, modelNumbers: [], colors, traits, ...rest })
/** Für „eine Soundbar“ */
const she = (tip?: string) => ({ article: 'eine', ...(tip && { tip }) })

export const boseSpeakerCatalog: Catalog = {
  id: 'bosespeaker',
  label: 'Bose-Lautsprecher',
  hint: 'SoundLink, SoundTouch, SoundDock, Wave und Soundbars',
  plural: 'Bose-Lautsprecher',
  colorHelp: 'Gemeint ist das Gehäuse, nicht die Schlaufe. Ist die Front schwarz und der Rest hell, zählt der Rest. Bei einer festen Klapphülle zählt die Hülle.',
  numberHelp: 'Auf vielen Lautsprechern von Bose steht der Name unten oder hinten auf dem Etikett. Die lange Nummer, die mit 0 beginnt, ist die Seriennummer. Sie gehört nur zu deinem Gerät. Den Namen siehst du auch in der Bose-App oder in der Bluetooth-Liste deines Handys.',
  questions,
  devices: [
    d('soundlink-system', 'SoundLink Wireless Music System', 2009, [black], { ...portable, form: 'arch', width: '30', charge: 'round', aux: 'yes', bluetooth: 'no' }, { tip: 'Dazu gehören eine Fernbedienung und ein USB-Stecker für den Computer. Bluetooth hat er nicht.' }),
    d('soundlink-mobile', 'SoundLink Wireless Mobile', 2011, [
      c('Dunkelgrau (Nylon)', '#4d4f54', 'gray', 'black'), c('Rot (Nylon)', '#b3262e', 'red'), c('Lila (Nylon)', '#5b3f7d', 'purple'), c('Dunkelbraun (Leder)', '#4a3328', 'black', 'gold', 'red'), c('Hellbraun (Leder)', '#a8784f', 'gold', 'orange'), c('Weinrot (Leder)', '#652833', 'red', 'purple'),
    ], { ...mobile, flap: 'yes' }, { tip: TIP_MOBILE }),
    d('soundlink-mobile-2', 'SoundLink Bluetooth Mobile II', 2012, [c('Grau (Nylon)', '#5d6066', 'gray', 'black'), { ...white, rare: true }], { ...mobile, flap: 'yes' }, { tip: TIP_MOBILE }),
    d('soundlink-3', 'SoundLink Bluetooth III', 2014, [silver], { ...mobile, flap: 'no' }, { tip: TIP_MOBILE }),

    d('soundlink-mini', 'SoundLink Mini', 2013, [silver], { ...mini, charge: 'round', mark: 'other' }, { tip: TIP_MINI }),
    d('soundlink-mini-2', 'SoundLink Mini II', 2015, [c('Carbon', '#3a3b3e', 'black', 'gray'), c('Pearl', '#d3d1cb', 'silver', 'white', 'gray')], { ...mini, talk: 'yes', charge: 'micro', mark: 'dots' }, { tip: TIP_MINI }),
    d('soundlink-mini-2-se', 'SoundLink Mini II Special Edition', 2019, [tripleBlack, luxeSilver], { ...mini, talk: 'yes', charge: 'usbc', mark: 'dots' }, { tip: TIP_MINI }),

    d('soundlink-color', 'SoundLink Color', 2014, [black, white, c('Blau', '#2b6fae', 'blue'), c('Rot', '#c9303a', 'red'), c('Mint', '#8fd0bd', 'green', 'blue')], { ...portable, form: 'square', charge: 'micro', aux: 'yes', strap: 'none', mark: ['play', 'other'] }, { tip: TIP_COLOR }),
    d('soundlink-color-2', 'SoundLink Color II', 2016, [
      c('Soft Black', '#2b2c2f', 'black'), c('Polar White', '#ecebe7', 'white'), c('Aquatic Blue', '#2f83b7', 'blue'), c('Coral Red', '#e0523f', 'red', 'orange'), c('Citron', '#d9dc4a', 'yellow', 'green'), { ...c('Midnight Blue', '#2b3a5a', 'blue', 'black'), rare: true },
    ], { ...portable, form: 'square', charge: 'micro', aux: 'yes', strap: 'none', mark: 'dots', talk: 'yes' }, { tip: TIP_COLOR }),

    d('soundlink-micro', 'SoundLink Micro', 2017, [black, c('Midnight Blue', '#2c3c5e', 'blue', 'black'), c('Bright Orange', '#ee5a2e', 'orange', 'red'), whiteSmoke, stoneBlue], { ...portable, talk: 'yes', form: 'puck', width: '10', charge: 'micro', aux: 'no', strap: 'band', mark: 'dots' }, { tip: TIP_MICRO }),
    d('soundlink-micro-2', 'SoundLink Micro (2. Generation)', 2025, [black, blueDusk, sandstone, petal, twilight, peach, mint], { ...portable, talk: 'no', form: 'puck', width: '10', charge: 'usbc', aux: 'no', strap: 'band', mark: 'play' }, { tip: TIP_MICRO }),

    d('soundlink-revolve', 'SoundLink Revolve', 2017, [tripleBlack, c('Lux Gray', '#b9bbbd', 'silver', 'gray')], revolve, { tip: TIP_REVOLVE }),
    d('soundlink-revolve-plus', 'SoundLink Revolve+', 2017, [tripleBlack, c('Lux Gray', '#b9bbbd', 'silver', 'gray')], revolvePlus, { tip: TIP_REVOLVE }),
    d('soundlink-revolve-2', 'SoundLink Revolve II', 2021, [tripleBlack, luxeSilver], revolve, { tip: TIP_REVOLVE }),
    d('soundlink-revolve-plus-2', 'SoundLink Revolve+ II', 2021, [tripleBlack, luxeSilver], revolvePlus, { tip: TIP_REVOLVE }),

    d('soundlink-flex', 'SoundLink Flex', 2021, [black, whiteSmoke, stoneBlue, c('Carmine Red', '#a92c3b', 'red'), c('Cypress Green', '#56624d', 'green', 'gray'), c('Chilled Lilac', '#b9aacb', 'purple', 'pink')], { ...flex, talk: 'yes', mark: 'dots' }, { tip: TIP_FLEX }),
    d('soundlink-flex-se', 'SoundLink Flex SE', 2022, [black], { ...flex, talk: 'no', mark: 'dots' }, { tip: TIP_FLEX_SE }),
    d('soundlink-flex-2', 'SoundLink Flex (2. Generation)', 2024, [
      black, blueDusk, sandstone, c('Alpine Sage', '#8fa18c', 'green', 'gray'), twilight, petal, citrus, c('Fog Grey', '#a9adb0', 'gray', 'silver'), peach, mint, c('Rosewood Mauve', '#a3707c', 'pink', 'purple', 'red'),
    ], { ...flex, talk: 'yes', mark: 'play' }, { tip: TIP_FLEX }),
    d('soundlink-plus', 'SoundLink Plus', 2025, [black, blueDusk, citrus, peach], { ...flex, talk: 'no', width: '24', mark: 'play' }, { tip: 'Der Plus liegt in der Größe zwischen Flex und Max. Seine Schlaufe ist eine dicke Kordel an einer Seite.' }),
    d('soundlink-max', 'SoundLink Max', 2024, [black, blueDusk, citrus], { ...portable, talk: 'no', form: 'pillow', width: '26', charge: 'usbc', aux: 'yes', strap: 'rope', mark: 'play' }, { tip: TIP_MAX }),
    d('soundlink-max-se', 'SoundLink Max SE', 2026, [black, blueDusk], { ...portable, form: 'pillow', width: '26', charge: 'usbc', aux: 'yes', strap: 'rope', talk: 'no' }, { tip: TIP_MAX }),
    d('soundlink-home', 'SoundLink Home', 2024, [c('Light Silver', '#cfd0ce', 'silver', 'white', 'gray'), c('Cool Grey', '#74787d', 'gray'), c('Warm Wood', '#a9825e', 'gold', 'orange')], { ...portable, talk: 'yes', form: 'frame', width: '20', charge: 'usbc', aux: 'no', strap: 'none' }),
    d('portable-smart-speaker', 'Portable Smart Speaker', 2019, [tripleBlack, luxeSilver], { ...portable, form: 'can', height: 'l', charge: 'usbc', aux: 'no', strap: 'bow', mark: 'play', mic: 'yes' }, { tip: 'Anfangs hieß er Portable Home Speaker. Er sieht aus wie ein Revolve+, lädt aber über USB-C und hat WLAN.' }),
    d('soundtouch-portable', 'SoundTouch Portable', 2013, [black, white], { ...portable, form: 'book', charge: 'round', aux: 'yes', strap: 'none', screen: 'yes', bluetooth: 'no' }, { tip: 'Die Series II von 2014 sieht gleich aus. Oben sind sechs Tasten mit Zahlen für deine Lieblingssender.' }),

    d('soundlink-air', 'SoundLink Air', 2012, [black], { kind: ['home', 'portable'], house: 'arch', form: 'arch', width: '30', charge: 'round', screen: 'no', aux: 'yes', bluetooth: 'no', mic: 'no' }, { tip: 'Er spielt nur über AirPlay oder ein Audiokabel. Einen Akku gab es als Zubehör.' }),
    d('home-speaker-300', 'Home Speaker 300', 2019, [tripleBlack, luxeSilver], { ...smart, height: 's' }, { tip: TIP_HOME }),
    d('home-speaker-450', 'Home Speaker 450', 2019, [tripleBlack], { ...smart, height: 'l' }, { tip: TIP_HOME }),
    d('home-speaker-500', 'Home Speaker 500', 2018, [tripleBlack, luxeSilver], { ...smart, height: 'l', screen: 'yes' }, { tip: TIP_HOME }),
    d('lifestyle-ultra-speaker', 'Lifestyle Ultra Speaker', 2026, [black, whiteSmoke, c('Driftwood Sand', '#cdbfa9', 'gold', 'white')], { ...home, house: 'cloth', height: 'l', mic: 'yes' }, { tip: 'Driftwood Sand ist eine Sonderausgabe mit einem Fuß aus Eichenholz.' }),
    d('soundtouch-10', 'SoundTouch 10', 2015, [black, white], { ...home, house: 'tall', height: 'l', mic: 'no' }),
    d('soundtouch-20', 'SoundTouch 20 (Series I und II)', 2013, [black, white], { ...home, house: 'wide', width: '30', screen: 'yes', bluetooth: 'no', mic: 'no' }, { tip: TIP_ST_SERIES }),
    d('soundtouch-20-3', 'SoundTouch 20 Series III', 2015, [black, white], { ...home, house: 'wide', width: '30', screen: 'yes', mic: 'no' }, { tip: TIP_ST_SERIES }),
    d('soundtouch-30', 'SoundTouch 30 (Series I und II)', 2013, [black, white], { ...home, house: 'wide', width: '43', screen: 'yes', bluetooth: 'no', mic: 'no' }, { tip: TIP_ST_SERIES }),
    d('soundtouch-30-3', 'SoundTouch 30 Series III', 2015, [black, white], { ...home, house: 'wide', width: '43', screen: 'yes', mic: 'no' }, { tip: TIP_ST_SERIES }),

    d('sounddock', 'SoundDock', 2004, [white, black], { ...dock, aux: 'no' }, { tip: TIP_DOCK }),
    d('sounddock-portable', 'SoundDock Portable', 2007, [black, white], { ...dock, battery: 'yes' }, { tip: 'Der Akku sitzt hinten und lässt sich abnehmen. Die Tasten für die Lautstärke sind Flächen zum Antippen an der rechten Seite.' }),
    d('sounddock-2', 'SoundDock Series II', 2008, [black, silver, { ...white, rare: true }], dock, { tip: TIP_DOCK }),
    d('sounddock-10', 'SoundDock 10', 2009, [silver], { ...dock, width: '43' }),
    d('sounddock-3', 'SoundDock Series III', 2012, [black], { ...dock, pins: 'lightning' }, { tip: TIP_DOCK }),
    d('sounddock-xt', 'SoundDock XT', 2014, [c('Weiß mit Dunkelgrau', '#e9e9e7', 'white', 'gray'), c('Weiß mit Gelb', '#efe9c4', 'white', 'yellow')], { ...dock, pins: 'lightning' }),

    d('wave-radio', 'Wave Radio', 1993, [platinumWhite, graphite], { ...wave, lid: 'keys' }),
    d('wave-radio-cd', 'Wave Radio/CD', 1998, [platinumWhite, graphite], { ...wave, lid: 'keys', disc: 'yes' }),
    d('wave-radio-2', 'Wave Radio II', 2005, [platinumWhite, graphite], { ...wave, lid: 'plain' }, { tip: TIP_WAVE }),
    d('wave-radio-3', 'Wave Radio III', 2012, [platinumWhite, graphite, titanium], { ...wave, lid: 'pad' }, { tip: TIP_WAVE }),
    d('wave-radio-4', 'Wave Radio IV', 2015, [espresso, platinumSilver], { ...wave, lid: ['pad', 'plain'] }, { tip: TIP_WAVE }),
    d('wave-system', 'Wave Music System', 2004, [platinumWhite, graphite, titanium], { ...wave, lid: 'plain', disc: 'yes' }, { tip: TIP_WAVE }),
    d('wave-system-3', 'Wave Music System III', 2012, [platinumWhite, graphite, titanium], { ...wave, lid: 'pad', disc: 'yes' }, { tip: TIP_WAVE }),
    d('wave-system-4', 'Wave Music System IV', 2015, [espresso, platinumSilver], { ...wave, lid: ['pad', 'plain'], disc: 'yes' }, { tip: TIP_WAVE }),
    d('wave-soundtouch', 'Wave SoundTouch', 2013, [platinumWhite, graphite, titanium], { ...wave, lid: 'pad', disc: 'yes', plinth: 'yes' }, { tip: TIP_WAVE_ST }),
    d('wave-soundtouch-4', 'Wave SoundTouch Series IV', 2015, [espresso, platinumSilver], { ...wave, lid: ['pad', 'plain'], disc: 'yes', plinth: 'yes' }, { tip: TIP_WAVE_ST }),

    d('solo', 'Solo TV Sound System', 2012, [black], { ...tvBase, span: '55', bluetooth: 'no' }),
    d('solo-15', 'Solo 15', 2014, [black], { ...tvBase, span: '60', grille: 'metal', bluetooth: 'no' }, { tip: TIP_SOLO_BASE }),
    d('solo-10', 'Solo 10', 2014, [black], { ...tvBase, span: '60', grille: 'cloth', bluetooth: 'no' }, { tip: TIP_SOLO_BASE }),
    d('solo-15-2', 'Solo 15 Series II', 2015, [black], { ...tvBase, span: '60', grille: 'metal', bluetooth: 'yes' }, { tip: TIP_SOLO_BASE }),
    d('solo-10-2', 'Solo 10 Series II', 2015, [black], { ...tvBase, span: '60', grille: 'cloth', bluetooth: 'yes' }, { tip: TIP_SOLO_BASE }),
    d('solo-5', 'Solo 5', 2015, [black], { ...tv, span: '55', hdmi: 'no', mic: 'no' }, { tip: TIP_SOLO }),
    d('solo-soundbar-2', 'Solo Soundbar Series II', 2020, [black], { ...tv, span: '55', hdmi: 'no', mic: 'no' }, she(TIP_SOLO)),
    d('cinemate-1-sr', 'CineMate 1 SR', 2011, [black], { kind: 'tv', tvform: 'bar', span: '97', hdmi: 'no', mic: 'no', bluetooth: 'no' }, { tip: 'Zu diesem System gehört eine eigene Box für den Bass. Sie spielt ohne Kabel zur Leiste.' }),
    d('soundtouch-300', 'SoundTouch 300', 2016, [black], { ...tv, span: '97', glass: 'glass', mic: 'no' }, she('Die Smart Soundbar 700 von 2018 sieht fast gleich aus, hat oben aber eine Taste mit einem Mikrofon.')),
    d('soundbar-500', 'Smart Soundbar 500', 2018, [black], { ...tv, span: '80', mic: 'yes' }, she()),
    d('soundbar-700', 'Smart Soundbar 700', 2018, [black, arcticWhite], { ...tv, span: '97', glass: 'glass', mic: 'yes' }, she('Die SoundTouch 300 von 2016 sieht fast gleich aus, hat aber keine Taste mit einem Mikrofon.')),
    d('tv-speaker', 'TV Speaker', 2020, [black], { ...tv, span: '60', mic: 'no', aux: 'yes' }, { tip: TIP_TV }),
    d('tv-speaker-2', 'TV Speaker (2. Generation)', 2026, [black], { kind: 'tv', tvform: 'bar', glass: 'matt', hdmi: 'yes', bluetooth: 'yes', span: '60', mic: 'no', aux: 'no' }, { tip: TIP_TV }),
    d('soundbar-300', 'Smart Soundbar 300', 2020, [black], { ...tv, span: '69', mic: 'yes' }, she(TIP_69)),
    d('soundbar-900', 'Smart Soundbar 900', 2021, [black, arcticWhite], { ...tv, span: '105', glass: 'glass', mic: 'yes' }, she(TIP_900)),
    d('soundbar-600', 'Smart Soundbar 600', 2022, [black], { ...tv, span: '69', mic: 'yes' }, she(TIP_69)),
    d('soundbar-550', 'Soundbar 550', 2023, [black], { ...tv, span: '69', mic: 'no' }, she(TIP_550)),
    d('smart-ultra-soundbar', 'Smart Ultra Soundbar', 2023, [black, arcticWhite], { ...tv, span: '105', glass: 'glass', mic: 'yes' }, she(TIP_900)),
    d('smart-soundbar', 'Smart Soundbar (2024)', 2024, [black], { ...tv, span: '69', mic: 'yes' }, she(TIP_69)),
    d('lifestyle-ultra-soundbar', 'Lifestyle Ultra Soundbar', 2026, [black, whiteSmoke], { ...tv, span: '110', glass: 'glass', mic: 'yes', grille: 'cloth' }, she()),

    d('companion-2', 'Companion 2', 2004, [graphite], { ...desk, mesh: 'round', volume: 'knob' }, { tip: TIP_COMPANION }),
    d('companion-2-2', 'Companion 2 Series II', 2006, [graphite], { ...desk, volume: 'knob' }, { tip: TIP_COMPANION }),
    d('companion-2-3', 'Companion 2 Series III', 2013, [black], { ...desk, volume: 'knob' }, { tip: TIP_COMPANION }),
    d('companion-20', 'Companion 20', 2011, [silver], { ...desk, volume: 'pod' }),
    d('musicmonitor', 'Computer MusicMonitor', 2007, [silver, black], { ...desk, volume: 'remote' }, { tip: 'Die beiden Boxen sind sehr klein, kaum 13 cm hoch. An einer Box sind Tasten für die Lautstärke.' }),

    d('s1-pro', 'S1 Pro', 2018, [black], { kind: 'stage', screen: 'no' }, { tip: 'Der S1 Pro+ hat hinten bei den Reglern kleine Displays und einen Anschluss für USB-C.' }),
    d('s1-pro-plus', 'S1 Pro+', 2023, [black], { kind: 'stage', screen: 'yes' }, { tip: 'Der S1 Pro hat hinten bei den Reglern keine Displays.' }),
  ],
}
