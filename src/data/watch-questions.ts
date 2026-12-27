import type { TraitQuestion } from './types'

export const watchQuestions: TraitQuestion[] = [
  {
    id: 'front',
    text: 'Wie sieht die Uhr von vorne aus?',
    label: 'Vorderseite',
    ease: 1,
    // Ultra, alte und neue Gehäuse verwechselt man kaum
    error: 0.02,
    options: [
      { value: 'square', label: 'Eckiges Displaybild', hint: 'Breiter schwarzer Rand rundum' },
      { value: 'round', label: 'Runde Displayecken', hint: 'Das Bild folgt der Form des Gehäuses' },
      { value: 'ultra', label: 'Ultra', hint: 'Flaches Glas mit Metallrand, orange Taste links' },
    ],
  },
  {
    id: 'crown',
    text: 'Was ist auf dem Drehrad an der Seite?',
    topic: 'Drehrad',
    help: 'Gemeint ist die Digital Crown.',
    ease: 0.95,
    options: [
      { value: 'plain', label: 'Nichts Farbiges', hint: 'Oder ein Ring in der Gehäusefarbe' },
      { value: 'red-dot', label: 'Roter Punkt' },
      { value: 'red-ring', label: 'Roter Ring' },
      { value: 'orange-ring', label: 'Oranger Ring' },
    ],
  },
  {
    id: 'size',
    text: 'Welche Größe steht auf der Rückseite?',
    topic: 'Größe',
    help: 'Die winzige Schrift rund um den Sensor. Mit der Handykamera heranzoomen hilft.',
    ease: 0.6,
    error: 0.04,
    ordered: true,
    options: [
      { value: '38', label: '38 mm' },
      { value: '40', label: '40 mm' },
      { value: '41', label: '41 mm' },
      { value: '42', label: '42 mm' },
      { value: '44', label: '44 mm' },
      { value: '45', label: '45 mm' },
      { value: '46', label: '46 mm' },
      { value: '49', label: '49 mm' },
    ],
  },
  {
    id: 'finish',
    text: 'Glänzt das Gehäuse?',
    topic: 'Gehäuse',
    ease: 0.85,
    options: [
      { value: 'matte', label: 'Nein, matt', hint: 'Aluminium oder gebürstetes Titan' },
      { value: 'shiny', label: 'Ja, es spiegelt', hint: 'Edelstahl, Keramik oder poliert' },
    ],
  },
  {
    id: 'back',
    text: 'Woraus ist die Rückseite rund um den Sensor?',
    topic: 'Rückseite',
    ease: 0.8,
    options: [
      { value: 'glossy', label: 'Glatt und glänzend', hint: 'Keramik oder glänzender Kunststoff' },
      { value: 'metal', label: 'Metall', hint: 'Wie das übrige Gehäuse' },
      { value: 'nylon', label: 'Matter Kunststoff', hint: 'In der Farbe des Gehäuses' },
    ],
  },
  {
    id: 'border',
    text: 'Wie breit ist der schwarze Rand um das Displaybild?',
    topic: 'Displayrand',
    help: 'Am besten bei einem hellen Bild, zum Beispiel einem Foto-Zifferblatt.',
    ease: 0.45,
    options: [
      { value: 'wide', label: 'Gut sichtbar', hint: 'Etwa 3 mm' },
      { value: 'thin', label: 'Kaum vorhanden', hint: 'Das Bild geht fast bis in die Rundung' },
    ],
  },
  {
    id: 'aod',
    text: 'Bleibt die Uhrzeit sichtbar, wenn du den Arm senkst?',
    topic: 'Immer-an-Display',
    help: 'Das Display wird dabei nur dunkler. Geht nur, wenn die Uhr läuft.',
    ease: 0.5,
    options: [
      { value: 'yes', label: 'Ja' },
      { value: 'no', label: 'Nein, es wird ganz schwarz' },
    ],
  },
  {
    id: 'series',
    text: 'Welche Serie steht auf der Rückseite?',
    label: 'Serie',
    help: 'Die winzige Schrift rund um den Sensor. Mit der Handykamera heranzoomen hilft.',
    // Absichtlich niedrig: erst fragen, was man auf einen Blick sieht.
    ease: 0.13,
    // Schwer zu finden, aber leicht zu lesen
    error: 0.04,
    options: [
      { value: '1', label: 'Series 1' },
      { value: '2', label: 'Series 2' },
      { value: '3', label: 'Series 3' },
      { value: '4', label: 'Series 4' },
      { value: '5', label: 'Series 5' },
      { value: '6', label: 'Series 6' },
      { value: '7', label: 'Series 7' },
      { value: '8', label: 'Series 8' },
      { value: '9', label: 'Series 9' },
      { value: '10', label: 'Series 10' },
      { value: '11', label: 'Series 11' },
      { value: '12', label: 'Series 12' },
      { value: 'se', label: 'SE' },
      { value: 'none', label: 'Dort steht keine Serie' },
    ],
  },
]
