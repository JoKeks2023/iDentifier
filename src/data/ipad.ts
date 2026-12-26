import { ipadQuestions } from './ipad-questions'
import type { Catalog, ColorFamily, Device, DeviceColor } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })

type Traits = Device['traits']

// Merkmale, die sich ganze Baureihen teilen
const home: Traits = { front: 'home', camera: 'single', connector: 'lightning', homeIcon: 'ring', frontCamera: 'short', contacts: 'none', speakers: 'bottom', switch: 'no', bezel: ['black', 'white'] }
const early: Traits = { ...home, homeIcon: 'square', switch: 'yes' }
const homePro: Traits = { ...home, camera: 'single-flash', contacts: 'edge', speakers: 'both' }
const full: Traits = { front: 'full', connector: 'usbc', speakers: 'both', switch: 'no', bezel: 'black' }
const facePro: Traits = { ...full, camera: 'dual-square', frontCamera: 'short', topButton: 'plain', contacts: 'back', label: 'ipad' }
const thinPro: Traits = { ...facePro, camera: 'single-square', frontCamera: 'long' }
const air: Traits = { ...full, camera: 'single', frontCamera: 'long', topButton: 'sensor', contacts: 'back' }
const miniFull: Traits = { ...full, camera: 'single-flash', frontCamera: 'short', topButton: 'sensor', contacts: 'none', size: 's' }

// Farben. Auf der Rückseite sieht man bei allen Modellen Aluminium.
const gray = c('Space Grau', '#7a7b80', 'gray', 'black')
const silver = c('Silber', '#dedfe2', 'silver', 'white')
const gold = c('Gold', '#e0ccae', 'gold')
const goldPink = c('Gold', '#ecd0c0', 'gold', 'pink')
const roseGold = c('Roségold', '#e6c3ba', 'pink', 'gold')
// Modelle mit Home-Button: schwarzer Rand bei Space Grau, sonst weißer
const front = (bezel: 'black' | 'white', ...colors: DeviceColor[]) => colors.map((x) => ({ ...x, traits: { bezel } }))
const classic2 = [...front('black', gray), ...front('white', silver)]
const classic3 = [...classic2, ...front('white', gold)]
const classic3b = [...classic2, ...front('white', goldPink)]
const starlight = c('Polarstern', '#e9e3d8', 'silver', 'gold', 'white')
const airColors = [gray, c('Blau', '#bccbdb', 'blue', 'silver'), c('Violett', '#d6d1e2', 'purple', 'silver'), starlight]
const proNew = [c('Space Schwarz', '#3a3a3d', 'black', 'gray'), silver]
const basic = [silver, c('Blau', '#6f9ed0', 'blue'), c('Pink', '#ea7285', 'pink', 'red'), c('Gelb', '#f3da62', 'yellow')]

const TIP_M4_M5 = 'Beim M4 steht hinten „iPad Pro“, beim M5 fehlt der Schriftzug.'
const TIP_2021_2022 = 'Beim Modell von 2022 steht hinten „iPad Pro“, bei den älteren nur „iPad“. Die Modelle von 2020 und 2021 sind kaum zu unterscheiden, sicher ist nur die Modellnummer.'
const TIP_AIR = 'iPad Air mit M2, M3 und M4 sind von außen baugleich. Den Chip nennt nur das Gerät selbst: Einstellungen > Allgemein > Info.'
const TIP_10_16 = 'Das iPad (10. Generation) und das iPad (A16) sind von außen baugleich. Nur die Modellnummer hilft weiter.'
const TIP_7_8 = 'Die 7. und 8. Generation sind baugleich. Nur die Modellnummer hilft weiter.'
const TIP_5_6 = 'Die 5. und 6. Generation sind fast baugleich. Das Gold der 6. ist etwas rosiger. Sicher ist nur die Modellnummer.'
const TIP_2_3 = 'Das iPad 2 ist mit 8,8 mm etwas dünner und hat ein sichtbar gröberes Display als die 3. Generation (9,4 mm).'
const TIP_MINI = 'Das iPad mini 2 hat ein viel schärferes Display. Beim ersten iPad mini erkennt man an kleiner Schrift einzelne Bildpunkte.'
const TIP_MINI_6_7 = 'Rosé gibt es nur bei der 6. Generation, Blau nur beim A17 Pro. Sonst hilft der Schriftzug hinten: „iPad mini“ beim A17 Pro, nur „iPad“ bei der 6. Generation.'

