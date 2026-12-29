import type { Catalog, Device, DeviceColor } from './types'
import { c } from './huawei-kit'

type Traits = Device['traits']

const make = (id: string, name: string, year: number, modelNumbers: string[], colors: DeviceColor[], traits: Traits, tip?: string): Device => ({ id, name: `Huawei ${name}`, year, modelNumbers, colors, traits, ...((traits.kind === 'buds' || traits.kind === 'clip') && { article: 'ein Paar' }), ...(tip && { tip }) })

// Bei Uhren zählt die Farbe vom Gehäuse, Armbänder lassen sich tauschen.
const black = c('Black', '#26272b', 'black')
const steel = c('Stainless Steel', '#c9ccd2', 'silver')
const gold = c('Gold', '#dcb98a', 'gold')
const titanium = c('Titanium', '#9a9a98', 'gray', 'silver')
const ceramic = c('White Ceramic', '#f1f0ee', 'white')
const white = c('Ceramic White', '#f3f2ef', 'white')
const carbon = c('Carbon Black', '#1f2023', 'black')
const frost = c('Silver Frost', '#c3c7ce', 'silver')
const isle = c('Isle Blue', '#a9c3dc', 'blue')

const round: Traits = { kind: 'round' }
const crown: Traits = { ...round, keys: 'crown', material: 'steel', tap: 'no' }
const square: Traits = { kind: 'square' }
const pods: Traits = { kind: 'buds' }
const pro: Traits = { ...pods, tips: 'yes', stalk: 'flat', case: 'oval' }
const basic: Traits = { ...pods, tips: 'yes', stalk: 'slim', case: 'oval', cover: 'plain' }

const TIP_GT = 'Watch GT 5 und Watch GT 6 sind von außen kaum zu unterscheiden. Sicher ist der Name in den Einstellungen der Uhr unter „Info“ oder in der App Huawei Health.'
const TIP_GT4 = 'Die Watch GT 4 mit 46 mm hat ein achteckiges Gehäuse. Daran erkennst du sie am schnellsten.'
const TIP_GT2 = 'Die Watch GT 2 mit 46 mm hat am Rand eine eingravierte Skala. Bei der Watch GT 2e fehlt sie, und das Armband geht dort glatt ins Gehäuse über.'
const TIP_I = 'FreeBuds 4i, 5i und 6i sehen sich sehr ähnlich. Rot gibt es nur bei den 4i, Hellblau nur bei den 5i, Lila nur bei den 6i. Sicher ist der Name in den Bluetooth-Einstellungen vom Handy.'
const TIP_PRO = 'Die FreeBuds Pro sehen in jeder Generation fast gleich aus. Sicher ist der Name in den Bluetooth-Einstellungen vom Handy.'
const TIP_CLIP = 'Bei den FreeClip 2 fühlt sich der Bügel wie Jeansstoff an. Bei den ersten FreeClip ist er glatt.'
const TIP_FIT = 'Die Watch Fit 4 Pro gibt es in Schwarz, Blau und Grün, die Watch Fit 5 Pro in Orange, Weiß und Schwarz.'

