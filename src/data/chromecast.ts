import type { Catalog, ColorFamily, Device, DeviceColor, TraitQuestion } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })

const questions: TraitQuestion[] = [
  {
    id: 'form',
    text: 'Welche Form hat das Gerät?',
    label: 'Form',
    ease: 1,
    error: 0.015,
    options: [
      { value: 'stick', label: 'Kleiner Stick', hint: 'Der HDMI-Stecker sitzt fest am Gehäuse' },
      { value: 'disc', label: 'Kleine runde Scheibe', hint: '5 bis 6 cm breit, hängt an einem kurzen Kabel' },
      { value: 'oval', label: 'Flach und oval', hint: 'Wie ein Kieselstein, mit kurzem Kabel' },
      { value: 'wedge', label: 'Schräge Box', hint: '16 cm breit, steht vor dem Fernseher' },
      { value: 'puck', label: 'Große runde Scheibe', hint: '12 cm breit, ohne festes Kabel' },
      { value: 'ball', label: 'Kugel', hint: 'Knapp 12 cm groß und schwer' },
    ],
  },
  {
    id: 'mark',
    text: 'Was ist vorne drauf?',
    label: 'Zeichen',
    ease: 0.96,
    error: 0.03,
    options: [
      { value: 'word', label: 'Das Wort „chrome“', hint: 'Daneben ein rundes Zeichen' },
      { value: 'circle', label: 'Rundes Zeichen', hint: 'Zwei Kreise ineinander, dazwischen drei Striche' },
      { value: 'g', label: 'Ein „G“' },
    ],
  },
  {
    id: 'finish',
    text: 'Wie fühlt sich die Oberseite an?',
    label: 'Oberseite',
    ease: 0.96,
    error: 0.03,
    options: [
      { value: 'gloss', label: 'Glatt und glänzend', hint: 'Fingerabdrücke sieht man sofort' },
      { value: 'groove', label: 'Mit feinen Rillen', hint: 'Wie eine Schallplatte' },
      { value: 'matte', label: 'Matt' },
    ],
  },
  {
    id: 'output',
    text: 'Welches Kabel führt zum Fernseher oder zur Anlage?',
    label: 'Ausgang',
    ease: 0.97,
    error: 0.02,
    options: [
      { value: 'hdmi', label: 'HDMI', hint: 'Breiter, flacher Stecker am Fernseher' },
      { value: 'jack', label: 'Audiokabel', hint: 'Kleiner runder Stecker wie bei Kopfhörern' },
    ],
  },
  {
    id: 'magnet',
    text: 'Haftet der HDMI-Stecker hinten am Gerät?',
    topic: 'Magnet am Stecker',
    help: 'Bieg das kurze Kabel um und halte den Stecker an die Rückseite.',
    ease: 0.94,
    error: 0.03,
    options: [
      { value: 'yes', label: 'Ja', hint: 'Er wird magnetisch gehalten' },
      { value: 'no', label: 'Nein' },
    ],
  },
  {
    id: 'width',
    text: 'Wie breit ist die Scheibe?',
    label: 'Breite der Scheibe',
    ease: 0.9,
    error: 0.05,
    ordered: true,
    options: [
      { value: 's', label: 'Gut 5 cm', hint: '5,2 cm' },
      { value: 'm', label: 'Knapp 6 cm', hint: '5,8 cm' },
    ],
  },
  {
    id: 'socket',
    text: 'Welche Buchse hat es für das Stromkabel?',
    label: 'Strombuchse',
    ease: 0.95,
    error: 0.025,
    options: [
      { value: 'micro', label: 'Micro-USB', hint: 'Klein, unten schmaler als oben' },
      { value: 'usbc', label: 'USB-C', hint: 'Oval, passt in beide Richtungen' },
    ],
  },
]

const black = c('Schwarz', '#2a2b2e', 'black')
const snow = c('Snow', '#f1f2f0', 'white')

