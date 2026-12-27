import type { Catalog, ColorFamily, Device, DeviceColor } from './types'

const c = (name: string, hex: string, finish: string | undefined, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families, traits: finish ? { finish } : undefined })

const black = c('Matte Black', '#2b2c2f', 'matte', 'black')
const silver = c('Polished Silver', '#d5d7da', 'shiny', 'silver')
const gold = c('Champagne Gold', '#e2cfae', undefined, 'gold')
const moonstone = c('Satin Moonstone', '#7d8796', 'matte', 'gray', 'blue')
const pyrite = c('Satin Pyrite', '#9a917c', 'matte', 'gold', 'gray')

const TIP_4_5 = 'Pixel Watch 4 und 5 haben dasselbe Gehäuse. Satin Moonstone gab es nur bei der 4, Satin Pyrite nur bei der 5. Sonst hilft nur die Modellnummer oder der Name in den Einstellungen der Uhr.'
const TIP_1_2 = 'Die erste Pixel Watch ist aus Edelstahl und hat hinten nur glattes Glas. Ab der Pixel Watch 2 ist das Gehäuse aus leichterem Aluminium.'
const early: Device['traits'] = { size: '41', border: 'wide', dome: 'no', pulse: 'no' }
const side: Device['traits'] = { back: 'side', border: 'thin', dome: 'yes', pulse: 'yes' }

export const pixelWatchCatalog: Catalog = {
  id: 'pixelwatch',
  label: 'Pixel Watch',
  plural: 'Pixel Watches',
  article: 'eine',
  colorHelp: 'Es zählt das Gehäuse, nicht das Armband.',
  numberHelp: 'Auf der Uhr: Einstellungen > System > Rechtliche Hinweise. Sie hat fünf Zeichen und beginnt mit „G“.',
  questions: [
    {
      id: 'back',
      text: 'Was siehst du auf der Rückseite?',
      topic: 'Rückseite',
      help: 'Nimm die Uhr ab und dreh sie um.',
      ease: 1,
      error: 0.04,
      options: [
        { value: 'smooth', label: 'Nur glattes Glas', hint: 'Keine Metallpunkte' },
        { value: 'pins', label: 'Vier Metallpunkte', hint: 'Am Rand der Glaskuppel' },
        { value: 'side', label: 'Kontakte an der Seite', hint: 'Am Gehäuse gegenüber vom Drehrad' },
      ],
    },
    {
      id: 'size',
      text: 'Wie breit ist das Gehäuse?',
      topic: 'Größe',
      help: 'Miss das runde Gehäuse ohne Drehrad.',
      ease: 0.85,
      ordered: true,
      error: 0.06,
      options: [
        { value: '41', label: '41 mm' },
        { value: '45', label: '45 mm' },
      ],
    },
    {
      id: 'border',
      text: 'Wie breit ist der schwarze Rand um das Displaybild?',
      topic: 'Displayrand',
      help: 'Am besten bei einem hellen Zifferblatt oder mit eingeschalteter Taschenlampe.',
      ease: 0.6,
      error: 0.12,
      options: [
        { value: 'wide', label: 'Breit', hint: 'Gut 5 mm rundum' },
        { value: 'thin', label: 'Schmal', hint: 'Das Bild reicht bis in die Rundung' },
      ],
    },
    {
      id: 'dome',
      text: 'Wölbt sich auch das Bild am Rand nach unten?',
      topic: 'Gewölbtes Bild',
      help: 'Schau schräg von der Seite auf ein helles Zifferblatt.',
      ease: 0.4,
      error: 0.15,
      options: [
        { value: 'yes', label: 'Ja' },
        { value: 'no', label: 'Nein, nur das Glas' },
      ],
    },
    {
      id: 'pulse',
      text: 'Gibt es in der Pixel-Watch-App die Pulsverlust-Erkennung?',
      topic: 'Pulsverlust-Erkennung',
      help: 'Auf dem Handy in der Pixel-Watch-App unter „Notfälle & Sicherheit“. In manchen Ländern fehlt sie ganz.',
      ease: 0.5,
      error: 0.08,
      options: [
        { value: 'yes', label: 'Ja' },
        { value: 'no', label: 'Nein' },
      ],
    },
    {
      id: 'finish',
      text: 'Glänzt das Gehäuse?',
      topic: 'Gehäuse',
      ease: 0.7,
      options: [
        { value: 'matte', label: 'Nein, matt oder seidig' },
        { value: 'shiny', label: 'Ja, es spiegelt' },
      ],
    },
  ],
  devices: [
    { id: 'pixel-watch-1', name: 'Pixel Watch', year: 2022, modelNumbers: ['GQF4C', 'GWT9R', 'GBZ4S'], colors: [black, silver, gold], traits: { ...early, back: 'smooth' }, tip: TIP_1_2 },
    { id: 'pixel-watch-2', name: 'Pixel Watch 2', year: 2023, modelNumbers: ['G4TSL', 'GD2WG', 'GC3G8'], colors: [black, silver], traits: { ...early, back: 'pins' }, tip: 'Die Pixel Watch 3 in 41 mm ist genauso groß, ihr Displayrand ist aber deutlich schmaler.' },
    { id: 'pixel-watch-3-41', name: 'Pixel Watch 3 (41 mm)', year: 2024, modelNumbers: ['GG3HH', 'GBDU9'], colors: [black, silver, gold], traits: { back: 'pins', size: '41', border: 'thin', dome: 'no', pulse: 'yes' }, tip: 'Die Pixel Watch 2 ist genauso groß, ihr Displayrand ist aber deutlich breiter.' },
    { id: 'pixel-watch-3-45', name: 'Pixel Watch 3 (45 mm)', year: 2024, modelNumbers: ['GGE4J', 'GRY0E'], colors: [black, silver, c('Matte Hazel', '#6f7168', 'matte', 'gray', 'green')], traits: { back: 'pins', size: '45', border: 'thin', dome: 'no', pulse: 'yes' } },
    { id: 'pixel-watch-4-41', name: 'Pixel Watch 4 (41 mm)', year: 2025, modelNumbers: ['GWSQ2', 'GHH4K'], colors: [black, silver, gold], traits: { ...side, size: '41' }, tip: TIP_4_5 },
    { id: 'pixel-watch-4-45', name: 'Pixel Watch 4 (45 mm)', year: 2025, modelNumbers: ['G1KAW', 'G8AK3'], colors: [black, silver, moonstone], traits: { ...side, size: '45' }, tip: TIP_4_5 },
    { id: 'pixel-watch-5-41', name: 'Pixel Watch 5 (41 mm)', year: 2026, modelNumbers: ['G0F3Y', 'G1XJ6'], colors: [black, silver, pyrite, gold], traits: { ...side, size: '41' }, tip: TIP_4_5 },
    { id: 'pixel-watch-5-45', name: 'Pixel Watch 5 (45 mm)', year: 2026, modelNumbers: ['G25QD', 'GFW3R'], colors: [black, silver, pyrite], traits: { ...side, size: '45' }, tip: TIP_4_5 },
  ],
}
