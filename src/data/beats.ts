import type { Catalog, ColorFamily, Device, DeviceColor } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
const rare = (...colors: DeviceColor[]) => colors.map((color) => ({ ...color, rare: true }))
const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]

type Traits = Device['traits']

const black = c('Black', '#1f2023', 'black')
const matteBlack = c('Matte Black', '#2a2b2e', 'black')
const white = c('White', '#f2f2f0', 'white')
const red = c('Red', '#c8202f', 'red')
const blue = c('Blue', '#2b62b5', 'blue')
const gold = c('Gold', '#cfb48c', 'gold')
const silver = c('Silver', '#c6c8cc', 'silver')
const roseGold = c('Rose Gold', '#dfb3a8', 'pink', 'gold')
const spaceGray = c('Space Gray', '#64666b', 'gray')
const defiant = { ...c('Defiant Black-Red', '#26262a', 'black', 'red') }
const pop = [c('Pop Magenta', '#c9386f', 'pink', 'red'), c('Pop Violet', '#7a5cab', 'purple'), c('Pop Indigo', '#3f4a86', 'blue', 'purple'), c('Pop Blue', '#4a90cf', 'blue')]
const neighborhood = [c('Asphalt Gray', '#66686c', 'gray'), c('Brick Red', '#8c3a37', 'red'), c('Break Blue', '#4d6f96', 'blue'), c('Turf Green', '#5d6a4c', 'green')]
const kim = rare(c('Moon', '#ddd6cb', 'white', 'gold'), c('Dune', '#b79b82', 'gold'), c('Earth', '#5b463b', 'black', 'gold'))

// Merkmale, die sich ganze Baureihen teilen
const over: Traits = { kind: 'over', jack: 'yes', metal: 'no', knit: 'no' }
const on: Traits = { kind: 'on', jack: 'yes', turn: 'no' }
/** Mit Kabel und ohne Strom */
const wired: Traits = { ...on, port: 'none', bkey: 'no', dots: 'no' }
const wireless: Traits = { bkey: 'yes', port: 'micro', dots: 'yes' }
const cord: Traits = { kind: 'cord', blocks: 'no', keys: 'yes' }
const plug: Traits = { ...cord, plug: 'round', port: 'none' }
const buds: Traits = { kind: 'true', port: 'usbc' }
const pill: Traits = { kind: 'speaker', form: 'pill' }

const TIP_STUDIO2 = 'Auf dem Studio Wireless steht am Bügel „wireless“, auf dem Studio mit Kabel nicht. Die Nummer ist B0500 beim Studio und B0501 beim Studio Wireless.'
const TIP_STUDIO3 = 'Studio Wireless und Studio3 Wireless sind gleich gebaut. Nur beim neueren steht am Gelenk „studio³“. Zieh den Bügel über der rechten Muschel aus: Dort steht B0501 beim Studio Wireless und A1914 beim Studio3.'
const TIP_SOLO1 = 'Beim Solo HD steht außen am Bügel „solo HD“. Beim ersten Solo fehlt das „HD“.'
const TIP_SOLO23 = 'Solo2 Wireless und Solo3 Wireless sehen von außen fast gleich aus. Sicher ist nur die Nummer: B0534 beim Solo2 Wireless, A1796 beim Solo3. Der Solo3 spielt bis zu 40 Stunden, der Solo2 Wireless nur etwa 12.'
const TIP_POWER23 = 'Powerbeats2 und Powerbeats3 sehen fast gleich aus. Sicher ist nur die Nummer: B0516 beim Powerbeats2, A1747 beim Powerbeats3. Der Powerbeats3 spielt bis zu 12 Stunden, der Powerbeats2 nur etwa 6.'
const TIP_FIT = 'Fit Pro und Powerbeats Fit sehen sich sehr ähnlich. Beim Powerbeats Fit ist der Flügel aus Silikon weicher. Sicher ist die Nummer: A2576, A2577 oder A2578 beim Fit Pro, A3476, A3477 oder A3479 beim Powerbeats Fit.'
const TIP_BUDS = 'Studio Buds und Studio Buds + sind fast gleich geformt. Sicher ist die Nummer: A2512 oder A2513 bei den Studio Buds, A2871 oder A2872 bei den Studio Buds +. Durchsichtig gibt es nur die Studio Buds +.'
const TIP_PILL = 'Schieb unten am Lautsprecher das Schild mit „beats pill“ zur Seite. Beim Pill 2.0 steckt darunter ein USB-Anschluss. Beim ersten Pill ist die Stelle fest.'

