import type { Catalog, ColorFamily, DeviceColor } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]
const gray = [c('Silber', '#a9abaf', 'silver', 'gray')]
const TIP_CHROMEBOOK = 'Beide Chromebook Pixel sehen fast gleich aus. Nur das von 2015 hat USB-C, und zwar auf beiden Seiten.'

export const pixelbookCatalog: Catalog = {
  id: 'pixelbook',
  label: 'Tablet & Laptop',
  hint: 'Pixel Tablet, Pixelbook …',
  plural: 'Tablets und Laptops',
  colorHelp: 'Gemeint ist die Rückseite oder der Deckel.',
  numberHelp: 'Beim Laptop steht sie winzig auf der Unterseite, beim Tablet in den Einstellungen unter „Über das Tablet“.',
  questions: [
    {
      id: 'form',
      text: 'Was für ein Gerät ist es?',
      label: 'Art',
      ease: 1,
      error: 0.02,
      options: [
        { value: 'tablet', label: 'Tablet', hint: 'Die Tastatur fehlt oder ist nur angesteckt' },
        { value: 'laptop', label: 'Laptop', hint: 'Klappt normal auf und zu' },
        { value: 'flip', label: 'Laptop zum Umklappen', hint: 'Das Display geht ganz nach hinten' },
      ],
    },
    {
      id: 'lightbar',
      text: 'Ist außen auf dem Deckel oder der Rückseite ein farbiger Leuchtstreifen?',
      topic: 'Leuchtstreifen',
      help: 'Ein schmaler Strich, der blau, rot, gelb und grün leuchtet, wenn das Gerät an ist.',
      ease: 0.9,
      options: yesNo,
    },
    {
      id: 'usbc',
      text: 'Gibt es einen USB-C-Anschluss?',
      topic: 'USB-C',
      help: 'Klein und oval, der Stecker passt in beide Richtungen.',
      ease: 0.95,
      options: yesNo,
    },
    {
      id: 'ribs',
      text: 'Ist die Unterseite gewellt?',
      topic: 'Gewellte Unterseite',
      help: 'Lauter feine Rillen, wie bei einem Waschbrett.',
      ease: 0.95,
      options: yesNo,
    },
    {
      id: 'dots',
      text: 'Sind hinten unten kleine Metallpunkte?',
      topic: 'Kontakte hinten',
      help: 'Unten in der Mitte, für den Lautsprecher zum Anstecken.',
      ease: 0.95,
      options: yesNo,
    },
    {
      id: 'length',
      text: 'Wie lang ist die lange Seite?',
      topic: 'Länge',
      help: 'Miss das Gerät ohne Hülle. Zum Vergleich: Ein A4-Blatt ist 29,7 cm hoch.',
      ease: 0.8,
      ordered: true,
      options: [
        { value: 's', label: 'Unter 25 cm' },
        { value: 'm', label: 'Etwa 26 cm' },
        { value: 'l', label: '29 cm oder mehr' },
      ],
    },
  ],
  devices: [
    { id: 'chromebook-pixel-2013', name: 'Chromebook Pixel (2013)', year: 2013, modelNumbers: [], colors: gray, traits: { form: 'laptop', lightbar: 'yes', usbc: 'no', ribs: 'no', length: 'l' }, tip: TIP_CHROMEBOOK },
    { id: 'chromebook-pixel-2015', name: 'Chromebook Pixel (2015)', year: 2015, modelNumbers: [], colors: gray, traits: { form: 'laptop', lightbar: 'yes', usbc: 'yes', ribs: 'no', length: 'l' }, tip: TIP_CHROMEBOOK },
    { id: 'pixel-c', name: 'Pixel C', year: 2015, modelNumbers: [], colors: gray, traits: { form: 'tablet', lightbar: 'yes', usbc: 'yes', dots: 'no', length: 's' } },
    { id: 'pixelbook', name: 'Pixelbook', year: 2017, modelNumbers: ['C0A'], colors: [c('Silber', '#c9cbce', 'silver', 'white')], traits: { form: 'flip', lightbar: 'no', usbc: 'yes', ribs: 'no', length: 'l' } },
    { id: 'pixel-slate', name: 'Pixel Slate', year: 2018, modelNumbers: ['C1A'], colors: [c('Midnight Blue', '#2c3a4d', 'blue', 'black')], traits: { form: 'tablet', lightbar: 'no', usbc: 'yes', dots: 'no', length: 'l' } },
    { id: 'pixelbook-go', name: 'Pixelbook Go', year: 2019, modelNumbers: ['G021A'], colors: [c('Just Black', '#2d2e31', 'black'), c('Not Pink', '#eccdc2', 'pink')], traits: { form: 'laptop', lightbar: 'no', usbc: 'yes', ribs: 'yes', length: 'l' } },
    { id: 'pixel-tablet', name: 'Pixel Tablet', year: 2023, modelNumbers: ['GTU8P'], colors: [c('Porcelain', '#e9e3d8', 'white', 'gold'), c('Hazel', '#7b8078', 'gray', 'green'), c('Rose', '#eac3bd', 'pink')], traits: { form: 'tablet', lightbar: 'no', usbc: 'yes', dots: 'yes', length: 'm' } },
  ],
}
