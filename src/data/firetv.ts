import type { Catalog, Device, DeviceColor, TraitQuestion } from './types'

const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]

const questions: TraitQuestion[] = [
  {
    id: 'kind',
    text: 'Wie sieht dein Fire TV aus?',
    label: 'Bauform',
    ease: 1,
    error: 0.01,
    options: [
      { value: 'stick', label: 'Länglicher Stick', hint: 'Steckt hinten im Fernseher' },
      { value: 'cube', label: 'Würfel', hint: 'Knapp 9 cm breit, mit Leuchtstreifen' },
      { value: 'box', label: 'Flache Box', hint: 'Knapp 12 cm breit, keine 2 cm hoch' },
      { value: 'pendant', label: 'Kleine Raute am Kabel', hint: 'Hängt an einem kurzen HDMI-Kabel' },
    ],
  },
  {
    id: 'print',
    text: 'Was steht auf dem Stick?',
    label: 'Aufdruck',
    help: 'Schau auf die glatte Seite ohne Kleingedrucktes.',
    ease: 0.97,
    error: 0.03,
    options: [
      { value: 'amazon', label: '„amazon“' },
      { value: 'arrow', label: 'Nur der Pfeil', hint: 'Das Amazon-Lächeln ohne Schrift' },
      { value: 'firetv', label: '„fire tv“', hint: 'Mit oder ohne Pfeil' },
    ],
  },
  {
    id: 'edge',
    text: 'Wie sind die Kanten des Sticks?',
    label: 'Kanten',
    ease: 0.93,
    error: 0.05,
    options: [
      { value: 'square', label: 'Kantig' },
      { value: 'round', label: 'Abgerundet' },
    ],
  },
  {
    id: 'port',
    text: 'Welchen Stromanschluss hat der Stick?',
    label: 'Stromanschluss',
    ease: 0.95,
    error: 0.03,
    options: [
      { value: 'micro', label: 'Micro-USB', hint: 'Klein, oben schmaler als unten' },
      { value: 'usbc', label: 'USB-C', hint: 'Oval, passt in beide Richtungen' },
    ],
  },
  {
    id: 'length',
    text: 'Wie lang ist der Stick?',
    label: 'Länge',
    help: 'Miss nur das Gehäuse, ohne den HDMI-Stecker.',
    ease: 0.92,
    error: 0.05,
    options: [
      { value: 's', label: 'Etwa 8,5 cm', hint: 'So lang wie eine Kreditkarte' },
      { value: 'l', label: 'Etwa 10 cm', hint: 'Länger als eine Kreditkarte' },
    ],
  },
  {
    id: 'breadth',
    text: 'Wie breit ist der Stick?',
    label: 'Breite',
    help: 'Miss quer über die Oberseite.',
    ease: 0.88,
    error: 0.06,
    options: [
      { value: 's', label: '2,5 cm', hint: 'Etwa so breit wie eine 2-Euro-Münze' },
      { value: 'l', label: '3 cm', hint: 'Deutlich breiter als eine 2-Euro-Münze' },
    ],
  },
  {
    id: 'sides',
    text: 'Wie sind die Seiten des Würfels?',
    label: 'Seiten',
    ease: 1,
    error: 0.015,
    options: [
      { value: 'gloss', label: 'Glänzender Kunststoff' },
      { value: 'fabric', label: 'Stoff' },
    ],
  },
  {
    id: 'slot',
    text: 'Welcher dieser Anschlüsse ist an der Box?',
    label: 'Anschluss',
    ease: 0.95,
    error: 0.02,
    options: [
      { value: 'optical', label: 'Optischer Ausgang', hint: 'Fast quadratisch, mit Klappe, für die Anlage' },
      { value: 'card', label: 'Schlitz für microSD-Karte' },
    ],
  },
  {
    id: 'volume',
    text: 'Hat die Fernbedienung Tasten für die Lautstärke?',
    topic: 'Lautstärketasten',
    help: 'Gemeint ist die Fernbedienung, die dabei war.',
    ease: 0.9,
    // Fernbedienungen werden oft nachgekauft oder vertauscht
    error: 0.08,
    options: yesNo,
  },
  {
    id: 'apps',
    text: 'Hat die Fernbedienung Tasten für Netflix und Co.?',
    topic: 'Streaming-Tasten',
    help: 'Vier Tasten ganz unten. Gemeint ist die Fernbedienung, die dabei war.',
    ease: 0.9,
    error: 0.08,
    options: yesNo,
  },
  {
    id: 'alexa',
    text: 'Welche Farbe hat die Alexa-Taste der Fernbedienung?',
    topic: 'Alexa-Taste',
    help: 'Sie sitzt oben, damit sprichst du mit Alexa.',
    ease: 0.88,
    error: 0.08,
    options: [
      { value: 'blue', label: 'Blau' },
      { value: 'black', label: 'Schwarz', hint: 'Mit Mikrofon oder Sprechblase darauf' },
    ],
  },
  {
    id: 'numbers',
    text: 'Hat die Fernbedienung Tasten mit 1 und 2?',
    topic: 'Tasten 1 und 2',
    help: 'Sie lassen sich frei belegen, zum Beispiel mit einem Lieblingssender.',
    ease: 0.88,
    error: 0.08,
    options: yesNo,
  },
  {
    id: 'remote',
    text: 'Welche Form hat die Fernbedienung?',
    topic: 'Fernbedienung',
    ease: 0.88,
    error: 0.07,
    options: [
      { value: 'same', label: 'Oben und unten gleich' },
      { value: 'flat', label: 'Oben gerade, unten rund' },
    ],
  },
  {
    id: 'uhd',
    text: 'Spielt er Filme in 4K ab?',
    topic: '4K',
    help: 'Das steht auf der Packung. Am Fernseher findest du es in den Einstellungen unter „Display und Töne“.',
    ease: 0.7,
    error: 0.08,
    options: yesNo,
  },
]

