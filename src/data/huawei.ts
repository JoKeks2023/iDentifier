import type { Catalog, Device } from './types'
import { c, finish, flow, JACK, phone, solid } from './huawei-kit'
import { huaweiNova } from './huawei-nova'
import { huaweiQuestions } from './huawei-questions'

type Traits = Device['traits']

// Merkmale, die sich ganze Baureihen teilen
const early: Traits = { front: 'plain', edge: 'flat' }
const p9: Traits = { ...early, camera: 'pair', lenses: '2', mark: 'leica', port: 'usbc', jack: 'bottom', back: 'metal' }
const glass: Traits = { port: 'usbc', back: 'glass', finish: 'glossy' }
const p20: Traits = { ...glass, front: 'notch', camera: 'strip', mark: 'leica', sensor: 'front', jack: 'no', edge: 'flat' }
const p30: Traits = { ...glass, front: 'drop', camera: 'strip', mark: 'leica', sensor: 'display' }
const p40: Traits = { port: 'usbc', front: 'hole-left', selfie: 'two', camera: 'rect', mark: 'leica', sensor: 'display', jack: 'no' }
const p40pro: Traits = { ...p40, edge: 'curved' }
const lite40: Traits = { port: 'usbc', front: 'hole-left', selfie: 'one', mark: 'none', edge: 'flat' }
const p50: Traits = { port: 'usbc', front: 'hole', selfie: 'one', camera: 'circles', mark: 'leica', sensor: 'display', jack: 'no', back: 'glass' }
const pura: Traits = { port: 'usbc', front: 'hole', selfie: 'one', camera: 'triangle', lenses: '3', jack: 'no' }
const mate9: Traits = { ...early, camera: 'center', lenses: '2', mark: 'leica', port: 'usbc' }
const mate20: Traits = { ...glass, camera: 'middle', lenses: '3', mark: 'leica' }
const mate: Traits = { port: 'usbc', camera: 'circle', jack: 'no' }
const ring: Traits = { ...mate, hub: 'disc' }
const fold: Traits = { port: 'usbc', front: 'fold', jack: 'no', sensor: 'side' }

const black = c('Black', '#222327', 'black')
const gloss = solid(black)
const white = c('White', '#f0f0ee', 'white')
const graphite = c('Graphite Black', '#2a2b2f', 'black')
const pearl = c('Pearl White', '#ecebe9', 'white', 'silver')
const midnight = solid(c('Midnight Black', '#1f2024', 'black'))
const pinkGold = solid(c('Pink Gold', '#e6bcae', 'pink', 'gold'))
const twilight = flow(c('Twilight', '#6a72b8', 'purple', 'blue', 'green'))
const emerald = c('Emerald Green', '#1f5a50', 'green')
const crystal = flow(c('Breathing Crystal', '#b7c4e6', 'blue', 'purple', 'pink', 'white'))
const aurora = flow(c('Aurora', '#2f7fb0', 'blue', 'green'))
const amber = flow(c('Amber Sunrise', '#d8492c', 'orange', 'red'))
const crush = c('Crush Green', '#5fbfa4', 'green')
const silver = c('Silver', '#cfd1d6', 'silver', 'gray')
const mystic = c('Mystic Silver', '#d3d5da', 'silver', 'white')
const prestige = c('Prestige Gold', '#c9a878', 'gold')
const titanium = c('Titanium Grey', '#77787d', 'gray')

