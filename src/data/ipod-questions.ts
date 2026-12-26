import type { TraitQuestion } from './types'

const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]

export const ipodQuestions: TraitQuestion[] = [
  {
    id: 'kind',
    text: 'Wie sieht er aus?',
    ease: 1,
    error: 0.03,
    // Die Bauformen verwechselt man kaum
    options: [
      { value: 'touch', label: 'Wie ein iPhone', hint: 'Großer Touchscreen mit runder Taste' },
      { value: 'wheel', label: 'Mit Bedienrad', hint: 'Display oben, rundes Rad darunter' },
      { value: 'tiny', label: 'Mini-Touchscreen', hint: 'Kleiner als eine Scheckkarte' },
      { value: 'none', label: 'Ohne Display', hint: 'iPod shuffle' },
    ],
  },
  {
    id: 'body',
    text: 'Wie groß ist er?',
    ease: 0.9,
    error: 0.08,
    options: [
      { value: 'big', label: 'Etwa 10 × 6 cm', hint: 'Ein iPod oder iPod classic' },
      { value: 'mini', label: 'Etwa 9 × 5 cm', hint: 'Rundes Alugehäuse, gut 1 cm dick' },
      { value: 'slim', label: 'Etwa 9 × 4 cm', hint: 'Schmal und dünn' },
      { value: 'fat', label: 'Etwa 7 × 5 cm', hint: 'Fast quadratisch' },
    ],
  },
  {
    id: 'controls',
    text: 'Wo sind Menu, Play und die Pfeile?',
    ease: 0.95,
    error: 0.04,
    options: [
      { value: 'on', label: 'Auf dem Rad', hint: 'Das Rad selbst lässt sich drücken' },
      { value: 'row', label: 'In einer Reihe', hint: 'Vier runde Tasten über dem Rad' },
      { value: 'around', label: 'Rund ums Rad', hint: 'Eigene Tasten im Kreis' },
    ],
  },
  {
    id: 'clip',
    text: 'Welcher shuffle ist es?',
    ease: 1,
    error: 0.03,
    options: [
      { value: 'stick', label: 'Weißer Stick', hint: 'Unten steckt ein USB-Stecker unter der Kappe' },
      { value: 'wide', label: 'Querformat', hint: 'Rad links, Aluminium mit Clip' },
      { value: 'bare', label: 'Ohne Tasten', hint: 'Schmal, gesteuert am Kopfhörerkabel' },
      { value: 'square', label: 'Fast quadratisch', hint: 'Das Rad füllt die Vorderseite' },
    ],
  },
  {
    id: 'shape',
    text: 'Welche Form hat das Display?',
    ease: 1,
    options: [
      { value: 'square', label: 'Quadratisch', hint: 'Keine Taste vorne, Clip hinten' },
      { value: 'tall', label: 'Hochkant', hint: 'Darunter eine kleine runde Taste' },
    ],
  },
  {
    id: 'screen',
    text: 'Wie groß ist das Display?',
    help: 'Miss die Bildfläche schräg von Ecke zu Ecke.',
    ease: 0.85,
    options: [
      { value: '3', label: 'Knapp 9 cm', hint: '3,5 Zoll, Rückseite verspiegelt' },
      { value: '4', label: 'Gut 10 cm', hint: '4 Zoll, Rückseite aus mattem Aluminium' },
    ],
  },
  {
    id: 'camera',
    text: 'Ist hinten eine Kamera?',
    topic: 'Kamera hinten',
    ease: 0.95,
    error: 0.02,
    options: yesNo,
  },
  {
    id: 'volume',
    text: 'Gibt es seitlich Tasten für die Lautstärke?',
    topic: 'Lautstärketasten',
    ease: 0.9,
    options: yesNo,
  },
  {
    id: 'loop',
    text: 'Ist hinten in der Ecke ein runder Knopf für eine Schlaufe?',
    topic: 'Schlaufenknopf',
    help: 'Er sitzt unten und springt heraus, wenn man ihn drückt.',
    ease: 0.9,
    options: yesNo,
  },
  {
    id: 'shell',
    text: 'Woraus ist die Vorderseite?',
    ease: 0.85,
    options: [
      { value: 'plastic', label: 'Glänzender Kunststoff' },
      { value: 'metal', label: 'Aluminium', hint: 'Kühl, matt oder poliert' },
    ],
  },
  {
    id: 'portrait',
    text: 'Ist das Display hochkant?',
    topic: 'Display hochkant',
    ease: 0.9,
    options: yesNo,
  },
  {
    id: 'wide',
    text: 'Füllt das Display fast die ganze Breite aus?',
    topic: 'Breites Display',
    help: 'Beim älteren iPod bleibt links und rechts je über 1 cm Rand.',
    ease: 0.8,
    options: yesNo,
  },
  {
    id: 'redwheel',
    text: 'Ist das Bedienrad rot?',
    topic: 'Rotes Rad',
    ease: 0.9,
    options: yesNo,
  },
  {
    id: 'turns',
    text: 'Dreht sich das Rad wirklich mit?',
    topic: 'Rad dreht sich',
    help: 'Beim Nachfolger gleitet der Finger nur darüber.',
    ease: 0.85,
    options: yesNo,
  },
  {
    id: 'display',
    text: 'Zeigt das Display Farben?',
    topic: 'Farbdisplay',
    help: 'Dafür muss der iPod angehen.',
    ease: 0.65,
    options: yesNo,
  },
  {
    id: 'labels',
    text: 'Welche Farbe hat die Schrift auf dem Rad?',
    topic: 'Schrift',
    ease: 0.8,
    options: [
      { value: 'gray', label: 'Grau' },
      { value: 'match', label: 'Wie das Gehäuse' },
    ],
  },
  {
    id: 'engraved',
    text: 'Steht hinten eine Speichergröße, etwa „4GB“?',
    topic: 'Speicher eingraviert',
    ease: 0.9,
    options: yesNo,
  },
  {
    id: 'thick',
    text: 'Wie dick ist er?',
    ease: 0.8,
    options: [
      { value: 'thin', label: 'Gut 10 mm' },
      { value: 'thick', label: 'Gut 13 mm' },
    ],
  },
  {
    id: 'capacity',
    text: 'Welche Speichergröße steht hinten?',
    topic: 'Speicher',
    help: 'Sie ist klein in die Rückseite graviert. Sonst findest du sie unter „Einstellungen“ und „Info“.',
    ease: 0.4,
    options: ['1', '2', '4', '5', '6', '8', '10', '15', '16', '20', '30', '32', '40', '60', '64', '80', '120', '160'].map((x) => ({ value: x, label: `${x} GB` })),
  },
]
