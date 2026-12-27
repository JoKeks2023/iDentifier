import type { Catalog, ColorFamily, Device, DeviceColor, TraitQuestion } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]

const questions: TraitQuestion[] = [
  {
    id: 'form',
    text: 'Welche Form hat er?',
    label: 'Form',
    help: 'Hat er einen Bildschirm, zählt nur das. Leuchtende Ziffern hinter dem Stoff sind keiner.',
    ease: 1,
    error: 0.015,
    options: [
      { value: 'screen', label: 'Mit Bildschirm', hint: 'Zum Antippen, mit bunten Bildern' },
      { value: 'puck', label: 'Flache Dose', hint: 'Etwa 3 bis 4 cm hoch' },
      { value: 'ball', label: 'Kugel', hint: 'Unten abgeflacht' },
      { value: 'short', label: 'Kurze Säule', hint: 'Etwa 15 cm hoch' },
      { value: 'tall', label: 'Hohe Säule', hint: 'Gut 23 cm hoch und schlank' },
      { value: 'half', label: 'Halbe Kugel', hint: 'Vorne flach, hinten rund' },
      { value: 'drum', label: 'Große Trommel', hint: 'Gut 20 cm hoch, unten ein Durchbruch' },
      { value: 'disc', label: 'Ganz flache Scheibe', hint: 'Nur gut 1 cm hoch' },
      { value: 'plug', label: 'Wie ein Netzteil', hint: 'Steckt direkt in der Steckdose' },
    ],
  },
  {
    id: 'stand',
    text: 'Wie ist er gebaut?',
    label: 'Bauform',
    ease: 1,
    error: 0.025,
    options: [
      { value: 'wedge', label: 'Schräger Bildschirm', hint: 'Dahinter ein Gehäuse aus Stoff wie ein Keil' },
      { value: 'boxy', label: 'Kantiger Kasten', hint: 'Unter dem Bildschirm sitzt ein Lautsprecher' },
      { value: 'swivel', label: 'Dreht sich', hint: 'Bildschirm an einer dicken Säule, dreht sich zu dir' },
      { value: 'float', label: 'Schwebender Bildschirm', hint: 'Dünn, vor einem runden Fuß aus Stoff' },
      { value: 'frame', label: 'Wie ein Bilderrahmen', hint: 'Flach, hängt meist an der Wand' },
      { value: 'round', label: 'Klein und kugelig', hint: 'Wie ein Wecker' },
    ],
  },
  {
    id: 'inch',
    text: 'Wie groß ist der Bildschirm?',
    label: 'Bildschirmgröße',
    help: 'Miss schräg von Ecke zu Ecke.',
    ease: 0.95,
    error: 0.04,
    ordered: true,
    options: [
      { value: 'xs', label: 'Winzig', hint: 'Unter 10 cm' },
      { value: 's', label: 'Klein', hint: 'Etwa 14 cm, wie ein Handy' },
      { value: 'm', label: 'Mittel', hint: '18 bis 22 cm' },
      { value: 'l', label: 'Groß', hint: '25 bis 28 cm, wie ein Tablet' },
      { value: 'xl', label: 'Sehr groß', hint: 'Etwa 40 cm' },
      { value: 'xxl', label: 'Riesig', hint: 'Über 50 cm, wie ein kleiner Fernseher' },
    ],
  },
  {
    id: 'face',
    text: 'Hat er ein Tiergesicht?',
    topic: 'Tiergesicht',
    ease: 1,
    error: 0.01,
    options: [
      { value: 'no', label: 'Nein' },
      { value: 'panda', label: 'Panda' },
      { value: 'tiger', label: 'Tiger' },
      { value: 'owl', label: 'Eule' },
      { value: 'dragon', label: 'Drache' },
    ],
  },
  {
    id: 'cover',
    text: 'Woraus ist er rundum?',
    label: 'Hülle',
    ease: 0.97,
    error: 0.03,
    options: [
      { value: 'fabric', label: 'Stoff', hint: 'Fühlt sich gewebt an' },
      { value: 'plastic', label: 'Glatter Kunststoff', hint: 'Teils mit vielen kleinen Löchern' },
      { value: 'wood', label: 'Holz' },
    ],
  },
  {
    id: 'light',
    text: 'Wo leuchtet er, wenn Alexa zuhört?',
    label: 'Licht',
    help: 'Sag einfach „Alexa“ und schau hin.',
    ease: 0.92,
    error: 0.03,
    options: [
      { value: 'top', label: 'Ring oben' },
      { value: 'bottom', label: 'Ring unten', hint: 'Rund um den Fuß' },
      { value: 'front', label: 'Ring vorne', hint: 'Um die Tasten herum' },
      { value: 'line', label: 'Schmale Linie vorne' },
      { value: 'topline', label: 'Kurze Linie oben', hint: 'An der Kante zur flachen Vorderseite' },
    ],
  },
  {
    id: 'keys',
    text: 'Wo sind die Tasten?',
    label: 'Tasten',
    help: 'Zum Beispiel die zum Stummschalten.',
    ease: 0.95,
    error: 0.03,
    options: [
      { value: 'top', label: 'Oben' },
      { value: 'front', label: 'Vorne' },
      { value: 'side', label: 'An der Seite' },
    ],
  },
  {
    id: 'volume',
    text: 'Wie stellst du ihn lauter?',
    label: 'Lautstärke',
    ease: 0.95,
    error: 0.02,
    options: [
      { value: 'ring', label: 'Oberen Rand drehen' },
      { value: 'buttons', label: 'Tasten + und −' },
      { value: 'voice', label: 'Nur per Sprache' },
    ],
  },
  {
    id: 'clock',
    text: 'Zeigt er vorne die Uhrzeit an?',
    topic: 'Leuchtende Uhr',
    help: 'Die Ziffern leuchten durch den Stoff. In der Alexa-App lässt sich die Anzeige ausschalten.',
    ease: 0.95,
    error: 0.03,
    options: yesNo,
  },
  {
    id: 'size',
    text: 'Wie groß ist die Kugel?',
    label: 'Größe der Kugel',
    ease: 0.95,
    error: 0.03,
    options: [
      { value: 's', label: 'Wie eine Orange', hint: '10 bis 11 cm breit' },
      { value: 'l', label: 'Wie eine Honigmelone', hint: '14 bis 16 cm breit' },
    ],
  },
  {
    id: 'width',
    text: 'Wie breit ist er?',
    label: 'Breite',
    help: 'Miss oben quer über die Mitte.',
    ease: 0.88,
    error: 0.07,
    ordered: true,
    options: [
      { value: 's', label: 'Knapp 7 cm', hint: 'Wie eine Getränkedose' },
      { value: 'm', label: 'Knapp 9 cm' },
      { value: 'l', label: 'Etwa 10 cm' },
    ],
  },
  {
    id: 'jack',
    text: 'Hat er eine Kopfhörerbuchse?',
    topic: 'Kopfhörerbuchse',
    help: 'Eine kleine runde Buchse neben dem Stromkabel.',
    ease: 0.93,
    error: 0.04,
    options: yesNo,
  },
  {
    id: 'camera',
    text: 'Wo sitzt die Kamera?',
    label: 'Kamera',
    ease: 0.95,
    error: 0.03,
    options: [
      { value: 'none', label: 'Keine Kamera' },
      { value: 'center', label: 'In der Mitte' },
      { value: 'corner', label: 'Oben rechts' },
    ],
  },
  {
    id: 'shutter',
    text: 'Lässt sich die Kamera mit einem Schieber abdecken?',
    topic: 'Kameraschieber',
    ease: 0.95,
    error: 0.03,
    options: yesNo,
  },
  {
    id: 'cutout',
    text: 'Welche Form hat das Feld um die Kamera?',
    label: 'Feld um die Kamera',
    ease: 0.85,
    error: 0.07,
    options: [
      { value: 'round', label: 'Rund' },
      { value: 'square', label: 'Eckig' },
    ],
  },
  {
    id: 'follow',
    text: 'Folgt dir das Bild bei Videoanrufen?',
    topic: 'Folgt bei Videoanrufen',
    help: 'Geh beim Anruf ein Stück zur Seite. Wandert der Ausschnitt mit?',
    ease: 0.7,
    error: 0.08,
    options: yesNo,
  },
  {
    id: 'glass',
    text: 'Welche Form hat der Bildschirm?',
    label: 'Bildschirmform',
    ease: 0.98,
    error: 0.01,
    options: [
      { value: 'round', label: 'Rund', hint: 'Füllt die ganze Vorderseite' },
      { value: 'half', label: 'Halber Kreis', hint: 'Darunter ist der Lautsprecher' },
      { value: 'rect', label: 'Eckig' },
    ],
  },
  {
    id: 'rim',
    text: 'Woraus ist der Rahmen?',
    label: 'Rahmen',
    ease: 0.9,
    error: 0.05,
    options: [
      { value: 'plastic', label: 'Kunststoff' },
      { value: 'metal', label: 'Metall', hint: 'Fühlt sich kühl an' },
    ],
  },
]