const colors: DeviceColor[] = [{ name: 'Schwarz', hex: '#26272a', families: ['black'] }]

type Traits = Device['traits']
const old: Traits = { volume: 'no', apps: 'no', alexa: 'black', numbers: 'no', remote: 'same' }
const modern: Traits = { volume: 'yes', apps: 'yes', alexa: 'blue', numbers: 'no', remote: 'same' }
const small: Traits = { kind: 'stick', port: 'micro', length: 's', uhd: 'no' }
const long: Traits = { kind: 'stick', port: 'micro', length: 'l', breadth: 'l', uhd: 'yes' }

const SETTINGS = 'Der genaue Name steht am Fernseher unter „Einstellungen“, „Mein Fire TV“, „Info“.'
const TIP_CUBE = `Fire TV Cube 1 und 2 sehen gleich aus. Auf der Unterseite steht EX69VW beim ersten und A78V3N beim zweiten. ${SETTINGS}`
const TIP_SMALL = `Stick (3. Generation), Lite und HD von 2024 sind baugleich und tragen dieselbe Nummer. Nur beim Lite fehlen auf der Fernbedienung die Tasten für die Lautstärke. ${SETTINGS}`
const TIP_LONG = `Fire TV Stick 4K (2. Generation), 4K Select und 4K Max (2. Generation) sehen fast gleich aus. ${SETTINGS}`

const d = (id: string, name: string, year: number, modelNumbers: string[], traits: Traits, tip = SETTINGS): Device => ({ id, name, year, modelNumbers, colors, traits, tip })

