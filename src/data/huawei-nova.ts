import type { Device } from './types'
import { c, finish, flow, JACK, phone, solid } from './huawei-kit'

type Traits = Device['traits']

// Merkmale, die sich ganze Baureihen teilen
const base: Traits = { mark: 'none', edge: 'flat' }
const smart: Traits = { ...base, camera: 'strip', sensor: 'back', port: 'micro' }
const y: Traits = { ...base, front: 'plain', port: 'micro' }
/** Einfache Modelle: Der Akku sitzt unter einem Rücken aus Kunststoff, einen Fingerabdrucksensor gibt es nicht. */
const y5: Traits = { ...y, camera: 'single', lenses: '1', sensor: 'none', jack: 'top' }
const hole: Traits = { front: 'hole', selfie: 'one', port: 'usbc' }
const nova: Traits = { ...hole, jack: 'no', sensor: 'display', edge: 'curved' }
const novaSe: Traits = { ...hole, jack: 'no', sensor: 'side', edge: 'flat' }
const novaY: Traits = { ...base, port: 'usbc', sensor: 'side' }

const black = c('Black', '#222327', 'black')
const white = c('White', '#f0f0ee', 'white')
const blue = c('Blue', '#2f5596', 'blue')
const gold = c('Gold', '#d3b98f', 'gold')
const midnight = solid(c('Midnight Black', '#1f2024', 'black'))
const starry = c('Starry Black', '#26272c', 'black')
const starrySilver = c('Starry Silver', '#cdd0d6', 'silver')
const pearl = c('Pearl White', '#ecebe9', 'white')
const crystal = c('Crystal Blue', '#8db6dc', 'blue')
const mint = c('Mint Green', '#a9d6c2', 'green')
const crush = c('Crush Green', '#5fbfa4', 'green')
const aurora = flow(c('Aurora Blue', '#2f7fc4', 'blue', 'green'))
const sapphire = c('Sapphire Blue', '#22408a', 'blue')
const coral = c('Coral Red', '#d0353e', 'red')
const emerald = c('Emerald Green', '#1f6a5c', 'green')
const breathing = flow(c('Breathing Crystal', '#b7c4e6', 'blue', 'purple', 'pink', 'white'))
const silver = c('Moonlight Silver', '#d2d6dd', 'silver')
const novaBlack = c('Black', '#242529', 'black')

const NUMBER = 'Sicher ist die Modellnummer in den Einstellungen unter „Über das Telefon“.'
const TIP_SMART = `P smart 2019 und P smart 2020 sehen fast gleich aus. ${NUMBER} Das Modell von 2020 hat 128 GB Speicher, das von 2019 meist 64 GB.`
const TIP_SMARTZ = 'Bei beiden fährt die Frontkamera oben heraus. Beim P smart Z sitzt der Fingerabdrucksensor hinten, beim P smart Pro an der Seite.'
const TIP_11 = `nova 11 und nova 12s haben dasselbe Gehäuse und dieselbe Modellnummer FOA-LX9. Grün und Gold gibt es nur beim nova 11, Weiß und Blau nur beim nova 12s.`
const TIP_10 = 'Das nova 10 hat vorne ein rundes Loch in der Mitte, das nova 10 Pro ein längliches links. Beim nova 10 SE sitzt der Fingerabdrucksensor an der Seite.'
const TIP_9 = 'Beim nova 9 ist das Display an den Seiten gebogen, beim nova 9 SE ist es flach.'
const TIP_13 = 'Beim nova 13 sitzen neben dem großen Kreis zwei kleine Punkte. Das nova 13 Pro hat ein großes Oval und vorne ein längliches Loch.'
const TIP_14 = 'Beide haben hinten links einen großen Kreis. Das nova 14 hat vorne ein rundes Loch, das nova 14 Pro ein längliches.'
const TIP_12I = `nova 12i und nova 13i haben dasselbe Gehäuse, aber andere Farben. ${NUMBER}`
const TIP_Y91 = `nova Y91 und nova 14i haben dasselbe Gehäuse. Das nova 14i hat links eine zusätzliche Taste.`
const TIP_Y5 = 'Beim Y5 von 2018 ist über und unter dem Display ein breiter Rand. Das Y5 von 2019 hat oben eine kleine Einkerbung.'
const TIP_Y6 = 'Das Y6 von 2017 ist 14,4 cm hoch, das von 2018 15,2 cm. Das Y6 von 2019 hat oben eine kleine Einkerbung.'
const TIP_Y7 = 'Das Y7 von 2018 hat über und unter dem Display einen Rand. Das Y7 von 2019 hat oben eine kleine Einkerbung.'

