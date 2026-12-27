import type { Catalog, ColorFamily, Device, DeviceColor } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
const rare = (color: DeviceColor): DeviceColor => ({ ...color, rare: true })

const black = c('Black', '#232427', 'black')
const silver = c('Silver', '#cdced1', 'silver')
const graphite = c('Graphite', '#3b3c40', 'black', 'gray')
const pinkGold = c('Pink Gold', '#dfb9aa', 'pink', 'gold')
const cream = c('Cream', '#e4dccb', 'gold', 'white')

type Traits = Device['traits']

// Merkmale, die sich ganze Baureihen teilen
const tizen: Traits = { buttons: '2', store: 'no', temp: 'no' }
const gear: Traits = { ...tizen, bezel: 'rotate' }
const wear: Traits = { buttons: '2', store: 'yes', speaker: 'yes' }
const slim: Traits = { ...wear, bezel: 'none', shape: 'round', keys: 'flat', strap: '20', depth: 'thin' }
const watch4: Traits = { ...slim, border: 'wide', temp: 'no' }
const watch5: Traits = { ...slim, border: 'wide', temp: 'yes' }
const watch6: Traits = { ...slim, border: 'thin', temp: 'yes' }
const cushion: Traits = { ...wear, shape: 'cushion', strap: 'own', temp: 'yes' }
const watch8: Traits = { ...cushion, bezel: 'none', keys: 'flat', border: 'thin', depth: 'thin' }
const classic: Traits = { ...wear, bezel: 'rotate', shape: 'round', keys: 'flat', strap: '20', depth: 'mid' }

const TIP_ACTIVE = 'Die erste Watch Active gibt es nur mit 40 mm und ohne Lautsprecher. Bei der Active2 ist das Displaybild etwas größer, und der Sensor hinten hat acht Felder statt vier.'
const TIP_FE = 'Watch4 (40 mm) und Watch FE haben dasselbe Gehäuse. Pink Gold ist bei der FE blasser. Sicher ist nur die Modellnummer: SM-R861 oder SM-R866 ist die FE.'
const TIP_4_5 = 'Watch4 und Watch5 sehen fast gleich aus. Nur die Watch5 kann nachts die Hauttemperatur messen. Die Modellnummer steht hinten auf der Uhr.'
const TIP_6_7 = 'Watch6 und Watch7 sind von außen kaum zu unterscheiden. Grün und Creme gibt es nur bei der Watch7, Graphit und Gold nur bei der Watch6. Bei Silber hilft die Modellnummer hinten auf der Uhr.'
const TIP_8_9 = 'Watch8 und Watch9 haben dasselbe Gehäuse. In 40 mm gibt es Silber nur bei der Watch8 und Creme nur bei der Watch9. Sonst hilft nur die Modellnummer.'
const TIP_S2 = 'Bei der Gear S2 ist der Drehring glatt und das Armband geht nahtlos in das Gehäuse über. Die Gear S2 classic hat einen geriffelten Drehring und Bügel für ein normales Uhrenarmband.'
const TIP_S3 = 'Die Gear S3 classic hat runde Metallknöpfe und einen glatten Drehring. Bei der frontier sind die Tasten breit und griffig, und auf dem Ring stehen Zahlen.'
const TIP_46 = 'Die Galaxy Watch (46 mm) und die Gear S3 frontier sind fast gleich gebaut. Die Galaxy Watch ist silbern mit schwarzem Drehring, die frontier ist ganz schwarz.'
const TIP_CLASSIC = 'Bei der Watch6 Classic ist der Drehring schmaler und das Displaybild größer als bei der Watch4 Classic.'
const TIP_ULTRA = 'Die Watch Ultra2 ist mit 10,7 mm merklich flacher als die erste Watch Ultra (12,1 mm), und der Rand um das Bild ist schmaler. Weiß und Blau gibt es nur bei der ersten.'

