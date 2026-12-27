import type { Catalog, ColorFamily, Device, DeviceColor, TraitQuestion } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
const seldom = (x: DeviceColor): DeviceColor => ({ ...x, rare: true })
const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]
type Traits = Device['traits']

const all: TraitQuestion[] = [
  {
    id: 'drive',
    text: 'Wo kommt die Disc hinein?',
    topic: 'Laufwerk',
    ease: 1,
    options: [
      { value: 'lid', label: 'Unter einen Klappdeckel', hint: 'Er springt oben auf' },
      { value: 'tray', label: 'In eine Schublade', hint: 'Sie fährt vorne heraus' },
      { value: 'slot', label: 'In einen Schlitz', hint: 'Die Disc wird eingezogen' },
      { value: 'slide', label: 'Unter einen Schiebedeckel', hint: 'Oben, von Hand zur Seite schieben' },
      { value: 'none', label: 'Kein Laufwerk' },
    ],
  },
  {
    id: 'box',
    text: 'Welcher Konsole sieht sie am ähnlichsten?',
    label: 'Bauform',
    help: 'Die Farbe ist hier noch egal.',
    ease: 0.62,
    error: 0.05,
    options: [
      { value: 'ps1', label: 'Flache Kiste', hint: 'Runder Deckel, zwei große runde Tasten' },
      { value: 'psone', label: 'Klein und rundlich' },
      { value: 'ps2', label: 'Hohe Kiste mit Rillen' },
      { value: 'ps2slim', label: 'Dünn wie ein Buch' },
      { value: 'ps3', label: 'Gewölbt und glänzend', hint: 'Groß und schwer' },
      { value: 'ps3slim', label: 'Gewölbt und matt' },
      { value: 'ps3super', label: 'Gewölbt mit Rillen' },
      { value: 'ps4', label: 'Schräg geschnitten', hint: 'Leuchtstreifen oben quer' },
      { value: 'ps4slim', label: 'Flach mit runden Ecken' },
      { value: 'ps4pro', label: 'Drei Schichten übereinander' },
      { value: 'ps5', label: 'Zwei Schalen wie Flügel', hint: 'Glatt, ohne Querlinie' },
      { value: 'ps5slim', label: 'Schalen mit Querlinie', hint: 'Jede Seite besteht aus zwei Platten' },
      { value: 'ps5pro', label: 'Schalen mit drei Streifen', hint: 'Schwarze Lamellen in der Mitte' },
      { value: 'classic', label: 'Winzige PlayStation 1', hint: 'Passt auf eine Hand' },
      { value: 'tv', label: 'Kleines Kästchen', hint: 'Kaum größer als eine Streichholzschachtel' },
    ],
  },
  {
    id: 'held',
    text: 'Wie sieht es aus?',
    label: 'Bauform',
    ease: 1,
    error: 0.09,
    options: [
      { value: 'psp', label: 'Ein kleiner Stick links', hint: 'Discs kommen hinten hinein' },
      { value: 'go', label: 'Zum Aufschieben', hint: 'Die Tasten liegen unter dem Bildschirm' },
      { value: 'vita', label: 'Zwei kleine Sticks', hint: 'Links und rechts vom Bildschirm' },
      { value: 'portal', label: 'Bildschirm zwischen zwei Griffen', hint: 'Wie ein geteilter PS5-Controller' },
    ],
  },
  {
    id: 'usb',
    text: 'Wie viele USB-Anschlüsse sind vorne?',
    topic: 'USB vorne',
    ease: 0.95,
    options: [
      { value: '2', label: 'Zwei' },
      { value: '4', label: 'Vier' },
    ],
  },
  {
    id: 'plug',
    text: 'Welches Netzkabel gehört dazu?',
    topic: 'Netzkabel',
    ease: 0.9,
    options: [
      { value: 'brick', label: 'Kabel mit Netzteil-Kästchen', hint: 'Kleiner runder oder schmaler Stecker' },
      { value: 'direct', label: 'Einfaches Kabel', hint: 'Geht direkt in die Steckdose' },
    ],
  },
  {
    id: 'top',
    text: 'Ist die Oberseite ganz matt?',
    topic: 'Oberseite',
    ease: 0.9,
    options: [
      { value: 'mixed', label: 'Nein, ein Teil glänzt' },
      { value: 'matte', label: 'Ja, alles matt' },
    ],
  },
  {
    id: 'press',
    text: 'Wie fühlt sich die Einschalttaste an?',
    topic: 'Einschalttaste',
    ease: 0.85,
    options: [
      { value: 'touch', label: 'Sie reagiert auf Berührung', hint: 'Sie bewegt sich nicht' },
      { value: 'click', label: 'Man drückt sie richtig herunter' },
    ],
  },
  {
    id: 'mic',
    text: 'Ist vorne ein winziges Mikrofonloch?',
    topic: 'Mikrofon',
    help: 'Rechts unter dem Bildschirm, neben dem PSP-Logo.',
    ease: 0.85,
    options: yesNo,
  },
  {
    id: 'sticks',
    text: 'Wie viele Sticks sind zu sehen?',
    topic: 'Sticks',
    help: 'Kleine Knubbel, mit denen man lenkt.',
    ease: 0.93,
    error: 0.05,
    options: [
      { value: '1', label: 'Einer' },
      { value: '2', label: 'Zwei' },
    ],
  },
  {
    id: 'umd',
    text: 'Wie geht das Disc-Fach hinten auf?',
    topic: 'Disc-Fach',
    ease: 0.9,
    options: [
      { value: 'latch', label: 'Mit einem Schieber', hint: '„OPEN“ oben am Gerät' },
      { value: 'pull', label: 'Einfach aufziehen' },
    ],
  },
  {
    id: 'wlan',
    text: 'Gibt es einen WLAN-Schalter?',
    topic: 'WLAN-Schalter',
    help: 'Ein kleiner Schieber an der Seite oder oben.',
    ease: 0.85,
    options: yesNo,
  },
  {
    id: 'port',
    text: 'Welcher Anschluss ist unten in der Mitte?',
    topic: 'Anschluss',
    ease: 0.95,
    options: [
      { value: 'wide', label: 'Breiter Spezialstecker', hint: 'Etwa 1,5 cm breit' },
      { value: 'micro', label: 'Micro-USB', hint: 'Klein, wie bei älteren Handys' },
    ],
  },
]

