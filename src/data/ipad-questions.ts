import type { TraitQuestion } from './types'

export const ipadQuestions: TraitQuestion[] = [
  {
    id: 'front',
    text: 'Gibt es vorne einen runden Home-Button?',
    topic: 'Home-Button',
    ease: 1,
    options: [
      { value: 'home', label: 'Ja', hint: 'Breiter Rand oben und unten' },
      { value: 'full', label: 'Nein', hint: 'Rundum gleich schmaler Rand' },
    ],
  },
  {
    id: 'size',
    text: 'Wie lang ist die lange Seite?',
    help: 'Miss das ganze Gerät ohne Hülle. Zum Vergleich: Ein A4-Blatt ist 21 cm breit und 29,7 cm hoch.',
    ease: 0.9,
    options: [
      { value: 's', label: 'Etwa 20 cm', hint: 'iPad mini' },
      { value: 'm', label: 'Etwa 24 bis 25 cm', hint: 'Normale Größe' },
      { value: 'l', label: '28 cm oder länger', hint: 'Fast so groß wie ein A4-Blatt' },
    ],
  },
  {
    id: 'camera',
    text: 'Wie sieht die Kamera hinten aus?',
    ease: 0.95,
    options: [
      { value: 'none', label: 'Keine Kamera' },
      { value: 'single', label: 'Eine Kamera ohne Blitz' },
      { value: 'single-flash', label: 'Eine Kamera mit Blitz' },
      { value: 'single-square', label: 'Eine Kamera im Quadrat' },
      { value: 'dual-square', label: 'Zwei Kameras im Quadrat' },
    ],
  },
  {
    id: 'connector',
    text: 'Welcher Ladeanschluss ist unten?',
    ease: 0.95,
    options: [
      { value: '30pin', label: '30-polig', hint: 'Sehr breit, etwa 2 cm' },
      { value: 'lightning', label: 'Lightning', hint: 'Schmal, Kontakte außen am Stecker' },
      { value: 'usbc', label: 'USB-C', hint: 'Oval, wie bei vielen anderen Geräten' },
    ],
  },
  {
    id: 'homeIcon',
    text: 'Was ist auf dem Home-Button?',
    topic: 'Home-Button',
    ease: 0.95,
    options: [
      { value: 'square', label: 'Ein kleines Quadrat' },
      { value: 'ring', label: 'Kein Symbol, aber ein Ring außen herum' },
    ],
  },
  {
    id: 'frontCamera',
    text: 'Wo sitzt die Frontkamera?',
    topic: 'Frontkamera',
    help: 'Der kleine Punkt im Displayrand. Leuchte schräg darauf, wenn du ihn nicht siehst.',
    ease: 0.85,
    options: [
      { value: 'short', label: 'An der kurzen Seite', hint: 'Oben, wenn du es hochkant hältst' },
      { value: 'long', label: 'An der langen Seite', hint: 'Oben, wenn du es quer hältst' },
      { value: 'none', label: 'Es gibt keine' },
    ],
  },
  {
    id: 'topButton',
    text: 'Wie sieht die Taste oben zum Einschalten aus?',
    topic: 'Obere Taste',
    ease: 0.65,
    options: [
      { value: 'sensor', label: 'Lang mit glattem Glasfeld', hint: 'Fingerabdrucksensor (Touch ID)' },
      { value: 'plain', label: 'Einfache Metalltaste', hint: 'Entsperrt wird mit dem Gesicht (Face ID)' },
    ],
  },
  {
    id: 'contacts',
    text: 'Wo sind drei kleine runde Metallkontakte?',
    topic: 'Drei Kontakte',
    help: 'Daran wird eine Tastatur angeschlossen.',
    ease: 0.7,
    options: [
      { value: 'edge', label: 'Im Rahmen an der langen Seite' },
      { value: 'back', label: 'Auf der Rückseite' },
      { value: 'none', label: 'Es gibt keine' },
    ],
  },
  {
    id: 'speakers',
    text: 'Wo sind Lautsprecherlöcher?',
    topic: 'Lautsprecher',
    help: 'Halte das iPad hochkant. Ein einzelnes winziges Loch ist ein Mikrofon und zählt nicht.',
    ease: 0.85,
    options: [
      { value: 'bottom', label: 'Nur unten' },
      { value: 'both', label: 'Oben und unten' },
      { value: 'back', label: 'Auf der Rückseite', hint: 'Ein Feld unten in der Ecke' },
      { value: 'none', label: 'Es gibt keine' },
    ],
  },
  {
    id: 'switch',
    text: 'Gibt es über den Lautstärketasten einen kleinen Schiebeschalter?',
    topic: 'Schiebeschalter',
    ease: 0.95,
    options: [
      { value: 'yes', label: 'Ja' },
      { value: 'no', label: 'Nein' },
    ],
  },
  {
    id: 'screen',
    text: 'Wie groß ist das Display genau?',
    help: 'Miss die Bildfläche schräg von Ecke zu Ecke, ohne den Rand.',
    ease: 0.6,
    options: [
      { value: '9.7', label: '24,6 cm', hint: '9,7 Zoll' },
      { value: '10.2', label: '25,9 cm', hint: '10,2 Zoll' },
      { value: '10.5', label: '26,7 cm', hint: '10,5 Zoll' },
    ],
  },
  {
    id: 'thickness',
    text: 'Wie dick ist es?',
    topic: 'Dicke',
    help: 'Leg einen normalen Bleistift daneben, der ist etwa 7 mm dick.',
    ease: 0.6,
    options: [
      { value: 'thin', label: 'Dünner als der Bleistift', hint: 'Etwa 6 mm' },
      { value: 'mid', label: 'Etwa gleich dick', hint: 'Etwa 7,5 mm' },
      { value: 'thick', label: 'Dicker als der Bleistift', hint: '9 mm oder mehr' },
    ],
  },
  {
    id: 'bezel',
    text: 'Welche Farbe hat der Rand um das Display?',
    topic: 'Displayrand',
    ease: 1,
    options: [
      { value: 'black', label: 'Schwarz' },
      { value: 'white', label: 'Weiß' },
    ],
  },
  {
    id: 'label',
    text: 'Was steht hinten im unteren Teil?',
    topic: 'Schriftzug',
    help: 'Gemeint ist der größere Schriftzug, nicht das Kleingedruckte.',
    ease: 0.9,
    options: [
      { value: 'pro', label: '„iPad Pro“' },
      { value: 'air', label: '„iPad Air“' },
      { value: 'mini', label: '„iPad mini“' },
      { value: 'ipad', label: 'Nur „iPad“' },
      { value: 'none', label: 'Kein Schriftzug' },
    ],
  },
]