export const galaxyWatchCatalog: Catalog = {
  id: 'galaxywatch',
  label: 'Galaxy Watch',
  hint: 'Auch Gear S2, S3 und Sport',
  plural: 'Galaxy Watches',
  article: 'eine',
  colorHelp: 'Es zählt das Gehäuse, nicht das Armband und nicht der Ring um das Display.',
  numberHelp: 'Sie steht hinten auf der Uhr in kleiner Schrift, oder in den Einstellungen unter „Info zur Uhr“. Sie beginnt mit „SM-R“ oder „SM-L“.',
  questions: [
    {
      id: 'bezel',
      text: 'Gibt es um das Display einen Ring, den man drehen kann?',
      topic: 'Ring',
      label: 'Ring um das Display',
      help: 'Probier es einfach: Ein Drehring klickt beim Drehen.',
      ease: 1,
      error: 0.03,
      options: [
        { value: 'rotate', label: 'Ja, er dreht sich' },
        { value: 'ring', label: 'Nein, er sitzt fest', hint: 'Ein erhöhter Rand aus Metall' },
        { value: 'none', label: 'Es gibt keinen Ring', hint: 'Das Glas reicht bis zum Rand' },
      ],
    },
    {
      id: 'shape',
      text: 'Welche Form hat das Gehäuse unter dem runden Display?',
      topic: 'Form',
      ease: 0.95,
      options: [
        { value: 'round', label: 'Rund', hint: 'Wie eine klassische Uhr' },
        { value: 'cushion', label: 'Fast eckig', hint: 'Ein abgerundetes Quadrat, wie ein Kissen' },
      ],
    },
    {
      id: 'buttons',
      text: 'Wie viele Tasten sind an der Seite?',
      topic: 'Tasten',
      ease: 1,
      options: [
        { value: '2', label: 'Zwei' },
        { value: '3', label: 'Drei', hint: 'Mit einer Schnelltaste in der Mitte' },
      ],
    },
    {
      id: 'keys',
      text: 'Wie sehen die Tasten aus?',
      topic: 'Tastenform',
      ease: 0.9,
      options: [
        { value: 'flat', label: 'Schmal und flach', hint: 'Sie stehen kaum hervor' },
        { value: 'wide', label: 'Breit und griffig', hint: 'Dunkel, mit rauer Oberfläche' },
        { value: 'round', label: 'Runde Metallknöpfe', hint: 'Sie stehen deutlich hervor' },
      ],
    },
    {
      id: 'size',
      text: 'Wie breit ist das Gehäuse?',
      topic: 'Größe',
      help: 'Miss quer über das Display, ohne die Tasten. Auf der Rückseite steht die Größe oft in Millimetern.',
      ease: 0.85,
      ordered: true,
      error: 0.08,
      options: [
        { value: 's', label: '40 bis 42 mm', hint: 'Die kleinere Größe' },
        { value: 'm', label: '43 bis 44 mm' },
        { value: 'l', label: '45 mm oder mehr' },
      ],
    },
    {
      id: 'strap',
      text: 'Wie breit ist das Armband direkt am Gehäuse?',
      topic: 'Armband',
      help: 'Es geht nur um die Stelle, an der das Band eingehängt ist.',
      ease: 0.7,
      error: 0.06,
      options: [
        { value: '20', label: '20 mm' },
        { value: '22', label: '22 mm' },
        { value: 'own', label: 'Eigener Anschluss', hint: 'Das Band klickt in Aussparungen am Gehäuse' },
      ],
    },
    {
      id: 'border',
      text: 'Wie breit ist der schwarze Rand um das Displaybild?',
      topic: 'Displayrand',
      help: 'Am besten bei einem hellen Zifferblatt.',
      ease: 0.65,
      error: 0.1,
      options: [
        { value: 'wide', label: 'Breit', hint: 'Gut 4 mm rundum' },
        { value: 'thin', label: 'Schmal', hint: 'Höchstens 3 mm rundum' },
      ],
    },
    {
      id: 'marks',
      text: 'Stehen auf dem Drehring Zahlen?',
      topic: 'Zahlen auf dem Ring',
      ease: 0.95,
      options: [
        { value: 'yes', label: 'Ja', hint: 'Minuten wie bei einer Taucheruhr' },
        { value: 'no', label: 'Nein' },
      ],
    },
    {
      id: 'sensor',
      text: 'Wie viele kleine Felder liegen hinten um das Licht vom Pulsmesser?',
      topic: 'Sensor hinten',
      help: 'Dreh die Uhr um und starte eine Pulsmessung. Das grüne Licht zeigt dir, wo der Sensor sitzt.',
      ease: 0.6,
      error: 0.12,
      options: [
        { value: '1', label: 'Eins', hint: 'Daneben leuchten zwei grüne Punkte' },
        { value: '4', label: 'Vier' },
        { value: '8', label: 'Acht' },
      ],
    },
    {
      id: 'store',
      text: 'Gibt es auf der Uhr den Google Play Store?',
      topic: 'Play Store',
      help: 'Schau in der Liste mit allen Apps auf der Uhr.',
      ease: 0.75,
      options: [
        { value: 'yes', label: 'Ja' },
        { value: 'no', label: 'Nein', hint: 'Nur den Galaxy Store' },
      ],
    },
    {
      id: 'speaker',
      text: 'Kann die Uhr Töne abspielen?',
      topic: 'Lautsprecher',
      help: 'Zum Beispiel einen Wecker. Am Rand sind dann kleine Löcher.',
      ease: 0.6,
      options: [
        { value: 'yes', label: 'Ja' },
        { value: 'no', label: 'Nein, sie vibriert nur' },
      ],
    },
    {
      id: 'depth',
      text: 'Wie dick ist die Uhr?',
      topic: 'Dicke',
      help: 'Miss ohne die Wölbung auf der Rückseite. Zum Vergleich: Fünf 2-Euro-Münzen übereinander sind 11 mm hoch.',
      ease: 0.55,
      ordered: true,
      error: 0.1,
      options: [
        { value: 'thin', label: 'Unter 1 cm' },
        { value: 'mid', label: '10,5 bis 11,5 mm' },
        { value: 'thick', label: '12 mm oder mehr' },
      ],
    },
    {
      id: 'screen',
      text: 'Wie groß ist das runde Displaybild?',
      topic: 'Displaygröße',
      help: 'Miss die leuchtende Fläche bei einem hellen Zifferblatt.',
      ease: 0.5,
      ordered: true,
      error: 0.12,
      options: [
        { value: '28', label: '28 mm' },
        { value: '30', label: '30 mm' },
        { value: '33', label: '33 mm' },
        { value: '35', label: '35 mm' },
        { value: '37', label: '37 mm' },
        { value: '39', label: '39 mm' },
      ],
    },
    {
      id: 'temp',
      text: 'Kann die Uhr nachts die Hauttemperatur messen?',
      topic: 'Hauttemperatur',
      help: 'Schau in Samsung Health unter Schlaf, ob es dort die Hauttemperatur gibt.',
      ease: 0.35,
      error: 0.1,
      options: [
        { value: 'yes', label: 'Ja' },
        { value: 'no', label: 'Nein' },
      ],
    },
  ],
  devices: [
    { id: 'gear-s2', name: 'Samsung Gear S2', year: 2015, modelNumbers: ['SM-R720', 'SM-R730'], colors: [c('Dark Gray', '#46474b', 'gray', 'black'), silver], traits: { ...gear, shape: 'round', size: 's', screen: '30', depth: 'mid', marks: 'no', strap: 'own' }, tip: TIP_S2 },
    { id: 'gear-s2-classic', name: 'Samsung Gear S2 classic', year: 2015, modelNumbers: ['SM-R732', 'SM-R735'], colors: [black, rare(c('Rose Gold', '#dcb08e', 'gold', 'pink')), rare(c('Platinum', '#d3d4d6', 'silver'))], traits: { ...gear, shape: 'round', size: 's', strap: '20', screen: '30', depth: 'mid' }, tip: TIP_S2 },
    { id: 'gear-s3-frontier', name: 'Samsung Gear S3 frontier', year: 2016, modelNumbers: ['SM-R760', 'SM-R765'], colors: [black], traits: { ...gear, shape: 'round', keys: 'wide', marks: 'yes', sensor: '1', speaker: 'yes', size: 'l', strap: '22', screen: '33', depth: 'thick' }, tip: TIP_S3 },
    { id: 'gear-s3-classic', name: 'Samsung Gear S3 classic', year: 2016, modelNumbers: ['SM-R770', 'SM-R775'], colors: [silver], traits: { ...gear, shape: 'round', keys: 'round', marks: 'no', sensor: '1', speaker: 'yes', size: 'l', strap: '22', screen: '33', depth: 'thick' }, tip: TIP_S3 },
    { id: 'gear-sport', name: 'Samsung Gear Sport', year: 2017, modelNumbers: ['SM-R600'], colors: [black, c('Blue', '#2e3b52', 'blue', 'black')], traits: { ...gear, shape: 'cushion', keys: 'wide', marks: 'no', sensor: '1', size: 'm', strap: '20', screen: '30', depth: 'mid' }, tip: 'Das Gehäuse der Gear Sport ist fast eckig, und auf dem Drehring stehen keine Zahlen. Gear S2 und S3 sind rund.' },

    { id: 'watch-42', name: 'Galaxy Watch (42 mm)', year: 2018, modelNumbers: ['SM-R810', 'SM-R815'], colors: [c('Midnight Black', '#232427', 'black'), c('Rose Gold', '#dfb39a', 'pink', 'gold')], traits: { ...gear, shape: 'round', keys: 'wide', marks: 'yes', sensor: '4', speaker: 'yes', size: 's', strap: '20', screen: '30', depth: 'thick' } },
    { id: 'watch-46', name: 'Galaxy Watch (46 mm)', year: 2018, modelNumbers: ['SM-R800', 'SM-R805'], colors: [silver], traits: { ...gear, shape: 'round', keys: 'wide', marks: 'yes', sensor: '4', speaker: 'yes', size: 'l', strap: '22', screen: '33', depth: 'thick' }, tip: TIP_46 },
    { id: 'watch-active', name: 'Galaxy Watch Active', year: 2019, modelNumbers: ['SM-R500'], colors: [black, silver, c('Rose Gold', '#dcb29b', 'pink', 'gold'), c('Sea Green', '#3f6266', 'green', 'blue')], traits: { ...tizen, bezel: 'none', shape: 'round', keys: 'flat', sensor: '4', speaker: 'no', size: 's', strap: '20', screen: '28', depth: 'mid', border: 'wide' }, tip: TIP_ACTIVE },
    ...([['40', 'SM-R830', 'SM-R835', 's', '30'], ['44', 'SM-R820', 'SM-R825', 'm', '35']] as const).map(([mm, wifi, lte, size, screen]): Device => ({
      id: `watch-active2-${mm}`,
      name: `Galaxy Watch Active2 (${mm} mm)`,
      year: 2019,
      modelNumbers: [wifi, lte],
      colors: [c('Aqua Black', '#26282b', 'black'), c('Cloud Silver', '#cfd0d3', 'silver'), c('Pink Gold', '#dfb39f', 'pink', 'gold'), rare(c('Black (Edelstahl)', '#1b1c1e', 'black')), rare(c('Silver (Edelstahl)', '#d8d9db', 'silver')), rare(c('Gold (Edelstahl)', '#dcbf95', 'gold'))],
      traits: { ...tizen, bezel: 'none', shape: 'round', keys: 'flat', sensor: '8', speaker: 'yes', size, strap: '20', screen, depth: 'mid', border: 'wide' },
      tip: TIP_ACTIVE,
    })),
    { id: 'watch3-41', name: 'Galaxy Watch3 (41 mm)', year: 2020, modelNumbers: ['SM-R850', 'SM-R855'], colors: [c('Mystic Silver', '#cfd0d2', 'silver'), c('Mystic Bronze', '#c99a7d', 'pink', 'gold', 'orange')], traits: { ...tizen, bezel: 'rotate', shape: 'round', keys: 'round', marks: 'no', sensor: '8', speaker: 'yes', size: 's', strap: '20', screen: '30', depth: 'mid' } },
    { id: 'watch3-45', name: 'Galaxy Watch3 (45 mm)', year: 2020, modelNumbers: ['SM-R840', 'SM-R845'], colors: [c('Mystic Silver', '#cfd0d2', 'silver'), c('Mystic Black', '#242528', 'black'), rare(c('Titanium', '#47484c', 'gray', 'black'))], traits: { ...tizen, bezel: 'rotate', shape: 'round', keys: 'round', sensor: '8', speaker: 'yes', size: 'l', strap: '22', screen: '35', depth: 'mid' } },

    { id: 'watch4-40', name: 'Galaxy Watch4 (40 mm)', year: 2021, modelNumbers: ['SM-R860', 'SM-R865'], colors: [black, silver, pinkGold], traits: { ...watch4, size: 's', screen: '30' }, tip: TIP_FE },
    { id: 'watch4-44', name: 'Galaxy Watch4 (44 mm)', year: 2021, modelNumbers: ['SM-R870', 'SM-R875'], colors: [black, silver, c('Green', '#3d4d4b', 'green', 'gray', 'black')], traits: { ...watch4, size: 'm', screen: '35' }, tip: TIP_4_5 },
    { id: 'watch4-classic-42', name: 'Galaxy Watch4 Classic (42 mm)', year: 2021, modelNumbers: ['SM-R880', 'SM-R885'], colors: [black, silver], traits: { ...classic, size: 's', screen: '30', temp: 'no' }, tip: TIP_CLASSIC },
    { id: 'watch4-classic-46', name: 'Galaxy Watch4 Classic (46 mm)', year: 2021, modelNumbers: ['SM-R890', 'SM-R895'], colors: [black, silver], traits: { ...classic, size: 'l', screen: '35', temp: 'no' }, tip: TIP_CLASSIC },
    { id: 'watch5-40', name: 'Galaxy Watch5 (40 mm)', year: 2022, modelNumbers: ['SM-R900', 'SM-R905'], colors: [graphite, silver, pinkGold], traits: { ...watch5, size: 's', screen: '30' }, tip: TIP_4_5 },
    { id: 'watch5-44', name: 'Galaxy Watch5 (44 mm)', year: 2022, modelNumbers: ['SM-R910', 'SM-R915'], colors: [graphite, silver, c('Sapphire', '#4b5a75', 'blue', 'gray')], traits: { ...watch5, size: 'm', screen: '35' }, tip: TIP_4_5 },
    { id: 'watch5-pro', name: 'Galaxy Watch5 Pro', year: 2022, modelNumbers: ['SM-R920', 'SM-R925'], colors: [c('Black Titanium', '#2b2c2f', 'black'), c('Gray Titanium', '#97979a', 'gray', 'silver')], traits: { ...wear, bezel: 'ring', shape: 'round', keys: 'flat', size: 'l', strap: '20', screen: '35', depth: 'mid', temp: 'yes' } },
    { id: 'watch6-40', name: 'Galaxy Watch6 (40 mm)', year: 2023, modelNumbers: ['SM-R930', 'SM-R935'], colors: [graphite, c('Gold', '#e2cfb5', 'gold')], traits: { ...watch6, size: 's', screen: '33' }, tip: TIP_6_7 },
    { id: 'watch6-44', name: 'Galaxy Watch6 (44 mm)', year: 2023, modelNumbers: ['SM-R940', 'SM-R945'], colors: [graphite, silver], traits: { ...watch6, size: 'm', screen: '37' }, tip: TIP_6_7 },
    { id: 'watch6-classic-43', name: 'Galaxy Watch6 Classic (43 mm)', year: 2023, modelNumbers: ['SM-R950', 'SM-R955'], colors: [black, silver], traits: { ...classic, size: ['m', 's'], screen: '33', temp: 'yes' }, tip: TIP_CLASSIC },
    { id: 'watch6-classic-47', name: 'Galaxy Watch6 Classic (47 mm)', year: 2023, modelNumbers: ['SM-R960', 'SM-R965'], colors: [black, silver], traits: { ...classic, size: 'l', screen: '37', temp: 'yes' }, tip: TIP_CLASSIC },
    { id: 'watch-fe', name: 'Galaxy Watch FE', year: 2024, modelNumbers: ['SM-R861', 'SM-R866'], colors: [black, silver, c('Pink Gold', '#c6aba1', 'pink', 'gold')], traits: { ...watch4, size: 's', screen: '30' }, tip: TIP_FE },
    { id: 'watch7-40', name: 'Galaxy Watch7 (40 mm)', year: 2024, modelNumbers: ['SM-L300', 'SM-L305'], colors: [c('Green', '#5f6152', 'green', 'gray'), cream], traits: { ...watch6, size: 's', screen: '33' }, tip: TIP_6_7 },
    { id: 'watch7-44', name: 'Galaxy Watch7 (44 mm)', year: 2024, modelNumbers: ['SM-L310', 'SM-L315'], colors: [c('Green', '#5f6152', 'green', 'gray'), silver], traits: { ...watch6, size: 'm', screen: '37' }, tip: TIP_6_7 },
    { id: 'watch-ultra', name: 'Galaxy Watch Ultra', year: 2024, modelNumbers: ['SM-L705', 'SM-L705F', 'SM-L705N', 'SM-L705U'], colors: [c('Titanium Gray', '#737477', 'gray'), c('Titanium White', '#e6e3dc', 'white', 'silver'), c('Titanium Silver', '#c2c2c4', 'silver', 'gray'), c('Titanium Blue', '#304561', 'blue')], traits: { ...cushion, bezel: 'ring', buttons: '3', size: 'l', depth: 'thick', border: 'wide', screen: '37' }, tip: TIP_ULTRA },
    { id: 'watch8-40', name: 'Galaxy Watch8 (40 mm)', year: 2025, modelNumbers: ['SM-L320', 'SM-L325'], colors: [c('Graphite', '#5b6166', 'gray', 'black'), silver], traits: { ...watch8, size: 's' }, tip: TIP_8_9 },
    { id: 'watch8-44', name: 'Galaxy Watch8 (44 mm)', year: 2025, modelNumbers: ['SM-L330', 'SM-L335'], colors: [c('Graphite', '#5b6166', 'gray', 'black'), silver], traits: { ...watch8, size: 'm' }, tip: TIP_8_9 },
    { id: 'watch8-classic', name: 'Galaxy Watch8 Classic', year: 2025, modelNumbers: ['SM-L500', 'SM-L505', 'SM-L505U'], colors: [black, c('White', '#dcddde', 'silver', 'white')], traits: { ...cushion, bezel: 'rotate', buttons: '3', size: 'l', depth: 'mid' } },
    { id: 'watch9-40', name: 'Galaxy Watch9 (40 mm)', year: 2026, modelNumbers: ['SM-L340', 'SM-L345'], colors: [graphite, cream], traits: { ...watch8, size: 's' }, tip: TIP_8_9 },
    { id: 'watch9-44', name: 'Galaxy Watch9 (44 mm)', year: 2026, modelNumbers: ['SM-L350', 'SM-L355'], colors: [graphite, silver], traits: { ...watch8, size: 'm' }, tip: TIP_8_9 },
    { id: 'watch-ultra2', name: 'Galaxy Watch Ultra2', year: 2026, modelNumbers: ['SM-L715'], colors: [c('Titanium Silver', '#c2c2c4', 'silver', 'gray'), c('Titanium Gray', '#5c5d61', 'gray', 'black')], traits: { ...cushion, bezel: 'ring', buttons: '3', size: 'l', depth: 'mid', border: 'thin', screen: '39' }, tip: TIP_ULTRA },
  ],
}
