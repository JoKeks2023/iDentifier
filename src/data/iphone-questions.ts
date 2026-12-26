import type { TraitQuestion } from './types'

export const iphoneQuestions: TraitQuestion[] = [
  {
    id: 'front',
    text: 'Wie sieht die Vorderseite aus?',
    help: 'Das erkennst du auch, wenn das iPhone ausgeschaltet ist.',
    ease: 1,
    options: [
      { value: 'home', label: 'Home-Button', hint: 'Runder Knopf unter dem Display' },
      { value: 'notch', label: 'Notch', hint: 'Schwarze Einkerbung am oberen Rand' },
      { value: 'island', label: 'Dynamic Island', hint: 'Schwarze Pille, rundum vom Display umgeben' },
      { value: 'fold', label: 'Zum Aufklappen', hint: 'Faltbares Display' },
    ],
  },
  {
    id: 'camera',
    text: 'Wie sehen die Kameras hinten aus?',
    ease: 1,
    options: [
      { value: 'single', label: 'Eine Kamera' },
      { value: 'single-bar', label: 'Eine Kamera im breiten Balken' },
      { value: 'dual-horizontal', label: 'Zwei nebeneinander' },
      { value: 'dual-pill', label: 'Zwei untereinander, schmale Insel' },
      { value: 'dual-square', label: 'Zwei untereinander im Quadrat' },
      { value: 'dual-diagonal', label: 'Zwei diagonal im Quadrat' },
      { value: 'dual-bar', label: 'Zwei im breiten Balken' },
      { value: 'triple-square', label: 'Drei im Quadrat' },
      { value: 'triple-bar', label: 'Drei im breiten Balken' },
    ],
  },
  {
    id: 'size',
    text: 'Wie hoch ist das iPhone?',
    help: 'Miss die lange Seite ohne Hülle. Zum Vergleich: Eine Bankkarte ist 8,6 cm lang.',
    ease: 0.65,
    options: [
      { value: 'xs', label: 'Unter 12 cm', hint: 'Sehr klein' },
      { value: 's', label: '12 bis 13,5 cm', hint: 'Klein' },
      { value: 'm', label: '13,5 bis 15,3 cm', hint: 'Normal' },
      { value: 'l', label: 'Über 15,3 cm', hint: 'Groß (Plus, Max, Air)' },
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
    id: 'edges',
    text: 'Wie fühlt sich der Rahmen an den Seiten an?',
    ease: 0.9,
    options: [
      { value: 'flat', label: 'Flach', hint: 'Gerade Kanten, bleibt fast auf der Seite stehen' },
      { value: 'round', label: 'Abgerundet', hint: 'Liegt weich in der Hand' },
    ],
  },
  {
    id: 'back',
    text: 'Woraus ist die Rückseite?',
    ease: 0.75,
    options: [
      { value: 'metal', label: 'Metall', hint: 'Kühl und matt, eventuell mit Streifen' },
      { value: 'metal-glass', label: 'Metall mit Glasfeld', hint: 'Metallgehäuse, unten ein Rechteck aus Glas' },
      { value: 'glossy', label: 'Glänzendes Glas', hint: 'Spiegelt und zeigt Fingerabdrücke' },
      { value: 'matte', label: 'Mattes Glas', hint: 'Samtig und kaum spiegelnd' },
      { value: 'plastic', label: 'Kunststoff' },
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
    id: 'jack',
    text: 'Gibt es einen runden Kopfhöreranschluss?',
    topic: 'Kopfhöreranschluss',
    ease: 0.95,
    options: [
      { value: 'yes', label: 'Ja' },
      { value: 'no', label: 'Nein' },
    ],
  },
  {
    id: 'backMark',
    text: 'Was steht hinten beim Schriftzug „iPhone“?',
    topic: 'Schriftzug',
    help: 'Der Schriftzug steht im unteren Teil der Rückseite.',
    ease: 0.8,
    options: [
      { value: 's', label: 'Ein kleines „S“ im Quadrat' },
      { value: 'se', label: '„SE“' },
      { value: 'none', label: 'Nichts davon' },
    ],
  },
  {
    id: 'backText',
    text: 'Wie sieht der Schriftzug „iPhone“ hinten aus?',
    topic: 'Schriftzug',
    ease: 0.7,
    options: [
      { value: 'gray', label: 'Mattgrau' },
      { value: 'chrome', label: 'Silbern glänzend wie das Apple-Logo' },
    ],
  },
  {
    id: 'antenna',
    text: 'Wo sind die schmalen schwarzen Striche im Metallrahmen?',
    topic: 'Striche im Rahmen',
    ease: 0.7,
    options: [
      { value: 'top', label: 'Einer oben, neben dem Kopfhöreranschluss' },
      { value: 'sides', label: 'Nur an den Seiten, je zwei links und rechts' },
    ],
  },
  {
    id: 'logo',
    text: 'Wo sitzt das Apple-Logo auf der Rückseite?',
    topic: 'Apple-Logo',
    ease: 0.85,
    options: [
      { value: 'upper', label: 'Im oberen Drittel' },
      { value: 'center', label: 'Genau in der Mitte' },
    ],
  },
  {
    id: 'earpiece',
    text: 'Wo ist der Hörer-Schlitz in der Notch?',
    topic: 'Hörer',
    help: 'Gemeint ist der Lautsprecher, den du dir beim Telefonieren ans Ohr hältst.',
    ease: 0.75,
    options: [
      { value: 'middle', label: 'Mitten in der Notch' },
      { value: 'edge', label: 'Ganz oben am Rand' },
    ],
  },
  {
    id: 'action',
    text: 'Was ist links oben am Rahmen, über den Lautstärketasten?',
    topic: 'Links oben',
    ease: 0.9,
    options: [
      { value: 'switch', label: 'Ein Schalter zum Umlegen', hint: 'Klingeln oder stumm' },
      { value: 'button', label: 'Eine kleine Taste zum Drücken', hint: 'Aktionstaste' },
    ],
  },
  {
    id: 'cameraControl',
    text: 'Gibt es rechts unten am Rahmen eine flache Kamerataste?',
    topic: 'Kamerataste',
    help: 'Sie sitzt rechts unterhalb der Seitentaste und liegt bündig im Rahmen.',
    ease: 0.9,
    options: [
      { value: 'yes', label: 'Ja' },
      { value: 'no', label: 'Nein' },
    ],
  },
  {
    id: 'grille',
    text: 'Wie viele Löcher sind unten links und rechts vom Ladeanschluss?',
    topic: 'Löcher unten',
    ease: 0.8,
    options: [
      { value: 'even', label: 'Auf beiden Seiten gleich viele' },
      { value: 'uneven', label: 'Links weniger als rechts' },
    ],
  },
  {
    id: 'magsafe',
    text: 'Haftet MagSafe-Zubehör an der Rückseite?',
    topic: 'MagSafe',
    help: 'Zum Beispiel ein MagSafe-Ladegerät, ohne Hülle getestet.',
    ease: 0.6,
    options: [
      { value: 'yes', label: 'Ja' },
      { value: 'no', label: 'Nein' },
    ],
  },
  {
    id: 'sim',
    text: 'Wo ist der SIM-Karten-Einschub?',
    topic: 'SIM-Einschub',
    help: 'Erkennbar am winzigen Loch im Rahmen. Blick auf das Display.',
    ease: 0.75,
    options: [
      { value: 'top', label: 'Oben' },
      { value: 'right', label: 'Rechte Seite' },
      { value: 'left', label: 'Linke Seite' },
      { value: 'none', label: 'Es gibt keinen' },
    ],
  },
]
