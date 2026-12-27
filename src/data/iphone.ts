import { iphoneQuestions } from './iphone-questions'
import type { Catalog, ColorFamily, Device, DeviceColor } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
const RED = (hex: string) => c('(PRODUCT)RED', hex, 'red')

type Traits = Device['traits']

// Merkmale, die sich ganze Baureihen teilen
const early: Traits = { front: 'home', camera: 'single', size: 'xs', width: 'xs', connector: '30pin', homeIcon: 'square', jack: 'yes', action: 'switch', cameraControl: 'no', magsafe: 'no', logo: 'upper', backMark: 'none' }
const home: Traits = { front: 'home', camera: 'single', connector: 'lightning', homeIcon: 'ring', action: 'switch', cameraControl: 'no', magsafe: 'no', logo: 'upper', sim: 'right', backMark: 'none' }
const notchRound: Traits = { front: 'notch', connector: 'lightning', edges: 'round', back: 'glossy', jack: 'no', earpiece: 'middle', action: 'switch', cameraControl: 'no', magsafe: 'no', sim: 'right' }
const notchFlat: Traits = { front: 'notch', connector: 'lightning', edges: 'flat', jack: 'no', logo: 'center', action: 'switch', cameraControl: 'no', magsafe: 'yes', sim: 'left' }
// Ab iPhone 15: gerade Seiten mit leicht abgerundeten Kanten, deshalb passt beides
const island: Traits = { front: 'island', connector: 'usbc', edges: ['flat', 'round'], back: 'matte', jack: 'no', logo: 'center', magsafe: 'yes', sim: ['left', 'none'] }
const modern: Traits = { ...island, action: 'button', cameraControl: 'yes' }