export const fireTvCatalog: Catalog = {
  id: 'firetv',
  label: 'Fire TV',
  hint: 'Stick, Cube und Box',
  plural: 'Fire-TV-Geräte',
  colorHelp: 'Gemeint ist das Gerät, nicht die Fernbedienung.',
  numberHelp: 'Sie steht ganz klein auf dem Stick oder auf der Unterseite, meist sechs Zeichen wie E9L29Y.',
  questions,
  devices: [
    d('box-1', 'Fire TV (1. Generation)', 2014, ['CL1130'], { ...old, kind: 'box', slot: 'optical', uhd: 'no' }),
    d('box-2', 'Fire TV (2. Generation)', 2015, ['DV83YW'], { ...old, kind: 'box', slot: 'card', uhd: 'yes' }),
    d('box-3', 'Fire TV (3. Generation)', 2017, ['LDC9WZ'], { ...old, kind: 'pendant', uhd: 'yes' }),
    d('cube-1', 'Fire TV Cube (1. Generation)', 2018, ['EX69VW'], { kind: 'cube', sides: 'gloss', volume: 'no', apps: 'no', numbers: 'no', remote: 'same', uhd: 'yes' }, TIP_CUBE),
    d('cube-2', 'Fire TV Cube (2. Generation)', 2019, ['A78V3N'], { ...modern, kind: 'cube', sides: 'gloss', apps: 'no', alexa: 'black', uhd: 'yes' }, TIP_CUBE),
    d('cube-3', 'Fire TV Cube (3. Generation)', 2022, ['GA5Z9L'], { ...modern, kind: 'cube', sides: 'fabric', uhd: 'yes' }),
    d('stick-1', 'Fire TV Stick (1. Generation)', 2014, ['W87CUN'], { ...old, ...small, print: 'amazon', edge: 'square', breadth: 's' }),
    d('stick-2', 'Fire TV Stick (2. Generation)', 2016, ['LY73PR'], { ...old, ...small, print: 'amazon', breadth: 'l', volume: ['no', 'yes'] }),
    d('stick-3', 'Fire TV Stick (3. Generation)', 2020, ['S3L46N'], { ...modern, ...small, print: 'arrow', breadth: 'l', apps: ['no', 'yes'], alexa: ['black', 'blue'] }, TIP_SMALL),
    d('stick-lite', 'Fire TV Stick Lite', 2020, ['S3L46N'], { ...modern, ...small, print: 'arrow', breadth: 'l', volume: 'no', apps: ['no', 'yes'], alexa: ['black', 'blue'] }, TIP_SMALL),
    d('stick-hd-1', 'Fire TV Stick HD (2024)', 2024, ['S3L46N'], { ...modern, ...small, print: 'arrow', breadth: 'l' }, TIP_SMALL),
    d('stick-hd-2', 'Fire TV Stick HD (2026)', 2026, ['C79G24'], { kind: 'stick', print: 'firetv', edge: 'round', port: 'usbc', numbers: 'no', remote: 'same', uhd: 'no' }),
    d('stick-4k-1', 'Fire TV Stick 4K (1. Generation)', 2018, ['E9L29Y'], { ...modern, ...long, print: 'arrow', edge: 'square', apps: ['no', 'yes'], alexa: ['black', 'blue'] }),
    d('stick-4k-2', 'Fire TV Stick 4K (2. Generation, später 4K Plus)', 2023, ['M3N6RA'], { ...modern, ...long, print: 'firetv', edge: 'round' }, TIP_LONG),
    d('stick-4k-3', 'Fire TV Stick 4K (3. Generation)', 2026, [], { kind: 'stick', port: 'usbc', volume: 'yes', numbers: 'no', remote: 'flat', uhd: 'yes' }),
    d('stick-4k-select', 'Fire TV Stick 4K Select', 2025, [], { ...modern, ...long, edge: 'round' }, TIP_LONG),
    d('stick-4k-max-1', 'Fire TV Stick 4K Max (1. Generation)', 2021, ['K2R2TE'], { ...modern, ...long, print: 'firetv', edge: 'square' }),
    d('stick-4k-max-2', 'Fire TV Stick 4K Max (2. Generation)', 2023, ['K3R6AT'], { ...modern, ...long, print: 'firetv', edge: 'round', numbers: 'yes' }, TIP_LONG),
  ],
}
