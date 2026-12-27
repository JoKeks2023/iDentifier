import { galaxyA } from './galaxy-a'
import { galaxyQuestions } from './galaxy-questions'
import type { Catalog, ColorFamily, Device, DeviceColor } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
const rare = (x: DeviceColor): DeviceColor => ({ ...x, rare: true })
/** Glanz, wenn er sich bei diesem Modell nach der Farbe richtet */
const finish = (value: 'glossy' | 'matte' | 'pattern', x: DeviceColor): DeviceColor => ({ ...x, traits: { ...x.traits, finish: value } })

type Traits = Device['traits']

// Merkmale, die sich ganze Baureihen teilen
// Samsung verkleidete die Kunststoffrahmen bis zum S5 oft mit einer Leiste, die wie Metall aussieht.
const classic: Traits = { front: 'home', lenses: '1', pen: 'no', edge: 'flat', jack: 'yes', port: 'micro', home: 'one', keys: 'volume' }
/** Mit abnehmbarer Rückseite */
const first: Traits = { ...classic, sensor: 'none', sim: 'battery' }
const open: Traits = { ...first, camera: 'center' }
const glass: Traits = { ...classic, material: 'metal', camera: 'center', sensor: 'home', flash: 'right', texture: 'smooth' }
const infinity: Traits = { material: 'metal', front: 'plain', pen: 'no', edge: 'curved', jack: 'yes', port: 'usbc', keys: 'bixby', texture: 'smooth', sim: 'top', frame: 'round' }
const s10: Traits = { ...infinity, front: 'hole-right', selfie: 'one', camera: 'row', sensor: 'display', flash: 'right' }
const modern: Traits = { material: 'metal', front: 'hole', selfie: 'one', pen: 'no', edge: 'flat', sensor: 'display', jack: 'no', port: 'usbc', keys: 'none', corners: 'round' }
const s20: Traits = { ...modern, camera: 'rect', edge: ['curved', 'flat'], frame: 'round', sim: 'top' }
const s21: Traits = { ...modern, camera: 'corner', frame: 'round' }
const s22: Traits = { ...modern, camera: 'corner', lenses: '3' }
const loose: Traits = { ...modern, camera: 'loose', lenses: '3' }
const strip: Traits = { ...modern, camera: 'strip', lenses: '3', frame: 'flat' }
const ultra: Traits = { ...loose, lenses: ['4', '5'], pen: 'yes', corners: 'square' }
const noteOld: Traits = { ...open, pen: 'yes' }
const noteNew: Traits = { ...modern, pen: 'yes' }
const fold: Traits = { material: 'metal', front: 'fold', lenses: '3', pen: 'no', sensor: 'side', jack: 'no', port: 'usbc', keys: 'none', cover: 'big', folded: 'narrow', hinges: 'once', edge: 'flat' }
const flip: Traits = { material: 'metal', front: 'flip', lenses: '2', pen: 'no', sensor: 'side', jack: 'no', port: 'usbc', keys: 'none', size: 'xl', edge: 'flat' }

const phantomBlack = c('Phantom Black', '#232426', 'black')
const phantomWhite = c('Phantom White', '#f0f0ee', 'white')
const cream = c('Cream', '#f5efe0', 'white', 'gold')
const graphite = c('Graphite', '#4a4c50', 'black', 'gray')
const lavender = c('Lavender', '#dfd3e8', 'purple', 'pink')
const mint = c('Mint', '#d3e8dd', 'green')
const jetblack = c('Jetblack', '#2b2c2f', 'black')
const midnight = c('Midnight Black', '#1c1d21', 'black')
const orchid = c('Orchid Gray', '#8d8ba3', 'gray', 'purple')
const mapleGold = c('Maple Gold', '#d8bb94', 'gold')
const prismWhite = c('Prism White', '#eef1f5', 'white')
const prismBlack = c('Prism Black', '#1f2226', 'black')
const prismBlue = c('Prism Blue', '#4a7fc0', 'blue')
const goldPlatinum = c('Gold Platinum', '#d6bd96', 'gold')
const whitePearl = c('White Pearl', '#f2f2f0', 'white')
const blueCoral = c('Blue Coral', '#9fc0dd', 'blue')
const mysticBlack = c('Mystic Black', '#2b2c2f', 'black')
const mysticBronze = c('Mystic Bronze', '#cda497', 'pink', 'gold', 'orange')
const auraGlow = c('Aura Glow', '#c9d3e2', 'silver', 'blue', 'purple')
const auraBlack = c('Aura Black', '#1d1f24', 'black')
const auraWhite = c('Aura White', '#f1f3f6', 'white')
const silverShadow = c('Silver Shadow', '#b9bcc0', 'silver', 'gray')

