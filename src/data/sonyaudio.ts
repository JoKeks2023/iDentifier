import type { Catalog, ColorFamily, Device, DeviceColor } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
const yesNo = [
  { value: 'yes', label: 'Ja' },
  { value: 'no', label: 'Nein' },
]

type Traits = Device['traits']

const black = c('Black', '#25262a', 'black')
const white = c('White', '#f1f0ec', 'white')
const blue = (hex = '#3a4a68') => c('Blue', hex, 'blue')
const gray = (hex = '#8d8b88') => c('Gray', hex, 'gray')
const platinum = c('Platinum Silver', '#d9d5cd', 'silver', 'white')
const midnight = c('Midnight Blue', '#2b3650', 'blue', 'black')
const pastelPink = c('Pink', '#ebc9c8', 'pink')

// Merkmale, die sich ganze Baureihen teilen
const over: Traits = { kind: 'over', jack: 'yes' }
const top: Traits = { ...over, playkeys: 'no' }
const simple: Traits = { ...over, playkeys: 'yes', port: 'usbc', portside: 'left', label: 'ncamb', keys: '1' }
const on: Traits = { kind: 'on', playkeys: 'yes', jack: 'no', label: 'none', portside: 'right' }
const buds: Traits = { kind: 'buds', port: 'usbc', wing: 'no', nfc: 'no' }

const TIP_XM3 = 'WH-1000XM3 und WH-1000XM4 sind fast gleich gebaut. An der linken Muschel steht beim XM3 „NC/AMBIENT“ und beim XM4 „CUSTOM“.'
const TIP_XM5 = 'Beim WH-1000XM5 ist der Einschaltknopf länglich, und die Muscheln lassen sich nur flach drehen. Beim WH-1000XM6 ist er rund, und der Kopfhörer lässt sich zusammenklappen. Beim XM5 steht YY2954 innen am Bügel, beim XM6 steht YY2984 hinter dem rechten Ohrpolster.'
const TIP_CH5 = 'Beim WH-CH510 ist der Bügel innen nur aus Kunststoff, beim WH-CH520 ist er gepolstert. Beim WH-CH530 ist der Schriftzug am Bügel eingeprägt, beim WH-CH520 aufgedruckt.'
const TIP_CH4 = 'Die Muscheln vom WH-CH500 lassen sich flach drehen. Der WH-CH400 ist mit 107 g deutlich leichter als der WH-CH500 mit 140 g, und nur ihn gibt es in Rot.'
const TIP_CH7 = 'Beim WH-CH710N ist der Einschaltknopf länglich, und auf der linken Muschel ist ein kleines „N“ aufgedruckt. Beim WH-CH720N ist der Knopf rund, und das „N“ fehlt.'
const TIP_XB = 'An der linken Muschel steht beim WH-XB900N „CUSTOM“ und beim WH-XB910N „NC/AMB“. Nur beim WH-XB900N ist dort auch ein kleines „N“ aufgedruckt.'
const TIP_WF5 = 'Der WF-1000XM5 glänzt rund um die matte Fläche zum Tippen. WF-1000XM4 und WF-1000XM6 sind ganz matt. Hinten am Case haben XM5 und XM6 eine kleine Taste, der XM4 nicht.'
const TIP_C5 = 'Beim WF-C500 schimmert der Deckel vom Case durch, beim WF-C510 nicht. Nur der WF-C510 hat hinten am Case eine Taste.'
const TIP_C7 = 'Beim WF-C700N drückst du eine Taste am Ohrhörer, beim WF-C710N reicht Antippen.'
const TIP_RING = 'Die ersten LinkBuds halten mit einer kleinen Schlaufe im Ohr, die LinkBuds Open mit einem spitzen Flügel. Nur bei den ersten öffnet ein Knopf den Deckel vom Case.'