export const ipads: Device[] = [
  { id: 'ipad-1', name: 'iPad (1. Generation)', year: 2010, modelNumbers: ['A1219', 'A1337'], colors: [silver], traits: { ...early, camera: 'none', connector: '30pin', frontCamera: 'none', bezel: 'black', size: 'm', screen: '9.7', thickness: 'thick' } },
  { id: 'ipad-2', name: 'iPad 2', year: 2011, modelNumbers: ['A1395', 'A1396', 'A1397'], colors: [silver], traits: { ...early, connector: '30pin', speakers: 'back', size: 'm', screen: '9.7', thickness: 'thick' }, tip: TIP_2_3 },
  { id: 'ipad-3', name: 'iPad (3. Generation)', year: 2012, modelNumbers: ['A1403', 'A1416', 'A1430'], colors: [silver], traits: { ...early, connector: '30pin', speakers: 'back', size: 'm', screen: '9.7', thickness: 'thick' }, tip: TIP_2_3 },
  { id: 'ipad-4', name: 'iPad (4. Generation)', year: 2012, modelNumbers: ['A1458', 'A1459', 'A1460'], colors: [silver], traits: { ...early, speakers: 'back', size: 'm', screen: '9.7', thickness: 'thick' } },
  { id: 'ipad-5', name: 'iPad (5. Generation)', year: 2017, modelNumbers: ['A1822', 'A1823'], colors: classic3, traits: { ...home, size: 'm', screen: '9.7', thickness: 'mid' }, tip: TIP_5_6 },
  { id: 'ipad-6', name: 'iPad (6. Generation)', year: 2018, modelNumbers: ['A1893', 'A1954'], colors: classic3b, traits: { ...home, size: 'm', screen: '9.7', thickness: 'mid' }, tip: TIP_5_6 },
  { id: 'ipad-7', name: 'iPad (7. Generation)', year: 2019, modelNumbers: ['A2197', 'A2198', 'A2200'], colors: classic3b, traits: { ...home, contacts: 'edge', size: 'm', screen: '10.2', thickness: 'mid' }, tip: TIP_7_8 },
  { id: 'ipad-8', name: 'iPad (8. Generation)', year: 2020, modelNumbers: ['A2270', 'A2428', 'A2429', 'A2430'], colors: classic3b, traits: { ...home, contacts: 'edge', size: 'm', screen: '10.2', thickness: 'mid' }, tip: TIP_7_8 },
  { id: 'ipad-9', name: 'iPad (9. Generation)', year: 2021, modelNumbers: ['A2602', 'A2603', 'A2604', 'A2605'], colors: [gray, silver], traits: { ...home, bezel: 'black', contacts: 'edge', size: 'm', screen: '10.2', thickness: 'mid' }, tip: 'Die 9. Generation hat immer einen schwarzen Displayrand, auch in Silber. Die 7. und 8. haben ihn nur in Space Grau.' },
  { id: 'ipad-10', name: 'iPad (10. Generation)', year: 2022, modelNumbers: ['A2696', 'A2757', 'A2777', 'A3162'], colors: basic, traits: { ...air, contacts: 'edge', size: 'm' }, tip: TIP_10_16 },
  { id: 'ipad-a16', name: 'iPad (A16)', year: 2025, modelNumbers: ['A3354', 'A3355', 'A3356'], colors: basic, traits: { ...air, contacts: 'edge', size: 'm' }, tip: TIP_10_16 },

  { id: 'ipad-mini-1', name: 'iPad mini (1. Generation)', year: 2012, modelNumbers: ['A1432', 'A1454', 'A1455'], colors: [...front('black', c('Schwarz & Graphit', '#3d4048', 'black', 'gray'), gray), ...front('white', c('Weiß & Silber', '#dedfe2', 'silver', 'white'))], traits: { ...early, size: 's', thickness: 'mid' }, tip: TIP_MINI },
  { id: 'ipad-mini-2', name: 'iPad mini 2', year: 2013, modelNumbers: ['A1489', 'A1490', 'A1491'], colors: classic2, traits: { ...early, size: 's', thickness: 'mid' }, tip: TIP_MINI },
  { id: 'ipad-mini-3', name: 'iPad mini 3', year: 2014, modelNumbers: ['A1599', 'A1600'], colors: classic3, traits: { ...home, switch: 'yes', size: 's', thickness: 'mid' } },
  { id: 'ipad-mini-4', name: 'iPad mini 4', year: 2015, modelNumbers: ['A1538', 'A1550'], colors: classic3, traits: { ...home, size: 's', thickness: 'thin' }, tip: 'iPad mini 4 und 5 sehen fast gleich aus. Sicher ist nur die Modellnummer.' },
  { id: 'ipad-mini-5', name: 'iPad mini (5. Generation)', year: 2019, modelNumbers: ['A2124', 'A2125', 'A2126', 'A2133'], colors: classic3b, traits: { ...home, size: 's', thickness: 'thin' }, tip: 'iPad mini 4 und 5 sehen fast gleich aus. Sicher ist nur die Modellnummer.' },
  { id: 'ipad-mini-6', name: 'iPad mini (6. Generation)', year: 2021, modelNumbers: ['A2567', 'A2568', 'A2569'], colors: [gray, c('Rosé', '#eccdc6', 'pink', 'gold'), c('Violett', '#b9b2cd', 'purple'), starlight], traits: { ...miniFull, label: 'ipad' }, tip: TIP_MINI_6_7 },
  { id: 'ipad-mini-a17', name: 'iPad mini (A17 Pro)', year: 2024, modelNumbers: ['A2993', 'A2995', 'A2996'], colors: airColors, traits: { ...miniFull, label: 'mini' }, tip: TIP_MINI_6_7 },
  { id: 'ipad-mini-a20', name: 'iPad mini (A20 Pro)', year: 2026, modelNumbers: ['A3595', 'A3596', 'A3597'], colors: [c('Mitternacht', '#2b3038', 'black', 'blue'), starlight], traits: { ...miniFull, frontCamera: 'long', speakers: 'none' } },

  { id: 'ipad-air-1', name: 'iPad Air (1. Generation)', year: 2013, modelNumbers: ['A1474', 'A1475', 'A1476'], colors: classic2, traits: { ...early, size: 'm', screen: '9.7', thickness: 'mid' } },
  { id: 'ipad-air-2', name: 'iPad Air 2', year: 2014, modelNumbers: ['A1566', 'A1567'], colors: classic3, traits: { ...home, size: 'm', screen: '9.7', thickness: 'thin' }, tip: 'Das iPad Air 2 ist mit 6,1 mm deutlich dünner als das iPad der 5. und 6. Generation (7,5 mm).' },
  { id: 'ipad-air-3', name: 'iPad Air (3. Generation)', year: 2019, modelNumbers: ['A2123', 'A2152', 'A2153', 'A2154'], colors: classic3b, traits: { ...home, contacts: 'edge', size: 'm', screen: '10.5', thickness: 'thin' } },
  { id: 'ipad-air-4', name: 'iPad Air (4. Generation)', year: 2020, modelNumbers: ['A2072', 'A2316', 'A2324', 'A2325'], colors: [gray, silver, roseGold, c('Grün', '#ccdfc9', 'green'), c('Sky Blau', '#a6bfd3', 'blue')], traits: { ...air, frontCamera: 'short', size: 'm', label: 'ipad' }, tip: 'Silber, Roségold und Grün gibt es nur bei der 4. Generation, Polarstern und Violett nur bei der 5. Hinten steht bei der 5. „iPad Air“, bei der 4. nur „iPad“.' },
  { id: 'ipad-air-5', name: 'iPad Air (5. Generation)', year: 2022, modelNumbers: ['A2588', 'A2589', 'A2591'], colors: [gray, starlight, c('Rosé', '#e9d3cf', 'pink'), c('Violett', '#c5bfd8', 'purple'), c('Blau', '#8fb0d0', 'blue')], traits: { ...air, frontCamera: 'short', size: 'm', label: 'air' }, tip: 'Silber, Roségold und Grün gibt es nur bei der 4. Generation, Polarstern und Violett nur bei der 5. Hinten steht bei der 5. „iPad Air“, bei der 4. nur „iPad“.' },
  { id: 'ipad-air-11-m2', name: 'iPad Air (11″, M2)', year: 2024, modelNumbers: ['A2902', 'A2903', 'A2904'], colors: airColors, traits: { ...air, size: 'm' }, tip: TIP_AIR },
  { id: 'ipad-air-13-m2', name: 'iPad Air (13″, M2)', year: 2024, modelNumbers: ['A2898', 'A2899', 'A2900'], colors: airColors, traits: { ...air, size: 'l' }, tip: TIP_AIR },
  { id: 'ipad-air-11-m3', name: 'iPad Air (11″, M3)', year: 2025, modelNumbers: ['A3266', 'A3267', 'A3270'], colors: airColors, traits: { ...air, size: 'm' }, tip: TIP_AIR },
  { id: 'ipad-air-13-m3', name: 'iPad Air (13″, M3)', year: 2025, modelNumbers: ['A3268', 'A3269', 'A3271'], colors: airColors, traits: { ...air, size: 'l' }, tip: TIP_AIR },
  { id: 'ipad-air-11-m4', name: 'iPad Air (11″, M4)', year: 2026, modelNumbers: ['A3459', 'A3460', 'A3463'], colors: airColors, traits: { ...air, size: 'm' }, tip: TIP_AIR },
  { id: 'ipad-air-13-m4', name: 'iPad Air (13″, M4)', year: 2026, modelNumbers: ['A3461', 'A3462', 'A3464'], colors: airColors, traits: { ...air, size: 'l' }, tip: TIP_AIR },

  { id: 'ipad-pro-12-1', name: 'iPad Pro (12,9″, 1. Generation)', year: 2015, modelNumbers: ['A1584', 'A1652'], colors: classic3, traits: { ...homePro, camera: 'single', size: 'l' } },
  { id: 'ipad-pro-9', name: 'iPad Pro (9,7″)', year: 2016, modelNumbers: ['A1673', 'A1674', 'A1675'], colors: [...classic3, ...front('white', roseGold)], traits: { ...homePro, size: 'm', screen: '9.7', thickness: 'thin' } },
  { id: 'ipad-pro-12-2', name: 'iPad Pro (12,9″, 2. Generation)', year: 2017, modelNumbers: ['A1670', 'A1671', 'A1821'], colors: classic3, traits: { ...homePro, size: 'l' } },
  { id: 'ipad-pro-10', name: 'iPad Pro (10,5″)', year: 2017, modelNumbers: ['A1701', 'A1709', 'A1852'], colors: [...classic3, ...front('white', roseGold)], traits: { ...homePro, size: 'm', screen: '10.5', thickness: 'thin' } },
  { id: 'ipad-pro-11-1', name: 'iPad Pro (11″, 1. Generation)', year: 2018, modelNumbers: ['A1934', 'A1979', 'A1980', 'A2013'], colors: [gray, silver], traits: { ...facePro, camera: 'single-flash', size: 'm' } },
  { id: 'ipad-pro-12-3', name: 'iPad Pro (12,9″, 3. Generation)', year: 2018, modelNumbers: ['A1876', 'A1895', 'A1983', 'A2014'], colors: [gray, silver], traits: { ...facePro, camera: 'single-flash', size: 'l' } },
  { id: 'ipad-pro-11-2', name: 'iPad Pro (11″, 2. Generation)', year: 2020, modelNumbers: ['A2068', 'A2228', 'A2230', 'A2231'], colors: [gray, silver], traits: { ...facePro, size: 'm' }, tip: TIP_2021_2022 },
  { id: 'ipad-pro-12-4', name: 'iPad Pro (12,9″, 4. Generation)', year: 2020, modelNumbers: ['A2069', 'A2229', 'A2232', 'A2233'], colors: [gray, silver], traits: { ...facePro, size: 'l' }, tip: TIP_2021_2022 },
  { id: 'ipad-pro-11-3', name: 'iPad Pro (11″, 3. Generation)', year: 2021, modelNumbers: ['A2301', 'A2377', 'A2459', 'A2460'], colors: [gray, silver], traits: { ...facePro, size: 'm' }, tip: TIP_2021_2022 },
  { id: 'ipad-pro-12-5', name: 'iPad Pro (12,9″, 5. Generation)', year: 2021, modelNumbers: ['A2378', 'A2379', 'A2461', 'A2462'], colors: [gray, silver], traits: { ...facePro, size: 'l' }, tip: TIP_2021_2022 },
  { id: 'ipad-pro-11-4', name: 'iPad Pro (11″, 4. Generation)', year: 2022, modelNumbers: ['A2435', 'A2759', 'A2761', 'A2762'], colors: [gray, silver], traits: { ...facePro, label: 'pro', size: 'm' }, tip: TIP_2021_2022 },
  { id: 'ipad-pro-12-6', name: 'iPad Pro (12,9″, 6. Generation)', year: 2022, modelNumbers: ['A2436', 'A2437', 'A2764', 'A2766'], colors: [gray, silver], traits: { ...facePro, label: 'pro', size: 'l' }, tip: TIP_2021_2022 },
  { id: 'ipad-pro-11-m4', name: 'iPad Pro (11″, M4)', year: 2024, modelNumbers: ['A2836', 'A2837', 'A3006'], colors: proNew, traits: { ...thinPro, label: 'pro', size: 'm' }, tip: TIP_M4_M5 },
  { id: 'ipad-pro-13-m4', name: 'iPad Pro (13″, M4)', year: 2024, modelNumbers: ['A2925', 'A2926', 'A3007'], colors: proNew, traits: { ...thinPro, label: 'pro', size: 'l' }, tip: TIP_M4_M5 },
  { id: 'ipad-pro-11-m5', name: 'iPad Pro (11″, M5)', year: 2025, modelNumbers: ['A3357', 'A3358', 'A3359'], colors: proNew, traits: { ...thinPro, label: 'none', size: 'm' }, tip: TIP_M4_M5 },
  { id: 'ipad-pro-13-m5', name: 'iPad Pro (13″, M5)', year: 2025, modelNumbers: ['A3360', 'A3361', 'A3362'], colors: proNew, traits: { ...thinPro, label: 'none', size: 'l' }, tip: TIP_M4_M5 },
]

export const ipadCatalog: Catalog = {
  id: 'ipad',
  label: 'iPad',
  colorHelp: 'Schau auf die Rückseite, am besten bei Tageslicht.',
  numberHelp: 'Sie steht in kleiner Schrift auf der Rückseite. Bei neueren iPads fehlt sie dort, dann findest du sie unter Einstellungen > Allgemein > Info.',
  devices: ipads,
  questions: ipadQuestions,
}