const gen5 = [c('Charcoal Black', '#2f3134', 'black'), c('Shimmery White', '#f0f0ee', 'white'), c('Electric Blue', '#2f79b5', 'blue'), c('Copper Gold', '#c89f77', 'gold', 'orange')]
const gen6 = [c('Black Sapphire', '#1d2536', 'black', 'blue'), whitePearl, goldPlatinum]
const gen7 = [c('Black Onyx', '#1b1c1f', 'black'), whitePearl, goldPlatinum, c('Silver Titanium', '#b9bcc2', 'silver', 'gray'), c('Pink Gold', '#e8c3ba', 'pink', 'gold')]
const gen8 = [midnight, orchid, c('Arctic Silver', '#c8ccd3', 'silver'), c('Coral Blue', '#8fb0d6', 'blue'), mapleGold, c('Burgundy Red', '#6d1f2e', 'red')]
const gen9 = [midnight, c('Coral Blue', '#5d88b8', 'blue'), c('Lilac Purple', '#a58fc0', 'purple'), c('Titanium Gray', '#7f8288', 'gray'), c('Sunrise Gold', '#dcb48f', 'gold', 'orange'), c('Burgundy Red', '#6d1f2e', 'red'), c('Polaris Blue', '#3b5fae', 'blue', 'purple'), c('Ice Blue', '#c3d3e3', 'blue', 'silver')]
const gen10 = [prismWhite, prismBlack, c('Prism Green', '#1f6660', 'green'), prismBlue, c('Prism Silver', '#cdd5dd', 'silver'), c('Cardinal Red', '#b5202d', 'red'), c('Flamingo Pink', '#f2abb8', 'pink'), c('Smoke Blue', '#a9c3d9', 'blue', 'gray')]
const gen20 = [c('Cosmic Gray', '#6b6f75', 'gray'), c('Cosmic Black', '#2d2926', 'black'), c('Cloud Blue', '#a4c8e1', 'blue'), c('Cloud Pink', '#e2b6c2', 'pink'), c('Aura Red', '#d3142f', 'red')]
const gen22 = [phantomWhite, phantomBlack, c('Green', '#587876', 'green'), c('Pink Gold', '#e3d2cf', 'pink', 'gold'), c('Graphite', '#6d7073', 'gray', 'black'), c('Sky Blue', '#b8c9e1', 'blue'), c('Cream', '#ece1bd', 'gold', 'yellow', 'white'), c('Violet', '#b4b5df', 'purple')]
const gen23 = [phantomBlack, cream, c('Green', '#595e57', 'green', 'gray'), c('Lavender', '#eadee8', 'purple', 'pink', 'white'), c('Graphite', '#6b6c70', 'gray', 'black'), c('Lime', '#e3eabe', 'green', 'yellow')]
const gen24 = [c('Onyx Black', '#3e3e3e', 'black', 'gray'), c('Marble Gray', '#c7c5c6', 'gray', 'silver'), c('Cobalt Violet', '#615c7a', 'purple'), c('Amber Yellow', '#f4e9cb', 'yellow', 'gold'), c('Jade Green', '#d9e5d1', 'green'), c('Sapphire Blue', '#cbd1df', 'blue'), c('Sandstone Orange', '#dc9c6e', 'orange')]
const gen25 = [c('Icyblue', '#c8d3df', 'blue', 'silver'), mint, c('Navy', '#3c4c6e', 'blue'), silverShadow, c('Blueblack', '#343a45', 'black', 'blue'), c('Pinkgold', '#ead2c6', 'pink', 'gold'), c('Coralred', '#ee6779', 'red', 'pink')]
const gen26 = [c('Black', '#3c3e43', 'black'), c('White', '#f3f5f7', 'white'), c('Cobalt Violet', '#686883', 'purple', 'gray'), c('Sky Blue', '#b2cbd9', 'blue'), c('Silver Shadow', '#c7c9ca', 'silver', 'gray'), c('Pink Gold', '#e9d2c5', 'pink', 'gold')]
/** Farben, die es bei allen Falthandys von 2026 gab */
const gen8z = [c('Graphite', '#5f6367', 'gray', 'black'), c('Cream', '#f1f1ee', 'white', 'gold')]

/** Robuste Modelle mit drei Tasten zum Drücken, verkauft über AT&T in den USA */
const active: Traits = { ...classic, camera: 'center', home: 'three', keys: 'bixby', size: 's' }

const NUMBER = 'Sicher ist die Modellnummer in den Einstellungen unter „Telefoninfo“.'
const TIP_S2 = `Das Galaxy S II Plus sieht aus wie das S II. ${NUMBER}`
const TIP_S3 = 'Beim S III sitzt der Blitz links neben der Kamera, beim S4 darunter. Das S III Neo gleicht dem S III, sicher ist nur die Nummer unter dem Akku.'
const TIP_S4 = 'Beim S4 sitzt der Blitz unter der Kamera, beim S III links daneben.'
const TIP_S5 = 'Das S5 liest in der Taste unter dem Display den Fingerabdruck, das S5 Neo nicht. Beim S5 schützt eine Klappe den Ladeanschluss.'
const TIP_ACTIVE = 'Die Active-Modelle haben links eine Extrataste. Nur das S7 Active liest in der mittleren Taste den Fingerabdruck. Beim S5 Active lässt sich die Rückseite abnehmen, beim S6 Active nicht.'
const TIP_S6 = 'Beim S6 kommt die SIM-Karte rechts in den Rahmen, beim S7 oben. Das S7 verträgt Wasser, das S6 nicht.'
const TIP_EDGE = 'Beim S7 edge ist die Rückseite an den Seiten gewölbt, beim S6 edge+ flach. Nur das S7 edge verträgt Wasser.'
const TIP_S8 = 'Beim S8 sitzt der Fingerabdrucksensor rechts neben der Kamera, beim S9 darunter.'
const TIP_S21 = `S21 und S22 haben dieselbe Kameraform. Das S22 ist etwa einen halben Zentimeter kürzer und seine Rückseite ist fast ganz flach. ${NUMBER}`
const TIP_S21P = `S21+ und S22+ haben dieselbe Kameraform. Beim S22+ ist die Rückseite fast ganz flach, beim S21+ an den Seiten gewölbt. ${NUMBER}`
const TIP_S23 = `Beim S23 ist der Rahmen leicht gerundet, beim S24 flach. Das S25 hat breite Ringe um die Linsen. ${NUMBER}`
const TIP_S26 = `Beim S26 stehen die Linsen in einem gemeinsamen Feld, beim S25 einzeln. ${NUMBER}`
const TIP_S26FE = `Beim S26 FE ist der schwarze Rand unten breiter und die Rückseite glänzt. Beim S26+ ist sie matt. ${NUMBER}`
const TIP_FE = `Bei den FE-Modellen ist der schwarze Rand ums Display breiter als beim Plus-Modell. ${NUMBER}`
const TIP_U22 = `S22 Ultra und S23 Ultra sehen fast gleich aus. Beim S23 Ultra ist das Display an den Seiten weniger gebogen. ${NUMBER}`
const TIP_U24 = 'Das S24 Ultra hat ein flaches Display und spitze Ecken. Beim S23 Ultra ist das Display gebogen, beim S25 Ultra sind die Ecken rund.'
const TIP_U26 = 'Beim S26 Ultra stehen drei Linsen auf einem gemeinsamen erhöhten Feld, beim S25 Ultra steht jede für sich.'
const TIP_N3 = `Das Note 3 hat unten einen breiten Doppelanschluss, das Note 3 Neo einen einfachen. ${NUMBER}`
const TIP_N7 = 'Das Note FE ist ein überarbeitetes Note 7, der Name steht hinten drauf. Das Note 7 wurde 2016 wegen brennender Akkus zurückgerufen. Hast du eins, benutz und lade es nicht.'
const TIP_N8 = 'Beim Note 8 sitzt der Fingerabdrucksensor neben den Kameras, beim Note 9 darunter.'
const TIP_N10 = `Das Note 10+ ist gut einen Zentimeter höher als das Note 10 und hat neben den Linsen noch einen kleinen Sensor. ${NUMBER}`
const TIP_F4 = `Beim Fold 4 sitzt der Blitz unter den Linsen, beim Fold 5 rechts daneben. Das Fold 5 schließt außerdem fast ohne Spalt. ${NUMBER}`
const TIP_F7 = `Fold 7 und Fold 8 Ultra sind fast gleich groß, keine Farbe gab es bei beiden. ${NUMBER}`
const TIP_FL1 = `Das Z Flip und das Z Flip 5G sehen gleich aus, hatten aber andere Farben. ${NUMBER}`
const TIP_FL3 = `Z Flip 3 und Z Flip 4 sehen fast gleich aus. Beim Z Flip 3 glänzt die Rückseite außer bei Schwarz, beim Z Flip 4 ist sie immer matt. ${NUMBER}`
const TIP_FL5 = `Z Flip 5, 6 und 7 FE sehen fast gleich aus. Beim Z Flip 6 haben die Ringe um die Kameras die Farbe des Gehäuses, beim Z Flip 5 sind sie silbern oder schwarz. Beim Z Flip 6 ist die Rückseite matt, bei den anderen glänzt sie. ${NUMBER}`
const TIP_FL7 = `Das Z Flip 8 ist etwas dünner als das Z Flip 7 (6,1 statt 6,5 mm aufgeklappt) und hat abgeschrägte Kanten. ${NUMBER}`