const NUMBER = 'Sicher ist die Modellnummer in den Einstellungen unter „Über das Telefon“.'
const TIP_P8L = 'Beim P8 lite von 2017 sitzt hinten ein runder Fingerabdrucksensor, beim ersten P8 lite nicht.'
const TIP_P9 = 'P9 und P9 Plus unterscheiden sich vor allem in der Größe: Das P9 ist 14,5 cm hoch, das P9 Plus 15,2 cm.'
const TIP_P10 = 'P10 und P10 Plus sehen gleich aus. Das P10 ist 14,5 cm hoch, das P10 Plus 15,4 cm.'
const TIP_P20 = 'Das P20 hat zwei Linsen, das P20 Pro drei. Beim P20 lite sitzt der Fingerabdrucksensor hinten.'
const TIP_P30 = 'Beim P30 Pro ist das Display an den Seiten gebogen, und es hat keine Kopfhörerbuchse. Beim P30 lite sitzt der Fingerabdrucksensor hinten.'
const TIP_P40 = 'Das Display ist beim P40 flach. Beim P40 Pro und Pro+ ist es an allen Seiten gebogen.'
const TIP_P40P = 'P40 Pro und Pro+ sind gleich groß. Das Pro+ hat eine Linse mehr und eine Rückseite aus Keramik, nur in Schwarz oder Weiß.'
const TIP_P40L = 'Beim P40 lite E sitzt der Fingerabdrucksensor hinten, und es wird mit Micro-USB geladen. P40 lite und P40 lite 5G haben ihn an der Seite. Das P40 lite 5G ist 3 mm höher.'
const TIP_P50 = 'Das P50 hat drei Linsen und ein flaches Display. Das P50 Pro hat vier Linsen, und sein Display ist an den Seiten gebogen.'
const TIP_PURA70 = 'Das Pura 70 ist 15,8 cm hoch. Pura 70 Pro und Ultra sind 16,3 cm hoch. Nur beim Ultra fährt die große Linse ein Stück heraus, wenn man die Kamera öffnet.'
const TIP_PURA80 = `Das Pura 80 ist 15,8 cm hoch. Pura 80 Pro und Ultra sind einen halben Zentimeter höher. ${NUMBER}`
const TIP_PURA90 = 'Das Pura 90s Pro ist 15,8 cm hoch, das Pro Max 16,4 cm.'
const TIP_MATE10 = 'Beim Mate 10 sitzt der Fingerabdrucksensor vorne, beim Mate 10 Pro hinten.'
const TIP_MATE20 = 'Das Mate 20 hat eine kleine Einkerbung und den Fingerabdrucksensor hinten. Das Mate 20 Pro hat eine breite Einkerbung und den Sensor im Display.'
const TIP_MATE20X = 'Das Mate 20 X sieht aus wie ein Mate 20, ist aber mit 17,5 cm viel größer.'
const TIP_MATE30 = 'Das Mate 30 Pro hat stark gebogene Seiten und keine Tasten für die Lautstärke. Das Mate 30 ist flach.'
const TIP_MATE40 = 'Das Mate 40 hat ein rundes Loch im Display, das Mate 40 Pro ein längliches.'
const TIP_MATE50 = 'Das Mate 50 hat ein rundes Loch im Display, das Mate 50 Pro eine breite Einkerbung.'
const TIP_MATE60 = 'Das Mate 60 Pro hat mehrere Löcher im Display, das Mate 60 nur eines. Beide gab es offiziell nur in China.'
const TIP_MATE70 = 'Das Mate 70 Pro ist fast 4 mm höher als das Mate 70. Beide gab es offiziell nur in China.'
const TIP_MATEX = `Mate X und Mate Xs sehen gleich aus. Das Mate X gab es nur in China. ${NUMBER}`
const TIP_MATEX3 = `Mate X3 und Mate X5 sehen fast gleich aus. Das Mate X5 gab es nur in China. ${NUMBER}`

