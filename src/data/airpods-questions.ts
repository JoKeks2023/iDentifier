import type { TraitQuestion } from './types'

const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]

export const airpodsQuestions: TraitQuestion[] = [
  {
    id: 'type',
    text: 'Wie sehen sie aus?',
    label: 'Bauform',
    ease: 1,
    // Die drei Bauformen verwechselt man kaum
    error: 0.02,
    options: [
      { value: 'open', label: 'Ohne Silikon', hint: 'Glatte, harte Ohrhörer' },
      { value: 'tips', label: 'Mit Silikonaufsätzen', hint: 'AirPods Pro' },
      { value: 'over', label: 'Kopfhörer mit Bügel', hint: 'AirPods Max' },
    ],
  },
  {
    id: 'stem',
    text: 'Wie lang ist der Stiel?',
    label: 'Stiel',
    ease: 0.95,
    options: [
      { value: 'long', label: 'Lang', hint: 'Deutlich länger als der Kopf, Case ist hochkant' },
      { value: 'short', label: 'Kurz', hint: 'Leicht gebogen, Case ist breiter als hoch' },
    ],
  },
  {
    id: 'connector',
    text: 'Welcher Ladeanschluss ist unten?',
    label: 'Ladeanschluss',
    help: 'Bei Ohrhörern am Ladecase, bei Kopfhörern an der rechten Ohrmuschel.',
    ease: 0.95,
    options: [
      { value: 'lightning', label: 'Lightning', hint: 'Schmal, Kontakte außen am Stecker' },
      { value: 'usbc', label: 'USB-C', hint: 'Oval, wie bei vielen anderen Geräten' },
    ],
  },
  {
    id: 'speaker',
    text: 'Sind unten am Ladecase kleine Lautsprecherlöcher?',
    topic: 'Löcher im Case',
    help: 'Neben dem Ladeanschluss.',
    ease: 0.9,
    options: yesNo,
  },
  {
    id: 'button',
    text: 'Gibt es hinten am Ladecase eine runde Taste?',
    topic: 'Taste am Case',
    help: 'Sie ist flach und weiß wie das Case.',
    ease: 0.9,
    options: yesNo,
  },
  {
    id: 'loop',
    text: 'Hat das Ladecase seitlich eine Öse für ein Band?',
    topic: 'Öse',
    help: 'Ein kleiner Metalleinsatz mit Schlitz.',
    ease: 0.9,
    options: yesNo,
  },
  {
    id: 'print',
    text: 'Was steht hinten auf dem Ladecase?',
    topic: 'Aufdruck',
    help: 'Kleine graue Schrift unter dem Scharnier. Welches Land dort steht, ist egal.',
    ease: 0.92,
    options: [
      { value: 'long', label: 'Langer Text', hint: '„Designed by Apple in California“ und darunter das Land' },
      { value: 'short', label: 'Kurzer Text', hint: 'Nur „Apple • AirPods“' },
    ],
  },
  {
    id: 'light',
    text: 'Wo ist das Lämpchen am Ladecase?',
    topic: 'Lämpchen',
    ease: 0.85,
    options: [
      { value: 'inside', label: 'Innen, zwischen den Ohrhörern' },
      { value: 'front', label: 'Außen auf der Vorderseite' },
    ],
  },
  {
    id: 'anc',
    text: 'Können sie Umgebungsgeräusche unterdrücken?',
    topic: 'Geräuschunterdrückung',
    help: 'Verbinde sie mit dem iPhone und halte im Kontrollzentrum den Lautstärkeregler gedrückt. Dort steht dann „Geräuschunterdrückung“ oder „Geräuschkontrolle“.',
    ease: 0.55,
    options: yesNo,
  },
  {
    id: 'swipe',
    text: 'Ändert sich die Lautstärke, wenn du am Stiel hoch- und runterwischst?',
    topic: 'Wischen am Stiel',
    ease: 0.5,
    options: yesNo,
  },
]
