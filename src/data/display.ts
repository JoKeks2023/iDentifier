import type { Catalog, ColorFamily, Device, DeviceColor, TraitQuestion } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
type Traits = Device['traits']

const questions: TraitQuestion[] = [
  {
    id: 'frame',
    text: 'Wie sieht das Display aus?',
    label: 'Rahmen',
    ease: 1,
    error: 0.03,
    options: [
      { value: 'slim', label: 'Alu, schmaler schwarzer Rand', hint: 'Rundum gleich breit, flache Rückseite' },
      { value: 'holes', label: 'Rückseite mit Lochmuster', hint: 'Große runde Löcher in Metall' },
      { value: 'glass', label: 'Glas mit breitem schwarzem Rand', hint: 'Unten ein Streifen aus Alu' },
      { value: 'alu', label: 'Rand rundum aus Alu', hint: 'Mattes Display ohne Glas' },
      { value: 'clear', label: 'Durchsichtiger Kunststoff', hint: 'Steht auf zwei vorderen Füßen' },
      { value: 'tube', label: 'Röhrenmonitor', hint: 'Tief und schwer' },
    ],
  },
  {
    id: 'size',
    text: 'Wie groß ist die Bildfläche?',
    label: 'Bildfläche',
    help: 'Miss schräg von Ecke zu Ecke, ohne den Rand.',
    ease: 0.85,
    ordered: true,
    options: [
      { value: '15', label: '15 Zoll', hint: 'etwa 38 cm' },
      { value: '17', label: '17 Zoll', hint: 'etwa 43 cm' },
      { value: '20', label: '20 Zoll', hint: 'etwa 51 cm' },
      { value: '22', label: '22 Zoll', hint: 'etwa 56 cm' },
      { value: '23', label: '23 Zoll', hint: 'etwa 58 cm' },
      { value: '24', label: '24 Zoll', hint: 'etwa 61 cm' },
      { value: '27', label: '27 Zoll', hint: 'etwa 69 cm' },
      { value: '30', label: '30 Zoll', hint: 'etwa 76 cm' },
      { value: '32', label: '32 Zoll', hint: 'etwa 81 cm' },
    ],
  },
  {
    id: 'plug',
    text: 'Welcher Stecker hängt fest am Kabel?',
    topic: 'Stecker',
    help: 'Gemeint ist der Bildstecker am fest eingebauten Kabel.',
    ease: 0.85,
    options: [
      { value: 'bolt', label: 'Klein, mit Blitz', hint: 'Thunderbolt' },
      { value: 'minidp', label: 'Klein, ohne Blitz', hint: 'Mini DisplayPort, dazu ein USB-Stecker' },
      { value: 'dvi', label: 'Breit mit zwei Schrauben', hint: 'DVI' },
      { value: 'adc', label: 'Ein einziger breiter Stecker', hint: 'ADC, führt Bild, Strom und USB' },
    ],
  },
  {
    id: 'network',
    text: 'Gibt es hinten einen Netzwerkanschluss?',
    topic: 'Netzwerk',
    ease: 0.95,
    options: [
      { value: 'yes', label: 'Ja' },
      { value: 'no', label: 'Nein' },
    ],
  },
  {
    id: 'hertz',
    text: 'Bietet der Mac für dieses Display 120 Hertz an?',
    topic: '120 Hertz',
    help: 'Zu finden in den Systemeinstellungen unter „Displays“. Ältere Macs zeigen eventuell nur 60 Hertz.',
    ease: 0.6,
    error: 0.08,
    options: [
      { value: 'yes', label: 'Ja' },
      { value: 'no', label: 'Nein' },
    ],
  },
]

const silver = [c('Silber', '#d3d5d9', 'silver', 'gray')]
const clearColor = [c('Durchsichtig', '#dfe7ec', 'white', 'silver', 'gray')]
const slim: Traits = { frame: 'slim', size: '27' }
const glass: Traits = { frame: 'glass' }
const clear: Traits = { frame: 'clear' }
const TIP_STUDIO = 'Die Studio Displays sehen gleich aus. Sicher ist die Modellnummer unter dem Standfuß. Läuft das Display an einem Mac, nennt es auch das Apple-Menü unter „Über diesen Mac“ > „Weitere Infos“ > „Systembericht“ > „Grafik/Displays“.'
const d = (id: string, name: string, year: number, modelNumbers: string[], colors: DeviceColor[], traits: Traits, tip?: string): Device => ({ id, name, year, modelNumbers, colors, traits, tip })