const black = c('Schwarz', '#232427', 'black')
const white = c('Weiß', '#eeedea', 'white')
const charcoal = c('Anthrazit', '#3a3b3f', 'black', 'gray')
const graphite = c('Graphit', '#46484c', 'gray', 'black')
const gray = c('Hellgrau', '#a9abae', 'gray', 'silver')
const sand = c('Sandstein', '#dcd8d0', 'white', 'silver', 'gray')
const twilight = c('Blaugrau', '#4a5f78', 'blue', 'gray')
const fabric = (x: DeviceColor): DeviceColor => ({ ...x, traits: { cover: 'fabric' } })
const wood = (x: DeviceColor): DeviceColor => ({ ...x, traits: { cover: 'wood' } })
const face = (x: DeviceColor, value: string): DeviceColor => ({ ...x, traits: { face: value } })

type Traits = Device['traits']
const speaker: Traits = { camera: 'none', face: 'no', clock: 'no' }
const tall: Traits = { ...speaker, form: 'tall', cover: 'plastic', light: 'top', volume: 'ring', keys: 'top', width: 'm' }
const short: Traits = { ...speaker, form: 'short', light: 'top', volume: 'buttons', keys: 'top', jack: 'yes' }
const dot: Traits = { ...speaker, form: 'puck', light: 'top', volume: 'buttons', keys: 'top', jack: 'yes' }
const ball: Traits = { ...speaker, form: 'ball', cover: 'fabric', volume: 'buttons', size: 's' }
const dot4: Traits = { ...ball, light: 'bottom', keys: 'top', jack: 'yes' }
const dot5: Traits = { ...dot4, jack: 'no' }
const front: Traits = { ...ball, light: 'front', keys: 'front', jack: 'no' }
const show: Traits = { form: 'screen', face: 'no', clock: 'no', stand: 'wedge', glass: 'rect', volume: 'buttons', keys: 'top' }
const show5: Traits = { ...show, inch: 's', camera: 'corner', shutter: 'yes', follow: 'no' }
const show8: Traits = { ...show, inch: 'm', camera: 'corner', shutter: 'yes' }
const float: Traits = { ...show, stand: 'float', keys: 'side', camera: 'center', shutter: 'no', follow: 'yes' }
const frame: Traits = { form: 'screen', face: 'no', clock: 'no', stand: 'frame', glass: 'rect' }
const round: Traits = { form: 'screen', face: 'no', clock: 'no', stand: 'round', inch: 'xs', volume: 'buttons', keys: 'top' }