// Farbpaletten, die sich mehrere Modelle teilen
const blackWhite = [c('Schwarz', '#1f1f21', 'black'), c('Weiß', '#f4f4f2', 'white')]
const classic3 = [c('Space Grau', '#5b5b5f', 'gray', 'black'), c('Silber', '#dcdcde', 'silver', 'white'), c('Gold', '#dcc7a8', 'gold')]
const classic4 = [...classic3, c('Roségold', '#e3bdb3', 'pink', 'gold')]
const seven = [c('Schwarz', '#2b2b2d', 'black'), c('Diamantschwarz', '#0b0b0d', 'black'), c('Silber', '#dcdcde', 'silver', 'white'), c('Gold', '#dcc7a8', 'gold'), c('Roségold', '#e3bdb3', 'pink', 'gold'), RED('#b0132b')]
const eight = [c('Space Grau', '#3a3a3d', 'gray', 'black'), c('Silber', '#eeeeee', 'silver', 'white'), c('Gold', '#ecd2c2', 'gold', 'pink'), RED('#a50b1f')]
const xs = [c('Space Grau', '#3c3c3e', 'gray', 'black'), c('Silber', '#ededec', 'silver', 'white'), c('Gold', '#eccfb6', 'gold', 'pink')]
const elevenPro = [c('Nachtgrün', '#4e5851', 'green', 'gray'), c('Silber', '#ebebe3', 'silver', 'white'), c('Space Grau', '#535150', 'gray', 'black'), c('Gold', '#fad7bd', 'gold', 'pink')]
const twelve = [c('Schwarz', '#25212b', 'black'), c('Weiß', '#fbf7f4', 'white'), RED('#d82e2e'), c('Grün', '#d8efd5', 'green'), c('Blau', '#023b63', 'blue'), c('Violett', '#b7afe6', 'purple')]
const twelvePro = [c('Silber', '#e5e5e0', 'silver', 'white'), c('Graphit', '#52514d', 'gray', 'black'), c('Gold', '#fae7cf', 'gold'), c('Pazifikblau', '#2d4e5c', 'blue')]
const thirteen = [c('Mitternacht', '#232a31', 'black', 'blue'), c('Polarstern', '#faf6f2', 'white', 'gold'), c('Blau', '#276787', 'blue'), c('Rosé', '#faddd7', 'pink'), c('Grün', '#394c38', 'green'), RED('#bf0013')]
const thirteenPro = [c('Graphit', '#54524f', 'gray', 'black'), c('Gold', '#fae7cf', 'gold'), c('Silber', '#f1f2ed', 'silver', 'white'), c('Sierrablau', '#a7c1d9', 'blue'), c('Alpingrün', '#576856', 'green')]
const fourteen = [c('Mitternacht', '#222930', 'black', 'blue'), c('Polarstern', '#faf6f2', 'white', 'gold'), c('Blau', '#a0b4c7', 'blue'), c('Violett', '#e6ddeb', 'purple'), c('Gelb', '#f9e479', 'yellow'), RED('#fc0324')]
const fourteenPro = [c('Space Schwarz', '#403e3d', 'black', 'gray'), c('Silber', '#f0f2f2', 'silver', 'white'), c('Gold', '#f4e8ce', 'gold'), c('Dunkellila', '#594f63', 'purple')]
const fifteen = [c('Schwarz', '#35393b', 'black', 'gray'), c('Blau', '#d4e4ed', 'blue', 'white'), c('Grün', '#cad4c5', 'green'), c('Gelb', '#ede6c8', 'yellow'), c('Rosé', '#e3c8ca', 'pink')]
const fifteenPro = [c('Titan Natur', '#837f7d', 'gray', 'gold'), c('Titan Blau', '#2f4452', 'blue', 'gray'), c('Titan Weiß', '#dddddd', 'white', 'silver'), c('Titan Schwarz', '#1b1b1b', 'black')]
const sixteen = [c('Schwarz', '#3c4042', 'black', 'gray'), c('Weiß', '#fafafa', 'white'), c('Pink', '#f2adda', 'pink'), c('Blaugrün', '#b0d4d2', 'green', 'blue'), c('Ultramarin', '#9aadf6', 'blue', 'purple')]
const sixteenPro = [c('Titan Schwarz', '#3c3c3d', 'black', 'gray'), c('Titan Natur', '#c2bcb2', 'gray', 'gold'), c('Titan Weiß', '#f2f1ed', 'white', 'silver'), c('Titan Wüstensand', '#bfa48f', 'gold', 'orange')]
const seventeenPro = [c('Silber', '#e6e6e6', 'silver', 'white'), c('Cosmic Orange', '#f77e2d', 'orange'), c('Tiefblau', '#32374a', 'blue')]
const eighteenPro = [c('Schwarz', '#232325', 'black'), c('Silber', '#e6e6e6', 'silver', 'white'), c('Gletscher', '#c3d3de', 'blue', 'silver'), c('Burgunderrot', '#5a1f2b', 'red', 'purple')]

const TIP_3G = 'Beim 3GS glänzt der Schriftzug „iPhone“ auf der Rückseite silbern, beim 3G ist er mattgrau.'
const TIP_13_14 = 'iPhone 13 und 14 sehen in Mitternacht, Polarstern und Rot fast gleich aus. Sicher ist nur die Modellnummer.'
const TIP_16_17 = 'Beim iPhone 17 ist der schwarze Displayrand schmaler und das Gehäuse rund 2 mm höher als beim iPhone 16.'
const TIP_17P_18P = 'Beim 18 Pro ist die Dynamic Island kleiner als beim 17 Pro. In Silber hilft sonst nur die Modellnummer.'
const TIP_E = 'Das 17e hat MagSafe, das 16e nicht. Hellrosa gibt es nur beim 17e.'