export const displayCatalog: Catalog = {
  id: 'display',
  label: 'Display',
  hint: 'Studio und Cinema Display',
  colorHelp: 'Gemeint sind Rahmen und Fuß.',
  numberHelp: 'Sie steht auf der Unterseite des Standfußes oder auf der Rückseite.',
  questions,
  devices: [
    { ...d('studio-xdr', 'Studio Display XDR', 2026, ['A3348'], silver, { ...slim, hertz: 'yes' }, TIP_STUDIO), partNumbers: ['MFEL4', 'MFEN4', 'MFEP4', 'MFEQ4'] },
    { ...d('studio-2026', 'Studio Display (2026)', 2026, ['A3350'], silver, { ...slim, hertz: 'no' }, TIP_STUDIO), partNumbers: ['MFEW4', 'MFEX4', 'MFEY4', 'MFF04', 'MFF14', 'MFF24'] },
    { ...d('studio-2022', 'Studio Display (2022)', 2022, ['A2525'], silver, { ...slim, hertz: 'no' }, TIP_STUDIO), partNumbers: ['MK0Q3', 'MK0U3', 'MMYQ3', 'MMYV3', 'MMYW3', 'MMYX3', 'MYJF3', 'MYJG3', 'MYJH3', 'MYJJ3', 'MYJK3', 'MYJL3'] },
    { ...d('pro-xdr', 'Pro Display XDR', 2019, ['A1999'], silver, { frame: 'holes', size: '32' }), partNumbers: ['MWPE2', 'MWPF2', 'MYLH3', 'MYLJ3'] },
    d('thunderbolt', 'Thunderbolt Display', 2011, ['A1407'], silver, { ...glass, size: '27', plug: 'bolt', network: 'yes' }),
    d('led-27', 'LED Cinema Display (27″)', 2010, ['A1316'], silver, { ...glass, size: '27', plug: 'minidp', network: 'no' }),
    d('led-24', 'LED Cinema Display (24″)', 2008, ['A1267'], silver, { ...glass, size: '24', plug: 'minidp', network: 'no' }),
    d('cinema-20', 'Cinema Display (20″, Aluminium)', 2004, ['A1081'], silver, { frame: 'alu', size: '20', plug: 'dvi' }),
    d('cinema-23', 'Cinema HD Display (23″, Aluminium)', 2004, ['A1082'], silver, { frame: 'alu', size: '23', plug: 'dvi' }),
    d('cinema-30', 'Cinema HD Display (30″)', 2004, ['A1083'], silver, { frame: 'alu', size: '30', plug: 'dvi' }),
    d('clear-20', 'Cinema Display (20″, Kunststoff)', 2003, ['A1038'], clearColor, { ...clear, size: '20', plug: 'adc' }),
    d('clear-23', 'Cinema HD Display (23″, Kunststoff)', 2002, ['M8536'], clearColor, { ...clear, size: '23', plug: 'adc' }),
    d('clear-22', 'Cinema Display (22″)', 1999, ['M5662', 'M8149'], clearColor, { ...clear, size: '22', plug: ['adc', 'dvi'] }),
    d('clear-17', 'Studio Display (17″, Flachbildschirm)', 2001, ['M7649'], clearColor, { ...clear, size: '17', plug: 'adc' }),
    d('clear-15', 'Studio Display (15″, Flachbildschirm)', 2000, ['M2454'], clearColor, { ...clear, size: '15', plug: 'adc' }),
    d('crt-17', 'Studio Display (17″, Röhre)', 2000, ['M7768'], [c('Durchsichtig', '#dfe7ec', 'white', 'gray', 'silver')], { frame: 'tube', plug: 'adc' }),
  ],
}