const TIP_TALL = 'Der erste Echo und der erste Echo Plus sehen fast gleich aus. Nur der Plus hat eine Kopfhörerbuchse, und Silber gab es nur bei ihm. In der Alexa-App steht der genaue Name.'
const TIP_SHORT = 'Echo (3. Generation) und Echo Plus (2. Generation) stecken im gleichen Gehäuse. Die Nummer auf der Unterseite verrät es: R9P2A5 ist der Echo, L9D29R der Echo Plus. In der Alexa-App steht auch der Name.'
const TIP_DOT = 'Echo Dot 4 und 5 sehen gleich aus. Nur der ältere hat hinten eine Kopfhörerbuchse.'
const TIP_SHOW5 = 'Beim ersten Echo Show 5 ist das Feld um die Kamera rund und es gibt eine Kopfhörerbuchse. Beim zweiten ist das Feld eckig und die Buchse fehlt.'
const TIP_SHOW8 = 'Erste und zweite Generation sind von außen gleich. Nur bei der zweiten wandert das Bild bei Videoanrufen mit dir mit.'
const TIP_STUDIO = 'Die neue Ausgabe mit Kamera kam im Herbst 2026 dazu und sieht sonst genauso aus.'

const d = (id: string, name: string, year: number, modelNumbers: string[], colors: DeviceColor[], traits: Traits, tip?: string): Device => ({ id, name, year, modelNumbers, colors, traits, ...(tip && { tip }) })