const d = (id: string, name: string, year: number, modelNumbers: string[], colors: DeviceColor[], traits: Traits, tip?: string): Device => ({ id, name: `Galaxy ${name}`, year, modelNumbers, colors, traits, tip })

export const galaxyS: Device[] = [
  d('s', 'S', 2010, ['GT-I9000'], [c('Metallic Black', '#1d1e22', 'black'), c('Ceramic White', '#f1f1ef', 'white')], { ...first, camera: 'single', flash: 'none', texture: 'smooth', size: 'xxs', material: ['plastic', 'metal'] }, `Das Galaxy S Plus sieht aus wie das S. ${NUMBER}`),
  d('s-plus', 'S Plus', 2011, ['GT-I9001'], [c('Metallic Black', '#1d1e22', 'black')], { ...first, camera: 'single', flash: 'none', texture: 'smooth', size: 'xxs', material: ['plastic', 'metal'] }, `Das Galaxy S Plus sieht aus wie das S. ${NUMBER}`),
  d('s2', 'S II', 2011, ['GT-I9100', 'GT-I9210'], [c('Noble Black', '#222326', 'black'), c('Ceramic White', '#f1f1ef', 'white'), c('Vivid Pink', '#e2457f', 'pink')], { ...open, flash: 'right', texture: 'ribbed', size: 'xxs', material: ['plastic', 'metal'] }, TIP_S2),
  d('s2-plus', 'S II Plus', 2013, ['GT-I9105'], [c('Chic White', '#f1f1ef', 'white'), c('Dark Blue', '#2c3a55', 'blue')], { ...open, flash: 'right', size: 'xxs', material: ['plastic', 'metal'] }, TIP_S2),
  d('s3', 'S III', 2012, ['GT-I9300', 'GT-I9305'], [c('Pebble Blue', '#35435e', 'blue'), c('Marble White', '#f0f1f2', 'white'), c('Sapphire Black', '#1e2126', 'black'), c('Titanium Grey', '#74787e', 'gray'), c('Garnet Red', '#7c1f2b', 'red'), c('Amber Brown', '#5a4038', 'orange', 'gold'), c('La Fleur', '#f4f0f2', 'white', 'pink'), c('Martian Pink', '#e9a9bd', 'pink'), c('Amethyst Purple', '#6a5480', 'purple')], { ...open, flash: 'left', texture: 'smooth', size: 'xs', material: ['plastic', 'metal'] }, TIP_S3),
  d('s3-neo', 'S III Neo', 2014, ['GT-I9301'], [c('Pebble Blue', '#35435e', 'blue'), c('Marble White', '#f0f1f2', 'white')], { ...open, flash: 'left', texture: 'smooth', size: 'xs', material: ['plastic', 'metal'] }, TIP_S3),
  d('s3-mini', 'S III mini', 2012, ['GT-I8190', 'GT-I8200'], [c('Pebble Blue', '#35435e', 'blue'), c('Marble White', '#f0f1f2', 'white'), c('Onyx Black', '#1e2126', 'black'), c('Titan Gray', '#74787e', 'gray'), c('Garnet Red', '#7c1f2b', 'red'), c('Amber Brown', '#5a4038', 'orange', 'gold')], { ...open, flash: 'below', texture: 'smooth', size: 'xxs', material: ['plastic', 'metal'] }, 'Das S III mini ist nur gut 12 cm hoch, das S III fast 14 cm.'),
  d('s4', 'S4', 2013, ['GT-I9500', 'GT-I9505', 'GT-I9506', 'GT-I9515'], [c('Black Mist', '#2f343d', 'black', 'blue'), c('White Frost', '#f0f1f2', 'white'), c('Arctic Blue', '#4a7fb5', 'blue'), c('Red Aurora', '#a3232f', 'red'), c('Purple Mirage', '#7f6296', 'purple'), c('Pink Twilight', '#eebfca', 'pink'), c('Brown Autumn', '#5b4036', 'gold', 'orange')], { ...open, flash: 'below', texture: 'smooth', size: 'xs', material: ['plastic', 'metal'] }, TIP_S4),
  d('s4-mini', 'S4 mini', 2013, ['GT-I9190', 'GT-I9192', 'GT-I9195'], [c('Black Mist', '#2f343d', 'black', 'blue'), c('White Frost', '#f0f1f2', 'white'), c('Blue', '#4a7fb5', 'blue'), c('Pink', '#eebfca', 'pink'), c('Orange', '#e8743b', 'orange'), c('Purple', '#7f6296', 'purple'), rare(c('Scarlet Dawn', '#a3232f', 'red')), rare(c('Bronze Autumn', '#5b4036', 'gold', 'orange'))], { ...open, flash: 'below', texture: 'smooth', size: 'xxs', material: ['plastic', 'metal'] }, 'Das S4 mini ist gut 12 cm hoch, das S4 fast 14 cm.'),
  d('s4-active', 'S4 Active', 2013, ['GT-I9295'], [c('Urban Gray', '#4b4f55', 'gray', 'black'), c('Dive Blue', '#3f7ea6', 'blue'), c('Orange Flare', '#e2703a', 'orange')], { ...open, home: 'three', flash: 'below', size: 'xs', material: ['plastic', 'metal'] }, 'Das S4 Active hat drei echte Tasten unter dem Display und Klappen über den Anschlüssen.'),
  d('s5', 'S5', 2014, ['SM-G900', 'SM-G901', 'SM-G906'], gen5, { ...open, sensor: 'home', port: 'micro3', flash: 'below', texture: 'dots', size: 's', material: ['plastic', 'metal'] }, TIP_S5),
  d('s5-neo', 'S5 Neo', 2015, ['SM-G903'], [c('Black', '#2f3134', 'black'), c('Gold', '#cdab7f', 'gold'), c('Silver', '#c9cbd0', 'silver')], { ...open, flash: 'below', texture: 'dots', size: 's', material: 'plastic' }, TIP_S5),
  d('s5-mini', 'S5 mini', 2014, ['SM-G800'], gen5, { ...open, sensor: 'home', flash: 'below', texture: 'dots', size: 'xs', material: ['plastic', 'metal'] }, 'Das S5 mini ist 13 cm hoch, das S5 gut 14 cm.'),
  d('s5-active', 'S5 Active', 2014, ['SM-G870'], [c('Titanium Gray', '#5a5d62', 'gray', 'black'), c('Camo Green', '#6f7358', 'green', 'gray'), c('Ruby Red', '#8f2430', 'red')], { ...active, sensor: 'none', sim: 'battery', material: 'plastic' }, TIP_ACTIVE),
  d('s6', 'S6', 2015, ['SM-G920'], [...gen6, c('Blue Topaz', '#4f8fc0', 'blue')], { ...glass, sim: 'right', back: 'flat', size: 's' }, TIP_S6),
  d('s6-edge', 'S6 edge', 2015, ['SM-G925'], [...gen6, c('Green Emerald', '#1f5a4d', 'green')], { ...glass, edge: 'curved', sim: 'top', back: 'flat', size: 's' }, 'Das S6 edge ist 14,2 cm hoch, S6 edge+ und S7 edge sind über 15 cm hoch.'),
  d('s6-edge-plus', 'S6 edge+', 2015, ['SM-G928'], [...gen6, c('Silver Titan', '#b5b9c0', 'silver', 'gray')], { ...glass, edge: 'curved', sim: 'top', back: 'flat', size: 'm' }, TIP_EDGE),
  d('s6-active', 'S6 Active', 2015, ['SM-G890'], [c('Gray', '#55585d', 'gray', 'black'), c('Camo Blue', '#5b6d80', 'blue', 'gray'), c('Camo White', '#d9d9d5', 'white', 'silver')], { ...active, sensor: 'none', material: 'plastic' }, TIP_ACTIVE),
  d('s7', 'S7', 2016, ['SM-G930'], gen7, { ...glass, sim: 'top', back: 'curved', size: 's' }, TIP_S6),
  d('s7-edge', 'S7 edge', 2016, ['SM-G935'], [...gen7, blueCoral, c('Black Pearl', '#101114', 'black')], { ...glass, edge: 'curved', sim: 'top', back: 'curved', size: 'm' }, TIP_EDGE),
  d('s7-active', 'S7 Active', 2016, ['SM-G891'], [c('Titanium Gray', '#55585d', 'gray', 'black'), c('Sandy Gold', '#c3ab84', 'gold'), c('Camo Green', '#6f7358', 'green', 'gray')], { ...active, sensor: 'home', material: 'metal' }, TIP_ACTIVE),
  d('s8', 'S8', 2017, ['SM-G950'], [...gen8, c('Rose Pink', '#e9c0c6', 'pink')], { ...infinity, camera: 'center', lenses: '1', sensor: 'beside', flash: 'left', size: 's' }, TIP_S8),
  d('s8-plus', 'S8+', 2017, ['SM-G955'], [...gen8, c('Rose Pink', '#e9c0c6', 'pink')], { ...infinity, camera: 'center', lenses: '1', sensor: 'beside', flash: 'left', size: 'l' }, 'Das S8+ ist 16 cm hoch, das S8 knapp 15 cm.'),
  d('s8-active', 'S8 Active', 2017, ['SM-G892'], [c('Meteor Gray', '#4b4e54', 'gray', 'black'), c('Titanium Gold', '#c3ab84', 'gold')], { material: 'metal', front: 'plain', pen: 'no', edge: 'flat', jack: 'yes', port: 'usbc', keys: 'bixby', camera: 'center', lenses: '1', sensor: 'beside', size: 'm' }, 'Das S8 Active hat ein flaches Display und einen dicken, stoßfesten Rahmen. Beim S8 ist das Display an den Seiten gebogen.'),
  d('s9', 'S9', 2018, ['SM-G960'], gen9, { ...infinity, camera: 'center', lenses: '1', sensor: 'below', flash: 'right', size: 's' }, TIP_S8),
  d('s9-plus', 'S9+', 2018, ['SM-G965'], gen9, { ...infinity, camera: 'center', lenses: '2', sensor: 'below', flash: 'right', size: 'l' }, 'Das S9+ hat zwei Linsen, das S9 eine.'),
  d('s10e', 'S10e', 2019, ['SM-G970'], [...gen10, c('Canary Yellow', '#f4e052', 'yellow')], { ...s10, lenses: '2', edge: 'flat', sensor: 'side', size: 's' }, 'Das S10e hat zwei Linsen und den Fingerabdrucksensor rechts in der Taste.'),
  d('s10', 'S10', 2019, ['SM-G973'], gen10, { ...s10, lenses: '3', size: 's' }, 'Das S10 hat vorne eine Kamera im Loch, das S10+ zwei nebeneinander.'),
  d('s10-plus', 'S10+', 2019, ['SM-G975'], [...gen10, rare(c('Ceramic Black', '#17181a', 'black')), rare(c('Ceramic White', '#f6f5f0', 'white'))], { ...s10, lenses: '3', selfie: 'two', size: 'l' }, 'Das S10 hat vorne eine Kamera im Loch, das S10+ zwei nebeneinander.'),
  d('s10-5g', 'S10 5G', 2019, ['SM-G977'], [c('Crown Silver', '#d5dae4', 'silver', 'white'), c('Majestic Black', '#1b1c21', 'black'), c('Royal Gold', '#d9b88d', 'gold')], { ...s10, lenses: ['4', '3'], selfie: 'two', size: 'xl' }),
  d('s10-lite', 'S10 Lite', 2020, ['SM-G770'], [prismWhite, prismBlack, prismBlue], { ...modern, camera: 'rect', lenses: '3', size: 'xl' }, 'Das Note 10 Lite sieht ähnlich aus, hat aber unten einen Stift und eine Kopfhörerbuchse.'),
  d('s20', 'S20', 2020, ['SM-G980', 'SM-G981'], [...gen20, rare(c('Cloud White', '#f4f4f5', 'white'))], { ...s20, lenses: '3', size: 'm', finish: 'glossy' }, `Das S20+ ist einen Zentimeter höher als das S20. ${NUMBER}`),
  d('s20-plus', 'S20+', 2020, ['SM-G985', 'SM-G986'], [...gen20, c('Aura Blue', '#1c3f94', 'blue'), rare(c('Haze Purple', '#a99ac4', 'purple'))], { ...s20, lenses: ['3', '4'], size: 'l', finish: 'glossy' }, `Das S20+ ist einen Zentimeter höher als das S20. ${NUMBER}`),
  d('s20-ultra', 'S20 Ultra', 2020, ['SM-G988'], [c('Cosmic Gray', '#666971', 'gray'), c('Cosmic Black', '#2d2926', 'black'), c('Cloud White', '#f4f4f5', 'white')], { ...s20, lenses: ['4', '3'], size: 'xl', finish: 'glossy' }, 'Neben den Linsen steht beim S20 Ultra „Space Zoom 100x“.'),
  d('s20-fe', 'S20 FE', 2020, ['SM-G780', 'SM-G781'], [c('Cloud Navy', '#485167', 'blue'), c('Cloud Lavender', '#dfcce7', 'purple', 'pink'), c('Cloud Mint', '#b6cfcf', 'green', 'blue'), c('Cloud Red', '#b73438', 'red'), c('Cloud Orange', '#f4c19b', 'orange'), c('Cloud White', '#f0f0f1', 'white')], { ...s20, edge: 'flat', lenses: '3', bezel: 'chin', size: 'l', finish: 'matte' }),
  d('s21', 'S21', 2021, ['SM-G991'], [c('Phantom Gray', '#666971', 'gray'), phantomWhite, c('Phantom Violet', '#b9a7d3', 'purple'), c('Phantom Pink', '#ecd0c9', 'pink')], { ...s21, lenses: '3', back: 'curved', module: 'metal', size: 'm', finish: 'matte' }, TIP_S21),
  d('s21-plus', 'S21+', 2021, ['SM-G996'], [c('Phantom Silver', '#d9dbe3', 'silver', 'white'), phantomBlack, c('Phantom Violet', '#b9a7d3', 'purple'), c('Phantom Gold', '#e6c8a8', 'gold'), c('Phantom Red', '#c3202c', 'red')], { ...s21, lenses: '3', back: 'curved', module: 'metal', size: 'l', finish: 'matte' }, TIP_S21P),
  d('s21-ultra', 'S21 Ultra', 2021, ['SM-G998'], [c('Phantom Silver', '#dfe1e8', 'silver', 'white'), phantomBlack, c('Phantom Titanium', '#808080', 'gray'), c('Phantom Navy', '#26304f', 'blue'), c('Phantom Brown', '#5d3f35', 'orange', 'gold')], { ...s21, lenses: ['4', '5'], edge: ['curved', 'flat'], module: 'metal', size: 'xl', finish: 'matte' }),
  d('s21-fe', 'S21 FE', 2022, ['SM-G990'], [c('White', '#f6f6f6', 'white'), c('Graphite', '#56585d', 'gray', 'black'), c('Lavender', '#d9cdea', 'purple'), c('Olive', '#c7cba8', 'green')], { ...s21, lenses: '3', bezel: 'chin', module: 'back', size: 'm', finish: 'matte' }, `Beim S21 FE geht das Kamerafeld in die Rückseite über, beim S21 in den Metallrahmen. ${NUMBER}`),
  d('s22', 'S22', 2022, ['SM-S901'], gen22, { ...s22, back: 'flat', module: 'metal', size: 's', finish: 'matte' }, TIP_S21),
  d('s22-plus', 'S22+', 2022, ['SM-S906'], gen22, { ...s22, back: 'flat', module: 'metal', size: 'l', finish: 'matte' }, TIP_S21P),
  d('s22-ultra', 'S22 Ultra', 2022, ['SM-S908'], [phantomBlack, phantomWhite, c('Green', '#40544f', 'green'), c('Burgundy', '#654d57', 'red', 'purple'), c('Graphite', '#6d7073', 'gray', 'black'), c('Sky Blue', '#b8c9e1', 'blue'), c('Red', '#cc5853', 'red')], { ...ultra, edge: 'curved', rings: 'thin', size: 'xl', finish: 'matte' }, TIP_U22),
  d('s23', 'S23', 2023, ['SM-S911'], gen23, { ...loose, frame: 'round', rings: 'thin', bezel: 'even', size: 's', finish: 'matte' }, TIP_S23),
  d('s23-plus', 'S23+', 2023, ['SM-S916'], gen23, { ...loose, frame: 'round', rings: 'thin', bezel: 'even', size: 'l', finish: 'matte' }, TIP_S23),
  d('s23-ultra', 'S23 Ultra', 2023, ['SM-S918'], [phantomBlack, cream, c('Green', '#595e57', 'green', 'gray'), c('Lavender', '#eadee8', 'purple', 'pink', 'white'), c('Graphite', '#6b6c70', 'gray', 'black'), c('Lime', '#e3eabe', 'green', 'yellow'), c('Sky Blue', '#afbfd8', 'blue'), c('Red', '#af4841', 'red')], { ...ultra, edge: 'curved', rings: 'thin', size: 'xl', finish: 'matte' }, TIP_U22),
  d('s23-fe', 'S23 FE', 2023, ['SM-S711'], [c('Graphite', '#3e3e3e', 'black', 'gray'), cream, c('Purple', '#615c7a', 'purple'), c('Mint', '#d9e5d1', 'green'), c('Indigo', '#7f93ac', 'blue'), c('Tangerine', '#e0946a', 'orange')], { ...loose, frame: 'round', rings: 'thin', bezel: 'chin', size: 'l', finish: 'glossy' }, TIP_FE),
  d('s24', 'S24', 2024, ['SM-S921'], gen24, { ...loose, frame: 'flat', rings: 'thin', bezel: 'even', finish: 'matte', size: 's' }, TIP_S23),
  d('s24-plus', 'S24+', 2024, ['SM-S926'], gen24, { ...loose, frame: 'flat', rings: 'thin', bezel: 'even', finish: 'matte', size: 'l' }, TIP_FE),
  d('s24-ultra', 'S24 Ultra', 2024, ['SM-S928'], [c('Titanium Black', '#3e3e3e', 'black', 'gray'), c('Titanium Gray', '#b5b0ab', 'gray', 'silver'), c('Titanium Violet', '#5c5770', 'purple'), c('Titanium Yellow', '#f0e3c0', 'yellow', 'gold'), c('Titanium Green', '#cbd8c4', 'green'), c('Titanium Blue', '#b9c6dc', 'blue'), c('Titanium Orange', '#dc9c6e', 'orange')], { ...ultra, rings: 'thin', size: ['xl', 'l'] }, TIP_U24),
  d('s24-fe', 'S24 FE', 2024, ['SM-S721'], [c('Graphite', '#454545', 'black', 'gray'), c('Gray', '#c7c5c6', 'gray', 'silver'), c('Blue', '#c3d6ee', 'blue'), c('Mint', '#d7ece3', 'green'), c('Yellow', '#f4e9cb', 'yellow', 'gold')], { ...loose, frame: 'flat', rings: 'thin', bezel: 'chin', finish: 'glossy', size: ['l', 'xl'] }, TIP_FE),
  d('s25', 'S25', 2025, ['SM-S931'], gen25, { ...loose, frame: 'flat', rings: 'thick', bezel: 'even', finish: 'matte', size: 's' }, TIP_S26),
  d('s25-plus', 'S25+', 2025, ['SM-S936'], gen25, { ...loose, frame: 'flat', rings: 'thick', bezel: 'even', finish: 'matte', size: 'l' }, TIP_S26),
  d('s25-ultra', 'S25 Ultra', 2025, ['SM-S938'], [c('Titanium Silverblue', '#8d9fbb', 'blue', 'silver'), c('Titanium Black', '#4b4a4c', 'black', 'gray'), c('Titanium Whitesilver', '#e0e0de', 'white', 'silver'), c('Titanium Gray', '#b3ac9e', 'gray', 'gold'), c('Titanium Jetblack', '#2f2f31', 'black'), c('Titanium Jadegreen', '#a3ac9b', 'green', 'gray'), c('Titanium Pinkgold', '#ead2c6', 'pink', 'gold')], { ...ultra, corners: 'round', frame: 'flat', rings: 'thick', size: 'xl' }, TIP_U26),
  d('s25-edge', 'S25 Edge', 2025, ['SM-S937'], [c('Titanium Icyblue', '#c4d6e6', 'blue', 'silver'), c('Titanium Silver', '#d7d7d8', 'silver', 'white'), c('Titanium Jetblack', '#343434', 'black')], { ...strip, lenses: '2', bezel: 'even', size: 'l' }, 'Das S25 Edge ist mit 5,8 mm auffallend dünn und hat zwei Linsen.'),
  d('s25-fe', 'S25 FE', 2025, ['SM-S731'], [c('Icyblue', '#d4e2f2', 'blue', 'white'), c('Jetblack', '#343434', 'black'), c('Navy', '#3c4c6e', 'blue'), c('White', '#eeeeec', 'white')], { ...loose, frame: 'flat', finish: 'matte', rings: 'thick', bezel: 'chin', size: 'l' }, TIP_FE),
  d('s26', 'S26', 2026, ['SM-S942'], gen26, { ...strip, bezel: 'even', size: 's', finish: 'matte' }, TIP_S26),
  d('s26-plus', 'S26+', 2026, ['SM-S946'], gen26, { ...strip, bezel: 'even', size: 'l', finish: 'matte' }, TIP_S26FE),
  d('s26-ultra', 'S26 Ultra', 2026, ['SM-S948'], gen26, { ...ultra, camera: ['strip', 'loose'], corners: 'round', frame: 'flat', size: 'xl', finish: 'matte' }, TIP_U26),
  d('s26-fe', 'S26 FE', 2026, ['SM-S741'], [c('Graphite', '#494d53', 'black', 'gray'), c('Blueberry', '#666e91', 'blue', 'purple'), c('Pistachio', '#bdcfce', 'green', 'blue')], { ...strip, bezel: 'chin', size: 'l', finish: 'glossy' }, TIP_S26FE),
]