export const iphones: Device[] = [
  { id: 'iphone-1', name: 'iPhone (1. Generation)', year: 2007, modelNumbers: ['A1203'], colors: [c('Silber mit schwarzem Streifen', '#c9c9cb', 'silver', 'gray')], traits: { ...early, edges: 'round', back: 'metal', sim: 'top' } },
  { id: 'iphone-3g', name: 'iPhone 3G', year: 2008, modelNumbers: ['A1241', 'A1324'], colors: blackWhite, traits: { ...early, edges: 'round', back: 'plastic', sim: 'top', backText: 'gray' }, tip: TIP_3G },
  { id: 'iphone-3gs', name: 'iPhone 3GS', year: 2009, modelNumbers: ['A1303', 'A1325'], colors: blackWhite, traits: { ...early, edges: 'round', back: 'plastic', sim: 'top', backText: 'chrome' }, tip: TIP_3G },
  { id: 'iphone-4', name: 'iPhone 4', year: 2010, modelNumbers: ['A1332', 'A1349'], colors: blackWhite, traits: { ...early, edges: 'flat', back: 'glossy', sim: ['right', 'none'], antenna: ['top', 'sides'] }, tip: 'Das iPhone 4 mit SIM-Fach hat oben im Rahmen einen schwarzen Strich, das 4s nicht. Das iPhone 4 ohne SIM-Fach sieht fast aus wie das 4s.' },
  { id: 'iphone-4s', name: 'iPhone 4s', year: 2011, modelNumbers: ['A1387', 'A1431'], colors: blackWhite, traits: { ...early, edges: 'flat', back: 'glossy', sim: 'right', antenna: 'sides' }, tip: 'Das iPhone 4 mit SIM-Fach hat oben im Rahmen einen schwarzen Strich, das 4s nicht. Das iPhone 4 ohne SIM-Fach sieht fast aus wie das 4s.' },
  { id: 'iphone-5', name: 'iPhone 5', year: 2012, modelNumbers: ['A1428', 'A1429', 'A1442'], colors: [c('Schwarz', '#2f3136', 'black', 'gray'), c('Weiß', '#e4e4e4', 'white', 'silver')], traits: { ...home, size: 's', width: 'xs', edges: 'flat', back: 'metal', homeIcon: 'square', jack: 'yes' } },
  { id: 'iphone-5c', name: 'iPhone 5c', year: 2013, modelNumbers: ['A1456', 'A1507', 'A1516', 'A1529', 'A1532'], colors: [c('Weiß', '#f5f4f7', 'white'), c('Blau', '#46abe0', 'blue'), c('Grün', '#a1e877', 'green'), c('Gelb', '#faf189', 'yellow'), c('Pink', '#fe767a', 'pink', 'red')], traits: { ...home, size: 's', width: 'xs', edges: 'round', back: 'plastic', homeIcon: 'square', jack: 'yes' } },
  { id: 'iphone-5s', name: 'iPhone 5s', year: 2013, modelNumbers: ['A1453', 'A1457', 'A1518', 'A1528', 'A1530', 'A1533'], colors: classic3, traits: { ...home, size: 's', width: 'xs', edges: 'flat', back: 'metal', jack: 'yes' }, tip: 'Beim fast gleichen iPhone SE (1. Generation) steht hinten „SE“.' },
  { id: 'iphone-6', name: 'iPhone 6', year: 2014, modelNumbers: ['A1549', 'A1586', 'A1589'], colors: classic3, traits: { ...home, size: 'm', width: 's', edges: 'round', back: 'metal', jack: 'yes' } },
  { id: 'iphone-6-plus', name: 'iPhone 6 Plus', year: 2014, modelNumbers: ['A1522', 'A1524', 'A1593'], colors: classic3, traits: { ...home, size: 'l', width: 'l', edges: 'round', back: 'metal', jack: 'yes' } },
  { id: 'iphone-6s', name: 'iPhone 6s', year: 2015, modelNumbers: ['A1633', 'A1688', 'A1700'], colors: classic4, traits: { ...home, size: 'm', width: 's', edges: 'round', back: 'metal', jack: 'yes', backMark: 's' } },
  { id: 'iphone-6s-plus', name: 'iPhone 6s Plus', year: 2015, modelNumbers: ['A1634', 'A1687', 'A1699'], colors: classic4, traits: { ...home, size: 'l', width: 'l', edges: 'round', back: 'metal', jack: 'yes', backMark: 's' } },
  { id: 'iphone-se-1', name: 'iPhone SE (1. Generation)', year: 2016, modelNumbers: ['A1662', 'A1723', 'A1724'], colors: classic4, traits: { ...home, size: 's', width: 'xs', edges: 'flat', back: 'metal', jack: 'yes', backMark: 'se' } },
  { id: 'iphone-7', name: 'iPhone 7', year: 2016, modelNumbers: ['A1660', 'A1778', 'A1779'], colors: seven, traits: { ...home, size: 'm', width: 's', edges: 'round', back: 'metal', jack: 'no' } },
  { id: 'iphone-7-plus', name: 'iPhone 7 Plus', year: 2016, modelNumbers: ['A1661', 'A1784', 'A1785'], colors: seven, traits: { ...home, camera: 'dual-horizontal', size: 'l', width: 'l', edges: 'round', back: 'metal', jack: 'no' } },
  { id: 'iphone-8', name: 'iPhone 8', year: 2017, modelNumbers: ['A1863', 'A1905', 'A1906'], colors: eight, traits: { ...home, size: 'm', width: 's', edges: 'round', back: 'glossy', jack: 'no' }, tip: 'Beim iPhone 8 sitzt das Apple-Logo oben, bei den SE-Modellen in der Mitte.' },
  { id: 'iphone-8-plus', name: 'iPhone 8 Plus', year: 2017, modelNumbers: ['A1864', 'A1897', 'A1898'], colors: eight, traits: { ...home, camera: 'dual-horizontal', size: 'l', width: 'l', edges: 'round', back: 'glossy', jack: 'no' } },
  { id: 'iphone-x', name: 'iPhone X', year: 2017, modelNumbers: ['A1865', 'A1901', 'A1902'], colors: xs.slice(0, 2), traits: { ...notchRound, camera: 'dual-pill', size: 'm', width: 'm', logo: 'upper', grille: 'even' }, tip: 'Beim iPhone X sind unten links und rechts gleich viele Löcher, beim XS links weniger.' },
  { id: 'iphone-xr', name: 'iPhone XR', year: 2018, modelNumbers: ['A1984', 'A2105', 'A2106', 'A2107', 'A2108'], colors: [c('Schwarz', '#232323', 'black'), c('Weiß', '#f3f3f3', 'white'), c('Blau', '#48aee6', 'blue'), c('Gelb', '#f9d045', 'yellow'), c('Koralle', '#ff6e5a', 'orange', 'pink', 'red'), RED('#b41325')], traits: { ...notchRound, camera: 'single', size: 'm', width: 'l', logo: 'upper' } },
  { id: 'iphone-xs', name: 'iPhone XS', year: 2018, modelNumbers: ['A1920', 'A2097', 'A2098', 'A2099', 'A2100'], colors: xs, traits: { ...notchRound, camera: 'dual-pill', size: 'm', width: 'm', logo: 'upper', grille: 'uneven' }, tip: 'Beim iPhone X sind unten links und rechts gleich viele Löcher, beim XS links weniger.' },
  { id: 'iphone-xs-max', name: 'iPhone XS Max', year: 2018, modelNumbers: ['A1921', 'A2101', 'A2102', 'A2103', 'A2104'], colors: xs, traits: { ...notchRound, camera: 'dual-pill', size: 'l', width: 'l', logo: 'upper', grille: 'uneven' } },
  { id: 'iphone-11', name: 'iPhone 11', year: 2019, modelNumbers: ['A2111', 'A2221', 'A2223'], colors: [c('Schwarz', '#1f2020', 'black'), c('Weiß', '#f9f6ef', 'white'), c('Grün', '#aee1cd', 'green'), c('Gelb', '#ffe681', 'yellow'), c('Violett', '#d1cddb', 'purple'), RED('#ba0c2e')], traits: { ...notchRound, camera: 'dual-square', size: 'm', width: 'l', logo: 'center' } },
  { id: 'iphone-11-pro', name: 'iPhone 11 Pro', year: 2019, modelNumbers: ['A2160', 'A2215', 'A2217'], colors: elevenPro, traits: { ...notchRound, camera: 'triple-square', size: 'm', width: 'm', logo: 'center', back: 'matte' } },
  { id: 'iphone-11-pro-max', name: 'iPhone 11 Pro Max', year: 2019, modelNumbers: ['A2161', 'A2218', 'A2220'], colors: elevenPro, traits: { ...notchRound, camera: 'triple-square', size: 'l', width: 'l', logo: 'center', back: 'matte' } },
  { id: 'iphone-se-2', name: 'iPhone SE (2. Generation)', year: 2020, modelNumbers: ['A2275', 'A2296', 'A2298'], colors: [...blackWhite, RED('#b4131f')], traits: { ...home, size: 'm', width: 's', edges: 'round', back: 'glossy', jack: 'no', logo: 'center' }, tip: 'Die 3. Generation gibt es in Mitternacht und Polarstern statt Schwarz und Weiß. In Rot hilft nur die Modellnummer.' },
  { id: 'iphone-12-mini', name: 'iPhone 12 mini', year: 2020, modelNumbers: ['A2176', 'A2398', 'A2399', 'A2400'], colors: twelve, traits: { ...notchFlat, camera: 'dual-square', size: 's', width: 'xs', back: 'glossy', earpiece: 'middle' } },
  { id: 'iphone-12', name: 'iPhone 12', year: 2020, modelNumbers: ['A2172', 'A2402', 'A2403', 'A2404'], colors: twelve, traits: { ...notchFlat, camera: 'dual-square', size: 'm', width: 'm', back: 'glossy', earpiece: 'middle' } },
  { id: 'iphone-12-pro', name: 'iPhone 12 Pro', year: 2020, modelNumbers: ['A2341', 'A2406', 'A2407', 'A2408'], colors: twelvePro, traits: { ...notchFlat, camera: 'triple-square', size: 'm', width: 'm', back: 'matte', earpiece: 'middle' } },
  { id: 'iphone-12-pro-max', name: 'iPhone 12 Pro Max', year: 2020, modelNumbers: ['A2342', 'A2410', 'A2411', 'A2412'], colors: twelvePro, traits: { ...notchFlat, camera: 'triple-square', size: 'l', width: 'l', back: 'matte', earpiece: 'middle' } },
  { id: 'iphone-13-mini', name: 'iPhone 13 mini', year: 2021, modelNumbers: ['A2481', 'A2626', 'A2628', 'A2629', 'A2630'], colors: thirteen, traits: { ...notchFlat, camera: 'dual-diagonal', size: 's', width: 'xs', back: 'glossy', earpiece: 'edge' } },
  { id: 'iphone-13', name: 'iPhone 13', year: 2021, modelNumbers: ['A2482', 'A2631', 'A2633', 'A2634', 'A2635'], colors: thirteen, traits: { ...notchFlat, camera: 'dual-diagonal', size: 'm', width: 'm', back: 'glossy', earpiece: 'edge' }, tip: TIP_13_14 },
  { id: 'iphone-13-pro', name: 'iPhone 13 Pro', year: 2021, modelNumbers: ['A2483', 'A2636', 'A2638', 'A2639', 'A2640'], colors: thirteenPro, traits: { ...notchFlat, camera: 'triple-square', size: 'm', width: 'm', back: 'matte', earpiece: 'edge' } },
  { id: 'iphone-13-pro-max', name: 'iPhone 13 Pro Max', year: 2021, modelNumbers: ['A2484', 'A2641', 'A2643', 'A2644', 'A2645'], colors: thirteenPro, traits: { ...notchFlat, camera: 'triple-square', size: 'l', width: 'l', back: 'matte', earpiece: 'edge' } },
  { id: 'iphone-se-3', name: 'iPhone SE (3. Generation)', year: 2022, modelNumbers: ['A2595', 'A2782', 'A2783', 'A2784', 'A2785'], colors: [thirteen[0], thirteen[1], RED('#b4131f')], traits: { ...home, size: 'm', width: 's', edges: 'round', back: 'glossy', jack: 'no', logo: 'center' }, tip: 'Die 2. Generation gibt es in Schwarz und Weiß statt Mitternacht und Polarstern. In Rot hilft nur die Modellnummer.' },
  { id: 'iphone-14', name: 'iPhone 14', year: 2022, modelNumbers: ['A2649', 'A2881', 'A2882', 'A2883', 'A2884'], colors: fourteen, traits: { ...notchFlat, camera: 'dual-diagonal', size: 'm', width: 'm', back: 'glossy', earpiece: 'edge', sim: ['left', 'none'] }, tip: TIP_13_14 },
  { id: 'iphone-14-plus', name: 'iPhone 14 Plus', year: 2022, modelNumbers: ['A2632', 'A2885', 'A2886', 'A2887', 'A2888'], colors: fourteen, traits: { ...notchFlat, camera: 'dual-diagonal', size: 'l', width: 'l', back: 'glossy', earpiece: 'edge', sim: ['left', 'none'] } },
  { id: 'iphone-14-pro', name: 'iPhone 14 Pro', year: 2022, modelNumbers: ['A2650', 'A2889', 'A2890', 'A2891', 'A2892'], colors: fourteenPro, traits: { ...island, connector: 'lightning', edges: 'flat', camera: 'triple-square', size: 'm', width: 'm', action: 'switch', cameraControl: 'no' } },
  { id: 'iphone-14-pro-max', name: 'iPhone 14 Pro Max', year: 2022, modelNumbers: ['A2651', 'A2893', 'A2894', 'A2895', 'A2896'], colors: fourteenPro, traits: { ...island, connector: 'lightning', edges: 'flat', camera: 'triple-square', size: 'l', width: 'l', action: 'switch', cameraControl: 'no' } },
  { id: 'iphone-15', name: 'iPhone 15', year: 2023, modelNumbers: ['A2846', 'A3089', 'A3090', 'A3092'], colors: fifteen, traits: { ...island, camera: 'dual-diagonal', size: 'm', width: 'm', action: 'switch', cameraControl: 'no' } },
  { id: 'iphone-15-plus', name: 'iPhone 15 Plus', year: 2023, modelNumbers: ['A2847', 'A3093', 'A3094', 'A3096'], colors: fifteen, traits: { ...island, camera: 'dual-diagonal', size: 'l', width: 'l', action: 'switch', cameraControl: 'no' } },
  { id: 'iphone-15-pro', name: 'iPhone 15 Pro', year: 2023, modelNumbers: ['A2848', 'A3101', 'A3102', 'A3104'], colors: fifteenPro, traits: { ...island, camera: 'triple-square', size: 'm', width: 'm', action: 'button', cameraControl: 'no' } },
  { id: 'iphone-15-pro-max', name: 'iPhone 15 Pro Max', year: 2023, modelNumbers: ['A2849', 'A3105', 'A3106', 'A3108'], colors: fifteenPro, traits: { ...island, camera: 'triple-square', size: 'l', width: 'l', action: 'button', cameraControl: 'no' } },
  { id: 'iphone-16', name: 'iPhone 16', year: 2024, modelNumbers: ['A3081', 'A3286', 'A3287', 'A3288'], colors: sixteen, traits: { ...modern, camera: 'dual-pill', size: 'm', width: 'm' }, tip: TIP_16_17 },
  { id: 'iphone-16-plus', name: 'iPhone 16 Plus', year: 2024, modelNumbers: ['A3082', 'A3289', 'A3290', 'A3291'], colors: sixteen, traits: { ...modern, camera: 'dual-pill', size: 'l', width: 'l' } },
  { id: 'iphone-16-pro', name: 'iPhone 16 Pro', year: 2024, modelNumbers: ['A3083', 'A3292', 'A3293', 'A3294'], colors: sixteenPro, traits: { ...modern, camera: 'triple-square', size: 'm', width: 'm' } },
  { id: 'iphone-16-pro-max', name: 'iPhone 16 Pro Max', year: 2024, modelNumbers: ['A3084', 'A3295', 'A3296', 'A3297'], colors: sixteenPro, traits: { ...modern, camera: 'triple-square', size: 'l', width: 'l' } },
  { id: 'iphone-16e', name: 'iPhone 16e', year: 2025, modelNumbers: ['A3212', 'A3408', 'A3409', 'A3410'], colors: [c('Schwarz', '#2b2c2e', 'black'), c('Weiß', '#f7f7f5', 'white')], traits: { ...island, front: 'notch', edges: 'flat', earpiece: 'edge', camera: 'single', size: 'm', width: 'm', action: 'button', cameraControl: 'no', magsafe: 'no' }, tip: TIP_E },
  { id: 'iphone-17', name: 'iPhone 17', year: 2025, modelNumbers: ['A3258', 'A3519', 'A3520', 'A3521'], colors: [c('Schwarz', '#353839', 'black', 'gray'), c('Weiß', '#f5f5f5', 'white'), c('Nebelblau', '#96aed1', 'blue'), c('Salbei', '#a9b689', 'green'), c('Lavendel', '#dfceea', 'purple')], traits: { ...modern, camera: 'dual-pill', size: 'm', width: 'm' }, tip: TIP_16_17 },
  { id: 'iphone-air', name: 'iPhone Air', year: 2025, modelNumbers: ['A3260', 'A3516', 'A3517', 'A3518'], colors: [c('Space Schwarz', '#1c1c1e', 'black'), c('Wolkenweiß', '#fcfcfc', 'white', 'silver'), c('Lichtgold', '#fef8eb', 'gold', 'white', 'yellow'), c('Himmelblau', '#eff7fd', 'blue', 'white', 'silver')], traits: { ...modern, camera: 'single-bar', size: 'l', width: 'l', sim: 'none' } },
  { id: 'iphone-17-pro', name: 'iPhone 17 Pro', year: 2025, modelNumbers: ['A3256', 'A3522', 'A3523', 'A3524'], colors: seventeenPro, traits: { ...modern, camera: 'triple-bar', size: 'm', width: 'm', back: 'metal-glass' }, tip: TIP_17P_18P },
  { id: 'iphone-17-pro-max', name: 'iPhone 17 Pro Max', year: 2025, modelNumbers: ['A3257', 'A3525', 'A3526', 'A3527'], colors: seventeenPro, traits: { ...modern, camera: 'triple-bar', size: 'l', width: 'l', back: 'metal-glass' }, tip: TIP_17P_18P },
  { id: 'iphone-17e', name: 'iPhone 17e', year: 2026, modelNumbers: ['A3575', 'A3634', 'A3635'], colors: [c('Schwarz', '#2b2c2e', 'black'), c('Weiß', '#f7f7f5', 'white'), c('Hellrosa', '#f3d9dc', 'pink')], traits: { ...island, front: 'notch', edges: 'flat', camera: 'single', size: 'm', width: 'm', action: 'button', cameraControl: 'no' }, tip: TIP_E },
  { id: 'iphone-18-pro', name: 'iPhone 18 Pro', year: 2026, modelNumbers: ['A3472', 'A3713', 'A3714', 'A3715'], colors: eighteenPro, traits: { ...modern, camera: 'triple-bar', size: 'm', width: 'm', back: 'metal-glass' }, tip: TIP_17P_18P },
  { id: 'iphone-18-pro-max', name: 'iPhone 18 Pro Max', year: 2026, modelNumbers: ['A3473', 'A3716', 'A3717', 'A3718'], colors: eighteenPro, traits: { ...modern, camera: 'triple-bar', size: 'l', width: 'l', back: 'metal-glass' }, tip: TIP_17P_18P },
  { id: 'iphone-duo', name: 'iPhone Duo', year: 2026, modelNumbers: ['A3447', 'A3719', 'A3720', 'A3721'], colors: [c('Nachthimmel', '#28324a', 'blue', 'black'), c('Sternenweiß', '#f2f1ec', 'white')], traits: { front: ['fold', 'island'], camera: 'dual-bar', connector: 'usbc', jack: 'no', cameraControl: 'yes', sim: 'none' } },
]

export const iphoneCatalog: Catalog = {
  id: 'iphone',
  label: 'iPhone',
  colorHelp: 'Schau auf die Rückseite, ohne Hülle und bei Tageslicht.',
  numberHelp:
    'Bis iPhone 7 steht sie auf der Rückseite, danach in Einstellungen → Allgemein → Info. Dort auf die Nummer tippen, bis sie mit „A“ beginnt. Ist das Gerät aus, steht sie oft im SIM-Schacht.',
  devices: iphones,
  questions: iphoneQuestions,
}
