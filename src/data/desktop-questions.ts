import type { TraitQuestion } from './types'

const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]

export const desktopQuestions: TraitQuestion[] = [
  {
    id: 'form',
    text: 'Wie sieht er aus?',
    ease: 1,
    error: 0.03,
    // Die Bauformen verwechselt man kaum
    options: [
      { value: 'imac', label: 'Bildschirm', hint: 'Der ganze Computer steckt im Display' },
      { value: 'mini', label: 'Flaches Kästchen', hint: 'Höchstens 5 cm hoch' },
      { value: 'studio', label: 'Hohes Kästchen', hint: 'Fast 10 cm hoch' },
      { value: 'lattice', label: 'Turm mit Lochmuster', hint: 'Große runde Löcher, runde Griffe' },
      { value: 'tower', label: 'Turm mit feinen Löchern', hint: 'Flache Griffe aus Alu' },
      { value: 'cylinder', label: 'Zylinder', hint: 'Klein, schwarz und glänzend' },
      { value: 'rack', label: 'Einschub', hint: 'Liegt quer in einem Serverschrank' },
    ],
  },
  {
    id: 'edge',
    text: 'Wie sieht er von der Seite aus?',
    ease: 1,
    error: 0.06,
    options: [
      { value: 'flat', label: 'Überall flach', hint: 'Wie ein Tablet auf einem Fuß' },
      { value: 'thin', label: 'Dünner Rand', hint: 'Hinten in der Mitte gewölbt' },
      { value: 'thick', label: 'Dicker Rand', hint: 'Mit Schlitz für CDs' },
    ],
  },
  {
    id: 'size',
    text: 'Wie groß ist das Display?',
    help: 'Miss die Bildfläche schräg von Ecke zu Ecke.',
    ease: 0.8,
    options: [
      { value: '20', label: '20 Zoll', hint: 'etwa 51 cm' },
      { value: '21', label: '21,5 Zoll', hint: 'etwa 55 cm' },
      { value: '24', label: '24 Zoll', hint: 'etwa 60 cm' },
      { value: '27', label: '27 Zoll', hint: 'etwa 69 cm' },
    ],
  },
  {
    id: 'width',
    text: 'Wie breit ist das Kästchen?',
    ease: 0.9,
    options: [
      { value: '13', label: 'Knapp 13 cm' },
      { value: '16', label: 'Etwa 16 cm', hint: 'Oben weißer Kunststoff' },
      { value: '20', label: 'Knapp 20 cm' },
    ],
  },
  {
    id: 'usbc',
    text: 'Wie viele USB-C-Anschlüsse sind hinten?',
    topic: 'USB-C hinten',
    help: 'Klein und oval. Anschlüsse vorne oder oben zählen nicht mit.',
    ease: 0.85,
    error: 0.06,
    options: [
      { value: '0', label: 'Keiner' },
      { value: '2', label: '2' },
      { value: '3', label: '3' },
      { value: '4', label: '4' },
      { value: '6', label: '6 oder mehr' },
    ],
  },
  {
    id: 'drive',
    text: 'Ist vorne ein Schlitz für CDs?',
    topic: 'CD-Schlitz',
    ease: 0.95,
    options: yesNo,
  },
  {
    id: 'video',
    text: 'Welches Symbol steht am kleinen eckigen Bildschirmanschluss?',
    topic: 'Symbol',
    help: 'Er sitzt hinten zwischen Netzwerk und USB und ist etwa 7 mm breit.',
    ease: 0.75,
    options: [
      { value: 'bolt', label: 'Blitz', hint: 'Thunderbolt' },
      { value: 'display', label: 'Bildschirm', hint: 'Mini DisplayPort' },
    ],
  },
  {
    id: 'firewire',
    text: 'Gibt es hinten einen FireWire-Anschluss?',
    topic: 'FireWire',
    help: 'Fast quadratisch, daneben ein Symbol wie ein dreiarmiger Stern.',
    ease: 0.75,
    options: yesNo,
  },
  {
    id: 'weight',
    text: 'Wie schwer ist er?',
    help: 'Eine Küchenwaage reicht.',
    ease: 0.75,
    options: [
      { value: 'light', label: 'Etwa 2,7 kg' },
      { value: 'heavy', label: 'Etwa 3,6 kg' },
    ],
  },
  {
    id: 'mouse',
    text: 'Wie wird die mitgelieferte Maus oder Tastatur geladen?',
    topic: 'Maus',
    help: 'Nur beantworten, wenn sie sicher zu diesem iMac gehört.',
    ease: 0.55,
    error: 0.08,
    options: [
      { value: 'usbc', label: 'USB-C', hint: 'Ovaler Anschluss' },
      { value: 'lightning', label: 'Lightning', hint: 'Schmaler Anschluss wie bei älteren iPhones' },
      { value: 'battery', label: 'Gar nicht', hint: 'Batterien oder Kabel' },
    ],
  },
  {
    id: 'retina',
    text: 'Hat er ein Retina-Display?',
    topic: 'Retina',
    help: 'Dann siehst du auch aus der Nähe keine einzelnen Bildpunkte, und Schrift wirkt wie gedruckt.',
    ease: 0.5,
    options: yesNo,
  },
]