export const galaxyNote: Device[] = [
  d('note', 'Note', 2011, ['GT-N7000', 'GT-N7005'], [c('Carbon Blue', '#2b3244', 'blue', 'black'), c('Ceramic White', '#f1f1ef', 'white'), c('Pink', '#eeb7c6', 'pink')], { ...noteOld, size: 's', material: ['plastic', 'metal'] }),
  d('note2', 'Note II', 2012, ['GT-N7100', 'GT-N7105'], [c('Titanium Gray', '#5b5f66', 'gray'), c('Marble White', '#f0f1f2', 'white'), c('Amber Brown', '#5a4038', 'orange', 'gold'), c('Ruby Wine', '#6c1f2c', 'red'), c('Martian Pink', '#e9a9bd', 'pink')], { ...noteOld, texture: 'smooth', size: 'm', material: ['plastic', 'metal'] }),
  d('note3', 'Note 3', 2013, ['SM-N900'], [c('Jet Black', '#26272a', 'black'), c('Classic White', '#f0f0ee', 'white'), c('Blush Pink', '#efbcc4', 'pink'), c('Merlot Red', '#7a2230', 'red'), c('Rose Gold Black', '#2b2a2b', 'black', 'gold'), c('Rose Gold White', '#f2ece6', 'white', 'gold')], { ...noteOld, port: 'micro3', flash: 'below', texture: 'leather', size: 'm', material: ['plastic', 'metal'] }, TIP_N3),
  d('note3-neo', 'Note 3 Neo', 2014, ['SM-N750'], [c('Black', '#26272a', 'black'), c('White', '#f0f0ee', 'white'), c('Green', '#b5dccb', 'green')], { ...noteOld, texture: 'leather', size: 's', material: ['plastic', 'metal'] }, TIP_N3),
  d('note4', 'Note 4', 2014, ['SM-N910', 'SM-N916'], [c('Charcoal Black', '#2f3134', 'black'), c('Frost White', '#f0f0ee', 'white'), c('Bronze Gold', '#c7a57f', 'gold', 'orange'), c('Blossom Pink', '#e8b9bd', 'pink')], { ...noteOld, sensor: 'home', flash: 'below', texture: 'leather', size: 'm', material: 'metal' }),
  d('note-edge', 'Note Edge', 2014, ['SM-N915'], [c('Charcoal Black', '#2f3134', 'black'), c('Frost White', '#f0f0ee', 'white')], { ...noteOld, sensor: 'home', edge: 'curved', flash: 'below', texture: 'leather', size: 'm', material: 'metal' }, 'Beim Note Edge ist das Display nur an der rechten Seite gebogen.'),
  d('note5', 'Note 5', 2015, ['SM-N920'], [c('Black Sapphire', '#1d2536', 'black', 'blue'), whitePearl, goldPlatinum, c('Silver Titan', '#b5b9c0', 'silver', 'gray')], { ...glass, pen: 'yes', sim: 'top', back: 'curved', size: 'm' }),
  d('note7', 'Note 7', 2016, ['SM-N930'], [c('Black Onyx', '#1b1c1f', 'black'), blueCoral, goldPlatinum, c('Silver Titanium', '#b9bcc2', 'silver', 'gray')], { ...glass, pen: 'yes', edge: 'curved', port: 'usbc', sim: 'top', back: 'curved', size: 'm', print: 'no' }, TIP_N7),
  d('note-fe', 'Note FE', 2017, ['SM-N935'], [c('Black Onyx', '#1b1c1f', 'black'), blueCoral, goldPlatinum, c('Silver Titanium', '#b9bcc2', 'silver', 'gray')], { ...glass, pen: 'yes', edge: 'curved', port: 'usbc', sim: 'top', back: 'curved', size: 'm', print: 'yes' }, TIP_N7),
  d('note8', 'Note 8', 2017, ['SM-N950'], [midnight, orchid, mapleGold, c('Deepsea Blue', '#2f4a86', 'blue'), c('Star Pink', '#e9c0c6', 'pink')], { ...infinity, camera: 'row', lenses: '2', pen: 'yes', sensor: 'beside', flash: 'right', size: 'xl' }, TIP_N8),
  d('note9', 'Note 9', 2018, ['SM-N960'], [c('Ocean Blue', '#2b4a80', 'blue'), midnight, c('Lavender Purple', '#8d80ad', 'purple'), c('Metallic Copper', '#c08a6c', 'orange', 'gold'), c('Cloud Silver', '#cfd4da', 'silver'), c('Alpine White', '#f1f2f4', 'white')], { ...infinity, camera: 'row', lenses: '2', pen: 'yes', sensor: 'below', flash: 'right', size: 'l' }, TIP_N8),
  d('note10', 'Note 10', 2019, ['SM-N970', 'SM-N971'], [auraGlow, auraBlack, auraWhite, c('Aura Pink', '#eab8cc', 'pink'), c('Aura Red', '#c81f35', 'red')], { ...noteNew, camera: 'strip', lenses: '3', edge: 'curved', keys: 'all', corners: 'square', sim: 'top', size: 'm' }, TIP_N10),
  d('note10-plus', 'Note 10+', 2019, ['SM-N975', 'SM-N976'], [auraGlow, auraBlack, auraWhite, c('Aura Blue', '#1e4fb4', 'blue')], { ...noteNew, camera: 'strip', lenses: ['3', '4'], edge: 'curved', keys: 'all', corners: 'square', sim: 'top', size: 'xl' }, TIP_N10),
  d('note10-lite', 'Note 10 Lite', 2020, ['SM-N770'], [auraGlow, auraBlack, c('Aura Red', '#c92a3a', 'red')], { ...noteNew, camera: 'rect', lenses: '3', jack: 'yes', size: 'xl' }),
  d('note20', 'Note 20', 2020, ['SM-N980', 'SM-N981'], [finish('matte', c('Mystic Gray', '#73767c', 'gray')), finish('matte', mysticBronze), finish('matte', c('Mystic Green', '#bcd3c6', 'green')), rare(c('Mystic Blue', '#3a5f9a', 'blue')), rare(c('Mystic Red', '#b3202f', 'red')), rare(c('Mystic Pink', '#e9bfc6', 'pink'))], { ...noteNew, camera: 'rect', lenses: '3', size: 'l' }, 'Das Note 20 Ultra hat spitze Ecken und ein gebogenes Display, das Note 20 runde Ecken und ein flaches.'),
  d('note20-ultra', 'Note 20 Ultra', 2020, ['SM-N985', 'SM-N986'], [finish('matte', mysticBronze), finish('glossy', mysticBlack), finish('glossy', c('Mystic White', '#f1f0ee', 'white'))], { ...noteNew, camera: 'rect', lenses: '3', edge: 'curved', corners: 'square', size: 'xl' }, 'Das Note 20 Ultra hat spitze Ecken und ein gebogenes Display, das Note 20 runde Ecken und ein flaches.'),
]