const devices: Device[] = [
  make('watch', 'Watch', 2015, [], [steel, black, c('Rose Gold', '#d9a98c', 'gold', 'pink')], { ...round, keys: 'one', size: 's', material: 'steel' }),
  make('watch-2', 'Watch 2', 2017, ['LEO-B09', 'LEO-BX9'], [c('Carbon Black', '#1f2023', 'black'), c('Concrete Grey', '#8d8f92', 'gray'), c('Dynamic Orange', '#e8662a', 'orange')], { ...round, keys: 'flat', size: 'm' }),
  make('watch-gt', 'Watch GT', 2018, ['FTN-B19'], [black, steel], { ...round, keys: ['both', 'flat'], size: ['s', 'm'], material: 'steel' }),
  make('watch-gt-2-46', 'Watch GT 2 (46 mm)', 2019, ['LTN-B19'], [c('Matte Black', '#232427', 'black'), c('Titanium Grey', '#8f9195', 'gray')], { ...round, keys: 'both', size: 'm', scale: 'yes', material: 'steel' }, TIP_GT2),
  make('watch-gt-2-42', 'Watch GT 2 (42 mm)', 2019, ['DAN-B19'], [c('Night Black', '#1f2023', 'black'), c('Refined Gold', '#dcb98a', 'gold')], { ...round, keys: ['both', 'flat'], size: 's', scale: 'no', material: 'steel' }),
  make('watch-gt-2e', 'Watch GT 2e', 2020, ['HCT-B19'], [c('Graphite Black', '#232427', 'black'), c('Lava Red', '#c8202f', 'red'), c('Mint Green', '#a9d6c2', 'green'), c('Icy White', '#eceef0', 'white', 'silver')], { ...round, keys: 'flat', size: 'm', material: 'steel' }, TIP_GT2),
  make('watch-gt-2-pro', 'Watch GT 2 Pro', 2020, ['VID-B19'], [c('Night Black', '#1f2023', 'black'), c('Nebula Gray', '#8f8d8a', 'gray')], { ...round, keys: ['both', 'flat'], size: 'm', material: 'titanium' }),
  make('watch-3', 'Watch 3', 2021, [], [black, steel], { ...crown, size: 'm' }),
  make('watch-3-pro', 'Watch 3 Pro', 2021, [], [titanium], { ...crown, size: 'l', material: 'titanium' }),
  make('watch-gt-3-46', 'Watch GT 3 (46 mm)', 2021, [], [black, steel], { ...crown, size: 'm', shape: 'round' }),
  make('watch-gt-3-42', 'Watch GT 3 (42 mm)', 2021, [], [black, gold], { ...crown, size: 's', shape: 'round' }),
  make('watch-gt-3-pro-titanium', 'Watch GT 3 Pro (Titan)', 2022, [], [titanium], { ...crown, size: 'm', material: 'titanium', shape: 'round' }, 'Die Uhr aus Titan ist 46,6 mm breit, die aus Keramik nur 42,9 mm.'),
  make('watch-gt-3-pro-ceramic', 'Watch GT 3 Pro (Keramik)', 2022, [], [ceramic], { ...crown, size: 's', material: 'ceramic', shape: 'round' }, 'Die Watch GT 3 Pro aus Keramik ist 42,9 mm breit, die Watch GT 5 Pro aus Keramik 42,5 mm. Sicher ist der Name in den Einstellungen der Uhr.'),
  make('watch-4', 'Watch 4', 2023, [], [black], { ...crown, size: 'm' }),
  make('watch-4-pro', 'Watch 4 Pro', 2023, [], [titanium], { ...crown, size: 'l', material: 'titanium' }),
  make('watch-ultimate', 'Watch Ultimate', 2023, [], [c('Expedition Black', '#1f2023', 'black'), c('Voyage Blue', '#27457e', 'blue'), c('Green', '#2f6b4f', 'green')], { ...round, keys: 'three', size: 'l' }),
  make('watch-gt-4-46', 'Watch GT 4 (46 mm)', 2023, ['PNX-B19'], [black, steel], { ...crown, size: 'm', shape: 'octagon' }, TIP_GT4),
  make('watch-gt-4-41', 'Watch GT 4 (41 mm)', 2023, ['ARA-B19'], [steel, gold], { ...crown, size: 's', shape: 'round' }),
  make('watch-gt-5-46', 'Watch GT 5 (46 mm)', 2024, [], [black, steel], { ...crown, size: 'm' }, TIP_GT),
  make('watch-gt-5-41', 'Watch GT 5 (41 mm)', 2024, [], [gold, steel, black], { ...crown, size: 's' }, TIP_GT),
  make('watch-gt-5-pro-46', 'Watch GT 5 Pro (46 mm)', 2024, [], [titanium, c('Black', '#26272b', 'black')], { ...crown, size: 'm', material: 'titanium' }),
  make('watch-gt-5-pro-42', 'Watch GT 5 Pro (42 mm)', 2024, [], [ceramic], { ...crown, size: 's', material: 'ceramic' }, 'Die Watch GT 5 Pro aus Keramik ist 42,5 mm breit, die Watch GT 3 Pro aus Keramik 42,9 mm. Sicher ist der Name in den Einstellungen der Uhr.'),
  make('watch-5', 'Watch 5', 2025, [], [c('Black', '#26272b', 'black'), c('Silver', '#c9ccd2', 'silver'), c('Brown', '#8a6f5a', 'gray', 'gold'), c('Purple', '#7f78a0', 'purple'), c('Sand Gold', '#d9c09a', 'gold'), c('Beige', '#dccfb8', 'gold', 'white'), c('White', '#eeeeec', 'white'), c('Green', '#7f9a86', 'green')], { ...round, keys: 'crown', size: ['s', 'm'], material: ['steel', 'titanium'], tap: 'yes' }),
  make('watch-gt-6-46', 'Watch GT 6 (46 mm)', 2025, [], [black, steel], { ...crown, size: 'm' }, TIP_GT),
  make('watch-gt-6-41', 'Watch GT 6 (41 mm)', 2025, [], [gold, steel, black], { ...crown, size: 's' }, TIP_GT),
  make('watch-gt-6-pro', 'Watch GT 6 Pro', 2025, [], [titanium, c('Black', '#26272b', 'black'), c('Brown', '#8a6f5a', 'gray', 'gold')], { ...crown, size: 'm', material: 'titanium' }),

  make('watch-fit', 'Watch Fit', 2020, [], [c('Graphite Black', '#26272b', 'black'), c('Sakura Pink', '#e9b9b9', 'pink'), c('Mint Green', '#a9d6c2', 'green')], { ...square, keys: 'one', width: '30' }, 'Die Watch Fit ist 3 cm breit, die Watch Fit 2 schon 3,4 cm.'),
  make('watch-fit-2', 'Watch Fit 2', 2022, [], [c('Midnight Black', '#26272b', 'black'), isle, c('Sakura Pink', '#e9b9b9', 'pink'), c('Moon White', '#eeece8', 'white'), c('Nebula Gray', '#8f8d8a', 'gray'), c('Premium Gold', '#d9b98c', 'gold'), c('Silver Frost', '#c9ccd2', 'silver')], { ...square, keys: 'one', width: '33' }, 'Die Watch Fit ist 3 cm breit, die Watch Fit 2 schon 3,4 cm.'),
  make('watch-fit-3', 'Watch Fit 3', 2024, [], [black, c('White', '#eeeeec', 'white', 'silver'), c('Grey', '#8d8f94', 'gray'), c('Green', '#8fb89a', 'green'), c('Pink', '#eec0c0', 'pink', 'gold')], { ...square, keys: 'crown', width: '36' }),
  make('watch-fit-4', 'Watch Fit 4', 2025, [], [black, c('White', '#eeeeec', 'white', 'silver'), c('Grey', '#8d8f94', 'gray'), c('Purple', '#b3a3cf', 'purple')], { ...square, keys: 'crown', width: '38' }),
  make('watch-fit-4-pro', 'Watch Fit 4 Pro', 2025, [], [black, c('Blue', '#3f5f94', 'blue'), c('Green', '#4f7a5c', 'green')], { ...square, keys: 'crown', width: '40' }, TIP_FIT),
  make('watch-fit-5-pro', 'Watch Fit 5 Pro', 2026, [], [c('Danxia Orange', '#e2783a', 'orange'), c('Glacier White', '#eeeeec', 'white', 'silver'), c('Yardang Black', '#26272b', 'black')], { ...square, keys: 'crown', width: '40' }, TIP_FIT),

  make('freebuds-3', 'FreeBuds 3', 2019, [], [carbon, white], { ...pods, tips: 'no', stalk: 'slim', case: 'round', cover: 'plain' }, 'FreeBuds 3 und FreeBuds 4 stecken beide in einem runden Case und haben keinen Silikonaufsatz. Schwarz gibt es nur bei den FreeBuds 3, Silber nur bei den FreeBuds 4.'),
  make('freebuds-3i', 'FreeBuds 3i', 2020, [], [white, carbon], { ...pods, tips: 'yes', stalk: 'slim', cover: 'plain' }),
  make('freebuds-pro', 'FreeBuds Pro', 2020, [], [frost, white, carbon], pro, TIP_PRO),
  make('freebuds-4i', 'FreeBuds 4i', 2021, [], [white, carbon, c('Red', '#c8202f', 'red'), frost], basic, TIP_I),
  make('freebuds-4', 'FreeBuds 4', 2021, [], [white, frost], { ...pods, tips: 'no', stalk: 'slim', case: 'round', cover: 'plain' }, 'FreeBuds 3 und FreeBuds 4 stecken beide in einem runden Case und haben keinen Silikonaufsatz. Schwarz gibt es nur bei den FreeBuds 3, Silber nur bei den FreeBuds 4.'),
  make('freebuds-pro-2', 'FreeBuds Pro 2', 2022, [], [c('Silver Blue', '#8ea6c4', 'blue', 'silver'), frost, white], pro, TIP_PRO),
  make('freebuds-5i', 'FreeBuds 5i', 2023, [], [isle, c('Nebula Black', '#26272b', 'black'), white], basic, TIP_I),
  make('freebuds-5', 'FreeBuds 5', 2023, [], [white, frost, c('Coral Orange', '#ee8a5f', 'orange')], { ...pods, tips: 'no', stalk: 'curved' }, 'FreeBuds 5 und FreeBuds 6 haben beide einen gebogenen Stiel. Silber und Orange gibt es nur bei den FreeBuds 5, Schwarz und Lila nur bei den FreeBuds 6.'),
  make('freebuds-se-2', 'FreeBuds SE 2', 2023, [], [isle, white, c('Graphite Black', '#2b2c30', 'black'), c('Taro Purple', '#b7a6cf', 'purple')], { ...pods, tips: 'no', case: 'square', cover: 'plain' }),
  make('freebuds-pro-3', 'FreeBuds Pro 3', 2023, [], [white, frost, c('Green', '#6f8f7c', 'green')], pro, TIP_PRO),
  make('freebuds-6i', 'FreeBuds 6i', 2024, [], [white, c('Black', '#26272b', 'black'), c('Purple', '#b9add6', 'purple')], basic, TIP_I),
  make('freebuds-se-3', 'FreeBuds SE 3', 2024, [], [c('Beige', '#dccfb8', 'gold', 'white'), c('Black', '#26272b', 'black')], { ...pods, cover: 'leather' }),
  make('freebuds-pro-4', 'FreeBuds Pro 4', 2024, [], [c('Black', '#26272b', 'black'), c('Green', '#6f8f7c', 'green'), white], pro, TIP_PRO),
  make('freebuds-6', 'FreeBuds 6', 2025, [], [c('Black', '#26272b', 'black'), c('White', '#f3f2ef', 'white'), c('Purple', '#b9add6', 'purple')], { ...pods, tips: 'no', stalk: 'curved' }, 'FreeBuds 5 und FreeBuds 6 haben beide einen gebogenen Stiel. Silber und Orange gibt es nur bei den FreeBuds 5, Schwarz und Lila nur bei den FreeBuds 6.'),
  make('freebuds-se-4-anc', 'FreeBuds SE 4 ANC', 2025, [], [c('White', '#f3f2ef', 'white'), c('Black', '#26272b', 'black'), c('Blue', '#8fa9cc', 'blue')], basic),
  make('freebuds-pro-5', 'FreeBuds Pro 5', 2026, [], [c('Sand Gold', '#d3b892', 'gold'), c('White', '#f3f2ef', 'white'), c('Grey', '#a9adb4', 'gray', 'silver'), c('Blue', '#7f9cc4', 'blue')], pro, TIP_PRO),

  make('freeclip', 'FreeClip', 2023, [], [c('Black', '#26272b', 'black'), c('Purple', '#a99bc6', 'purple'), c('Beige', '#dccfb8', 'gold', 'white'), c('Rose Gold', '#dcae9b', 'gold', 'pink')], { kind: 'clip', denim: 'no' }, TIP_CLIP),
  make('freeclip-2', 'FreeClip 2', 2025, [], [c('Blue', '#5f7fae', 'blue'), c('White', '#f0f0ee', 'white'), c('Black', '#26272b', 'black'), c('Rose Gold', '#dcae9b', 'gold', 'pink')], { kind: 'clip', denim: 'yes' }, TIP_CLIP),
]

