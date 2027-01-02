import type { Catalog, ColorFamily, Device, DeviceColor } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
const rare = (...colors: DeviceColor[]) => colors.map((color) => ({ ...color, rare: true }))
/** Merkmale, die nur bei dieser Farbe gelten */
const only = (color: DeviceColor, traits: Record<string, string>): DeviceColor => ({ ...color, traits })
const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]

type Traits = Device['traits']

const black = c('Black', '#1f2023', 'black')
const tripleBlack = c('Triple Black', '#1b1c1f', 'black')
const white = c('White', '#f1f0ec', 'white')
const silver = c('Silver', '#c4c6ca', 'silver', 'gray')
const whiteSmoke = c('White Smoke', '#eee8e5', 'white')
const soapstone = c('Soapstone', '#e6e0d6', 'white', 'gold')
const frost = c('Frost', '#e9ebec', 'white')
const charcoal = c('Charcoal', '#33353a', 'black', 'gray')
const sandstone = c('Sandstone', '#b3a899', 'gold', 'gray')
const lilac = c('Chilled Lilac', '#c5c6e1', 'purple')
const petal = c('Petal Pink', '#f3dfe8', 'pink', 'white')
const iceBlue = c('Ice Blue', '#c5dced', 'blue')
const twilight = c('Twilight Blue', '#224b61', 'blue')
const lunar = c('Lunar Blue', '#203449', 'blue')
const moonstone = c('Moonstone Blue', '#a2c2d9', 'blue')
const diamond = c('Diamond', '#d3d3d2', 'silver', 'gold')
const plum = c('Deep Plum', '#752f46', 'purple', 'red')
const desertGold = c('Desert Gold', '#8a7243', 'gold')
const violet = c('Midnight Violet', '#4c5275', 'purple', 'blue')
const mint = c('Dewdrop Mint', '#d5ede1', 'green')
const mauve = c('Rosewood Mauve', '#884972', 'purple', 'pink')
const eucalyptus = c('Eucalyptus Green', '#b3b287', 'green')
const olive = c('Olive Green', '#6a6741', 'green')
const cherry = c('Cherry Chocolate', '#695155', 'purple', 'gold')
const midnightBlue = c('Midnight Blue', '#26344f', 'blue')
const eclipse = c('Eclipse Gray', '#77787b', 'gray')
const skyPink = c('Sky Pink', '#eac4d8', 'pink')

// Merkmale, die sich ganze Baureihen teilen
const over: Traits = { kind: 'over', jack: 'yes', box: 'no' }
/** Mit Kabel und ohne Strom */
const passive: Traits = { power: 'none', controls: 'none', leftkey: 'no' }
/** Mit einer AAA-Batterie */
const cell: Traits = { ...over, power: 'cells', controls: 'none', leftkey: 'no' }
/** Mit Akku, drei Tasten hinten an der rechten Muschel */
const classic: Traits = { ...over, controls: 'keys', fold: 'in', yoke: 'matte' }
const on: Traits = { kind: 'on', jack: 'yes' }
const buds: Traits = { kind: 'true', power: 'usbc', lid: 'no' }
const plug: Traits = { kind: 'cord', power: 'none', plug: 'round', box: 'no' }
const free: Traits = { kind: 'cord', power: 'micro', plug: 'none', box: 'no', hold: 'wing' }
const frames: Traits = { kind: 'glasses', power: 'pins' }

const TIP_QC2 = 'Am QuietComfort 15 sitzen außen an beiden Muscheln kleine Öffnungen für Mikrofone. Am QuietComfort 2 fehlen sie.'
const TIP_QC35 = 'Die Taste an der linken Muschel gibt es erst ab dem QuietComfort 35 II. Der erste QuietComfort 35 hat dort keine.'
const TIP_QC45 = 'QuietComfort 45 und QuietComfort Headphones sind fast gleich gebaut. Bei den schwarzen hilft der Schriftzug außen: Beim QuietComfort 45 ist er hellgrau, bei den Headphones schwarz.'
const TIP_ULTRA = 'Die Gabeln, in denen die Muscheln hängen, sind beim ersten Ultra matt. Bei der 2. Generation glänzen sie wie poliertes Metall.'
const TIP_EARBUDS = 'Achte auf die Außenseite: Bei den Ultra Earbuds glänzt sie wie Metall, bei den QuietComfort Earbuds II ist sie matt.'
const TIP_ULTRABUDS = 'Die beiden Generationen der Ultra Earbuds sehen fast gleich aus. Nur das Case der 2. Generation lädt von Haus aus ohne Kabel.'
const TIP_OPEN = 'Das Case der 2. Generation bleibt aufrecht stehen und lädt auch ohne Kabel. Das erste kann beides nicht.'
const TIP_WIRED = 'Ohrhörer mit Kabel von Bose sehen sich sehr ähnlich. Am besten hilft die Farbe.'
const TIP_SPORT = 'SoundSport Wireless und SoundSport Pulse sind gleich gebaut. Nur der Pulse hat innen am linken Ohrhörer einen Pulsmesser.'