export const sonyAudioCatalog: Catalog = {
  id: 'sonyaudio',
  label: 'Sony-Kopfhörer',
  hint: 'Mit Bügel oder als Ohrhörer',
  plural: 'Sony-Kopfhörer',
  colorHelp: 'Gemeint ist die Außenseite der Muscheln oder Ohrhörer, nicht das Case.',
  numberHelp: 'Bei Kopfhörern mit Bügel steht sie innen am Bügel, manchmal auch unter dem Polster. Bei Ohrhörern steht sie innen im Ladecase oder unten darauf. Sie beginnt mit „WH-“, „WF-“, „MDR-“ oder „YY“.',
  questions: [
    {
      id: 'kind',
      text: 'Wie trägst du den Kopfhörer?',
      topic: 'Bauart',
      ease: 1,
      error: 0.03,
      options: [
        { value: 'over', label: 'Mit Bügel, um das Ohr', hint: 'Die Polster umschließen das ganze Ohr' },
        { value: 'on', label: 'Mit Bügel, auf dem Ohr', hint: 'Die Polster sind kleiner und liegen auf' },
        { value: 'buds', label: 'Als Stöpsel im Ohr', hint: 'Zwei einzelne Ohrhörer' },
        { value: 'ring', label: 'Als Ring im Ohr', hint: 'In der Mitte ist ein Loch' },
        { value: 'clip', label: 'Als Klammer am Ohr', hint: 'Sie greift um den Rand vom Ohr' },
      ],
    },
    {
      id: 'label',
      text: 'Was steht neben den Tasten an der Muschel?',
      topic: 'Aufdruck an der Taste',
      help: 'Schau auf den unteren Rand der Muscheln. Die Schrift ist klein.',
      ease: 0.95,
      options: [
        { value: 'ncamb', label: 'NC/AMB' },
        { value: 'ambient', label: 'NC/AMBIENT' },
        { value: 'custom', label: 'CUSTOM' },
        { value: 'ult', label: 'ULT', hint: 'Daneben gibt es noch NC/AMB' },
        { value: 'two', label: 'NC und AMBIENT SOUND', hint: 'Zwei getrennte Tasten' },
        { value: 'nc', label: 'Nur NC' },
        { value: 'none', label: 'Nichts davon' },
      ],
    },
    {
      id: 'fold',
      text: 'Lassen sich die Muscheln nach innen zum Bügel klappen?',
      topic: 'Zusammenklappen',
      help: 'Flach drehen zählt nicht. Klapp vorsichtig und drück nicht mit Kraft.',
      ease: 0.95,
      options: [
        { value: 'yes', label: 'Ja', hint: 'Er wird dann viel kleiner' },
        { value: 'no', label: 'Nein', hint: 'Sie drehen sich höchstens flach' },
      ],
    },
    {
      id: 'playkeys',
      text: 'Hat eine der Muscheln Tasten für Plus und Minus?',
      topic: 'Plus und Minus',
      ease: 1,
      options: [
        { value: 'yes', label: 'Ja', hint: 'Damit stellst du lauter und leiser' },
        { value: 'no', label: 'Nein', hint: 'Du streichst mit dem Finger über die Muschel' },
      ],
    },
    {
      id: 'keys',
      text: 'Wie viele Tasten hat die linke Muschel?',
      topic: 'Tasten links',
      help: 'Auch der Knopf zum Einschalten zählt mit.',
      ease: 0.95,
      ordered: true,
      options: [
        { value: '1', label: 'Eine' },
        { value: '2', label: 'Zwei' },
        { value: '3', label: 'Drei' },
      ],
    },
    {
      id: 'power',
      text: 'Welche Form hat der Knopf zum Einschalten?',
      topic: 'Einschaltknopf',
      ease: 0.95,
      options: [
        { value: 'round', label: 'Rund', hint: 'Er liegt etwas vertieft' },
        { value: 'long', label: 'Länglich', hint: 'Wie die Taste daneben' },
      ],
    },
    {
      id: 'nfc',
      text: 'Ist außen ein kleines, geschwungenes „N“ aufgedruckt?',
      topic: 'N-Zeichen',
      help: 'Bei Kopfhörern mit Bügel sitzt es auf einer der Muscheln, bei Ohrhörern auf dem Case. Das „N“ von „SONY“ ist nicht gemeint.',
      ease: 0.9,
      options: [
        { value: 'yes', label: 'Ja', hint: 'Es sieht aus wie ein N aus einem Band' },
        { value: 'no', label: 'Nein' },
      ],
    },
    {
      id: 'port',
      text: 'Welcher Anschluss ist zum Laden da?',
      topic: 'Ladeanschluss',
      help: 'Bei Ohrhörern sitzt er am Case.',
      ease: 0.95,
      options: [
        { value: 'usbc', label: 'USB-C', hint: 'Oval, der Stecker passt beidseitig' },
        { value: 'micro', label: 'Micro-USB', hint: 'Oben schmaler, der Stecker passt nur auf eine Art' },
      ],
    },
    {
      id: 'portside',
      text: 'An welcher Muschel steckst du das Ladekabel ein?',
      topic: 'Seite der Ladebuchse',
      help: 'Welche Seite links ist, siehst du am „L“ und „R“ am Kopfhörer.',
      ease: 0.95,
      options: [
        { value: 'left', label: 'An der linken' },
        { value: 'right', label: 'An der rechten' },
      ],
    },
    {
      id: 'jack',
      text: 'Gibt es ein rundes Loch für ein Kopfhörerkabel?',
      topic: 'Kabelanschluss',
      help: 'Es ist so groß wie der Kopfhöreranschluss am Laptop.',
      ease: 0.95,
      options: yesNo,
    },
    {
      id: 'padding',
      text: 'Ist der Bügel innen gepolstert?',
      topic: 'Polster am Bügel',
      ease: 1,
      options: [
        { value: 'yes', label: 'Ja', hint: 'Oben am Kopf ist er weich' },
        { value: 'no', label: 'Nein', hint: 'Nur glatter Kunststoff' },
      ],
    },
    {
      id: 'logo',
      text: 'Wie ist der Schriftzug „SONY“ auf dem Bügel gemacht?',
      topic: 'Schriftzug am Bügel',
      help: 'Fahr mit dem Fingernagel darüber.',
      ease: 0.85,
      options: [
        { value: 'engraved', label: 'Eingeprägt', hint: 'Du spürst eine Vertiefung' },
        { value: 'printed', label: 'Aufgedruckt', hint: 'Die Stelle ist glatt' },
      ],
    },
    {
      id: 'weight',
      text: 'Wie schwer ist der Kopfhörer?',
      topic: 'Gewicht',
      help: 'Leg ihn ohne Kabel auf eine Küchenwaage.',
      ease: 0.6,
      ordered: true,
      options: [
        { value: 'xs', label: 'Unter 120 g' },
        { value: 's', label: '120 bis 170 g' },
        { value: 'm', label: '180 bis 210 g' },
        { value: 'l', label: '215 bis 265 g' },
        { value: 'xl', label: 'Mehr als 265 g' },
      ],
    },
    {
      id: 'wing',
      text: 'Steht am Ohrhörer oben ein Bogen aus Silikon ab?',
      topic: 'Silikonbogen',
      help: 'Er hält den Ohrhörer beim Sport fest. Der Stöpsel für das Ohr ist nicht gemeint.',
      ease: 0.95,
      options: yesNo,
    },
    {
      id: 'press',
      text: 'Hat der Ohrhörer außen eine Taste zum Drücken?',
      topic: 'Taste am Ohrhörer',
      help: 'Eine Taste gibt spürbar nach. Sonst tippst du nur auf eine glatte Fläche.',
      ease: 0.95,
      options: [
        { value: 'yes', label: 'Ja, sie klickt' },
        { value: 'no', label: 'Nein, nur zum Antippen' },
      ],
    },
    {
      id: 'case',
      text: 'Welche Form hat das Ladecase?',
      topic: 'Case',
      ease: 0.95,
      options: [
        { value: 'tube', label: 'Wie eine liegende Rolle', hint: 'Länglich und rundum rund' },
        { value: 'small', label: 'Kompakt', hint: 'Etwa 6 × 4 cm' },
        { value: 'square', label: 'Fast quadratisch', hint: 'Etwa 5 × 5 cm' },
        { value: 'large', label: 'Groß', hint: 'Etwa 6 bis 8 cm breit und 6 cm hoch' },
        { value: 'long', label: 'Sehr lang', hint: 'Etwa 10 cm, wie ein Brillenetui' },
      ],
    },
    {
      id: 'lid',
      text: 'Wie sieht der Deckel vom Case aus?',
      topic: 'Case-Deckel',
      ease: 1,
      options: [
        { value: 'plain', label: 'Wie der Rest vom Case' },
        { value: 'clear', label: 'Durchscheinend', hint: 'Licht schimmert hindurch' },
        { value: 'copper', label: 'Kupferfarben' },
        { value: 'turn', label: 'Er dreht sich zur Seite', hint: 'Er klappt nicht nach oben' },
      ],
    },
    {
      id: 'casebutton',
      text: 'Hat das Case außen eine kleine Taste?',
      topic: 'Taste am Case',
      help: 'Meist sitzt sie hinten. Der Ladeanschluss und das Lämpchen zählen nicht.',
      ease: 0.95,
      options: yesNo,
    },
    {
      id: 'opener',
      text: 'Öffnet ein Knopf den Deckel vom Case?',
      topic: 'Knopf für den Deckel',
      ease: 0.95,
      options: [
        { value: 'yes', label: 'Ja', hint: 'Du drückst, und der Deckel springt auf' },
        { value: 'no', label: 'Nein', hint: 'Du klappst ihn einfach hoch' },
      ],
    },
    {
      id: 'finish',
      text: 'Glänzen die Ohrhörer außen?',
      topic: 'Oberfläche',
      ease: 0.85,
      options: [
        { value: 'glossy', label: 'Ja, sie spiegeln' },
        { value: 'matte', label: 'Nein, sie sind matt' },
      ],
    },
  ],
  devices: [
    { id: 'mdr-1000x', name: 'Sony MDR-1000X', year: 2016, modelNumbers: ['MDR-1000X'], colors: [black, c('Gray Beige', '#d3c7b4', 'gold', 'white')], traits: { ...top, label: 'two', keys: '3', port: 'micro', weight: 'xl', fold: 'yes', nfc: 'yes', portside: 'right' }, tip: 'Nur der MDR-1000X hat links drei Tasten mit „NC“ und „AMBIENT SOUND“. Beim Nachfolger WH-1000XM2 sind beide in einer Taste vereint.' },
    { id: 'wh-1000xm2', name: 'Sony WH-1000XM2', year: 2017, modelNumbers: ['WH-1000XM2'], colors: [black, c('Champagne Gold', '#cdbfa9', 'gold', 'silver')], traits: { ...top, label: 'ambient', keys: '2', port: 'micro', weight: 'xl', fold: 'yes', power: 'long', nfc: 'yes', portside: 'right' }, tip: 'WH-1000XM2 und WH-1000XM3 haben die gleiche Beschriftung. Der XM2 lädt über Micro-USB, der XM3 über USB-C.' },
    { id: 'wh-1000xm3', name: 'Sony WH-1000XM3', year: 2018, modelNumbers: ['WH-1000XM3'], colors: [black, platinum], traits: { ...top, label: 'ambient', keys: '2', port: 'usbc', fold: 'yes', weight: 'l', power: 'long', nfc: 'yes', portside: 'right' }, tip: TIP_XM3 },
    { id: 'wh-1000xm4', name: 'Sony WH-1000XM4', year: 2020, modelNumbers: ['WH-1000XM4'], colors: [black, platinum, midnight, { ...c('Silent White', '#f0eee9', 'white'), rare: true }], traits: { ...top, label: 'custom', keys: '2', port: 'usbc', fold: 'yes', power: 'long', nfc: 'yes', weight: 'l', portside: 'right' }, tip: `${TIP_XM3} Der WH-1000XM4C von 2026 sieht fast genauso aus. Bei ihm steht „NC/AMB“ an der Taste, und das kleine „N“ auf der linken Muschel fehlt.` },
    { id: 'wh-1000xm4c', name: 'Sony WH-1000XM4C', year: 2026, modelNumbers: ['WH-1000XM4C', 'YY3013'], colors: [black, platinum, c('Lavender', '#b9aecb', 'purple')], traits: { ...top, port: 'usbc', fold: 'yes', weight: 'l', label: 'ncamb', keys: '2', power: 'long', nfc: 'no', portside: 'right' }, tip: 'Der WH-1000XM4C ist eine Neuauflage vom WH-1000XM4. An der linken Muschel steht bei ihm „NC/AMB“ statt „CUSTOM“, und das kleine „N“ fehlt. Innen am Bügel steht YY3013.' },
    { id: 'wh-1000xm5', name: 'Sony WH-1000XM5', year: 2022, modelNumbers: ['WH-1000XM5', 'YY2954'], colors: [black, platinum, midnight, c('Smoky Pink', '#cdb0a8', 'pink')], traits: { ...top, label: 'ncamb', keys: '2', power: 'long', port: 'usbc', fold: 'no', weight: 'l', nfc: 'no', portside: 'right' }, tip: TIP_XM5 },
    { id: 'wh-1000xm6', name: 'Sony WH-1000XM6', year: 2025, modelNumbers: ['WH-1000XM6', 'YY2984'], colors: [black, platinum, midnight, c('Sand Pink', '#d9bfb2', 'pink'), c('Sandstone', '#c9b79f', 'gold'), c('Olive Gray', '#7d7f6c', 'green', 'gray')], traits: { ...top, keys: '2', power: 'round', port: 'usbc', fold: 'yes', weight: 'l', label: 'ncamb', nfc: 'no', portside: 'right' }, tip: TIP_XM5 },
    { id: 'the-collexion', name: 'Sony 1000X The Collexion', year: 2026, modelNumbers: ['WH-1000XX', 'YY2998'], colors: [c('Platinum', '#d6d1c8', 'silver', 'white'), black], traits: { ...top, keys: '3', port: 'usbc', fold: 'no', weight: 'xl', label: 'none', power: 'round', nfc: 'no', portside: 'right' }, tip: 'Außen am Bügel läuft ein Rahmen aus Metall entlang, und links sitzen drei Tasten statt zwei. Mit 320 g ist er deutlich schwerer als WH-1000XM5 und XM6.' },
    { id: 'wh-ch700n', name: 'Sony WH-CH700N', year: 2018, modelNumbers: ['WH-CH700N'], colors: [black, blue(), gray()], traits: { ...over, playkeys: 'yes', label: 'nc', port: 'micro', fold: 'no', weight: 'l', keys: '2', power: 'long', nfc: 'yes', portside: 'left' }, tip: 'Der WH-CH700N lädt über Micro-USB, die Nachfolger WH-CH710N und WH-CH720N über USB-C.' },
    { id: 'wh-ch710n', name: 'Sony WH-CH710N', year: 2020, modelNumbers: ['WH-CH710N'], colors: [black, blue(), white], traits: { ...simple, fold: 'no', weight: 'l', power: 'long', nfc: 'yes' }, tip: TIP_CH7 },
    { id: 'wh-ch720n', name: 'Sony WH-CH720N', year: 2023, modelNumbers: ['WH-CH720N', 'YY2966'], colors: [black, white, blue('#3f5273'), pastelPink], traits: { ...simple, fold: 'no', weight: 'm', power: 'round', nfc: 'no' }, tip: TIP_CH7 },
    { id: 'wh-ch730n', name: 'Sony WH-CH730N', year: 2026, modelNumbers: ['WH-CH730N', 'WH-CH735N', 'YY3006'], colors: [black, white, pastelPink, c('Beige', '#d8ccb9', 'gold', 'white'), blue('#5a708f')], traits: { ...simple, fold: 'yes', weight: 'm', power: 'long', nfc: 'no' }, tip: 'Der WH-CH730N lässt sich zusammenklappen, WH-CH710N und WH-CH720N nicht. Die Nummer YY3006 steht hinter dem rechten Ohrpolster.' },
    { id: 'wh-xb900n', name: 'Sony WH-XB900N', year: 2019, modelNumbers: ['WH-XB900N'], colors: [black, blue('#2f4058'), gray('#8f8e8a')], traits: { ...top, label: 'custom', keys: '2', port: 'usbc', fold: 'yes', weight: 'l', power: 'long', nfc: 'yes', portside: 'left' }, tip: TIP_XB },
    { id: 'wh-xb910n', name: 'Sony WH-XB910N', year: 2021, modelNumbers: ['WH-XB910N', 'YY2951'], colors: [black, blue('#2f4a66')], traits: { ...top, label: 'ncamb', keys: '2', port: 'usbc', fold: 'yes', weight: 'l', power: 'round', nfc: 'no', portside: 'left' }, tip: TIP_XB },
    { id: 'ult-wear', name: 'Sony ULT Wear', year: 2024, modelNumbers: ['WH-ULT900N', 'YY2981', 'YY3015'], colors: [black, c('Off White', '#ebe7dd', 'white'), c('Forest Gray', '#5c665e', 'green', 'gray')], traits: { ...top, label: 'ult', keys: '3', port: 'usbc', fold: 'yes', weight: 'l', power: 'round', nfc: 'no', portside: 'left' }, tip: 'Nur dieser Kopfhörer hat eine Taste mit der Aufschrift „ULT“. Sie schillert, genau wie der Schriftzug.' },
    { id: 'wh-ch400', name: 'Sony WH-CH400', year: 2018, modelNumbers: ['WH-CH400'], colors: [black, c('Red', '#b5363b', 'red'), gray('#8b8a88'), blue('#3f5a86')], traits: { ...on, port: 'micro', weight: 'xs', nfc: 'yes' }, tip: TIP_CH4 },
    { id: 'wh-ch500', name: 'Sony WH-CH500', year: 2018, modelNumbers: ['WH-CH500'], colors: [black, gray('#9b9a96'), blue('#3f5672')], traits: { ...on, port: 'micro', weight: 's', fold: 'no', nfc: 'yes' }, tip: TIP_CH4 },
    { id: 'wh-ch510', name: 'Sony WH-CH510', year: 2019, modelNumbers: ['WH-CH510'], colors: [black, blue('#3b4f70'), white], traits: { ...on, fold: 'no', port: 'usbc', padding: 'no', weight: 's', nfc: 'no' }, tip: TIP_CH5 },
    { id: 'wh-ch520', name: 'Sony WH-CH520', year: 2023, modelNumbers: ['WH-CH520', 'YY2958'], colors: [black, white, c('Beige', '#d9cab3', 'gold', 'white'), blue('#4a6189'), c('Yellow', '#e6e09a', 'yellow'), pastelPink], traits: { ...on, fold: 'no', port: 'usbc', padding: 'yes', logo: 'printed', weight: 's', nfc: 'no' }, tip: TIP_CH5 },
    { id: 'wh-ch530', name: 'Sony WH-CH530', year: 2026, modelNumbers: ['WH-CH530', 'WH-CH535', 'YY3005'], colors: [black, white, c('Cobalt', '#2f4f9e', 'blue'), pastelPink, c('Coral', '#e98a75', 'orange', 'pink'), c('Mint', '#b4d8c6', 'green')], traits: { ...on, fold: 'no', port: 'usbc', logo: 'engraved', weight: 's', padding: 'yes', nfc: 'no' }, tip: TIP_CH5 },
    { id: 'wh-xb700', name: 'Sony WH-XB700', year: 2019, modelNumbers: ['WH-XB700'], colors: [black, blue('#2d3a52')], traits: { ...on, fold: 'no', port: 'usbc', jack: 'yes', label: 'custom', weight: 'm', padding: 'yes', keys: '2', power: 'long', nfc: 'yes', portside: 'left' }, tip: 'Er liegt auf dem Ohr und hat trotzdem einen Anschluss für ein Kabel. An einer Taste steht „CUSTOM“.' },

    { id: 'wf-1000x', name: 'Sony WF-1000X', year: 2017, modelNumbers: ['WF-1000X'], colors: [black, c('Champagne Gold', '#cbb998', 'gold')], traits: { kind: 'buds', port: 'micro', press: 'yes', case: 'long', nfc: 'yes', casebutton: 'no' }, tip: 'Das Case ist mit gut 10 cm viel länger als bei allen späteren Modellen und lädt über Micro-USB.' },
    { id: 'wf-1000xm3', name: 'Sony WF-1000XM3', year: 2019, modelNumbers: ['WF-1000XM3'], colors: [black, { ...platinum, traits: { lid: 'copper' } }], traits: { kind: 'buds', port: 'usbc', wing: 'no', press: 'no', case: 'large', lid: 'copper', casebutton: 'no', finish: 'matte' }, tip: 'Die Ohrhörer sind länglich und haben Akzente in Kupfer. Auch der Deckel vom großen Case ist kupferfarben.' },
    { id: 'wf-1000xm4', name: 'Sony WF-1000XM4', year: 2021, modelNumbers: ['WF-1000XM4', 'YY2948'], colors: [black, platinum], traits: { ...buds, press: 'no', case: 'small', lid: 'plain', casebutton: 'no', finish: 'matte' }, tip: TIP_WF5 },
    { id: 'wf-1000xm5', name: 'Sony WF-1000XM5', year: 2023, modelNumbers: ['WF-1000XM5', 'YY2963'], colors: [black, platinum, c('Smoky Pink', '#cfb1a8', 'pink')], traits: { ...buds, press: 'no', case: 'small', lid: 'plain', casebutton: 'yes', finish: 'glossy' }, tip: TIP_WF5 },
    { id: 'wf-1000xm6', name: 'Sony WF-1000XM6', year: 2026, modelNumbers: ['WF-1000XM6', 'YY2985'], colors: [black, platinum], traits: { ...buds, press: 'no', case: 'small', lid: 'plain', casebutton: 'yes', finish: 'matte' }, tip: TIP_WF5 },
    { id: 'wf-c500', name: 'Sony WF-C500', year: 2021, modelNumbers: ['WF-C500', 'YY2952'], colors: [black, white, c('Ice Green', '#a9c9bd', 'green'), c('Coral Orange', '#e58a68', 'orange')], traits: { ...buds, press: 'yes', case: 'tube', lid: 'clear', casebutton: 'no' }, tip: TIP_C5 },
    { id: 'wf-c510', name: 'Sony WF-C510', year: 2024, modelNumbers: ['WF-C510', 'YY2982'], colors: [blue('#8ea6c4'), c('Yellow', '#e8d58d', 'yellow'), black, white], traits: { ...buds, press: 'yes', case: 'tube', lid: 'plain', casebutton: 'yes' }, tip: TIP_C5 },
    { id: 'wf-c700n', name: 'Sony WF-C700N', year: 2023, modelNumbers: ['WF-C700N', 'YY2968'], colors: [black, white, c('Lavender', '#b7aecb', 'purple'), c('Sage Green', '#a5b3a0', 'green')], traits: { ...buds, press: 'yes', case: 'tube', casebutton: 'yes', lid: 'plain' }, tip: TIP_C7 },
    { id: 'wf-c710n', name: 'Sony WF-C710N', year: 2025, modelNumbers: ['WF-C710N', 'YY2986'], colors: [{ ...c('Glass Blue', '#7f9fc4', 'blue'), traits: { lid: 'clear' } }, pastelPink, white, black], traits: { ...buds, press: 'no', case: 'tube', lid: 'plain', casebutton: 'yes' }, tip: `${TIP_C7} In Blau ist das Gehäuse vom WF-C710N durchsichtig.` },
    { id: 'linkbuds', name: 'Sony LinkBuds', article: 'ein Paar', year: 2022, modelNumbers: ['WF-L900', 'YY2953'], colors: [white, gray('#5f6063')], traits: { kind: 'ring', port: 'usbc', case: 'square', casebutton: 'yes', opener: 'yes' }, tip: TIP_RING },
    { id: 'linkbuds-open', name: 'Sony LinkBuds Open', article: 'ein Paar', year: 2024, modelNumbers: ['WF-L910', 'YY2964'], colors: [black, white, c('Violet', '#8f7fb8', 'purple')], traits: { kind: 'ring', port: 'usbc', case: 'square', casebutton: 'yes', opener: 'no' }, tip: TIP_RING },
    { id: 'linkbuds-s', name: 'Sony LinkBuds S', article: 'ein Paar', year: 2022, modelNumbers: ['WF-LS900N', 'YY2950'], colors: [black, white, c('Ecru', '#ddd3c0', 'gold', 'white'), c('Earth Blue', '#7c93a6', 'blue')], traits: { ...buds, press: 'no', case: 'small', lid: 'plain', casebutton: 'yes', finish: 'matte' }, tip: 'Die LinkBuds S haben kein Loch in der Mitte wie die ersten LinkBuds. Am Case steht die Nummer YY2950, beim ähnlichen WF-1000XM6 ist es YY2985.' },
    { id: 'linkbuds-fit', name: 'Sony LinkBuds Fit', article: 'ein Paar', year: 2024, modelNumbers: ['WF-LS910N', 'YY2975'], colors: [black, white, c('Green', '#8fa293', 'green'), c('Violet', '#8f7fb8', 'purple'), pastelPink], traits: { ...buds, wing: 'yes', press: 'no', case: 'square', casebutton: 'yes' }, tip: 'Der weiche Flügel aus Silikon hält die LinkBuds Fit im Ohr. Die LinkBuds S haben keinen.' },
    { id: 'linkbuds-clip', name: 'Sony LinkBuds Clip', article: 'ein Paar', year: 2026, modelNumbers: ['WF-LC900', 'YY2999'], colors: [black, c('Greige', '#c9bdac', 'gold', 'gray'), c('Green', '#93a596', 'green'), c('Lavender', '#b9aecb', 'purple')], traits: { kind: 'clip', port: 'usbc', case: 'square', casebutton: 'yes' } },
    { id: 'wf-sp700n', name: 'Sony WF-SP700N', year: 2018, modelNumbers: ['WF-SP700N'], colors: [black, white, c('Pink', '#d98f98', 'pink'), c('Yellow', '#d6cf52', 'yellow')], traits: { ...buds, port: 'micro', wing: 'yes', press: 'yes', case: 'large', lid: 'turn', nfc: 'yes', casebutton: 'no' }, tip: 'Der Deckel vom Case dreht sich waagerecht zur Seite. Beim WF-SP800N lädt das Case über USB-C, beim WF-SP700N über Micro-USB.' },
    { id: 'wf-sp800n', name: 'Sony WF-SP800N', year: 2020, modelNumbers: ['WF-SP800N'], colors: [black, white, blue('#3d5068'), c('Orange', '#e07b45', 'orange')], traits: { ...buds, wing: 'yes', press: 'no', casebutton: 'no' }, tip: 'Beim WF-SP800N tippst du auf eine glatte Fläche, beim WF-SP700N drückst du eine Taste.' },
    { id: 'wf-sp900', name: 'Sony WF-SP900', year: 2018, modelNumbers: ['WF-SP900'], colors: [black, white, c('Yellow', '#d9cc4a', 'yellow')], traits: { kind: 'buds', port: 'usbc', press: 'yes', case: 'large', wing: 'yes', nfc: 'yes', lid: 'clear' }, tip: 'Der WF-SP900 spielt Musik auch ohne Handy, weil er eigenen Speicher hat. Man kann damit sogar schwimmen.' },
  ],
}