export const beatsCatalog: Catalog = {
  id: 'beats',
  label: 'Beats',
  hint: 'Kopfhörer, Ohrhörer und Lautsprecher',
  plural: 'Beats-Geräte',
  colorHelp: 'Gemeint ist die Außenseite der Muscheln, Ohrhörer oder des Lautsprechers, nicht das Kabel oder das Case.',
  numberHelp: 'Bei Kopfhörern mit Bügel steht sie klein auf der Schiene, wenn du den Bügel über der rechten Muschel ausziehst. Bei Ohrhörern mit Case steht sie auf den Ohrhörern oder innen im Case, bei Lautsprechern unten. Sie beginnt mit A oder B. Ganz alte Geräte haben oft keine.',
  questions: [
    {
      id: 'kind',
      text: 'Was hast du vor dir?',
      topic: 'Bauart',
      ease: 1,
      error: 0.03,
      options: [
        { value: 'over', label: 'Mit Bügel, um das Ohr', hint: 'Die Polster umschließen das ganze Ohr' },
        { value: 'on', label: 'Mit Bügel, auf dem Ohr', hint: 'Die Polster sind kleiner und liegen auf' },
        { value: 'true', label: 'Zwei einzelne Ohrhörer', hint: 'Ganz ohne Kabel, mit Ladecase' },
        { value: 'cord', label: 'Ohrhörer an einem Kabel', hint: 'Das Kabel verbindet beide Seiten' },
        { value: 'speaker', label: 'Einen Lautsprecher' },
      ],
    },
    {
      id: 'port',
      text: 'Womit bekommt das Gerät Strom?',
      topic: 'Strom',
      help: 'Bei einzelnen Ohrhörern sitzt der Anschluss am Case.',
      ease: 0.95,
      options: [
        { value: 'usbc', label: 'USB-C', hint: 'Oval, der Stecker passt beidseitig' },
        { value: 'micro', label: 'Micro-USB', hint: 'Oben schmaler, der Stecker passt nur auf eine Art' },
        { value: 'lightning', label: 'Lightning', hint: 'Klein und flach, wie bei älteren iPhones' },
        { value: 'cells', label: 'Normale Batterien', hint: 'Sie sitzen hinter einer Klappe oder in der Muschel' },
        { value: 'mains', label: 'Nur über die Steckdose' },
        { value: 'none', label: 'Gar nicht', hint: 'Es gibt nur ein Kabel für den Ton' },
      ],
    },
    {
      id: 'jack',
      text: 'Gibt es an den Muscheln ein rundes Loch für ein Kabel?',
      topic: 'Kabelanschluss',
      help: 'Es ist so groß wie der Kopfhöreranschluss am Laptop.',
      ease: 0.95,
      options: [
        { value: 'yes', label: 'Ja, an einer Muschel' },
        { value: 'two', label: 'Ja, an beiden Muscheln' },
        { value: 'fixed', label: 'Nein, das Kabel ist fest', hint: 'Es lässt sich nicht abziehen' },
        { value: 'no', label: 'Nein', hint: 'Es läuft nur ohne Kabel' },
      ],
    },
    {
      id: 'word',
      text: 'Was steht am Bügel?',
      topic: 'Aufdruck am Bügel',
      help: 'Schau außen über beiden Muscheln und am Gelenk. Steht dort nichts, schau auch innen.',
      ease: 0.95,
      options: [
        { value: 'studio3', label: 'studio³', hint: 'Auf der anderen Seite steht „wireless“' },
        { value: 'wireless', label: 'studio und wireless', hint: 'Ohne die kleine 3' },
        { value: 'hd', label: 'solo HD' },
        { value: 'solo', label: 'solo', hint: 'Ohne „HD“' },
        { value: 'mixr', label: 'mixr' },
        { value: 'inside', label: 'Nur innen der volle Name', hint: 'Zum Beispiel „Beats Solo 4“' },
        { value: 'beats', label: 'Nur „beats“' },
      ],
    },
    {
      id: 'bkey',
      text: 'Kannst du das „b“ auf der linken Muschel drücken?',
      topic: 'Taste mit dem „b“',
      help: 'Es klickt dann spürbar. Das geht auch, wenn der Kopfhörer aus ist.',
      ease: 0.95,
      options: yesNo,
    },
    {
      id: 'dots',
      text: 'Sitzen an einer Muschel fünf winzige Lämpchen in einer Reihe?',
      topic: 'Fünf Lämpchen',
      help: 'Sie zeigen, wie voll der Akku ist. Du findest sie unten an der rechten Muschel.',
      ease: 0.85,
      options: yesNo,
    },
    {
      id: 'metal',
      text: 'Ist der Bügel außen aus Metall?',
      topic: 'Bügel aus Metall',
      help: 'Metall fühlt sich kühl an.',
      ease: 0.95,
      options: [
        { value: 'yes', label: 'Ja', hint: 'Mattes Aluminium' },
        { value: 'no', label: 'Nein, aus Kunststoff' },
      ],
    },
    {
      id: 'knit',
      text: 'Sind die Ohrpolster aus gestricktem Stoff?',
      topic: 'Ohrpolster aus Stoff',
      ease: 1,
      options: [
        { value: 'yes', label: 'Ja', hint: 'Du kannst sie abnehmen und tauschen' },
        { value: 'no', label: 'Nein, sie sind glatt', hint: 'Sie fühlen sich an wie Leder' },
      ],
    },
    {
      id: 'turn',
      text: 'Kannst du eine Muschel ganz nach hinten drehen?',
      topic: 'Drehbare Muscheln',
      help: 'So hört man beim Auflegen nur mit einem Ohr. Einklappen zählt nicht. Drück nicht mit Kraft.',
      ease: 0.9,
      options: yesNo,
    },
    {
      id: 'screws',
      text: 'Siehst du außen am Bügel kleine Schrauben?',
      topic: 'Sichtbare Schrauben',
      help: 'Schau auf die Gelenke über den Muscheln.',
      ease: 0.85,
      options: yesNo,
    },
    {
      id: 'hold',
      text: 'Was hält den Ohrhörer am Ohr fest?',
      topic: 'Halt am Ohr',
      ease: 1,
      options: [
        { value: 'hook', label: 'Ein Bügel um das Ohr' },
        { value: 'wing', label: 'Ein Flügel aus Silikon', hint: 'Er klemmt in der Ohrmuschel' },
        { value: 'none', label: 'Nur der Stöpsel' },
      ],
    },
    {
      id: 'plug',
      text: 'Hat das Kabel einen Stecker für das Handy?',
      topic: 'Stecker',
      ease: 1,
      options: [
        { value: 'round', label: 'Ja, einen runden' },
        { value: 'flat', label: 'Ja, einen flachen', hint: 'Lightning, für iPhones' },
        { value: 'none', label: 'Nein', hint: 'Das Kabel geht nur von Ohr zu Ohr' },
      ],
    },
    {
      id: 'blocks',
      text: 'Hat das Kabel zwei dickere Stücke am Hals?',
      topic: 'Dicke Stücke im Kabel',
      help: 'Sie sind so lang wie ein Finger und liegen links und rechts am Schlüsselbein.',
      ease: 1,
      options: yesNo,
    },
    {
      id: 'magnet',
      text: 'Halten die beiden Ohrhörer magnetisch aneinander?',
      topic: 'Magnetische Ohrhörer',
      help: 'Halte die flachen Seiten mit dem „b“ aneinander.',
      ease: 1,
      options: yesNo,
    },
    {
      id: 'keys',
      text: 'Sitzt am Kabel ein kleines Stück mit Tasten?',
      topic: 'Tasten am Kabel',
      ease: 0.95,
      options: [
        { value: 'yes', label: 'Ja' },
        { value: 'no', label: 'Nein' },
      ],
    },
    {
      id: 'button',
      text: 'Wo drückst du am Ohrhörer für die Pause?',
      topic: 'Taste am Ohrhörer',
      ease: 0.85,
      options: [
        { value: 'on', label: 'Direkt auf dem „b“' },
        { value: 'above', label: 'Auf dem Rand über dem „b“' },
      ],
    },
    {
      id: 'casesize',
      text: 'Wie groß ist das Ladecase?',
      topic: 'Größe vom Case',
      ease: 0.9,
      ordered: true,
      options: [
        { value: 's', label: 'Winzig', hint: 'Gerade so groß wie die beiden Ohrhörer' },
        { value: 'm', label: 'Normal', hint: 'Es passt gut in die Hosentasche' },
        { value: 'l', label: 'Groß und dick', hint: 'Es füllt die ganze Hand' },
      ],
    },
    {
      id: 'form',
      text: 'Welche Form hat der Lautsprecher?',
      topic: 'Form',
      ease: 1,
      options: [
        { value: 'pill', label: 'Wie eine liegende Kapsel' },
        { value: 'handle', label: 'Große Kapsel mit Griff', hint: 'Oben ist ein Loch zum Tragen' },
        { value: 'grips', label: 'Kasten mit zwei Griffen', hint: 'Links und rechts zum Tragen' },
        { value: 'dock', label: 'Breiter Kasten ohne Griffe', hint: 'Oben kommt ein iPod hinein' },
      ],
    },
    {
      id: 'top',
      text: 'Sitzen oben auf dem Lautsprecher Tasten in einer Reihe?',
      topic: 'Tasten oben',
      ease: 0.95,
      options: [
        { value: 'yes', label: 'Ja' },
        { value: 'no', label: 'Nein', hint: 'Du drückst vorne auf das „b“' },
      ],
    },
    {
      id: 'slide',
      text: 'Lässt sich unten das Schild mit „beats pill“ verschieben?',
      topic: 'Schild unten',
      help: 'Dreh den Lautsprecher um und schieb vorsichtig.',
      ease: 0.9,
      options: [
        { value: 'yes', label: 'Ja', hint: 'Darunter ist ein USB-Anschluss' },
        { value: 'no', label: 'Nein, es ist fest' },
      ],
    },
    {
      id: 'strap',
      text: 'Gibt es an einer Seite eine Schlaufe zum Tragen?',
      topic: 'Schlaufe',
      help: 'Man kann sie abnehmen. Dann siehst du dort noch die Öse.',
      ease: 0.85,
      options: yesNo,
    },
  ],
  devices: [
    { id: 'studio', name: 'Beats Studio (2008)', year: 2008, modelNumbers: ['190003-00'], colors: [black, white, red, ...rare(c('Blue', '#2b62b5', 'blue'), c('Orange', '#e8742c', 'orange'), c('Purple', '#6a3f94', 'purple'), silver, c('Pink', '#d6447f', 'pink'))], traits: { ...over, port: 'cells' }, tip: 'Der erste Studio läuft mit zwei AAA-Batterien. Sie sitzen in der linken Muschel, die du dafür aufdrehst. Die Nummer steht rechts innen am Bügel.' },
    { id: 'pro', name: 'Beats Pro', year: 2010, modelNumbers: [], colors: [c('Silver / White', '#c9cbce', 'silver', 'white'), black, ...rare(c('Red', '#bf1f2c', 'red'))], traits: { kind: 'over', knit: 'no', port: 'none', jack: 'two', metal: 'yes' }, tip: 'Der Beats Pro ist aus Aluminium und mit rund 400 g sehr schwer. Das Kabel passt links und rechts.' },
    { id: 'executive', name: 'Beats Executive', year: 2012, modelNumbers: [], colors: [silver, black], traits: { ...over, port: 'cells', metal: 'yes' }, tip: 'Der Executive ist aus Aluminium und läuft wie der erste Studio mit zwei AAA-Batterien. An der rechten Muschel sitzt ein Schalter.' },
    { id: 'studio-2013', name: 'Beats Studio (2013)', year: 2013, modelNumbers: ['B0500'], colors: [black, white, red, blue, matteBlack, c('Titanium', '#77797d', 'gray', 'silver')], traits: { ...over, port: 'micro', word: 'beats' }, tip: TIP_STUDIO2 },
    { id: 'studio-wireless', name: 'Beats Studio Wireless', year: 2013, modelNumbers: ['B0501'], colors: [black, matteBlack, white, c('Titanium', '#77797d', 'gray', 'silver'), red, blue, c('Metallic Sky', '#8fa3b5', 'blue', 'silver'), gold], traits: { ...over, ...wireless, word: 'wireless' }, tip: `${TIP_STUDIO3} Oft heißt er auch Studio2 Wireless.` },
    { id: 'studio3-wireless', name: 'Beats Studio3 Wireless', year: 2017, modelNumbers: ['A1914'], colors: [matteBlack, white, red, blue, c('Porcelain Rose', '#ddb9ad', 'pink'), c('Shadow Gray', '#6a6763', 'gray'), defiant, c('Midnight Black', '#212227', 'black', 'gold'), c('Crystal Blue', '#35496b', 'blue'), c('Desert Sand', '#cdb79b', 'gold')], traits: { ...over, ...wireless, word: 'studio3' }, tip: TIP_STUDIO3 },
    { id: 'studio-pro', name: 'Beats Studio Pro', year: 2023, modelNumbers: ['A2924'], colors: [c('Black', '#232326', 'black'), c('Navy', '#2f3b55', 'blue'), c('Sandstone', '#d8cdbd', 'gold', 'white'), c('Deep Brown', '#4a3b34', 'black', 'gold'), c('Matte White', '#efeeeb', 'white'), c('Black & Gold', '#202022', 'black', 'gold'), c('Sand Gray', '#a8a199', 'gray', 'gold'), c('Soft Pink', '#e6c3c3', 'pink'), ...kim], traits: { ...over, ...wireless, port: 'usbc', word: 'inside' }, tip: 'Der Name steht nur innen am Bügel über der linken Muschel. Anders als der Studio3 lädt er über USB-C.' },
    { id: 'beats-360', name: 'Beats 360', year: 2026, modelNumbers: ['A3577'], colors: [c('Black', '#232427', 'black'), c('Cloud', '#e6e5e1', 'white', 'gray'), c('Pink', '#e59bb0', 'pink'), c('Sky', '#9fbfdd', 'blue')], traits: { kind: 'over', port: 'usbc', jack: 'no', metal: 'no', knit: 'yes', dots: 'no' }, tip: 'Beim Beats 360 kannst du Ohrpolster und Kopfpolster abnehmen und tauschen. Deshalb können sie eine andere Farbe haben als der Rest.' },

    { id: 'solo', name: 'Beats Solo (2009)', year: 2009, modelNumbers: [], colors: [black, white], traits: { ...wired, word: 'solo', screws: 'yes' }, tip: TIP_SOLO1 },
    { id: 'solo-hd', name: 'Beats Solo HD', year: 2010, modelNumbers: [], colors: [black, white, red, c('Matte Purple', '#5b3f86', 'purple'), c('Matte Blue', '#2d5fae', 'blue'), c('Matte Light Blue', '#7db8df', 'blue'), c('Matte Green', '#5aa84a', 'green'), c('Matte Pink', '#dd4f8b', 'pink')], traits: { ...wired, word: 'hd', screws: 'yes' }, tip: TIP_SOLO1 },
    { id: 'mixr', name: 'Beats Mixr', year: 2012, modelNumbers: [], colors: [black, white, red, c('Neon Pink', '#f0468f', 'pink'), c('Neon Blue', '#2fa5e6', 'blue'), c('Neon Orange', '#fa6e2a', 'orange'), c('Neon Green', '#6bd13f', 'green'), c('Neon Yellow', '#e6ee3c', 'yellow'), c('Indigo', '#3c3f86', 'blue', 'purple'), ...rare(gold)], traits: { ...wired, jack: ['yes', 'two'], turn: 'yes', word: 'mixr' }, tip: 'Nur beim Mixr lassen sich die Muscheln ganz nach hinten drehen. Außen am Bügel steht klein „mixr“.' },
    { id: 'solo2', name: 'Beats Solo2', year: 2014, modelNumbers: ['B0518'], colors: [black, white, red, blue, c('Gray', '#8b8d92', 'gray'), c('Luxe Silver', '#c2c5ca', 'silver'), ...rare(c('Hunter Green', '#3d5a49', 'green'), c('Imperial Violet', '#5a4076', 'purple'), c('Sapphire Blue', '#27407d', 'blue'), c('Stone Gray', '#a7a39c', 'gray'), c('Blush Rose', '#d8a0a5', 'pink'))], traits: { ...wired, screws: 'no', word: 'solo' }, tip: 'Der Solo2 braucht keinen Strom und hat keine Ladebuchse. Hat deiner eine, ist es ein Solo2 Wireless.' },
    { id: 'solo2-wireless', name: 'Beats Solo2 Wireless', year: 2014, modelNumbers: ['B0534'], colors: [black, white, blue, red, spaceGray, silver, gold, roseGold, c('Active Yellow', '#e6df3f', 'yellow')], traits: { ...on, ...wireless, screws: 'no', word: 'solo' }, tip: TIP_SOLO23 },
    { id: 'solo3-wireless', name: 'Beats Solo3 Wireless', year: 2016, modelNumbers: ['A1796'], colors: [matteBlack, c('Gloss Black', '#1c1d20', 'black'), c('Gloss White', '#f4f4f2', 'white'), c('Satin Silver', '#c9cbcf', 'silver'), c('Satin Gold', '#d2b795', 'gold'), roseGold, c('Ultra Violet', '#8a7fb5', 'purple'), c('Citrus Red', '#e0463f', 'red'), defiant, ...neighborhood, ...pop, c('Club Navy', '#2d3a5a', 'blue'), c('Club Yellow', '#e7c53b', 'yellow')], traits: { ...on, ...wireless, screws: 'no' }, tip: TIP_SOLO23 },
    { id: 'ep', name: 'Beats EP', year: 2016, modelNumbers: ['A1746'], colors: [black, white, red, blue], traits: { ...wired, jack: 'fixed' }, tip: 'Beim EP ist das Kabel fest angebaut, und er lässt sich nicht zusammenklappen. Beides ist bei Kopfhörern von Beats mit Bügel ungewöhnlich.' },
    { id: 'solo-pro', name: 'Beats Solo Pro', year: 2019, modelNumbers: ['A1881'], colors: [c('Black', '#28292c', 'black'), c('Ivory', '#e4dccd', 'white', 'gold'), c('Gray', '#8c8a88', 'gray'), c('Dark Blue', '#2c3f5f', 'blue'), c('Light Blue', '#8fb0cf', 'blue'), red], traits: { ...on, port: 'lightning', jack: 'no', bkey: 'yes', dots: 'no' }, tip: 'Der Solo Pro geht beim Aufklappen an und beim Zusammenklappen aus. Er lädt über Lightning und hat keinen Anschluss für ein Kopfhörerkabel.' },
    { id: 'solo-4', name: 'Beats Solo 4', year: 2024, modelNumbers: ['A3140'], colors: [matteBlack, c('Slate Blue', '#5f748f', 'blue', 'gray'), c('Cloud Pink', '#e4b9bd', 'pink'), c('Metallic Gold', '#cdb18a', 'gold'), c('Metallic Pink', '#d9a0ab', 'pink'), c('Drenched Gray', '#7f8186', 'gray'), c('Warm White', '#ece6da', 'white')], traits: { ...on, port: 'usbc', bkey: 'yes', dots: 'no', word: 'inside' }, tip: 'Innen über der linken Muschel steht „Beats Solo 4“. Der ähnliche Solo3 lädt über Micro-USB.' },

    { id: 'tour', name: 'Beats Tour (2008)', year: 2008, modelNumbers: [], colors: [c('Black / Chrome', '#1f2023', 'black', 'silver'), white], traits: { ...plug, hold: 'none', magnet: 'no', keys: ['no', 'yes'] }, tip: 'Der erste Tour glänzt schwarz mit etwas Chrom und hat ein flaches, rotes Kabel. Meist hat es keine Tasten. Der spätere Tour 2.0 hat einen Flügel aus Silikon.' },
    { id: 'powerbeats', name: 'Powerbeats (2010)', year: 2010, modelNumbers: [], colors: [black, white, red], traits: { ...plug, hold: 'hook' }, tip: 'Der erste Powerbeats hat noch ein Kabel mit Stecker. Auch vom Powerbeats2 gab es eine seltenere Ausführung mit Stecker.' },
    { id: 'urbeats', name: 'Beats urBeats', year: 2012, modelNumbers: [], colors: [black, white, red, c('Blue', '#2b62b5', 'blue'), c('Pink', '#dc5d94', 'pink'), spaceGray, silver, gold, roseGold], traits: { ...plug, hold: 'none', magnet: 'no' }, tip: 'Die urBeats haben ein Gehäuse aus Metall. Beim Nachfolger urBeats3 halten die Ohrhörer magnetisch aneinander.' },
    { id: 'tour-2', name: 'Beats Tour 2.0', year: 2013, modelNumbers: [], colors: [black, white, c('Active Blue', '#2f86d6', 'blue'), c('Shock Yellow', '#e3e23c', 'yellow'), c('Siren Red', '#e0382f', 'red')], traits: { ...plug, hold: ['wing', 'none'], magnet: 'no' }, tip: 'Der weiche Flügel klemmt in der Ohrmuschel. Man kann ihn abnehmen. Der erste Tour hat keinen.' },
    { id: 'powerbeats2-wireless', name: 'Powerbeats2 Wireless', year: 2014, modelNumbers: ['B0516'], colors: [black, white, red, c('Blue', '#4aa3dd', 'blue'), c('Green', '#a6dc6a', 'green'), c('Pink', '#f2637e', 'pink'), c('Active Yellow', '#e3e23c', 'yellow')], traits: { ...cord, plug: 'none', port: 'micro', hold: 'hook' }, tip: TIP_POWER23 },
    { id: 'powerbeats3-wireless', name: 'Powerbeats3 Wireless', year: 2016, modelNumbers: ['A1747'], colors: [black, white, c('Siren Red', '#e0382f', 'red'), c('Shock Yellow', '#e3e23c', 'yellow'), c('Flash Blue', '#2f86d6', 'blue'), ...neighborhood, ...pop, defiant], traits: { ...cord, plug: 'none', port: 'micro', hold: 'hook' }, tip: TIP_POWER23 },
    { id: 'beatsx', name: 'BeatsX', year: 2017, modelNumbers: ['A1763'], colors: [black, white, c('Gray', '#85878b', 'gray'), c('Blue', '#3f6ca8', 'blue'), c('Satin Silver', '#c9cbcf', 'silver'), c('Matte Gold', '#cfb38f', 'gold'), defiant], traits: { ...cord, plug: 'none', port: 'lightning', hold: ['none', 'wing'], blocks: 'yes', magnet: 'yes' }, tip: 'BeatsX und Beats Flex sind fast gleich gebaut. Der BeatsX lädt über Lightning, der Flex über USB-C. Dem BeatsX lagen Flügel aus Silikon bei, die man aufstecken kann.' },
    { id: 'urbeats3', name: 'Beats urBeats3', year: 2017, modelNumbers: ['A1942', 'A1750'], colors: [black, c('Matte Gold', '#cfb38f', 'gold'), c('Satin Silver', '#c9cbcf', 'silver'), c('Gray', '#77797e', 'gray'), c('Blue', '#3a6fb0', 'blue'), c('Yellow', '#e8c93f', 'yellow'), c('Coral', '#ee7f6c', 'orange', 'pink'), defiant], traits: { ...plug, plug: ['flat', 'round'], hold: 'none', magnet: 'yes' }, tip: 'Die urBeats3 gibt es mit flachem Lightning-Stecker und mit rundem Stecker. Die Ohrhörer halten magnetisch aneinander, bei den ersten urBeats nicht.' },
    { id: 'powerbeats-2020', name: 'Powerbeats (2020)', year: 2020, modelNumbers: ['A2015'], colors: [black, white, red], traits: { ...cord, plug: 'none', port: 'lightning', hold: 'hook', keys: 'no' }, tip: 'Er sieht aus wie die Powerbeats Pro, nur mit einem Kabel im Nacken. Tasten am Kabel hat er keine.' },
    { id: 'flex', name: 'Beats Flex', year: 2020, modelNumbers: ['A2295'], colors: [c('Beats Black', '#232326', 'black'), c('Yuzu Yellow', '#e4dc63', 'yellow'), c('Smoke Gray', '#b6b4b0', 'gray'), c('Flame Blue', '#2f5fc0', 'blue'), c('Sky Blue', '#a3c1dc', 'blue')], traits: { ...cord, plug: 'none', port: 'usbc', hold: 'none', blocks: 'yes', magnet: 'yes' }, tip: 'BeatsX und Beats Flex sind fast gleich gebaut. Der Flex lädt über USB-C, der BeatsX über Lightning.' },

    { id: 'powerbeats-pro', name: 'Powerbeats Pro', article: 'ein Paar', year: 2019, modelNumbers: ['A2047', 'A2048'], colors: [black, c('Ivory', '#e8e1d3', 'white', 'gold'), c('Moss', '#5a604b', 'green'), c('Navy', '#2f3c58', 'blue'), c('Spring Yellow', '#ecdf6b', 'yellow'), c('Cloud Pink', '#ecb9bd', 'pink'), c('Lava Red', '#d6392f', 'red'), c('Glacier Blue', '#6fa8d6', 'blue')], traits: { ...buds, port: 'lightning', hold: 'hook', button: 'on', casesize: 'l' }, tip: 'Das Case ist immer schwarz und lädt über Lightning. Beim Powerbeats Pro 2 hat es USB-C und ist ein Drittel kleiner.' },
    { id: 'studio-buds', name: 'Beats Studio Buds', article: 'ein Paar', year: 2021, modelNumbers: ['A2512', 'A2513'], colors: [black, white, c('Beats Red', '#cf2030', 'red'), c('Ocean Blue', '#3a5674', 'blue'), c('Sunset Pink', '#e3a7a6', 'pink'), c('Moon Gray', '#b8b6b1', 'gray')], traits: { ...buds, hold: 'none', casesize: 'm' }, tip: TIP_BUDS },
    { id: 'fit-pro', name: 'Beats Fit Pro', article: 'ein Paar', year: 2021, modelNumbers: ['A2576', 'A2577'], caseNumbers: ['A2578'], colors: [black, white, c('Sage Gray', '#9a9f92', 'gray', 'green'), c('Stone Purple', '#a596b4', 'purple'), c('Tidal Blue', '#2f6fd0', 'blue'), c('Volt Yellow', '#dcee3f', 'yellow'), c('Coral Pink', '#f2857f', 'pink', 'orange'), ...kim], traits: { ...buds, hold: 'wing', button: 'on', casesize: 'm' }, tip: TIP_FIT },
    { id: 'studio-buds-plus', name: 'Beats Studio Buds +', article: 'ein Paar', year: 2023, modelNumbers: ['A2871', 'A2872'], caseNumbers: ['A2870'], colors: [c('Black / Gold', '#242427', 'black', 'gold'), c('Ivory', '#ece5d8', 'white', 'gold'), c('Transparent', '#c9cdd2', 'silver', 'white', 'gray'), c('Cosmic Silver', '#b9bcc2', 'silver', 'gray'), c('Cosmic Pink', '#dda3b4', 'pink')], traits: { ...buds, hold: 'none', button: 'above', casesize: 'm' }, tip: TIP_BUDS },
    { id: 'solo-buds', name: 'Beats Solo Buds', article: 'ein Paar', year: 2024, modelNumbers: ['A3150', 'A3151'], caseNumbers: ['A3152'], colors: [matteBlack, c('Storm Gray', '#7f8287', 'gray'), c('Arctic Purple', '#b3a4d0', 'purple'), c('Transparent Red', '#c9303a', 'red'), c('Ivory', '#ebe4d6', 'white', 'gold'), c('Orange', '#ee7a3a', 'orange')], traits: { ...buds, hold: 'none', button: 'above', casesize: 's' }, tip: 'Das winzige Case hat keinen eigenen Akku. Es lädt die Ohrhörer nur, wenn ein Kabel steckt.' },
    { id: 'powerbeats-pro-2', name: 'Powerbeats Pro 2', article: 'ein Paar', year: 2025, modelNumbers: ['A3157', 'A3158'], caseNumbers: ['A3160'], colors: [c('Jet Black', '#1f2022', 'black'), c('Quick Sand', '#d9cbb8', 'gold', 'white'), c('Hyper Purple', '#8f7ad0', 'purple'), c('Electric Orange', '#ff6a2b', 'orange')], traits: { ...buds, hold: 'hook', button: 'on', casesize: ['m', 'l'] }, tip: 'Innen am Ohrhörer sitzt ein kleiner Sensor für den Puls. Das Case lädt über USB-C, beim ersten Powerbeats Pro über Lightning.' },
    { id: 'powerbeats-fit', name: 'Powerbeats Fit', article: 'ein Paar', year: 2025, modelNumbers: ['A3476', 'A3477'], caseNumbers: ['A3479'], colors: [c('Jet Black', '#1f2022', 'black'), c('Gravel Gray', '#8d8d8b', 'gray'), c('Spark Orange', '#ff6b2e', 'orange'), c('Power Pink', '#f0559a', 'pink')], traits: { ...buds, hold: 'wing', button: 'on', casesize: 'm' }, tip: TIP_FIT },

    { id: 'beatbox', name: 'Beatbox', article: 'eine', year: 2010, modelNumbers: [], colors: [black], traits: { kind: 'speaker', form: 'dock', port: 'mains' }, tip: 'Die erste Beatbox ist fast 60 cm breit und braucht immer eine Steckdose. Die spätere Beatbox Portable hat zwei Griffe.' },
    { id: 'beatbox-portable', name: 'Beatbox Portable', article: 'eine', year: 2012, modelNumbers: [], colors: [black, white, ...rare(red)], traits: { kind: 'speaker', form: 'grips', port: 'cells' }, tip: 'Sie läuft unterwegs mit sechs großen D-Batterien und wiegt fast 4 kg.' },
    { id: 'pill', name: 'Beats Pill (2012)', year: 2012, modelNumbers: [], colors: [black, white, red, ...rare(c('Pink', '#e2468d', 'pink'))], traits: { ...pill, port: 'micro', top: 'no', slide: 'no', strap: 'no' }, tip: TIP_PILL },
    { id: 'pill-2', name: 'Beats Pill 2.0', year: 2013, modelNumbers: ['B0513'], colors: [black, white, red, blue, c('White / Rose Gold', '#f0ebe8', 'white', 'pink'), c('Black / Rose Gold', '#232326', 'black', 'pink')], traits: { ...pill, port: 'micro', top: 'no', slide: 'yes', strap: 'no' }, tip: TIP_PILL },
    { id: 'pill-xl', name: 'Beats Pill XL', year: 2013, modelNumbers: ['B0514'], colors: [black, c('Metallic Sky', '#8fa9bd', 'blue', 'silver'), c('Pink', '#df5a93', 'pink'), c('Titanium', '#77797d', 'gray', 'silver'), white], traits: { kind: 'speaker', form: 'handle', port: 'micro', top: 'no', strap: 'no' }, tip: 'Achtung: Apple hat alle Pill XL im Juni 2015 zurückgerufen, weil der Akku überhitzen und brennen kann. Benutz ihn nicht mehr und lade ihn nicht auf.' },
    { id: 'pill-plus', name: 'Beats Pill+', year: 2015, modelNumbers: ['A1680'], colors: [black, white, red], traits: { ...pill, port: 'lightning', top: 'yes', strap: 'no' }, tip: 'Nur der Pill+ lädt über Lightning. Ältere Pills haben Micro-USB, der von 2024 hat USB-C.' },
    { id: 'pill-2024', name: 'Beats Pill (2024)', year: 2024, modelNumbers: ['A3211'], colors: [matteBlack, c('Statement Red', '#c9202c', 'red'), c('Champagne Gold', '#d8c3a5', 'gold'), c('Navy Blue', '#2c3957', 'blue'), c('Blush Pink', '#e8bcc0', 'pink'), ...rare(c('Light Gray', '#cfcdc9', 'gray', 'white'), c('Dark Gray', '#55565a', 'gray'))], traits: { ...pill, port: 'usbc', top: 'yes', strap: 'yes' }, tip: 'Der Pill von 2024 hat USB-C und eine Schlaufe zum Abnehmen. Der ähnliche Pill+ lädt über Lightning.' },
  ],
}
