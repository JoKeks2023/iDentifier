import type { Catalog, ColorFamily, DeviceColor, TraitQuestion } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]

const questions: TraitQuestion[] = [
  {
    id: 'body',
    text: 'Wie groß ist er?',
    label: 'Größe',
    ease: 1,
    error: 0.01,
    options: [
      { value: 'big', label: 'Groß', hint: 'Etwa 17 cm hoch, gut 2 kg schwer' },
      { value: 'mini', label: 'Klein', hint: 'Etwa 8 cm hoch, wie eine Orange' },
    ],
  },
  {
    id: 'cable',
    text: 'Lässt sich das Stromkabel am Lautsprecher einfach abziehen?',
    topic: 'Kabel abziehbar',
    help: 'Nicht mit Gewalt ziehen. Beim ersten HomePod sitzt es fest.',
    ease: 0.85,
    error: 0.08,
    options: yesNo,
  },
  {
    id: 'dish',
    text: 'Liegt die Touch-Fläche oben etwas vertieft?',
    topic: 'Vertiefte Oberseite',
    help: 'Beim ersten HomePod schließt sie eben ab.',
    ease: 0.75,
    error: 0.1,
    options: yesNo,
  },
  {
    id: 'base',
    text: 'Wie ist das Apple-Logo auf der Unterseite gemacht?',
    topic: 'Logo unten',
    help: 'Fahr mit dem Finger über den Gummifuß.',
    ease: 0.9,
    error: 0.08,
    options: [
      { value: 'printed', label: 'Aufgedruckt', hint: 'Glatt, nichts zu fühlen' },
      { value: 'molded', label: 'Eingeprägt', hint: 'Als Vertiefung im Gummi zu fühlen' },
    ],
  },
  {
    id: 'glow',
    text: 'Leuchtet die Oberseite bei Musik passend zum Albumcover?',
    topic: 'Leuchtet mit',
    ease: 0.8,
    error: 0.08,
    options: yesNo,
  },
  {
    id: 'twotone',
    text: 'Ist der Stoff zweifarbig?',
    topic: 'Zweifarbig',
    help: 'Schau genau hin: Unter dem Netz schimmert dann eine zweite Farbe durch.',
    ease: 0.8,
    error: 0.08,
    options: yesNo,
  },
]

const white = c('Weiß', '#eceae6', 'white', 'silver')
const gray = c('Space Grau', '#4b4c50', 'gray', 'black')
const midnight = c('Mitternacht', '#2b2e35', 'black', 'blue')
const two = (x: DeviceColor): DeviceColor => ({ ...x, traits: { twotone: 'yes' } })
const TIP_BIG = 'Den ersten HomePod gab es in Space Grau, den zweiten in Mitternacht. Die Modellnummer steht auf der Unterseite.'
const TIP_MINI = 'In Weiß und Mitternacht sehen beide HomePod mini fast gleich aus. Beim neuen ist das Apple-Logo auf der Unterseite eingeprägt, beim alten aufgedruckt.'

export const homepodCatalog: Catalog = {
  id: 'homepod',
  label: 'HomePod',
  colorHelp: 'Gemeint ist der Stoff.',
  numberHelp: 'Sie steht auf der Unterseite.',
  questions,
  devices: [
    { id: 'homepod-1', name: 'HomePod (1. Generation)', year: 2018, modelNumbers: ['A1639'], colors: [white, gray], traits: { body: 'big', cable: 'no', dish: 'no', twotone: 'no' }, tip: TIP_BIG },
    { id: 'homepod-2', name: 'HomePod (2. Generation)', year: 2023, modelNumbers: ['A2825'], colors: [white, midnight], traits: { body: 'big', cable: 'yes', dish: 'yes', twotone: 'no' }, tip: TIP_BIG },
    { id: 'homepod-mini', name: 'HomePod mini', year: 2020, modelNumbers: ['A2374'], colors: [white, gray, midnight, c('Gelb', '#f0c33c', 'yellow'), c('Orange', '#ea6a3c', 'orange', 'red'), c('Blau', '#2f5d8c', 'blue')], traits: { body: 'mini', glow: 'no', base: 'printed', twotone: 'no' }, tip: TIP_MINI },
    { id: 'homepod-mini-2', name: 'HomePod mini 2', year: 2026, modelNumbers: ['A3374'], colors: [white, midnight, two(c('Rosa', '#eba9b4', 'pink')), two(c('Grün', '#9dbb8f', 'green')), two(c('Blau', '#7fa6cc', 'blue'))], traits: { body: 'mini', glow: 'yes', base: 'molded', twotone: 'no' }, tip: TIP_MINI },
  ],
}