const TIP_TV = 'Das 4K- und das HD-Modell sehen gleich aus. Sicher ist nur die Nummer auf der Unterseite: GZRNL beim 4K-Modell, G454V beim HD-Modell. Rosa und Blau gab es nur mit 4K.'
const TIP_DISC = 'Chromecast 2, 3 und Ultra sind alle rund. Der zweite glänzt und trägt ein rundes Zeichen. Auf den anderen beiden steht ein „G“: Der Ultra glänzt und ist etwas größer, der dritte ist matt.'

type Traits = Device['traits']
const disc: Traits = { form: 'disc', socket: 'micro' }
const tv: Traits = { form: 'oval', mark: 'g', finish: 'matte', output: 'hdmi', socket: 'usbc' }
const d = (id: string, name: string, year: number, modelNumbers: string[], colors: DeviceColor[], traits: Traits, tip?: string): Device => ({ id, name, year, modelNumbers, colors, traits, tip })

export const chromecastCatalog: Catalog = {
  id: 'chromecast',
  label: 'Chromecast & Google TV',
  hint: 'Stick, Scheibe und Box für den Fernseher',
  plural: 'Chromecast-Geräte',
  colorHelp: 'Gemeint ist das Gerät, nicht die Fernbedienung.',
  numberHelp: 'Sie steht ganz klein auf der Rückseite oder Unterseite, zum Beispiel NC2-6A5 oder GZRNL.',
  questions,
  devices: [
    d('chromecast-1', 'Chromecast (1. Generation)', 2013, ['H2G2-42'], [black], { form: 'stick', mark: 'word', output: 'hdmi', socket: 'micro' }),
    d('chromecast-2', 'Chromecast (2. Generation)', 2015, ['NC2-6A5'], [black, c('Gelb', '#e6e04a', 'yellow', 'green'), c('Rot', '#f0584f', 'red', 'orange', 'pink')], { ...disc, mark: 'circle', finish: 'gloss', output: 'hdmi', magnet: 'yes', width: 's' }, TIP_DISC),
    d('chromecast-audio', 'Chromecast Audio', 2015, ['RUX-J42'], [black], { ...disc, mark: 'circle', finish: 'groove', output: 'jack', width: 's' }),
    d('chromecast-ultra', 'Chromecast Ultra', 2016, ['NC2-6A5-D'], [black], { ...disc, mark: 'g', finish: 'gloss', output: 'hdmi', magnet: 'yes', width: 'm' }, TIP_DISC),
    d('chromecast-3', 'Chromecast (3. Generation)', 2018, ['NC2-6A5B'], [c('Charcoal', '#46484c', 'black', 'gray'), c('Chalk', '#e3e3df', 'white', 'gray')], { ...disc, mark: 'g', finish: 'matte', output: 'hdmi', magnet: 'no', width: 's' }, TIP_DISC),
    d('google-tv-4k', 'Chromecast mit Google TV (4K)', 2020, ['GZRNL'], [snow, c('Sunrise', '#f3c9bd', 'pink', 'orange'), c('Sky', '#b5d3e6', 'blue')], tv, TIP_TV),
    d('google-tv-hd', 'Chromecast mit Google TV (HD)', 2022, ['G454V'], [snow], tv, TIP_TV),
    d('google-tv-streamer', 'Google TV Streamer (4K)', 2024, ['GRS6B'], [c('Porcelain', '#ebe8e0', 'white'), c('Hazel', '#8b9088', 'gray', 'green')], { form: 'wedge', output: 'hdmi', socket: 'usbc' }),
    d('nexus-player', 'Google Nexus Player', 2014, [], [black], { form: 'puck', output: 'hdmi' }),
    d('nexus-q', 'Google Nexus Q', 2012, [], [black], { form: 'ball', output: 'hdmi' }, 'Er kam nie normal in den Handel. Google hat ihn 2012 nur verschenkt, vor allem auf der eigenen Entwicklermesse.'),
  ],
}