const black = c('Schwarz', '#2a2b2e', 'black')
const white = c('Weiß', '#f1f1f0', 'white')
const silver = c('Silber', '#c3c6cb', 'silver', 'gray')
const pink = c('Pink', '#ef9dba', 'pink')
const red = c('Rot', '#c2283a', 'red')
const blue = c('Blau', '#3f6fc0', 'blue')
// Bei der PS5 lassen sich die Abdeckungen tauschen; fast alle sind weiß.
const covers = (...xs: DeviceColor[]) => [white, ...xs.map(seldom)]
const deepEarth = [c('Volcanic Red', '#a92f36', 'red'), c('Cobalt Blue', '#35549b', 'blue'), c('Sterling Silver', '#b4b7bb', 'silver', 'gray')]
const ps5 = covers(c('Midnight Black', '#2a2b2e', 'black'), c('Cosmic Red', '#b1163a', 'red'), c('Nova Pink', '#e2558f', 'pink'), c('Starlight Blue', '#62a8dc', 'blue'), c('Galactic Purple', '#6a4fa3', 'purple'), c('Gray Camouflage', '#8b8e93', 'gray'), ...deepEarth)
const ps5slim = covers(c('Midnight Black', '#2a2b2e', 'black'), ...deepEarth, c('Chroma Pearl', '#eadfe0', 'pink', 'white'), c('Chroma Indigo', '#4b4a94', 'purple', 'blue'), c('Chroma Teal', '#2f9a98', 'green', 'blue'), c('Techno Red', '#c0283c', 'red', 'black'), c('Remix Green', '#4fae4a', 'green', 'black'), c('Rhythm Blue', '#2f62c8', 'blue', 'black'))

