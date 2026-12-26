import type { Catalog, Device, DeviceColor, TraitQuestion } from './types'

const questions: TraitQuestion[] = [
  {
    id: 'box',
    text: 'Wie groß ist die Box?',
    label: 'Größe',
    help: 'Miss Breite und Höhe.',
    ease: 0.95,
    error: 0.05,
    options: [
      { value: 'silver', label: 'Groß und silbern', hint: 'Fast 20 cm breit, knapp 3 cm hoch' },
      { value: 'flat', label: 'Klein und flach', hint: '10 cm breit, gut 2 cm hoch' },
      { value: 'tall', label: 'Klein und hoch', hint: '10 cm breit, 3,5 cm hoch' },
      { value: 'small', label: 'Noch kleiner', hint: 'Gut 9 cm breit, 3 cm hoch' },
    ],
  },
  {
    id: 'ports',
    text: 'Welche Anschlüsse sind hinten?',
    topic: 'Anschlüsse',
    help: 'Der Stromanschluss zählt nicht mit.',
    ease: 0.95,
    options: [
      { value: 'hdmi', label: 'Nur HDMI' },
      { value: 'eth', label: 'HDMI und Netzwerk' },
      { value: 'usbc', label: 'HDMI, Netzwerk und USB-C' },
      { value: 'optical', label: 'HDMI, Netzwerk, Audio, Micro-USB' },
      { value: 'component', label: 'Viele, auch bunte Cinch-Buchsen' },
    ],
  },
  {
    id: 'remote',
    text: 'Welche Fernbedienung gehört dazu?',
    topic: 'Fernbedienung',
    ease: 0.8,
    // Fernbedienungen werden oft nachgekauft oder vertauscht
    error: 0.07,
    options: [
      { value: 'white', label: 'Weißer Kunststoff', hint: 'Kurz, mit wenigen Tasten' },
      { value: 'alu', label: 'Schmales Aluminium', hint: 'Schwarzer Ring, darunter zwei Tasten' },
      { value: 'glass', label: 'Schwarz', hint: 'Oben eine Touchfläche aus Glas' },
      { value: 'pad', label: 'Silber mit Ring', hint: 'Schwarzes Klickpad, Siri-Taste an der Seite' },
    ],
  },
  {
    id: 'charge',
    text: 'Welchen Ladeanschluss hat die Fernbedienung?',
    topic: 'Fernbedienung lädt mit',
    help: 'Er ist an der unteren Kante.',
    ease: 0.75,
    error: 0.07,
    options: [
      { value: 'lightning', label: 'Lightning', hint: 'Schmal, wie bei älteren iPhones' },
      { value: 'usbc', label: 'USB-C', hint: 'Oval' },
    ],
  },
  {
    id: 'logo',
    text: 'Was steht oben auf der Box?',
    topic: 'Oben',
    ease: 0.9,
    options: [
      { value: 'tv', label: 'Apfel und „tv“' },
      { value: 'apple', label: 'Nur der Apfel' },
    ],
  },
  {
    id: 'light',
    text: 'Wo leuchtet vorne das Lämpchen?',
    topic: 'Lämpchen',
    help: 'Das siehst du nur, wenn die Box Strom hat.',
    ease: 0.85,
    options: [
      { value: 'right', label: 'Rechts' },
      { value: 'center', label: 'In der Mitte' },
    ],
  },
]

const black: DeviceColor[] = [{ name: 'Schwarz', hex: '#26262a', families: ['black'] }]
const silver: DeviceColor[] = [{ name: 'Silber', hex: '#d5d7da', families: ['silver', 'white'] }]
const flat: Device['traits'] = { box: 'flat', logo: 'tv', ports: 'optical', remote: 'alu' }
const TIP_2_3 = 'Apple TV 2 und 3 sehen gleich aus. Die Modellnummer steht auf der Unterseite.'
const TIP_4K = 'Die Modellnummer steht auf der Unterseite der Box.'

export const appleTvCatalog: Catalog = {
  id: 'appletv',
  label: 'Apple TV',
  colorHelp: 'Gemeint ist die Box, nicht die Fernbedienung.',
  numberHelp: 'Sie steht auf der Unterseite der Box.',
  questions,
  devices: [
    { id: 'tv-1', name: 'Apple TV (1. Generation)', year: 2007, modelNumbers: ['A1218'], colors: silver, traits: { box: 'silver', logo: 'tv', ports: 'component', remote: 'white' } },
    { id: 'tv-2', name: 'Apple TV (2. Generation)', year: 2010, modelNumbers: ['A1378'], colors: black, traits: flat, tip: TIP_2_3 },
    { id: 'tv-3', name: 'Apple TV (3. Generation)', year: 2012, modelNumbers: ['A1427', 'A1469'], colors: black, traits: flat, tip: TIP_2_3 },
    { id: 'tv-hd', name: 'Apple TV HD', year: 2015, modelNumbers: ['A1625'], colors: black, traits: { box: 'tall', logo: 'tv', ports: 'usbc', remote: ['glass', 'pad'], charge: 'lightning' } },
    { id: 'tv-4k-1', name: 'Apple TV 4K (1. Generation)', year: 2017, modelNumbers: ['A1842'], colors: black, traits: { box: 'tall', logo: 'tv', ports: 'eth', remote: 'glass', charge: 'lightning' }, tip: TIP_4K },
    { id: 'tv-4k-2', name: 'Apple TV 4K (2. Generation)', year: 2021, modelNumbers: ['A2169'], colors: black, traits: { box: 'tall', logo: 'tv', ports: 'eth', remote: 'pad', charge: 'lightning' }, tip: TIP_4K },
    { id: 'tv-4k-3-wifi', name: 'Apple TV 4K (3. Generation, Wi-Fi)', year: 2022, modelNumbers: ['A2737'], colors: black, traits: { box: 'small', logo: 'apple', ports: 'hdmi', remote: 'pad', charge: 'usbc', light: 'right' } },
    { id: 'tv-4k-3', name: 'Apple TV 4K (3. Generation, Wi-Fi + Ethernet)', year: 2022, modelNumbers: ['A2843'], colors: black, traits: { box: 'small', logo: 'apple', ports: 'eth', remote: 'pad', charge: 'usbc', light: 'right' }, tip: TIP_4K },
    { id: 'tv-4k-4', name: 'Apple TV 4K (4. Generation)', year: 2026, modelNumbers: ['A3593'], colors: black, traits: { box: 'small', ports: 'eth', remote: 'pad', charge: 'usbc', light: 'center' }, tip: TIP_4K },
  ],
}