export const galaxyZ: Device[] = [
  d('fold', 'Fold', 2019, ['SM-F900', 'SM-F907'], [c('Cosmos Black', '#1c1d20', 'black'), c('Space Silver', '#c9ccd3', 'silver'), c('Martian Green', '#2f4a3e', 'green'), c('Astro Blue', '#2f4f86', 'blue')], { ...fold, camera: 'strip', cover: 'small', flash: 'below', size: 'l', gap: 'yes' }),
  d('fold2', 'Z Fold 2', 2020, ['SM-F916'], [mysticBlack, mysticBronze], { ...fold, camera: 'rect', size: 'l', finish: 'matte', gap: 'yes' }),
  d('fold3', 'Z Fold 3', 2021, ['SM-F926'], [phantomBlack, c('Phantom Silver', '#d5d8dd', 'silver', 'white'), c('Phantom Green', '#3f4b43', 'green', 'gray')], { ...fold, camera: 'strip', size: 'l', finish: 'matte', gap: 'yes' }),
  d('fold4', 'Z Fold 4', 2022, ['SM-F936'], [c('Graygreen', '#4d5a62', 'gray', 'green'), phantomBlack, c('Beige', '#d5cdc0', 'gold', 'white'), c('Burgundy', '#5a2a33', 'red')], { ...fold, camera: 'strip', flash: 'below', size: 'm', finish: 'matte', gap: 'yes' }, TIP_F4),
  d('fold5', 'Z Fold 5', 2023, ['SM-F946'], [c('Icy Blue', '#c5d5e4', 'blue', 'silver'), phantomBlack, cream, c('Gray', '#d9d9d9', 'gray', 'silver'), c('Blue', '#7b8ca5', 'blue', 'gray')], { ...fold, camera: 'strip', flash: 'right', frame: 'round', rings: 'thin', size: 'm', finish: 'matte', gap: 'no' }, TIP_F4),
  d('fold6', 'Z Fold 6', 2024, ['SM-F956'], [silverShadow, c('Pink', '#ead6d8', 'pink'), c('Navy', '#3a4058', 'blue'), c('Crafted Black', '#373737', 'black'), c('White', '#f3f3f1', 'white')], { ...fold, camera: 'strip', flash: 'right', frame: 'flat', rings: 'thick', size: 'm', gap: 'no' }, `Das Fold 6 hat kantigere Ecken und breitere Ringe um die Linsen als das Fold 5. ${NUMBER}`),
  d('fold-se', 'Z Fold Special Edition', 2024, ['SM-F958'], [c('Black Shadow', '#26272a', 'black')], { ...fold, camera: 'strip', finish: 'pattern', pattern: 'straight', folded: 'normal', size: 'l', gap: 'no' }, 'Die Special Edition gab es nur in Südkorea. Über das Glas hinten laufen feine senkrechte Linien.'),
  d('fold7', 'Z Fold 7', 2025, ['SM-F966'], [c('Blue Shadow', '#3c5b8a', 'blue'), c('Silver Shadow', '#b0b7b9', 'silver', 'gray'), jetblack, c('Mint', '#c8dddd', 'green')], { ...fold, camera: 'strip', flash: 'right', folded: 'normal', frame: 'flat', size: 'l', finish: 'matte', gap: 'no' }, TIP_F7),
  d('trifold', 'Z TriFold', 2025, ['SM-F968'], [c('Crafted Black', '#232427', 'black')], { ...fold, camera: 'strip', folded: 'normal', hinges: 'twice', frame: 'flat', size: 'l' }),
  d('fold8', 'Z Fold 8', 2026, ['SM-F971'], [...gen8z, c('Lavender', '#bcb7ca', 'purple', 'gray'), c('Pistachio', '#abc4c0', 'green', 'blue')], { ...fold, camera: 'strip', lenses: '2', folded: 'wide', frame: 'flat', size: 'xxs', finish: 'matte', gap: 'no' }),
  d('fold8-ultra', 'Z Fold 8 Ultra', 2026, ['SM-F976'], [...gen8z, c('Violet Shadow', '#564c5c', 'purple', 'gray'), c('Green Shadow', '#3b4e47', 'green', 'gray')], { ...fold, camera: 'strip', folded: 'normal', frame: 'flat', size: 'l', finish: 'matte', gap: 'no' }, TIP_F7),
  d('flip', 'Z Flip', 2020, ['SM-F700'], [c('Mirror Purple', '#5b4b7d', 'purple'), c('Mirror Black', '#1d1e22', 'black'), c('Mirror Gold', '#d9bb92', 'gold')], { ...flip, cover: 'tiny', finish: 'glossy', gap: 'yes' }, TIP_FL1),
  d('flip-5g', 'Z Flip 5G', 2020, ['SM-F707'], [finish('matte', c('Mystic Gray', '#73767c', 'gray')), finish('matte', mysticBronze), c('Mystic White', '#f1f0ee', 'white')], { ...flip, cover: 'tiny', gap: 'yes' }, TIP_FL1),
  d('flip3', 'Z Flip 3', 2021, ['SM-F711'], [cream, c('Green', '#3f5a4c', 'green'), c('Lavender', '#cfc0e0', 'purple'), finish('matte', phantomBlack), c('Gray', '#8b8d92', 'gray'), c('White', '#f3f3f1', 'white'), c('Pink', '#f0c4cb', 'pink'), c('Blue', '#4b6a9b', 'blue'), c('Yellow', '#f0d77a', 'yellow')], { ...flip, frame: 'round', cover: 'strip', finish: 'glossy', gap: 'yes' }, TIP_FL3),
  d('flip4', 'Z Flip 4', 2022, ['SM-F721'], [c('Bora Purple', '#d7d0e4', 'purple'), graphite, c('Pink Gold', '#ecd0c6', 'pink', 'gold'), c('Blue', '#abbcd5', 'blue')], { ...flip, frame: 'flat', cover: 'strip', finish: 'matte', gap: 'yes' }, TIP_FL3),
  d('flip5', 'Z Flip 5', 2023, ['SM-F731'], [mint, graphite, cream, lavender, c('Gray', '#c7c8ca', 'gray', 'silver'), c('Blue', '#6f8aad', 'blue'), c('Green', '#749d8c', 'green'), c('Yellow', '#f7d887', 'yellow')], { ...flip, cover: 'folder', ringcolor: 'metal', frame: 'round', finish: 'glossy', gap: 'no' }, TIP_FL5),
  d('flip6', 'Z Flip 6', 2024, ['SM-F741'], [c('Blue', '#cbdcee', 'blue'), silverShadow, c('Yellow', '#f9e197', 'yellow'), c('Mint', '#c7e5d9', 'green'), finish('pattern', c('Crafted Black', '#373737', 'black', 'gray')), c('White', '#f3f3f1', 'white'), c('Peach', '#fdae8f', 'orange', 'pink')], { ...flip, finish: 'matte', cover: 'folder', ringcolor: 'same', frame: 'flat' }, TIP_FL5),
  d('flip7', 'Z Flip 7', 2025, ['SM-F766'], [c('Blue Shadow', '#2a3c68', 'blue'), jetblack, c('Coral Red', '#e66c6c', 'red', 'orange'), c('Mint', '#c3e7e3', 'green')], { ...flip, cover: 'full', frame: 'flat', finish: 'matte', gap: 'no' }, TIP_FL7),
  d('flip7-fe', 'Z Flip 7 FE', 2025, ['SM-F761'], [c('Black', '#2a2b2e', 'black'), c('White', '#f3f3f1', 'white')], { ...flip, cover: 'folder', ringcolor: ['none', 'metal'], frame: 'flat', finish: 'glossy' }, TIP_FL5),
  d('flip8', 'Z Flip 8', 2026, ['SM-F776'], [...gen8z, c('Pink', '#efc2e1', 'pink'), c('Mint', '#e7efe7', 'green', 'white')], { ...flip, cover: 'full', frame: 'flat', finish: 'matte', gap: 'no' }, TIP_FL7),
]

export const galaxyCatalog: Catalog = {
  id: 'galaxy',
  label: 'Galaxy-Handy',
  hint: 'S, A, Note, Z Fold und Z Flip',
  plural: 'Galaxy-Handys',
  colorHelp: 'Gemeint ist die Farbe der Rückseite, ohne Hülle.',
  numberHelp: 'Sie steht in den Einstellungen unter „Telefoninfo“, oft auch klein unten auf der Rückseite. Lässt sich die Rückseite abnehmen, steht sie unter dem Akku.',
  devices: [...galaxyS, ...galaxyA, ...galaxyNote, ...galaxyZ],
  questions: galaxyQuestions,
}