const slot: Traits = { drive: 'slot' }
const psp: Traits = { held: 'psp', sticks: '1' }

const TIP_PS4 = 'Bei der ersten PS4 glänzt links ein Teil der Oberseite, ab CUH-1200 ist alles matt und die Tasten lassen sich richtig drücken.'
const TIP_PSP = 'Hinten im Disc-Fach oder unter dem Akku steht die Nummer: PSP-1000, 2000 oder 3000. Die letzte Ziffer steht für das Land.'
const TIP_PS2 = 'Bis SCPH-79000 gehört ein Netzteil-Kästchen dazu, bei SCPH-90000 steckt das Netzteil in der Konsole.'
const TIP_PS5 = 'Unten steht die Nummer: Ein „A“ am Ende bedeutet mit Laufwerk, ein „B“ Digital Edition. Bei der schmaleren PS5 lässt sich das Laufwerk nachrüsten.'

export const playstationHomeCatalog: Catalog = {
  id: 'playstation-home',
  label: 'Konsole',
  hint: 'Für den Fernseher',
  plural: 'Konsolen',
  article: 'eine',
  colorHelp: 'Es zählt das Gehäuse. Bei der PS5 sind das die großen Abdeckungen, die man auch nachkaufen kann.',
  numberHelp: 'Sie steht auf dem Aufkleber hinten oder unten und beginnt mit SCPH, CECH, CUH, CFI, PSP, PCH oder VTE.',
  questions: all.filter((q) => ['drive', 'box', 'usb', 'plug', 'top', 'press'].includes(q.id)),
  devices: [
    { id: 'ps1', name: 'PlayStation', year: 1995, modelNumbers: ['SCPH-1000', 'SCPH-5500', 'SCPH-5550', 'SCPH-7000', 'SCPH-7500', 'SCPH-9000'], colors: [c('Grau', '#bdbdb9', 'gray', 'silver')], traits: { drive: 'lid', box: 'ps1', plug: 'direct' } },
    { id: 'psone', name: 'PS one', year: 2000, modelNumbers: ['SCPH-100'], colors: [c('Weiß', '#e9e9e6', 'white', 'gray')], traits: { drive: 'lid', box: 'psone', plug: 'brick' } },
    { id: 'ps2', name: 'PlayStation 2', year: 2000, modelNumbers: ['SCPH-30000', 'SCPH-35000', 'SCPH-39000', 'SCPH-50000'], colors: [black, silver, seldom(c('Aqua Blue', '#5f9fc4', 'blue'))], traits: { drive: 'tray', box: 'ps2', plug: 'direct', usb: '2' } },
    { id: 'ps2-slim', name: 'PlayStation 2 Slim (SCPH-70000 bis 79000)', year: 2004, modelNumbers: ['SCPH-70000', 'SCPH-75000', 'SCPH-77000', 'SCPH-79000'], colors: [black, silver, pink, seldom(white)], traits: { drive: 'lid', box: 'ps2slim', plug: 'brick', usb: '2' }, tip: TIP_PS2 },
    { id: 'ps2-slim-late', name: 'PlayStation 2 Slim (SCPH-90000)', year: 2008, modelNumbers: ['SCPH-90000'], colors: [black, silver, seldom(white), seldom(red)], traits: { drive: 'lid', box: 'ps2slim', plug: 'direct', usb: '2' }, tip: TIP_PS2 },
    { id: 'ps3-4usb', name: 'PlayStation 3 (vier USB-Anschlüsse)', year: 2006, modelNumbers: ['CECHA', 'CECHB', 'CECHC', 'CECHE'], colors: [black], traits: { ...slot, box: 'ps3', plug: 'direct', usb: '4' }, tip: 'Diese ersten Modelle spielen auch PS2-Discs, je nach Ausführung nicht alle.' },
    { id: 'ps3-2usb', name: 'PlayStation 3 (zwei USB-Anschlüsse)', year: 2007, modelNumbers: ['CECHG', 'CECHH', 'CECHJ', 'CECHK', 'CECHL', 'CECHM', 'CECHP', 'CECHQ'], colors: [black, seldom(white), seldom(silver)], traits: { ...slot, box: 'ps3', plug: 'direct', usb: '2' } },
    { id: 'ps3-slim', name: 'PlayStation 3 Slim', year: 2009, modelNumbers: ['CECH-2000', 'CECH-2100', 'CECH-2500', 'CECH-3000'], colors: [black, seldom(white), seldom(silver)], traits: { ...slot, box: 'ps3slim', plug: 'direct', usb: '2' } },
    { id: 'ps3-super-slim', name: 'PlayStation 3 Super Slim', year: 2012, modelNumbers: ['CECH-4000', 'CECH-4200', 'CECH-4300'], colors: [black, white, seldom(red), seldom(blue)], traits: { drive: 'slide', box: 'ps3super', plug: 'direct', usb: '2' } },
    { id: 'ps4', name: 'PlayStation 4 (CUH-1000/1100)', year: 2013, modelNumbers: ['CUH-1000', 'CUH-1100'], colors: [black, white], traits: { ...slot, box: 'ps4', plug: 'direct', usb: '2', top: 'mixed', press: 'touch' }, tip: TIP_PS4 },
    { id: 'ps4-1200', name: 'PlayStation 4 (CUH-1200)', year: 2015, modelNumbers: ['CUH-1200'], colors: [black, white], traits: { ...slot, box: 'ps4', plug: 'direct', usb: '2', top: 'matte', press: 'click' }, tip: TIP_PS4 },
    { id: 'ps4-slim', name: 'PlayStation 4 Slim', year: 2016, modelNumbers: ['CUH-2000', 'CUH-2100', 'CUH-2200'], colors: [black, white, seldom(silver), seldom(c('Gold', '#cbb079', 'gold')), seldom(blue)], traits: { ...slot, box: 'ps4slim', plug: 'direct', usb: '2', top: 'matte', press: 'click' } },
    { id: 'ps4-pro', name: 'PlayStation 4 Pro', year: 2016, modelNumbers: ['CUH-7000', 'CUH-7100', 'CUH-7200'], colors: [black, white], traits: { ...slot, box: 'ps4pro', plug: 'direct', usb: '2', top: 'matte', press: 'click' } },
    { id: 'ps5', name: 'PlayStation 5', year: 2020, modelNumbers: ['CFI-1000A', 'CFI-1100A', 'CFI-1200A'], colors: ps5, traits: { ...slot, box: 'ps5', plug: 'direct', usb: '2', press: 'click' }, tip: TIP_PS5 },
    { id: 'ps5-digital', name: 'PlayStation 5 Digital Edition', year: 2020, modelNumbers: ['CFI-1000B', 'CFI-1100B', 'CFI-1200B'], colors: ps5, traits: { drive: 'none', box: 'ps5', plug: 'direct', usb: '2', press: 'click' }, tip: TIP_PS5 },
    { id: 'ps5-slim', name: 'PlayStation 5 (Slim)', year: 2023, modelNumbers: ['CFI-2000A', 'CFI-2100A'], colors: ps5slim, traits: { ...slot, box: 'ps5slim', plug: 'direct', usb: '2', press: 'click' }, tip: TIP_PS5 },
    { id: 'ps5-slim-digital', name: 'PlayStation 5 Digital Edition (Slim)', year: 2023, modelNumbers: ['CFI-2000B', 'CFI-2100B'], colors: ps5slim, traits: { drive: ['none', 'slot'], box: 'ps5slim', plug: 'direct', usb: '2', press: 'click' }, tip: TIP_PS5 },
    { id: 'ps5-pro', name: 'PlayStation 5 Pro', year: 2024, modelNumbers: ['CFI-7000', 'CFI-7100'], colors: [white], traits: { drive: ['none', 'slot'], box: 'ps5pro', plug: 'direct', usb: '2', press: 'click' }, tip: 'Das Laufwerk ist Zubehör und lässt sich anstecken.' },
    { id: 'ps-classic', name: 'PlayStation Classic', year: 2018, modelNumbers: ['SCPH-1000R'], colors: [c('Grau', '#bdbdb9', 'gray', 'silver')], traits: { drive: 'none', box: 'classic', usb: '2' } },
    { id: 'ps-tv', name: 'PlayStation TV', year: 2014, modelNumbers: ['VTE-1000'], colors: [black, seldom(white)], traits: { drive: 'none', box: 'tv', plug: 'brick' } },
  ],
}