export const echoCatalog: Catalog = {
  id: 'echo',
  label: 'Echo',
  hint: 'Lautsprecher und Displays mit Alexa',
  plural: 'Echo-Geräte',
  colorHelp: 'Gemeint ist die Hülle, bei Geräten mit Bildschirm die Rückseite.',
  numberHelp: 'Sie steht ganz klein auf der Unterseite, meist sechs Zeichen wie C2N6L4. Beim Echo Show findest du sie auch hinten.',
  questions,
  devices: [
    d('echo-1', 'Echo (1. Generation)', 2015, ['SK705DI'], [black, white], { ...tall, jack: 'no' }, TIP_TALL),
    d('echo-2', 'Echo (2. Generation)', 2017, ['XC56PY'], [fabric(charcoal), fabric(gray), fabric(sand), wood(c('Eiche', '#c9a877', 'gold', 'yellow', 'orange')), wood(c('Walnuss', '#6b4a35', 'orange', 'black')), { ...c('Rot', '#b3282d', 'red'), traits: { cover: 'fabric' }, rare: true }], { ...short, width: 'm' }, 'Der Echo (2. Generation) ist gut 1 cm schmaler als der Nachfolger, und nur ihn gab es auch in Holz.'),
    d('echo-3', 'Echo (3. Generation)', 2019, ['R9P2A5'], [charcoal, gray, sand, twilight, { ...c('Rot', '#b3282d', 'red'), rare: true }], { ...short, cover: 'fabric', width: 'l' }, TIP_SHORT),
    d('echo-4', 'Echo (4. Generation)', 2020, ['L4S3RE'], [charcoal, white, twilight, { ...c('Rot', '#b3282d', 'red'), rare: true }], { ...dot4, size: 'l' }),
    d('plus-1', 'Echo Plus (1. Generation)', 2017, ['ZE39KL'], [black, white, c('Silber', '#b9bbbe', 'silver', 'gray')], { ...tall, jack: 'yes' }, TIP_TALL),
    d('plus-2', 'Echo Plus (2. Generation)', 2018, ['L9D29R'], [charcoal, gray, sand], { ...short, cover: 'fabric', width: 'l' }, TIP_SHORT),
    d('studio-1', 'Echo Studio (1. Generation)', 2019, ['O2T2V3'], [charcoal, white], { ...speaker, form: 'drum', cover: 'fabric', light: 'top', volume: 'buttons', keys: 'top', jack: 'yes' }),
    d('studio-2', 'Echo Studio (2025)', 2025, ['P8Z7MN'], [graphite, white], { ...front, size: 'l' }, TIP_STUDIO),
    d('studio-camera', 'Echo Studio mit Kamera', 2026, [], [graphite], { ...front, size: 'l', camera: 'center' }, TIP_STUDIO),
    d('dot-1', 'Echo Dot (1. Generation)', 2016, ['S04WQR'], [black], { ...dot, cover: 'plastic', volume: 'ring' }, 'Beim ersten Echo Dot drehst du den oberen Rand, beim zweiten gibt es Tasten für die Lautstärke.'),
    d('dot-2', 'Echo Dot (2. Generation)', 2016, ['RS03QR'], [black, white], { ...dot, cover: 'plastic' }),
    d('dot-3', 'Echo Dot (3. Generation)', 2018, ['C78MP8', 'D9N29T'], [charcoal, gray, sand, c('Pflaume', '#6d4a5c', 'purple', 'red', 'pink')], { ...dot, cover: 'fabric' }),
    d('dot-3-clock', 'Echo Dot mit Uhr (3. Generation)', 2019, [], [sand], { ...dot, cover: 'fabric', clock: 'yes' }),
    d('dot-4', 'Echo Dot (4. Generation)', 2020, ['B7W64E'], [charcoal, white, twilight], dot4, TIP_DOT),
    d('dot-4-clock', 'Echo Dot mit Uhr (4. Generation)', 2020, [], [white, twilight], { ...dot4, clock: 'yes' }, TIP_DOT),
    d('dot-4-kids', 'Echo Dot Kids (4. Generation)', 2020, [], [face(c('Panda', '#f1f0ec', 'white', 'black'), 'panda'), face(c('Tiger', '#e48a35', 'orange'), 'tiger')], { ...dot4, face: ['panda', 'tiger'] }),
    d('dot-5', 'Echo Dot (5. Generation)', 2022, ['C2N6L4'], [charcoal, white, c('Tiefseeblau', '#3c5a76', 'blue')], dot5, TIP_DOT),
    d('dot-5-clock', 'Echo Dot mit Uhr (5. Generation)', 2022, ['C4E8S3'], [white, c('Wolkenblau', '#9fb4c8', 'blue', 'gray')], { ...dot5, clock: 'yes' }, TIP_DOT),
    d('dot-5-kids', 'Echo Dot Kids (5. Generation)', 2022, ['C2N6L4'], [face(c('Eule', '#7fb9c4', 'blue', 'green', 'purple'), 'owl'), face(c('Drache', '#c8403a', 'red', 'orange'), 'dragon')], { ...dot5, face: ['owl', 'dragon'] }),
    d('dot-6', 'Echo Dot (6. Generation)', 2026, [], [graphite, white, c('Agavengrün', '#8fa48f', 'green', 'gray'), c('Korallenrosa', '#e79a8d', 'pink', 'orange', 'red')], { ...ball, light: 'line', keys: 'top' }, 'Der neue Echo Dot hat statt des Leuchtrings nur noch eine schmale Linie vorne.'),
    d('dot-max', 'Echo Dot Max', 2025, ['MA49CA'], [graphite, white, c('Amethyst', '#8d7c9c', 'purple', 'pink')], front),
    d('pop', 'Echo Pop', 2023, ['C2H4R9'], [charcoal, white, c('Lavendel', '#b9aecb', 'purple', 'pink'), c('Petrol', '#2f5c63', 'green', 'blue')], { ...speaker, form: 'half', cover: 'fabric', light: 'topline', volume: 'buttons', keys: 'top', jack: 'no' }),
    d('flex', 'Echo Flex', 2019, ['C77A68'], [white], { ...speaker, form: 'plug', cover: 'plastic', volume: 'voice', keys: 'front', jack: 'yes' }),
    d('input', 'Echo Input', 2018, [], [black, white], { ...speaker, form: 'disc', cover: 'plastic', volume: 'voice', keys: 'top', jack: 'yes' }, 'Er hat keinen eigenen Lautsprecher und braucht eine Anlage oder eine Bluetooth-Box.'),
    d('tap', 'Amazon Tap', 2016, [], [black, white, c('Blau', '#2f6fa8', 'blue'), c('Grün', '#5fa36a', 'green'), c('Magenta', '#b83a78', 'pink', 'purple'), c('Mandarine', '#e8743b', 'orange')], { ...speaker, form: 'short', width: 's', volume: 'buttons' }, 'Er hat einen Akku und steht zum Laden in einer kleinen Schale.'),
    d('show-1', 'Echo Show (1. Generation)', 2017, ['MW46WB'], [black, white], { ...show, stand: 'boxy', inch: 'm', cover: 'plastic', shutter: 'no', follow: 'no' }),
    d('show-2', 'Echo Show (2. Generation)', 2018, ['DW84JL'], [charcoal, sand], { ...show, inch: 'l', cover: 'fabric', shutter: 'no', follow: 'no' }),
    d('show-5-1', 'Echo Show 5 (1. Generation)', 2019, ['H23K37'], [charcoal, sand], { ...show5, jack: 'yes', cutout: 'round' }, TIP_SHOW5),
    d('show-5-2', 'Echo Show 5 (2. Generation)', 2021, ['C76N8S'], [charcoal, white, c('Tiefseeblau', '#3c5a76', 'blue')], { ...show5, jack: 'no', cutout: 'square' }, TIP_SHOW5),
    d('show-5-3', 'Echo Show 5 (3. Generation)', 2023, ['H97N6S'], [charcoal, white, c('Wolkenblau', '#9fb4c8', 'blue', 'gray')], { ...show5, jack: 'no' }),
    d('show-8-1', 'Echo Show 8 (1. Generation)', 2019, ['C7H6N3'], [charcoal, sand], { ...show8, follow: 'no' }, TIP_SHOW8),
    d('show-8-2', 'Echo Show 8 (2. Generation)', 2021, ['A8H3N2'], [charcoal, white], { ...show8, follow: 'yes' }, TIP_SHOW8),
    d('show-8-3', 'Echo Show 8 (3. Generation)', 2023, ['R85SD6'], [charcoal, white], { ...show8, camera: 'center', follow: 'yes' }),
    d('show-8-4', 'Echo Show 8 (4. Generation)', 2025, ['MD6NE4'], [graphite, white], { ...float, inch: 'm' }),
    d('show-10', 'Echo Show 10 (3. Generation)', 2021, ['T4E4AT'], [charcoal, white], { ...show, stand: 'swivel', inch: 'l', camera: 'corner', shutter: 'yes', follow: 'yes' }),
    d('show-11', 'Echo Show 11', 2025, ['E78T24'], [graphite, white], { ...float, inch: 'l' }),
    d('show-15-1', 'Echo Show 15 (1. Generation)', 2021, ['H6Y2A5'], [black], { ...frame, inch: 'xl', camera: 'corner', shutter: 'yes', follow: 'no', rim: 'plastic' }),
    d('show-15-2', 'Echo Show 15 (2. Generation)', 2024, ['CP38RE'], [black], { ...frame, inch: 'xl', camera: 'center', shutter: 'yes', follow: 'yes', rim: 'plastic' }),
    d('show-16', 'Echo Show 16', 2026, [], [c('Aluminium', '#8f9195', 'silver', 'gray', 'black')], { ...frame, inch: 'xl', rim: 'metal' }, 'Er ist deutlich dünner als der Echo Show 15 und hat einen Rahmen aus Aluminium.'),
    d('show-21', 'Echo Show 21', 2024, ['SY7323'], [black], { ...frame, inch: 'xxl', camera: 'center', shutter: 'yes', follow: 'yes', rim: 'plastic' }),
    d('hub', 'Echo Hub', 2024, ['G6A87E'], [white], { ...frame, inch: 'm', camera: 'none', shutter: 'no', follow: 'no' }),
    d('spot-1', 'Echo Spot (2017)', 2017, ['VN94DQ'], [black, white], { ...round, glass: 'round', camera: 'center', shutter: 'no', cover: 'plastic', jack: 'yes' }),
    d('spot-2', 'Echo Spot (2024)', 2024, ['BV84J9'], [black, white, c('Ozeanblau', '#4d7390', 'blue')], { ...round, glass: 'half', camera: 'none', jack: 'no' }),
    d('time', 'Echo Time', 2026, [], [graphite, white, c('Korallenrosa', '#e79a8d', 'pink', 'orange', 'red')], { ...round, glass: 'round', camera: 'none', cover: 'fabric' }),
  ],
}