const yesNo = [{ value: 'yes', label: 'Ja' }, { value: 'no', label: 'Nein' }]

export const huaweiWearCatalog: Catalog = {
  id: 'huaweiwear',
  label: 'Huawei Watch und FreeBuds',
  hint: 'Uhren, Ohrhörer und FreeClip',
  plural: 'Huawei-Uhren und Ohrhörer',
  article: 'eine',
  colorHelp: 'Bei Uhren zählt das Gehäuse, nicht das Armband. Bei Ohrhörern zählt der Ohrhörer selbst.',
  numberHelp: 'Bei Uhren steht sie in den Einstellungen unter „Info“, zum Beispiel LTN-B19. Bei Ohrhörern hilft der Name in den Bluetooth-Einstellungen vom Handy.',
  devices,
  questions: [
    {
      id: 'kind',
      text: 'Was für ein Gerät ist es?',
      topic: 'Art',
      ease: 1.3,
      error: 0.01,
      options: [
        { value: 'round', label: 'Runde Uhr', hint: 'Watch, Watch GT und Watch Ultimate' },
        { value: 'square', label: 'Eckige Uhr', hint: 'Watch Fit' },
        { value: 'buds', label: 'Ohrhörer mit Stiel', hint: 'FreeBuds' },
        { value: 'clip', label: 'Ohrhörer zum Anklemmen', hint: 'FreeClip' },
      ],
    },
    {
      id: 'keys',
      text: 'Welche Tasten hat die Uhr an der Seite?',
      topic: 'Tasten',
      ease: 1,
      error: 0.05,
      options: [
        { value: 'one', label: 'Nur eine' },
        { value: 'both', label: 'Zwei gleiche runde Knöpfe', hint: 'Beide stehen deutlich hervor' },
        { value: 'crown', label: 'Drehknopf und flache Taste', hint: 'Oben rund zum Drehen, unten flach' },
        { value: 'flat', label: 'Zwei flache Tasten', hint: 'Keine lässt sich drehen' },
        { value: 'three', label: 'Drei' },
      ],
    },
    {
      id: 'size',
      text: 'Wie breit ist das Gehäuse?',
      topic: 'Größe',
      help: 'Miss quer über das Display, ohne die Tasten.',
      ease: 0.85,
      ordered: true,
      error: 0.05,
      options: [
        { value: 's', label: '41 bis 43 mm', hint: 'Die kleinere Größe' },
        { value: 'm', label: '45 bis 47 mm' },
        { value: 'l', label: '48 mm oder mehr' },
      ],
    },
    {
      id: 'shape',
      text: 'Hat das Gehäuse Ecken?',
      topic: 'Form',
      help: 'Schau von vorne auf den Rand aus Metall.',
      ease: 1.2,
      options: [
        { value: 'octagon', label: 'Ja, es ist achteckig' },
        { value: 'round', label: 'Nein, es ist rund' },
      ],
    },
    {
      id: 'scale',
      text: 'Ist um das Display eine Skala eingraviert?',
      topic: 'Skala am Rand',
      help: 'Es geht um Zahlen im Rand selbst, nicht um das Zifferblatt.',
      ease: 0.95,
      options: yesNo,
    },
    {
      id: 'material',
      text: 'Woraus ist das Gehäuse der Uhr?',
      topic: 'Material',
      help: 'Oft steht es auf der Rückseite.',
      ease: 0.7,
      error: 0.08,
      options: [
        { value: 'steel', label: 'Edelstahl', hint: 'Glänzt und ist eher schwer' },
        { value: 'titanium', label: 'Titan', hint: 'Mattgrau und sehr leicht' },
        { value: 'ceramic', label: 'Keramik', hint: 'Glatt und glänzend wie Porzellan' },
      ],
    },
    {
      id: 'tap',
      text: 'Sitzt an der Seite ein kleines Feld zum Auflegen vom Finger?',
      topic: 'Sensorfeld',
      help: 'Es ist glatt und dunkel und misst zum Beispiel den Puls an der Fingerspitze.',
      ease: 1.2,
      options: yesNo,
    },
    {
      id: 'width',
      text: 'Wie breit ist die eckige Uhr?',
      topic: 'Breite',
      help: 'Miss mit dem Lineal quer über das Display, ohne die Tasten.',
      ease: 0.85,
      ordered: true,
      error: 0.08,
      options: [
        { value: '30', label: 'Etwa 30 mm', hint: 'Schmal und länglich' },
        { value: '33', label: 'Etwa 34 mm' },
        { value: '36', label: 'Etwa 36 mm' },
        { value: '38', label: 'Etwa 38 mm' },
        { value: '40', label: 'Etwa 40 mm', hint: 'Fast quadratisch' },
      ],
    },
    {
      id: 'tips',
      text: 'Haben die Ohrhörer einen Aufsatz aus Silikon?',
      topic: 'Silikonaufsatz',
      help: 'Der weiche Stöpsel, der im Ohr sitzt.',
      ease: 1,
      options: [
        { value: 'yes', label: 'Ja' },
        { value: 'no', label: 'Nein', hint: 'Nur glatter Kunststoff' },
      ],
    },
    {
      id: 'stalk',
      text: 'Wie sieht der Stiel aus?',
      topic: 'Stiel',
      ease: 0.9,
      error: 0.06,
      options: [
        { value: 'slim', label: 'Schmal und gerade', hint: 'Mit runden Kanten' },
        { value: 'flat', label: 'Breit und flach', hint: 'Außen eine glatte Fläche' },
        { value: 'curved', label: 'Gebogen', hint: 'Wie ein Tropfen' },
      ],
    },
    {
      id: 'case',
      text: 'Welche Form hat das Ladecase?',
      topic: 'Case',
      ease: 0.95,
      options: [
        { value: 'round', label: 'Kreisrund', hint: 'Wie eine Dose' },
        { value: 'oval', label: 'Oval und quer', hint: 'Etwa 6 cm breit und 5 cm hoch' },
        { value: 'square', label: 'Fast quadratisch', hint: 'Etwa 5 × 5 cm' },
      ],
    },
    {
      id: 'cover',
      text: 'Fühlt sich das Ladecase wie Leder an?',
      topic: 'Case außen',
      ease: 0.9,
      options: [
        { value: 'leather', label: 'Ja', hint: 'Mit feiner Narbung' },
        { value: 'plain', label: 'Nein' },
      ],
    },
    {
      id: 'denim',
      text: 'Hat der Bügel eine Struktur wie Jeansstoff?',
      topic: 'Struktur',
      help: 'Fahr mit dem Fingernagel darüber. Du siehst oder spürst feine Rillen.',
      ease: 0.95,
      options: yesNo,
    },
  ],
}