export const playstationHandheldCatalog: Catalog = {
  id: 'playstation-handheld',
  label: 'Handheld',
  hint: 'Mit eigenem Bildschirm',
  plural: 'Handhelds',
  article: 'eine',
  colorHelp: 'Es zählt das Gehäuse.',
  numberHelp: 'Sie steht auf dem Aufkleber hinten oder unten und beginnt mit SCPH, CECH, CUH, CFI, PSP, PCH oder VTE.',
  questions: all.filter((q) => ['held', 'sticks', 'mic', 'umd', 'wlan', 'port'].includes(q.id)),
  devices: [
    { id: 'psp-1000', name: 'PSP (PSP-1000)', year: 2005, modelNumbers: ['PSP-1000'], colors: [black, white, seldom(pink)], traits: { ...psp, mic: 'no', umd: 'latch', wlan: 'yes' }, tip: TIP_PSP },
    { id: 'psp-2000', name: 'PSP Slim & Lite (PSP-2000)', year: 2007, modelNumbers: ['PSP-2000'], colors: [black, white, silver, pink, c('Lila', '#b3a2d2', 'purple'), c('Felicia Blue', '#a9cfe4', 'blue'), c('Türkisgrün', '#a9d8cc', 'green', 'blue'), red], traits: { ...psp, mic: 'no', umd: 'pull', wlan: 'yes' }, tip: TIP_PSP },
    { id: 'psp-3000', name: 'PSP (PSP-3000)', year: 2008, modelNumbers: ['PSP-3000'], colors: [black, white, silver, red, c('Vibrant Blue', '#2f7fd0', 'blue'), c('Türkis', '#4fbcc0', 'blue', 'green'), c('Lila', '#b3a2d2', 'purple'), c('Pink', '#ef7fa8', 'pink')], traits: { ...psp, mic: 'yes', umd: 'pull', wlan: 'yes' }, tip: TIP_PSP },
    { id: 'psp-go', name: 'PSP go', year: 2009, modelNumbers: ['PSP-N1000'], colors: [black, white], traits: { held: 'go', sticks: '1', mic: 'yes', wlan: 'yes' } },
    { id: 'psp-street', name: 'PSP Street (PSP-E1000)', year: 2011, modelNumbers: ['PSP-E1000'], colors: [c('Schwarz (matt)', '#38393c', 'black', 'gray'), white], traits: { ...psp, mic: 'no', umd: 'pull', wlan: 'no' }, tip: 'Die PSP Street ist matt und hat kein WLAN.' },
    { id: 'vita', name: 'PS Vita (PCH-1000)', year: 2012, modelNumbers: ['PCH-1000', 'PCH-1100'], colors: [black, white, seldom(red), seldom(c('Saphirblau', '#2f55a4', 'blue'))], traits: { held: 'vita', sticks: '2', port: 'wide' } },
    { id: 'vita-slim', name: 'PS Vita Slim (PCH-2000)', year: 2014, modelNumbers: ['PCH-2000'], colors: [black, white, c('Aqua Blue', '#5fc0de', 'blue'), c('Rosa und Schwarz', '#ef8fb0', 'pink'), seldom(c('Khaki', '#8a8a5c', 'green', 'gold')), seldom(red)], traits: { held: 'vita', sticks: '2', port: 'micro' } },
    { id: 'portal', name: 'PlayStation Portal', article: 'ein', year: 2023, modelNumbers: ['CFI-Y1000'], colors: [white, c('Midnight Black', '#2a2b2e', 'black')], traits: { held: 'portal', sticks: '2' } },
  ],
}