export const huaweiNova: Device[] = [
  phone('p-smart', 'P smart', 2018, ['FIG-LA1', 'FIG-LX1', 'FIG-LX2', 'FIG-LX3'], 150.1, [black, blue, gold, c('Rose Gold', '#e0b5a6', 'pink', 'gold')], { ...y, camera: 'pair', lenses: '2', sensor: 'back', jack: JACK, back: 'metal' }),
  phone('p-smart-plus', 'P smart+', 2018, ['INE-LX1'], 157.6, [black, pearl, flow(c('Iris Purple', '#7a5fd0', 'purple', 'blue'))], { ...smart, front: 'notch', lenses: '2', jack: JACK }),
  phone('p-smart-2019', 'P smart (2019)', 2019, ['POT-LX1', 'POT-LX1A', 'POT-LX1AF', 'POT-LX2J', 'POT-LX3'], 155.2, [midnight, aurora, sapphire, coral], { ...smart, front: 'drop', lenses: '2', jack: JACK }, TIP_SMART),
  phone('p-smart-z', 'P smart Z', 2019, ['STK-LX1'], 163.5, [midnight, emerald, sapphire], { ...smart, front: 'full', lenses: '2', port: 'usbc', jack: 'bottom', finish: 'glossy' }, TIP_SMARTZ),
  phone('p-smart-pro', 'P smart Pro', 2019, ['STK-L21'], 163.1, [midnight, breathing], { ...smart, front: 'full', lenses: '3', port: 'usbc', sensor: 'side', jack: 'bottom', finish: 'glossy' }, TIP_SMARTZ),
  phone('p-smart-2020', 'P smart (2020)', 2020, ['POT-LX1A'], 155.2, [midnight, aurora, emerald], { ...smart, front: 'drop', lenses: '2', jack: JACK }, TIP_SMART),
  phone('p-smart-s', 'P smart S', 2020, ['AQM-LX1'], 157.4, [midnight, breathing], { ...smart, front: 'drop', lenses: '3', port: 'usbc', sensor: 'display', jack: 'top', back: 'plastic' }),
  phone('p-smart-2021', 'P smart (2021)', 2020, ['PPA-LX1', 'PPA-LX2', 'PPA-L22'], 165.7, [midnight, c('Blush Gold', '#e2c0ac', 'gold', 'pink'), crush], { ...base, ...hole, camera: 'rect', lenses: '4', sensor: 'side', jack: 'bottom' }),

  phone('nova', 'nova', 2016, ['CAN-L01', 'CAN-L11', 'CAN-L12'], 141.2, [c('Mystic Silver', '#cfd1d5', 'silver'), c('Titanium Grey', '#77787d', 'gray'), c('Prestige Gold', '#c9a878', 'gold')], { ...y, port: 'usbc', camera: 'single', lenses: '1', sensor: 'back', jack: JACK, back: 'metal' }, 'Das nova ist mit 14,1 cm deutlich kleiner als das nova plus mit 15,2 cm.'),
  phone('nova-plus', 'nova plus', 2016, ['MLA-L11'], 151.8, [c('Mystic Silver', '#cfd1d5', 'silver'), c('Titanium Grey', '#77787d', 'gray'), c('Prestige Gold', '#c9a878', 'gold')], { ...y, port: 'usbc', camera: 'center', lenses: '1', sensor: 'back', jack: 'top', back: 'metal' }),
  phone('nova-5t', 'nova 5T', 2019, ['YAL-L21', 'YAL-L61', 'YAL-L61D', 'YAL-L71'], 154.3, [black, c('Crush Blue', '#3a62c8', 'blue'), flow(c('Midsummer Purple', '#7d5fc4', 'purple', 'blue')), crush], { ...base, port: 'usbc', front: 'hole-left', selfie: 'one', camera: 'strip', lenses: ['3', '4'], sensor: 'side', jack: 'no', finish: 'glossy' }),
  phone('nova-8i', 'nova 8i', 2021, [], 161.9, [starry, silver, c('Interstellar Blue', '#3b5fa8', 'blue')], { ...base, port: 'usbc', front: 'hole-left', camera: 'oval', lenses: '4', sensor: 'side', jack: 'top' }),
  phone('nova-9', 'nova 9', 2021, ['NAM-LX9'], 160, [flow(c('Starry Blue', '#7f9bd6', 'blue', 'purple')), black], { ...nova, camera: 'circles', lenses: '4' }, TIP_9),
  phone('nova-9-se', 'nova 9 SE', 2022, ['JLN-LX1'], 164.6, [crystal, pearl, midnight], { ...novaSe, camera: 'circles', lenses: '4' }, TIP_9),
  phone('nova-10', 'nova 10', 2022, ['NCO-LX1', 'NCO-LX3'], 162.2, [starrySilver, starry, c('Provence', '#b8a9d8', 'purple')], { ...nova, camera: 'oval', lenses: '3' }, TIP_10),
  phone('nova-10-pro', 'nova 10 Pro', 2022, ['GLA-LX1'], 164.2, [starrySilver, starry], { ...nova, front: 'hole-left', selfie: 'two', camera: 'oval', lenses: '3' }, TIP_10),
  phone('nova-10-se', 'nova 10 SE', 2022, ['BNE-LX1'], 162.4, [starrySilver, starry, mint], { ...novaSe, camera: 'circles', lenses: '3' }, TIP_10),
  phone('nova-11', 'nova 11', 2023, ['FOA-LX9'], 161.3, [finish('leather', c('Green', '#2f5a4d', 'green')), novaBlack, c('Gold', '#d8c09a', 'gold')], { ...hole, jack: 'no', sensor: 'display', lenses: '2' }, TIP_11),
  phone('nova-11-pro', 'nova 11 Pro', 2023, ['GOA-LX9'], 164.2, [finish('leather', c('Green', '#2f5a4d', 'green')), finish('leather', novaBlack)], { ...hole, selfie: 'two', jack: 'no', sensor: 'display', edge: 'curved', lenses: '2' }, 'Das nova 11 Pro hat vorne ein längliches Loch mit zwei Kameras, das nova 11 ein rundes.'),
  phone('nova-11i', 'nova 11i', 2023, ['MAO-LX9'], 164.6, [starry, mint], { ...novaSe, camera: 'circles', lenses: '2' }),
  phone('nova-12s', 'nova 12s', 2024, ['FOA-LX9'], 161.3, [c('Blue', '#7fa6d8', 'blue'), white, novaBlack], { ...hole, jack: 'no', sensor: 'display', lenses: '2' }, TIP_11),
  phone('nova-12-se', 'nova 12 SE', 2024, [], 162.4, [c('Green', '#8fbfa5', 'green'), novaBlack, white], { ...novaSe, camera: 'circles', lenses: '3', finish: 'matte' }),
  phone('nova-12i', 'nova 12i', 2024, ['CTR-L81'], 163.3, [novaBlack, c('Green', '#1d5957', 'green')], { ...novaSe, camera: 'circle', lenses: '2', finish: 'matte', back: 'plastic' }, TIP_12I),
  phone('nova-13', 'nova 13', 2024, ['BLK-LX9'], 161.4, [c('Loden Green', '#a9b89a', 'green'), white, novaBlack], { ...hole, jack: 'no', camera: 'corner', lenses: '2' }, TIP_13),
  phone('nova-13-pro', 'nova 13 Pro', 2024, ['MIS-LX9'], 163.4, [c('Loden Green', '#a9b89a', 'green'), white, novaBlack], { ...hole, selfie: 'two', jack: 'no', camera: 'oval', lenses: '3', edge: 'curved' }, TIP_13),
  phone('nova-13i', 'nova 13i', 2024, [], 163.3, [white, c('Blue', '#b7cddf', 'blue')], { ...novaSe, camera: 'circle', lenses: '2', finish: 'matte', back: 'plastic' }, TIP_12I),
  phone('nova-14', 'nova 14', 2025, ['TLR-LX9'], 161.7, [crystal, white, novaBlack], { ...hole, jack: 'no', camera: 'corner' }, TIP_14),
  phone('nova-14-pro', 'nova 14 Pro', 2025, ['MIA-LX9'], 163.4, [crystal, white, novaBlack], { ...hole, selfie: 'two', jack: 'no', camera: 'corner' }, TIP_14),
  phone('nova-14i', 'nova 14i', 2025, ['STG-LX2'], 171.6, [novaBlack, c('Blue', '#7f9fc6', 'blue')], { ...novaY, camera: 'circle', front: 'notch', jack: 'no', lenses: '2', finish: 'matte', back: 'plastic' }, TIP_Y91),

  phone('nova-y60', 'nova Y60', 2021, [], 165.2, [midnight, crush], { ...novaY, front: 'drop', lenses: '3', jack: JACK }),
  phone('nova-y61', 'nova Y61', 2022, ['EVE-LX3', 'EVE-LX9', 'EVE-LX9N'], 164.3, [midnight, sapphire, mint], { ...novaY, front: 'drop', camera: 'rect', lenses: '3', jack: 'bottom', finish: 'matte' }),
  phone('nova-y70', 'nova Y70', 2022, ['MGA-LX3', 'MGA-LX9', 'MGA-LX9N'], 168.3, [midnight, pearl, crystal], { ...novaY, camera: 'circles', front: 'drop', lenses: '3', jack: 'bottom' }),
  phone('nova-y90', 'nova Y90', 2022, ['CTR-LX1', 'CTR-LX2', 'CTR-LX3'], 163.3, [midnight, pearl, crystal, emerald], { ...novaY, ...hole, camera: ['circle', 'corner'], lenses: '3', jack: 'top' }),
  phone('nova-y91', 'nova Y91', 2023, ['STG-LX1', 'STG-LX2'], 171.6, [starry, silver], { ...novaY, camera: 'circle', front: 'notch', jack: 'no', lenses: '2', finish: 'matte', back: 'plastic' }, TIP_Y91),

  phone('y5-2018', 'Y5 (2018)', 2018, ['DRA-L21'], 146.5, [black, blue, gold], y5, TIP_Y5),
  phone('y5-2019', 'Y5 (2019)', 2019, ['AMN-LX1', 'AMN-LX2', 'AMN-LX3', 'AMN-LX9'], 147.1, [midnight, finish('leather', c('Modern Black', '#2a2a2c', 'black')), c('Phantom Blue', '#3f5381', 'blue'), finish('leather', c('Amber Brown', '#d28a3a', 'orange', 'gold'))], { ...y5, front: 'drop', back: 'plastic' }, TIP_Y5),
  phone('y5p', 'Y5p', 2020, ['DRA-LX9'], 146.5, [c('Midnight Black', '#323232', 'black'), c('Phantom Blue', '#3f5381', 'blue'), c('Mint Green', '#7abca6', 'green')], { ...y5, jack: JACK }, 'Y5p und Y5 von 2018 haben fast dieselbe Form. Mintgrün gibt es nur beim Y5p, Gold nur beim Y5 von 2018. Sicher ist die Modellnummer.'),
  phone('y6-2017', 'Y6 (2017)', 2017, [], 143.8, [white, gold, c('Gray', '#7a7b80', 'gray')], y5, TIP_Y6),
  phone('y6-2018', 'Y6 (2018)', 2018, ['ATU-L21'], 152.4, [black, blue, gold], y5, TIP_Y6),
  phone('y6-2019', 'Y6 (2019)', 2019, ['MRD-LX1'], 156.3, [midnight, sapphire, finish('leather', c('Amber Brown', '#d28a3a', 'orange', 'gold'))], { ...y, front: 'drop', camera: 'single', lenses: '1', sensor: ['none', 'back'], jack: JACK }, TIP_Y6),
  phone('y6p', 'Y6p', 2020, ['MED-LX9', 'MED-LX9N'], 159.1, [midnight, c('Emerald Green', '#1f6a5c', 'green'), c('Phantom Purple', '#5c4a96', 'purple')], { ...base, front: 'drop', camera: 'strip', lenses: '3', sensor: 'back', port: 'micro', jack: JACK }),
  phone('y7-2018', 'Y7 (2018)', 2018, ['LDN-L01', 'LDN-L21', 'LDN-L23', 'LDN-LX1', 'LDN-LX2', 'LDN-LX3'], 158.3, [black, blue, gold], { ...y, camera: ['single', 'pair'], lenses: ['1', '2'], sensor: 'back', jack: JACK }, `${TIP_Y7} Das Y7 Prime von 2018 hat zwei Linsen, das normale Y7 eine.`),
  phone('y7-2019', 'Y7 (2019)', 2019, ['DUB-L21', 'DUB-L22', 'DUB-L23', 'DUB-LX1', 'DUB-LX2', 'DUB-LX3'], 158.9, [midnight, aurora, coral], { ...smart, front: 'drop', lenses: '2', jack: JACK }, TIP_Y7),
  phone('y8s', 'Y8s', 2020, ['JKM-LX1', 'JKM-LX3'], 162.4, [midnight, emerald], { ...smart, front: 'notch', lenses: '2', jack: 'bottom' }),
  phone('y9-2018', 'Y9 (2018)', 2018, ['FLA-L22', 'FLA-LX1', 'FLA-LX2', 'FLA-LX3'], 157.2, [black, blue, gold], { ...y, camera: 'pair', lenses: '2', sensor: 'back', jack: JACK, back: 'metal' }),
  phone('y9a', 'Y9a', 2020, ['FRL-L22'], 163.5, [midnight, c('Space Silver', '#ced2da', 'silver'), c('Sakura Pink', '#eec3cc', 'pink')], { ...base, front: 'full', camera: 'circle', lenses: '4', sensor: 'side', port: 'usbc', jack: 'top' }),
]