export const boseAudioCatalog: Catalog = {
  id: 'boseaudio',
  label: 'Kopfhörer und Ohrhörer',
  hint: 'QuietComfort, SoundLink, SoundSport, Ultra Open und mehr',
  plural: 'Bose-Kopfhörer',
  colorHelp: 'Gemeint ist die Außenseite der Muscheln oder Ohrhörer, nicht das Kabel oder das Case.',
  numberHelp: 'Auf Kopfhörern von Bose steht meist nur eine Seriennummer. Sie gehört zu genau einem Gerät und hilft hier nicht.',
  questions: [
    {
      id: 'kind',
      text: 'Was hast du vor dir?',
      topic: 'Bauart',
      ease: 1,
      error: 0.05, // Um das Ohr oder auf dem Ohr: Das verwechselt man leicht
      options: [
        { value: 'over', label: 'Mit Bügel, um das Ohr', hint: 'Die Polster umschließen das ganze Ohr' },
        { value: 'on', label: 'Mit Bügel, auf dem Ohr', hint: 'Die Polster sind kleiner und liegen auf' },
        { value: 'true', label: 'Zwei einzelne Ohrhörer', hint: 'Ganz ohne Kabel' },
        { value: 'cord', label: 'Ohrhörer an einem Kabel', hint: 'Das Kabel verbindet beide Seiten' },
        { value: 'neck', label: 'Einen Reif für den Hals', hint: 'Fest und gebogen, er liegt auf den Schultern' },
        { value: 'glasses', label: 'Eine Brille', hint: 'Der Ton kommt aus den Bügeln' },
      ],
    },
    {
      id: 'power',
      text: 'Womit bekommt das Gerät Strom?',
      topic: 'Strom',
      help: 'Bei einzelnen Ohrhörern sitzt der Anschluss am Case.',
      ease: 0.95,
      options: [
        { value: 'usbc', label: 'USB-C', hint: 'Oval, der Stecker passt beidseitig' },
        { value: 'micro', label: 'Micro-USB', hint: 'Oben schmaler, der Stecker passt nur auf eine Art' },
        { value: 'cells', label: 'Normale Batterien', hint: 'Sie sitzen hinter einer Klappe' },
        { value: 'pack', label: 'Akku zum Herausnehmen', hint: 'Er lädt in einem eigenen Ladegerät' },
        { value: 'pins', label: 'Kleine Metallpunkte', hint: 'Dort hält ein eigenes Ladekabel oder eine Ladeschale' },
        { value: 'none', label: 'Gar nicht', hint: 'Der Strom kommt nur über das Tonkabel oder fehlt ganz' },
      ],
    },
    {
      id: 'jack',
      text: 'Gibt es an einer Muschel ein kleines rundes Loch für ein Kabel?',
      topic: 'Kabelanschluss',
      help: 'Es ist etwas kleiner als der Kopfhöreranschluss am Laptop. Steckt dort ein Kabel, das du abziehen kannst, zählt das auch.',
      ease: 0.95,
      options: [
        { value: 'yes', label: 'Ja' },
        { value: 'fixed', label: 'Nein, das Kabel ist fest', hint: 'Es lässt sich nicht abziehen' },
        { value: 'no', label: 'Nein', hint: 'Es gibt nur USB-C' },
      ],
    },
    {
      id: 'controls',
      text: 'Was findest du hinten an der rechten Muschel?',
      topic: 'Rechte Muschel',
      help: 'Setz den Kopfhörer auf und fühl mit dem Daumen am hinteren Rand.',
      ease: 0.95,
      options: [
        { value: 'keys', label: 'Drei Tasten in einer Reihe', hint: 'Außen Plus und Minus, in der Mitte die Pause' },
        { value: 'strip', label: 'Einen glatten Streifen', hint: 'Zum Wischen, darunter eine Taste' },
        { value: 'swipe', label: 'Zwei Tasten, sonst ist alles glatt', hint: 'Lauter und leiser: über die Muschel wischen' },
        { value: 'module', label: 'Ein Teil zum Abziehen', hint: 'Es steckt unten und hat Tasten' },
        { value: 'none', label: 'Keine Tasten', hint: 'Höchstens einen Schalter für an und aus' },
      ],
    },
    {
      id: 'leftkey',
      text: 'Sitzt auch an der linken Muschel eine Taste?',
      topic: 'Taste links',
      help: 'Links und rechts stehen innen in den Muscheln als L und R.',
      ease: 0.95,
      options: yesNo,
    },
    {
      id: 'fold',
      text: 'Wie lässt sich der Kopfhörer zusammenlegen?',
      topic: 'Zusammenlegen',
      help: 'Drück nicht mit Kraft.',
      ease: 0.9,
      options: [
        { value: 'in', label: 'Die Muscheln klappen nach innen', hint: 'Er wird nur halb so groß' },
        { value: 'flat', label: 'Die Muscheln drehen sich nur flach', hint: 'Der Bügel bleibt so groß, wie er ist' },
        { value: 'no', label: 'Gar nicht' },
      ],
    },
    {
      id: 'yoke',
      text: 'Glänzen die Gabeln, in denen die Muscheln hängen?',
      topic: 'Gabeln der Muscheln',
      ease: 0.9,
      options: [
        { value: 'shiny', label: 'Ja, wie poliertes Metall', hint: 'Du kannst dich fast darin spiegeln' },
        { value: 'matte', label: 'Nein, sie sind matt' },
      ],
    },
    {
      id: 'logo',
      text: 'Welche Farbe hat der Schriftzug außen auf der schwarzen Muschel?',
      topic: 'Schriftzug außen',
      ease: 0.9,
      options: [
        { value: 'light', label: 'Hellgrau', hint: 'Du siehst ihn sofort' },
        { value: 'dark', label: 'Schwarz', hint: 'Er fällt kaum auf' },
      ],
    },
    {
      id: 'holes',
      text: 'Siehst du außen an den Muscheln kleine Öffnungen?',
      topic: 'Öffnungen außen',
      help: 'Dahinter sitzen Mikrofone, die den Lärm messen.',
      ease: 0.85,
      options: yesNo,
    },
    {
      id: 'box',
      text: 'Hängt am Kabel ein kleiner Kasten?',
      topic: 'Kasten am Kabel',
      help: 'Darin steckt die Technik gegen den Lärm. Ein schmales Stück mit Tasten zählt nicht.',
      ease: 1,
      options: yesNo,
    },
    {
      id: 'hold',
      text: 'Was hält den Ohrhörer am Ohr fest?',
      topic: 'Halt am Ohr',
      ease: 1,
      options: [
        { value: 'wing', label: 'Ein Flügel aus Silikon', hint: 'Er ist ein Stück mit dem Stöpsel' },
        { value: 'band', label: 'Ein Ring aus Silikon', hint: 'Er liegt um den Ohrhörer, der Stöpsel ist einzeln' },
        { value: 'cuff', label: 'Eine Klammer am Ohrrand', hint: 'Das Ohr bleibt offen' },
        { value: 'hook', label: 'Ein Bügel über dem Ohr', hint: 'Das Ohr bleibt offen' },
        { value: 'plain', label: 'Nur ein kleiner Stöpsel' },
      ],
    },
    {
      id: 'case',
      text: 'Welche Form hat das Case?',
      topic: 'Form vom Case',
      ease: 0.95,
      options: [
        { value: 'tall', label: 'Hochkant', hint: 'Etwas höher als breit' },
        { value: 'wide', label: 'Liegend', hint: 'Deutlich breiter als hoch' },
        { value: 'pouch', label: 'Etui mit Reißverschluss', hint: 'Es lädt nicht, dafür gibt es eine Ladeschale' },
      ],
    },
    {
      id: 'opener',
      text: 'Drückst du zum Öffnen vorne am Case auf eine Taste?',
      topic: 'Taste zum Öffnen',
      ease: 0.95,
      options: [
        { value: 'yes', label: 'Ja', hint: 'Dann springt der Deckel auf' },
        { value: 'no', label: 'Nein', hint: 'Ein Magnet hält den Deckel' },
      ],
    },
    {
      id: 'finish',
      text: 'Glänzt die Außenseite der Ohrhörer wie Metall?',
      topic: 'Oberfläche',
      ease: 0.9,
      options: [
        { value: 'metal', label: 'Ja' },
        { value: 'matte', label: 'Nein, sie ist matt' },
      ],
    },
    {
      id: 'lid',
      text: 'Kannst du durch den Deckel vom Case hindurchsehen?',
      topic: 'Deckel vom Case',
      ease: 1,
      options: [
        { value: 'yes', label: 'Ja, ein wenig', hint: 'Er ist milchig und geriffelt' },
        { value: 'no', label: 'Nein' },
      ],
    },
    {
      id: 'stand',
      text: 'Bleibt das Case aufrecht stehen?',
      topic: 'Case steht',
      help: 'Stell es auf die lange, schmale Seite.',
      ease: 0.9,
      options: [
        { value: 'yes', label: 'Ja' },
        { value: 'no', label: 'Nein', hint: 'Es liegt nur flach' },
      ],
    },
    {
      id: 'qi',
      text: 'Lädt das Case auch ohne Kabel?',
      topic: 'Laden ohne Kabel',
      help: 'Leg es auf eine Ladefläche für Handys. Nach ein paar Sekunden leuchtet das Lämpchen.',
      ease: 0.7,
      options: yesNo,
    },
    {
      id: 'plug',
      text: 'Hat das Kabel einen Stecker?',
      topic: 'Stecker',
      ease: 1,
      options: [
        { value: 'round', label: 'Ja, einen runden' },
        { value: 'usbc', label: 'Ja, USB-C', hint: 'Flach und oval' },
        { value: 'none', label: 'Nein', hint: 'Das Kabel geht nur von Ohr zu Ohr' },
      ],
    },
    {
      id: 'wire',
      text: 'Ist das Kabel schwarz und weiß gestreift?',
      topic: 'Gestreiftes Kabel',
      help: 'Die zwei Farben laufen wie bei einer Zuckerstange um das Kabel.',
      ease: 0.95,
      options: [
        { value: 'yes', label: 'Ja' },
        { value: 'no', label: 'Nein', hint: 'Es hat nur eine Farbe' },
      ],
    },
    {
      id: 'press',
      text: 'Hat der Ohrhörer eine Taste, die klickt?',
      topic: 'Taste am Ohrhörer',
      help: 'Drück oben oder an der Kante. Bei anderen tippst du nur auf eine glatte Fläche.',
      ease: 0.9,
      options: yesNo,
    },
    {
      id: 'pulse',
      text: 'Sitzt innen am linken Ohrhörer ein Pulsmesser?',
      topic: 'Pulsmesser',
      help: 'Er sieht aus wie ein kleines, glattes Fenster neben dem Stöpsel.',
      ease: 0.9,
      options: yesNo,
    },
    {
      id: 'buds',
      text: 'Hängen am Reif zwei Ohrhörer?',
      topic: 'Ohrhörer am Reif',
      ease: 1,
      options: [
        { value: 'yes', label: 'Ja', hint: 'An zwei dünnen Kabeln' },
        { value: 'no', label: 'Nein', hint: 'Der Ton kommt aus dem Reif' },
      ],
    },
    {
      id: 'lens',
      text: 'Welche Form haben die Gläser?',
      topic: 'Form der Gläser',
      ease: 0.95,
      options: [
        { value: 'square', label: 'Eckig' },
        { value: 'round', label: 'Rund' },
        { value: 'cat', label: 'Außen nach oben gezogen', hint: 'Wie Katzenaugen' },
        { value: 'sport', label: 'Breit und gebogen', hint: 'Eine Sportbrille, unten ohne Rand' },
      ],
    },
    {
      id: 'gloss',
      text: 'Glänzt das Gestell?',
      topic: 'Glänzendes Gestell',
      ease: 0.95,
      options: [
        { value: 'yes', label: 'Ja', hint: 'Glatt wie lackiert' },
        { value: 'no', label: 'Nein, es ist matt' },
      ],
    },
  ],
  devices: [
    { id: 'qc', name: 'Bose QuietComfort (2000)', year: 2000, modelNumbers: [], colors: [silver], traits: { kind: 'over', power: 'cells', controls: 'none', leftkey: 'no', box: 'yes' }, tip: 'Beim ersten QuietComfort stecken Batterien und Technik in einem Kasten am Kabel. Ab dem QuietComfort 2 sitzt alles in der Muschel.' },
    { id: 'triport', name: 'Bose TriPort Around-Ear', year: 2002, modelNumbers: [], colors: [silver, c('Black', '#232427', 'black')], traits: { kind: 'over', ...passive, jack: 'fixed', fold: 'no', box: 'no' }, tip: 'Innen am Bügel ist er mit Schaumstoff gepolstert. Seit 2006 heißt er nur noch Around-Ear Headphones. Der Nachfolger AE2 hat ein Kabel zum Abziehen.' },
    { id: 'qc2', name: 'Bose QuietComfort 2', year: 2003, modelNumbers: [], colors: [silver, c('Champagne', '#cfc3ab', 'gold', 'silver')], traits: { ...cell, fold: 'flat', holes: 'no' }, tip: `${TIP_QC2} Die ersten von 2003 sind leicht golden, ab 2005 sind sie silbern.` },
    { id: 'qc15', name: 'Bose QuietComfort 15', year: 2009, modelNumbers: [], colors: [silver], traits: { ...cell, fold: 'flat', holes: 'yes' }, tip: `${TIP_QC2} Zusammenklappen wie der QuietComfort 25 lässt er sich nicht.` },
    { id: 'ae2', name: 'Bose AE2', year: 2010, modelNumbers: [], colors: [black, white], traits: { ...over, ...passive, fold: 'flat' }, tip: 'Der AE2i ist derselbe Kopfhörer mit Tasten am Kabel. Der SoundTrue Around-Ear ist sein Nachfolger und gleich geformt.' },
    { id: 'soundlink-around-ear', name: 'Bose SoundLink Around-Ear', year: 2013, modelNumbers: [], colors: [black], traits: { ...over, power: 'micro', controls: 'module', leftkey: 'no', fold: 'flat' }, tip: 'Akku und Tasten stecken in einem Teil unten an der Muschel, das du abziehen kannst. Anfangs hieß er AE2w.' },
    { id: 'soundtrue-around-ear', name: 'Bose SoundTrue Around-Ear', year: 2014, modelNumbers: [], colors: [black, white, c('Mint', '#a9dcc8', 'green', 'blue')], traits: { ...over, ...passive, fold: 'flat' }, tip: 'Es gibt ihn auch in Schwarz mit Mint. Der ältere AE2 ist fast gleich geformt.' },
    { id: 'qc25', name: 'Bose QuietComfort 25', year: 2014, modelNumbers: [], colors: [black, c('White', '#dcdcd9', 'white', 'silver'), ...rare(tripleBlack, c('Dark Blue', '#26344f', 'blue'))], traits: { ...cell, fold: 'in', holes: 'yes' }, tip: 'Er sieht aus wie der QuietComfort 35, läuft aber mit einer AAA-Batterie und nur mit Kabel. Die Batterie sitzt oben an der rechten Muschel.' },
    { id: 'soundtrue-around-ear-2', name: 'Bose SoundTrue Around-Ear II', year: 2015, modelNumbers: [], colors: [c('Charcoal Black', '#303236', 'black', 'gray'), c('Navy Blue', '#2b3a55', 'blue')], traits: { ...over, ...passive, fold: 'flat' }, tip: 'Der SoundLink Around-Ear II ist genauso geformt, hat aber einen Akku und Tasten an der rechten Muschel.' },
    { id: 'soundlink-around-ear-2', name: 'Bose SoundLink Around-Ear II', year: 2015, modelNumbers: [], colors: [black, c('White', '#e9e5dc', 'white')], traits: { ...over, power: 'micro', controls: 'keys', leftkey: 'no', fold: 'flat', yoke: 'matte' }, tip: 'Der QuietComfort 35 sieht ähnlich aus, seine Muscheln klappen aber nach innen. Beim SoundLink drehen sie sich nur flach.' },
    { id: 'qc35', name: 'Bose QuietComfort 35', year: 2016, modelNumbers: [], colors: [black, silver], traits: { ...classic, power: 'micro', leftkey: 'no' }, tip: TIP_QC35 },
    { id: 'qc35-2', name: 'Bose QuietComfort 35 II', year: 2017, modelNumbers: [], colors: [black, silver, ...rare(c('Rose Gold', '#e3c4b7', 'pink', 'gold'), c('Triple Midnight', '#25304a', 'blue'))], traits: { ...classic, power: 'micro', leftkey: 'yes' }, tip: `${TIP_QC35} Den QuietComfort 35 II gab es auch als Headset zum Spielen mit einem Mikrofon zum Anstecken.` },
    { id: 'nc700', name: 'Bose Noise Cancelling Headphones 700', year: 2019, modelNumbers: [], colors: [black, c('Silver', '#cfcfd0', 'silver'), soapstone, ...rare(c('Triple Midnight', '#25304a', 'blue'))], traits: { ...over, power: 'usbc', controls: 'swipe', leftkey: 'yes', fold: 'flat' }, tip: 'Der Bügel ist ein schmaler Streifen aus Edelstahl. Zum Verstellen schiebst du die Muscheln daran entlang, ohne dass es klickt.' },
    { id: 'qc45', name: 'Bose QuietComfort 45 / SE', year: 2021, modelNumbers: [], colors: [only(black, { logo: 'light' }), whiteSmoke, eclipse, midnightBlue], traits: { ...classic, power: 'usbc', leftkey: 'yes', logo: ['light', 'dark'] }, tip: `${TIP_QC45} Mit weicher Tasche heißt er QuietComfort SE.` },
    { id: 'qc-headphones', name: 'Bose QuietComfort Headphones', year: 2023, modelNumbers: [], colors: [only(black, { logo: 'dark' }), whiteSmoke, c('Cypress Green', '#537262', 'green'), c('Moonlight Grey', '#9b9da0', 'gray'), twilight, c('Blue Dusk', '#3f5878', 'blue'), moonstone, iceBlue, sandstone, lilac, petal], traits: { ...classic, power: 'usbc', leftkey: 'yes', logo: ['light', 'dark'] }, tip: `${TIP_QC45} Mit weicher Tasche heißen sie QuietComfort SC.` },
    { id: 'qc-ultra-headphones', name: 'Bose QuietComfort Ultra Headphones', year: 2023, modelNumbers: [], colors: [black, whiteSmoke, sandstone, lunar, plum, ...rare(diamond)], traits: { ...over, power: 'usbc', controls: 'strip', leftkey: 'no', yoke: 'matte' }, tip: TIP_ULTRA },
    { id: 'qc-ultra-headphones-2', name: 'Bose QuietComfort Ultra Headphones (2nd Gen)', year: 2025, modelNumbers: [], colors: [black, whiteSmoke, violet, c('Driftwood Sand', '#c8bcad', 'gold', 'white'), desertGold, cherry, olive, ...rare(moonstone)], traits: { ...over, power: 'usbc', controls: 'strip', leftkey: 'no', yoke: 'shiny' }, tip: TIP_ULTRA },
    { id: 'qc-headphones-2', name: 'Bose QuietComfort Headphones (2nd Gen)', year: 2026, modelNumbers: [], colors: [black, whiteSmoke, mint, mauve, eucalyptus, skyPink, c('Hazelnut Taupe', '#b09383', 'gold'), c('Vanilla Cream', '#f2ecdd', 'white', 'blue')], traits: { kind: 'over', power: 'usbc', jack: 'no', controls: 'keys', leftkey: 'yes', box: 'no', yoke: 'matte' }, tip: 'Anders als bei den älteren QuietComfort gibt es kein rundes Loch für ein Kabel. Die bunten sind innen in den Muscheln anders gefärbt als außen.' },

    { id: 'on-ear', name: 'Bose On-Ear Headphones', year: 2006, modelNumbers: [], colors: [black], traits: { ...on, ...passive, fold: 'flat' }, tip: 'Er ist wie der QuietComfort 3 gebaut, hat aber weder Akku noch Schalter.' },
    { id: 'qc3', name: 'Bose QuietComfort 3', year: 2006, modelNumbers: [], colors: [silver], traits: { ...on, power: 'pack', controls: 'none', leftkey: 'no', fold: 'flat' }, tip: 'Der einzige QuietComfort, der auf dem Ohr aufliegt. Der kleine Akku sitzt in der rechten Muschel und lässt sich herausnehmen.' },
    { id: 'oe2', name: 'Bose OE2', year: 2011, modelNumbers: [], colors: [black, white], traits: { ...on, ...passive, fold: 'in' }, tip: 'Der OE2i ist derselbe Kopfhörer mit Tasten am Kabel. Sein Nachfolger SoundTrue On-Ear ist fast gleich geformt.' },
    { id: 'soundtrue-on-ear', name: 'Bose SoundTrue On-Ear', year: 2014, modelNumbers: [], colors: [black, white, c('Purple / Mint', '#5d4b86', 'purple', 'green')], traits: { ...on, ...passive, fold: 'in' }, tip: 'Der ältere OE2 ist fast gleich geformt. Lila mit Mint gibt es nur beim SoundTrue.' },
    { id: 'soundlink-on-ear', name: 'Bose SoundLink On-Ear', year: 2014, modelNumbers: [], colors: [black, white, ...rare(tripleBlack)], traits: { ...on, power: 'micro', controls: 'keys', leftkey: 'no', fold: 'in' }, tip: 'Der On-Ear Wireless von 2017 sieht fast gleich aus. Sicher hilft nur der Kaufbeleg oder der Name in der App Bose Connect.' },
    { id: 'on-ear-wireless', name: 'Bose On-Ear Wireless', year: 2017, modelNumbers: [], colors: [black], traits: { ...on, power: 'micro', controls: 'keys', leftkey: 'no', fold: 'in' }, tip: 'Der SoundLink On-Ear von 2014 sieht fast gleich aus. Sicher hilft nur der Kaufbeleg oder der Name in der App Bose Connect.' },

    { id: 'soundsport-free', name: 'Bose SoundSport Free', article: 'ein Paar', year: 2017, modelNumbers: [], colors: [tripleBlack, c('Midnight Blue / Yellow Citron', '#2b3a58', 'blue', 'yellow'), c('Bright Orange / Midnight Blue', '#f0582e', 'orange', 'blue'), ...rare(c('Ultraviolet / Midnight Blue', '#6f5bb0', 'purple', 'blue'))], traits: { ...buds, power: 'micro', hold: 'wing', case: 'wide', opener: 'yes', qi: 'no', press: 'yes' }, tip: 'Die Ohrhörer stehen weit aus dem Ohr heraus. Das Case lädt als einziges über Micro-USB.' },
    { id: 'qc-earbuds', name: 'Bose QuietComfort Earbuds (2020)', article: 'ein Paar', year: 2020, modelNumbers: [], colors: [tripleBlack, soapstone, c('Stone Blue', '#5f7387', 'blue'), sandstone], traits: { ...buds, hold: 'wing', case: 'wide', opener: 'yes', qi: 'yes', press: 'no' }, tip: 'Die Sport Earbuds sehen ähnlich aus, sind aber kleiner. Ihr Case lädt nur mit Kabel.' },
    { id: 'sport-earbuds', name: 'Bose Sport Earbuds', article: 'ein Paar', year: 2020, modelNumbers: [], colors: [tripleBlack, c('Baltic Blue', '#2f4d73', 'blue'), c('Glacier White', '#eceeee', 'white')], traits: { ...buds, hold: 'wing', case: 'wide', opener: 'yes', qi: 'no', press: 'no' }, tip: 'Die QuietComfort Earbuds von 2020 sehen ähnlich aus, sind aber größer. Ihr Case lädt auch ohne Kabel.' },
    { id: 'sport-open-2021', name: 'Bose Sport Open Earbuds (2021)', article: 'ein Paar', year: 2021, modelNumbers: [], colors: [tripleBlack], traits: { kind: 'true', power: 'pins', hold: 'hook', case: 'pouch', press: 'yes' }, tip: 'Sie stecken nicht im Ohr, sondern hängen an einem Bügel darüber. Geladen werden sie in einer Ladeschale, nicht im Etui.' },
    { id: 'qc-earbuds-2', name: 'Bose QuietComfort Earbuds II', article: 'ein Paar', year: 2022, modelNumbers: [], colors: [tripleBlack, soapstone, ...rare(eclipse, midnightBlue)], traits: { ...buds, hold: 'band', press: 'no', case: 'tall', opener: 'no', qi: 'no', finish: 'matte' }, tip: TIP_EARBUDS },
    { id: 'qc-ultra-earbuds', name: 'Bose QuietComfort Ultra Earbuds', article: 'ein Paar', year: 2023, modelNumbers: [], colors: [black, whiteSmoke, moonstone, lunar, ...rare(diamond, c('Gold', '#cdb48a', 'gold'), silver)], traits: { ...buds, hold: 'band', press: 'no', case: 'tall', opener: 'no', qi: 'no', finish: 'metal' }, tip: `${TIP_EARBUDS} ${TIP_ULTRABUDS}` },
    { id: 'ultra-open', name: 'Bose Ultra Open Earbuds', article: 'ein Paar', year: 2024, modelNumbers: [], colors: [black, whiteSmoke, moonstone, lunar, lilac, sandstone, plum, c('Carbon Blue', '#3f5166', 'blue', 'gray'), desertGold, violet, c('Moonlight Grey', '#9b9da0', 'gray'), c('Driftwood Sand', '#c8bcad', 'gold', 'white'), ...rare(diamond, c('Sunset Iridescent', '#d79a8c', 'orange', 'pink', 'purple'), c('Gold Filigree', '#e6d08a', 'gold', 'yellow'), c('Ivory Mother of Pearl', '#d9e9ec', 'white', 'silver'))], traits: { ...buds, hold: 'cuff', press: 'yes', case: 'wide', opener: 'no', qi: 'no', stand: 'no', finish: 'metal' }, tip: TIP_OPEN },
    { id: 'qc-earbuds-2024', name: 'Bose QuietComfort Earbuds (2024)', article: 'ein Paar', year: 2024, modelNumbers: [], colors: [black, whiteSmoke, lilac, petal, twilight, iceBlue, mint, mauve], traits: { ...buds, hold: 'band', press: 'no', case: 'wide', opener: 'no', qi: 'yes' }, tip: 'Die Ohrhörer sind rund und dick, das Case liegt flach. Alle anderen QuietComfort Earbuds mit Silikonring haben ein Case im Hochformat.' },
    { id: 'qc-ultra-earbuds-2', name: 'Bose QuietComfort Ultra Earbuds (2nd Gen)', article: 'ein Paar', year: 2025, modelNumbers: [], colors: [black, whiteSmoke, plum, desertGold, violet], traits: { ...buds, hold: 'band', press: 'no', case: 'tall', opener: 'no', qi: 'yes', finish: 'metal' }, tip: TIP_ULTRABUDS },
    { id: 'ultra-open-2', name: 'Bose Ultra Open Earbuds (2nd Gen)', article: 'ein Paar', year: 2026, modelNumbers: [], colors: [black, whiteSmoke, cherry, olive, skyPink], traits: { ...buds, hold: 'cuff', press: 'yes', case: 'wide', opener: 'no', qi: 'yes', stand: 'yes', finish: 'metal' }, tip: TIP_OPEN },
    { id: 'sport-open-2026', name: 'Bose Sport Open Earbuds (2026)', article: 'ein Paar', year: 2026, modelNumbers: [], colors: [black, whiteSmoke, eucalyptus, c('Coastal Blue', '#445a6f', 'blue'), iceBlue], traits: { ...buds, hold: 'cuff', press: 'yes', case: 'wide', opener: 'no', qi: 'yes', stand: 'yes', finish: 'matte', lid: 'yes' }, tip: 'Sie klemmen wie die Ultra Open Earbuds am Ohrrand, sind aber rundum mit mattem Silikon überzogen. Die von 2021 haben stattdessen einen Bügel über dem Ohr.' },

    { id: 'in-ear', name: 'Bose In-Ear Headphones', article: 'ein Paar', year: 2006, modelNumbers: [], colors: [c('Black / White', '#2a2b2f', 'black', 'white')], traits: { ...plug, hold: 'plain' }, tip: 'Die ersten Ohrhörer von Bose haben glatte Stöpsel ohne Flügel. Bei den ersten ist das Kabel schwarz und weiß.' },
    { id: 'ie2', name: 'Bose IE2', article: 'ein Paar', year: 2010, modelNumbers: [], colors: [c('Black / White', '#2a2b2f', 'black', 'white')], traits: { ...plug, hold: 'wing', wire: 'yes' }, tip: `Typisch ist das schwarz-weiß gestreifte Kabel. MIE2 und MIE2i sind dieselben Ohrhörer mit Mikrofon am Kabel.` },
    { id: 'sie2', name: 'Bose SIE2', article: 'ein Paar', year: 2012, modelNumbers: [], colors: [c('Green', '#8cc63f', 'green'), c('Orange', '#f2652b', 'orange'), c('Purple', '#6d4a9a', 'purple')], traits: { ...plug, hold: 'wing' }, tip: `${TIP_WIRED} Der SIE2 war für den Sport gedacht und kam mit einem Armband. Der SIE2i hat Tasten am Kabel.` },
    { id: 'qc20', name: 'Bose QuietComfort 20', article: 'ein Paar', year: 2013, modelNumbers: [], colors: [black, white], traits: { kind: 'cord', power: 'micro', plug: 'round', box: 'yes', hold: 'wing' }, tip: 'Der flache Kasten am Kabel ist der Akku. Der QC20i ist für iPhones gedacht, sonst sind sie gleich.' },
    { id: 'freestyle', name: 'Bose FreeStyle Earbuds', article: 'ein Paar', year: 2014, modelNumbers: [], colors: [c('Ice Blue', '#a9cfe0', 'blue'), c('Indigo', '#3f3f78', 'blue', 'purple')], traits: { ...plug, hold: 'wing' }, tip: TIP_WIRED },
    { id: 'soundtrue-in-ear', name: 'Bose SoundTrue In-Ear', article: 'ein Paar', year: 2014, modelNumbers: [], colors: [black, white, c('Cranberry', '#803f39', 'red')], traits: { ...plug, hold: 'wing', wire: 'no' }, tip: TIP_WIRED },
    { id: 'soundsport-in-ear', name: 'Bose SoundSport In-Ear', article: 'ein Paar', year: 2014, modelNumbers: [], colors: [charcoal, frost, c('Energy Green', '#8db04b', 'green'), c('Neon Blue', '#3dc0e2', 'blue'), c('Power Red', '#b02c3d', 'red'), c('Orange', '#f2652b', 'orange')], traits: { ...plug, hold: 'wing', wire: 'no' }, tip: 'Er hat ein Kabel mit Stecker. Der SoundSport Wireless sieht ähnlich aus, sein Kabel geht aber nur von Ohr zu Ohr.' },
    { id: 'soundtrue-ultra', name: 'Bose SoundTrue Ultra In-Ear', article: 'ein Paar', year: 2015, modelNumbers: [], colors: [charcoal, frost], traits: { ...plug, hold: 'wing', wire: 'no' }, tip: 'Seine Stöpsel sind kegelförmig und schließen das Ohr ab. Beim SoundSport In-Ear sind sie offener und weicher.' },
    { id: 'soundsport-wireless', name: 'Bose SoundSport Wireless', article: 'ein Paar', year: 2016, modelNumbers: [], colors: [black, c('Aqua', '#009abf', 'blue'), c('Citron', '#d9d957', 'yellow')], traits: { ...free, pulse: 'no' }, tip: TIP_SPORT },
    { id: 'soundsport-pulse', name: 'Bose SoundSport Pulse', article: 'ein Paar', year: 2016, modelNumbers: [], colors: [c('Power Red', '#c93a3f', 'red')], traits: { ...free, pulse: 'yes' }, tip: TIP_SPORT },
    { id: 'nc-wired', name: 'Bose Noise Cancelling Wired Earbuds', article: 'ein Paar', year: 2026, modelNumbers: [], colors: [black, whiteSmoke, mint, c('Lavender Vibe', '#d3c8e2', 'purple'), c('Pop Pink', '#f1accb', 'pink')], traits: { kind: 'cord', power: 'none', plug: 'usbc', box: 'no', hold: 'band' }, tip: 'Sie haben keinen Akku. Der Strom für die Geräuschunterdrückung kommt über den USB-C-Stecker vom Handy.' },

    { id: 'qc30', name: 'Bose QuietControl 30', year: 2016, modelNumbers: [], colors: [black], traits: { kind: 'neck', power: 'micro', buds: 'yes' }, tip: 'Die Bose Hearphones von 2017 sehen sehr ähnlich aus. Sie verstärken Gespräche und gehören zur App Bose Hear.' },
    { id: 'soundwear', name: 'Bose SoundWear Companion', year: 2017, modelNumbers: [], colors: [black], traits: { kind: 'neck', power: 'micro', buds: 'no' }, tip: 'Das ist ein Lautsprecher für die Schultern. Der Stoffbezug lässt sich abnehmen und gab es auch in anderen Farben.' },

    { id: 'frames-alto', name: 'Bose Frames Alto', article: 'eine', year: 2019, modelNumbers: [], colors: [black], traits: { ...frames, lens: 'square', gloss: 'no' }, tip: 'Alto und Tenor sind beide eckig. Der Alto ist matt, der Tenor glänzt.' },
    { id: 'frames-rondo', name: 'Bose Frames Rondo', article: 'eine', year: 2019, modelNumbers: [], colors: [black], traits: { ...frames, lens: 'round', gloss: 'no' }, tip: 'Der Rondo ist der einzige mit runden Gläsern.' },
    { id: 'frames-tempo', name: 'Bose Frames Tempo', article: 'eine', year: 2020, modelNumbers: [], colors: [black], traits: { ...frames, power: 'usbc', lens: 'sport', gloss: 'no' }, tip: 'Die Sportbrille ist die einzige der Reihe mit USB-C.' },
    { id: 'frames-tenor', name: 'Bose Frames Tenor', article: 'eine', year: 2020, modelNumbers: [], colors: [black], traits: { ...frames, lens: 'square', gloss: 'yes' }, tip: 'Alto und Tenor sind beide eckig. Der Alto ist matt, der Tenor glänzt.' },
    { id: 'frames-soprano', name: 'Bose Frames Soprano', article: 'eine', year: 2020, modelNumbers: [], colors: [black], traits: { ...frames, lens: 'cat', gloss: 'yes' }, tip: 'Beim Soprano sind die Gläser außen nach oben gezogen, wie Katzenaugen.' },
  ],
}