const devices: Device[] = [
  phone('p8', 'P8', 2015, ['GRA-L09'], 144.9, [titanium, c('Mystic Champagne', '#d8c4a8', 'gold'), c('Carbon Black', '#2a2b2e', 'black'), prestige], { ...early, camera: 'single', lenses: '1', mark: 'none', sensor: 'none', jack: JACK, port: 'micro', back: 'metal' }),
  phone('p8-lite', 'P8 lite', 2015, ['ALE-L21', 'ALE-L04'], 143, [black, white, c('Gold', '#d2b48c', 'gold')], { ...early, camera: 'single', lenses: '1', mark: 'none', sensor: 'none', port: 'micro', jack: JACK, back: 'plastic' }, TIP_P8L),
  phone('p8-lite-2017', 'P8 lite (2017)', 2017, ['PRA-LX1', 'PRA-LA1'], 147.2, [black, white, c('Blue', '#2b4a7c', 'blue'), c('Gold', '#d6bd97', 'gold')], { ...early, camera: 'single', lenses: '1', mark: 'none', sensor: 'back', port: 'micro', jack: JACK, back: 'glass', finish: 'glossy' }, TIP_P8L),
  phone('p9', 'P9', 2016, ['EVA-L09', 'EVA-L19', 'EVA-L29'], 145, [titanium, mystic, prestige, c('Haze Gold', '#d9c5a3', 'gold'), c('Rose Gold', '#dcae9f', 'pink', 'gold'), c('Ceramic White', '#efeeea', 'white'), c('Red', '#b3263a', 'red'), c('Blue', '#3d5c93', 'blue')], { ...p9, sensor: 'back' }, TIP_P9),
  phone('p9-plus', 'P9 Plus', 2016, ['VIE-L09', 'VIE-L29'], 152.3, [c('Quartz Grey', '#6f7075', 'gray'), c('Haze Gold', '#d9c5a3', 'gold'), c('Ceramic White', '#efeeea', 'white')], { ...p9, sensor: 'back' }, TIP_P9),
  phone('p9-lite', 'P9 lite', 2016, ['VNS-L21', 'VNS-L22', 'VNS-L31'], 146.8, [black, white, c('Gold', '#d5bb92', 'gold')], { ...early, camera: 'single', lenses: '1', mark: 'none', sensor: 'back', port: 'micro', jack: JACK, back: 'plastic' }),
  phone('p10', 'P10', 2017, ['VTR-L29'], 145.3, [graphite, mystic, c('Rose Gold', '#e0b3a3', 'pink', 'gold'), c('Dazzling Gold', '#d2b27c', 'gold'), c('Dazzling Blue', '#2c4b8c', 'blue'), c('Greenery', '#93b04f', 'green', 'yellow')], { ...p9, sensor: 'front', jack: JACK }, TIP_P10),
  phone('p10-plus', 'P10 Plus', 2017, ['VKY-L09', 'VKY-L29'], 153.5, [graphite, mystic, c('Rose Gold', '#e0b3a3', 'pink', 'gold'), c('Dazzling Gold', '#d2b27c', 'gold'), c('Dazzling Blue', '#2c4b8c', 'blue'), c('Greenery', '#93b04f', 'green', 'yellow'), c('Ceramic White', '#efeeea', 'white')], { ...p9, sensor: 'front', jack: JACK }, TIP_P10),
  phone('p10-lite', 'P10 lite', 2017, ['WAS-LX1', 'WAS-LX1A', 'WAS-LX2', 'WAS-LX2J', 'WAS-LX3', 'WAS-L03T'], 146.5, [graphite, pearl, c('Platinum Gold', '#d8c3a0', 'gold'), c('Sapphire Blue', '#27477f', 'blue')], { ...early, camera: 'single', lenses: '1', mark: 'none', sensor: 'back', port: 'micro', jack: 'top', back: 'glass', finish: 'glossy' }),
  phone('p20', 'P20', 2018, ['EML-L29'], 149.1, [gloss, solid(c('Midnight Blue', '#22315e', 'blue')), twilight, pinkGold, pearl], { ...p20, lenses: '2' }, TIP_P20),
  phone('p20-pro', 'P20 Pro', 2018, ['CLT-L09', 'CLT-L29'], 155, [gloss, solid(c('Midnight Blue', '#22315e', 'blue')), twilight, pinkGold, pearl], { ...p20, lenses: '3' }, TIP_P20),
  phone('p20-lite', 'P20 lite', 2018, ['ANE-LX1', 'ANE-LX2J'], 148.6, [midnight, solid(c('Klein Blue', '#1f3f9e', 'blue')), solid(c('Sakura Pink', '#f0c9c6', 'pink', 'white')), c('Platinum Gold', '#d9c4a0', 'gold')], { ...glass, front: 'notch', camera: 'strip', lenses: '2', mark: 'none', sensor: 'back', jack: 'bottom', edge: 'flat' }, TIP_P20),
  phone('p20-lite-2019', 'P20 lite (2019)', 2019, ['GLK-LX1U'], 159.1, [c('Black', '#1f2024', 'black'), c('Blue', '#2f6fc0', 'blue'), c('Red', '#b82438', 'red')], { ...lite40, camera: 'strip', lenses: '4', sensor: 'back', jack: JACK }, 'Das P20 lite von 2019 ist ein ganz anderes Handy als das P20 lite von 2018: Es hat ein Loch im Display und vier Linsen.'),
  phone('p30', 'P30', 2019, ['ELE-L04', 'ELE-L09', 'ELE-L29'], 149.1, [gloss, aurora, crystal, amber, pearl], { ...p30, lenses: '3', jack: 'bottom', edge: 'flat' }, TIP_P30),
  phone('p30-pro', 'P30 Pro', 2019, ['VOG-L04', 'VOG-L09', 'VOG-L29'], 158, [gloss, aurora, crystal, amber, pearl, c('Misty Lavender', '#b9a9d2', 'purple'), c('Mystic Blue', '#4f6fa8', 'blue'), c('Silver Frost', '#c8ccd3', 'silver', 'gray')], { ...p30, lenses: ['3', '4'], jack: 'no', edge: 'curved' }, `${TIP_P30} Silver Frost gab es nur bei der „New Edition“ von 2020.`),
  phone('p30-lite', 'P30 lite', 2019, ['MAR-LX1A'], 152.9, [midnight, flow(c('Peacock Blue', '#2465b8', 'blue', 'green')), crystal, pearl], { ...glass, front: 'drop', camera: 'strip', lenses: '3', mark: 'none', sensor: 'back', jack: 'bottom', edge: 'flat' }, TIP_P30),
  phone('p40', 'P40', 2020, ['ANA-NX9', 'ANA-LX4'], 148.9, [finish('glossy', black), finish('glossy', c('Ice White', '#eceef0', 'white')), finish('glossy', c('Deep Sea Blue', '#24507c', 'blue')), finish('matte', c('Silver Frost', '#bfc4cb', 'silver', 'gray')), finish('matte', c('Blush Gold', '#dcb7a4', 'gold', 'pink'))], { ...p40, lenses: '3', back: 'glass', edge: 'flat' }, TIP_P40),
  phone('p40-pro', 'P40 Pro', 2020, ['ELS-NX9', 'ELS-N04'], 158.2, [finish('glossy', black), finish('glossy', c('Ice White', '#eceef0', 'white')), finish('glossy', c('Deep Sea Blue', '#24507c', 'blue')), finish('matte', c('Silver Frost', '#bfc4cb', 'silver', 'gray')), finish('matte', c('Blush Gold', '#dcb7a4', 'gold', 'pink'))], { ...p40pro, lenses: ['3', '4'], back: 'glass' }, TIP_P40),
  phone('p40-pro-plus', 'P40 Pro+', 2020, ['ELS-N39'], 158.2, [c('Black Ceramic', '#202125', 'black'), c('White Ceramic', '#f1f1ef', 'white')], { ...p40pro, lenses: ['4', '5'], finish: 'glossy' }, TIP_P40P),
  phone('p40-lite', 'P40 lite', 2020, ['JNY-LX1', 'JNY-LX2'], 159.2, [midnight, crush, c('Sakura Pink', '#e9c3cf', 'pink')], { ...lite40, camera: 'rect', lenses: '4', sensor: 'side', jack: JACK, finish: 'glossy' }, TIP_P40L),
  phone('p40-lite-5g', 'P40 lite 5G', 2020, ['CDY-NX9A', 'CDY-N29A'], 162.3, [midnight, c('Space Silver', '#cdd1da', 'silver', 'gray'), crush], { ...lite40, camera: 'rect', lenses: '4', sensor: 'side', jack: 'bottom', finish: 'glossy' }, TIP_P40L),
  phone('p40-lite-e', 'P40 lite E', 2020, ['ART-L29'], 159.8, [midnight, flow(c('Aurora Blue', '#2f7fc4', 'blue', 'green'))], { ...lite40, camera: 'strip', lenses: '3', sensor: 'back', port: 'micro', jack: JACK, finish: 'glossy' }, TIP_P40L),
  phone('p50', 'P50', 2021, [], 156.5, [c('Golden Black', '#26262a', 'black'), c('Cocoa Gold', '#cfae8f', 'gold'), c('Pearl White', '#ecebe9', 'white')], { ...p50, lenses: '3', edge: 'flat' }, TIP_P50),
  phone('p50-pro', 'P50 Pro', 2021, ['JAD-LX9'], 158.8, [c('Golden Black', '#26262a', 'black'), c('Cocoa Gold', '#cfae8f', 'gold'), c('Pearl White', '#ecebe9', 'white'), c('Charm Pink', '#ecc5c4', 'pink')], { ...p50, lenses: '4', edge: 'curved' }, TIP_P50),
  phone('p50-pocket', 'P50 Pocket', 2021, ['BAL-L49'], 170, [black, white, c('Premium Gold', '#cdb07a', 'gold')], { port: 'usbc', front: 'flip', camera: 'circles', lenses: '3', jack: 'no', sensor: 'side' }),
  phone('p60-pro', 'P60 Pro', 2023, ['MNA-LX9'], 161, [c('Rococo Pearl', '#e9e6e1', 'white', 'silver'), black], { port: 'usbc', front: 'hole', selfie: 'one', camera: 'rect', lenses: '3', biglens: 'one', mark: 'xmage', jack: 'no', edge: 'curved' }),
  phone('pura-70', 'Pura 70', 2024, ['ADY-LX9'], 157.6, [black, white, c('Rose Pink', '#eac0c2', 'pink')], { ...pura, mark: 'xmage', edge: 'flat' }, TIP_PURA70),
  phone('pura-70-pro', 'Pura 70 Pro', 2024, ['HBN-LX9'], 162.6, [black, white], { ...pura, mark: 'xmage', edge: 'curved' }, TIP_PURA70),
  phone('pura-70-ultra', 'Pura 70 Ultra', 2024, ['HBP-LX9'], 162.6, [finish('leather', black), finish('leather', c('Green', '#5c6f62', 'green')), finish('leather', c('Brown', '#7b5b49', 'orange', 'gold'))], { ...pura, mark: 'xmage', biglens: 'one', sensor: 'display', edge: 'curved' }, TIP_PURA70),
  phone('pura-80', 'Pura 80', 2025, ['HED-LX9'], 157.7, [finish('matte', c('Frosted Black', '#2b2c30', 'black')), finish('matte', c('Frosted White', '#e9e9e8', 'white')), finish('matte', c('Frosted Gold', '#d4bf9c', 'gold'))], { ...pura }, TIP_PURA80),
  phone('pura-80-pro', 'Pura 80 Pro', 2025, ['LMR-LX9'], 163, [c('Glazed Red', '#6b1f33', 'red'), c('Glazed White', '#efeeec', 'white'), c('Glazed Black', '#232428', 'black')], { ...pura, finish: 'glossy' }, TIP_PURA80),
  phone('pura-80-ultra', 'Pura 80 Ultra', 2025, ['LMU-LX9'], 163, [c('Prestige Gold', '#c5a873', 'gold'), c('Golden Black', '#26262a', 'black')], { ...pura, biglens: 'one', finish: 'glossy', sensor: 'side', edge: 'curved' }, TIP_PURA80),
  phone('pura-90s-pro', 'Pura 90s Pro', 2026, ['MLN-LX9'], 157.8, [flow(c('Guava Soda', '#eba3a0', 'pink', 'orange')), flow(c('Orange Soda', '#e07f5c', 'orange', 'gray')), c('Coconut White', '#eeece6', 'white'), c('Mulberry Black', '#2c262d', 'black', 'purple')], { ...pura }, TIP_PURA90),
  phone('pura-90s-pro-max', 'Pura 90s Pro Max', 2026, ['SCA-LX9'], 164, [c('Blush Gold', '#dcb8a4', 'gold', 'pink'), flow(c('Orange Ocean', '#d98a68', 'orange', 'blue')), flow(c('Blaze Purple', '#a98bc0', 'purple', 'orange')), c('Graphite Black', '#2b2c30', 'black')], { ...pura }, TIP_PURA90),

  phone('mate-s', 'Mate S', 2015, ['CRR-L09'], 149.8, [titanium, c('Luxurious Gold', '#cba670', 'gold'), c('Mystic Champagne', '#d8c4a8', 'gold')], { ...early, camera: 'center', lenses: '1', mark: 'none', sensor: 'back', port: 'micro', jack: JACK, back: 'metal' }),
  phone('mate-8', 'Mate 8', 2015, ['NXT-L29'], 157.1, [c('Champagne Gold', '#d5bd97', 'gold'), c('Moonlight Silver', '#cfd1d6', 'silver'), c('Space Gray', '#66676c', 'gray'), c('Mocha Brown', '#74594a', 'orange', 'gold')], { ...early, camera: 'center', lenses: '1', mark: 'none', sensor: 'back', port: 'micro', jack: 'top', back: 'metal' }, 'Beim Mate 8 sitzt hinten nur eine Linse, beim Mate 9 sind es zwei übereinander.'),
  phone('mate-9', 'Mate 9', 2016, ['MHA-L09', 'MHA-L29'], 156.9, [c('Space Gray', '#66676c', 'gray'), c('Moonlight Silver', '#cfd1d6', 'silver'), c('Champagne Gold', '#d5bd97', 'gold'), c('Mocha Brown', '#74594a', 'orange', 'gold'), c('Ceramic White', '#efeeea', 'white'), black], { ...mate9, sensor: 'back', jack: JACK, back: 'metal' }),
  phone('mate-10', 'Mate 10', 2017, ['ALP-L09', 'ALP-L29'], 150.5, [black, c('Pink Gold', '#e2bcae', 'pink', 'gold'), c('Champagne Gold', '#d5bd97', 'gold'), c('Mocha Brown', '#74594a', 'orange', 'gold')], { ...mate9, ...glass, sensor: 'front', jack: JACK }, TIP_MATE10),
  phone('mate-10-pro', 'Mate 10 Pro', 2017, ['BLA-L09', 'BLA-L29', 'BLA-A09'], 154.2, [c('Midnight Blue', '#2b4470', 'blue'), c('Titanium Grey', '#76787d', 'gray'), c('Mocha Brown', '#74594a', 'orange', 'gold'), c('Pink Gold', '#e2bcae', 'pink', 'gold')], { ...mate9, ...glass, sensor: 'back', jack: 'no' }, TIP_MATE10),
  phone('mate-10-lite', 'Mate 10 lite', 2017, ['RNE-L01', 'RNE-L21'], 156.2, [graphite, c('Prestige Gold', '#cfb184', 'gold'), c('Aurora Blue', '#2f5fa5', 'blue')], { ...early, camera: 'center', lenses: '2', mark: 'none', sensor: 'back', port: 'micro', jack: JACK, back: 'metal' }),
  phone('mate-20', 'Mate 20', 2018, ['HMA-L29'], 158.2, [gloss, emerald, c('Midnight Blue', '#22356b', 'blue'), twilight, pinkGold], { ...mate20, front: 'drop', sensor: 'back', jack: JACK, edge: 'flat' }, TIP_MATE20),
  phone('mate-20-pro', 'Mate 20 Pro', 2018, ['LYA-L29'], 157.8, [gloss, emerald, c('Midnight Blue', '#22356b', 'blue'), twilight, pinkGold], { ...mate20, front: 'notch', sensor: 'display', jack: 'no', edge: 'curved' }, TIP_MATE20),
  phone('mate-20-x', 'Mate 20 X', 2018, ['EVR-L29', 'EVR-N29'], 174.6, [c('Midnight Blue', '#22356b', 'blue'), c('Phantom Silver', '#c5cad3', 'silver', 'gray'), emerald], { ...mate20, front: 'drop', sensor: 'back', edge: 'flat' }, TIP_MATE20X),
  phone('mate-20-lite', 'Mate 20 lite', 2018, ['SNE-LX1', 'SNE-LX2'], 158.3, [gloss, c('Sapphire Blue', '#22408a', 'blue'), c('Platinum Gold', '#d6bf98', 'gold')], { ...glass, front: 'notch', camera: 'center', lenses: '2', mark: 'none', sensor: 'back', jack: JACK, edge: 'flat' }),
  phone('mate-30', 'Mate 30', 2019, ['TAS-L09', 'TAS-L29'], 160.8, [gloss, flow(c('Space Silver', '#b9c0cf', 'silver', 'gray')), c('Cosmic Purple', '#6a63a5', 'purple', 'blue'), emerald], { ...mate, front: 'notch', hub: 'none', mark: 'leica', sensor: 'display', jack: JACK, edge: 'flat' }, TIP_MATE30),
  phone('mate-30-pro', 'Mate 30 Pro', 2019, ['LIO-L09', 'LIO-L29'], 158.1, [gloss, flow(c('Space Silver', '#b9c0cf', 'silver', 'gray')), c('Cosmic Purple', '#6a63a5', 'purple', 'blue'), emerald], { ...mate, front: 'notch', hub: 'none', lenses: '4', mark: 'leica', sensor: 'display', edge: 'curved' }, TIP_MATE30),
  phone('mate-40', 'Mate 40', 2020, ['OCE-AN10'], 158.6, [solid(black), white, flow(mystic), finish('leather', c('Green', '#5f7466', 'green')), finish('leather', c('Yellow', '#e2a83c', 'yellow', 'orange'))], { ...ring, front: 'hole-left', selfie: 'one', mark: 'leica', sensor: 'display' }, TIP_MATE40),
  phone('mate-40-pro', 'Mate 40 Pro', 2020, ['NOH-NX9'], 162.9, [solid(black), flow(mystic), white, finish('leather', c('Green', '#5f7466', 'green')), finish('leather', c('Yellow', '#e2a83c', 'yellow', 'orange'))], { ...ring, front: 'hole-left', selfie: 'two', mark: 'leica', sensor: 'display', edge: 'curved' }, TIP_MATE40),
  phone('mate-50', 'Mate 50', 2022, ['CET-LX9'], 161.5, [black, silver], { ...mate, front: 'hole', selfie: 'one', hub: 'none', mark: 'xmage', edge: 'flat' }, TIP_MATE50),
  phone('mate-50-pro', 'Mate 50 Pro', 2022, ['DCO-LX9'], 162.1, [black, silver, finish('leather', c('Orange', '#d9763b', 'orange'))], { ...mate, front: 'notch', hub: 'none', mark: 'xmage', lenses: ['3', '4'], edge: 'curved' }, TIP_MATE50),
  phone('mate-60', 'Mate 60', 2023, ['BRA-AL00'], 161.4, [black, c('Silver', '#dcdcda', 'silver', 'white'), c('Green', '#7f9a88', 'green'), c('Purple', '#b9add0', 'purple')], { ...ring, front: 'hole', selfie: 'one', edge: 'flat' }, TIP_MATE60),
  phone('mate-60-pro', 'Mate 60 Pro', 2023, ['ALN-AL00', 'ALN-AL80'], 163.3, [black, c('Silver', '#dcdcda', 'silver', 'white'), c('Green', '#7f9a88', 'green'), c('Purple', '#b9add0', 'purple')], { ...ring, front: 'hole', selfie: 'two', sensor: 'display', edge: 'curved' }, TIP_MATE60),
  phone('mate-70', 'Mate 70', 2024, ['CLS-AL00'], 160.9, [c('Obsidian Black', '#232428', 'black'), c('Snow White', '#eeefee', 'white'), c('Spruce Green', '#7d9a8c', 'green'), c('Hyacinth Purple', '#aea2cf', 'purple')], { ...ring, front: 'hole', sensor: 'side' }, TIP_MATE70),
  phone('mate-70-pro', 'Mate 70 Pro', 2024, ['PLR-AL00'], 164.6, [c('Obsidian Black', '#232428', 'black'), c('Snow White', '#eeefee', 'white'), c('Spruce Green', '#7d9a8c', 'green'), c('Hyacinth Purple', '#aea2cf', 'purple')], { ...ring, front: 'hole', selfie: 'two', sensor: 'side' }, TIP_MATE70),
  phone('mate-80-pro', 'Mate 80 Pro', 2025, ['SGT-LX9'], 161.9, [black, c('Green', '#7ba09c', 'green'), c('Gold', '#d1b88c', 'gold')], { ...ring, front: 'hole', selfie: 'two', sensor: 'side', edge: 'flat' }),

  phone('mate-x', 'Mate X', 2019, [], 161.3, [c('Interstellar Blue', '#2b3a5e', 'blue')], { ...fold, folding: 'outside', camera: 'strip', mark: 'leica' }, TIP_MATEX),
  phone('mate-xs', 'Mate Xs', 2020, ['TAH-N29M'], 161.3, [c('Interstellar Blue', '#2b3a5e', 'blue')], { ...fold, folding: 'outside', camera: 'strip', mark: 'leica' }, TIP_MATEX),
  phone('mate-xs-2', 'Mate Xs 2', 2022, ['PAL-LX9'], 156.5, [black, white, c('Violet', '#c9b9df', 'purple')], { ...fold, folding: 'outside', camera: 'strip', lenses: '3' }),
  phone('mate-x3', 'Mate X3', 2023, ['ALT-L29'], 156.9, [black, white, c('Violet', '#b7a8d0', 'purple'), finish('leather', c('Dark Green', '#2f4f45', 'green')), c('Gold', '#d3bd98', 'gold')], { ...fold, folding: 'inside', camera: 'circle', lenses: '3' }, TIP_MATEX3),
  phone('mate-x5', 'Mate X5', 2023, ['ALT-AL10'], 156.9, [black, white, c('Purple', '#b7a8d0', 'purple'), c('Dark Green', '#2f4f45', 'green'), c('Gold', '#d3bd98', 'gold')], { ...fold, camera: ['circle', 'octagon'], folding: 'inside', lenses: '3' }, TIP_MATEX3),
  phone('mate-x6', 'Mate X6', 2024, ['ICL-LX9'], 156.6, [finish('leather', c('Nebula Red', '#8d2f3c', 'red')), finish('leather', black), c('Nebula Gray', '#8d8f95', 'gray')], { ...fold, folding: 'inside', camera: 'circle' }),
  phone('mate-x7', 'Mate X7', 2025, ['DEL-LX9'], 156.8, [c('Brocade White', '#e8e6e1', 'white'), c('Nebula Red', '#8d2f3c', 'red'), black], { ...fold, folding: 'inside', camera: 'octagon' }),
  phone('mate-xt', 'Mate XT', 2024, [], 156.7, [finish('leather', c('Red', '#a3212f', 'red')), finish('leather', black)], { ...fold, folding: 'twice', camera: 'octagon' }, 'Das Mate XT hat zwei Gelenke und drei Teile. Alle anderen Handys zum Aufklappen haben hier nur ein Gelenk.'),
]

export const huaweiCatalog: Catalog = {
  id: 'huawei',
  label: 'Huawei-Handys',
  hint: 'P, Pura, Mate, nova, P smart und Y',
  plural: 'Huawei-Handys',
  colorHelp: 'Gemeint ist die Farbe der Rückseite, ohne Hülle. Bei einem Farbverlauf nimm die Farbe, die am meisten auffällt.',
  numberHelp: 'Sie steht in den Einstellungen unter „Über das Telefon“ und auf der Schachtel. Oft steht sie auch klein hinten auf dem Handy.',
  questions: huaweiQuestions,
  devices: [...devices, ...huaweiNova],
}
