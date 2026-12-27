import { desktopCodes } from './desktop-codes'
import { desktopQuestions } from './desktop-questions'
import type { Catalog, ColorFamily, Device, DeviceColor } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
type Traits = Device['traits']

const silver = [c('Silber', '#d9dadc', 'silver', 'gray')]
const gray = [c('Space Grau', '#6d6e72', 'gray', 'black')]
const black = [c('Schwarz', '#2b2b2e', 'black')]
// Farbe der Rückseite; vorne und am Fuß sind die farbigen iMacs heller
const four = [silver[0], c('Rosé', '#d8596a', 'pink', 'red'), c('Blau', '#33658f', 'blue'), c('Grün', '#2f7a68', 'green')]
const seven = [...four, c('Violett', '#6a66a8', 'purple', 'blue'), c('Orange', '#e8703a', 'orange'), c('Gelb', '#f0b43c', 'yellow', 'orange')]
/** Seit dem M4 nennt Apple das Rosé auf Deutsch „Pink“. */
const sevenPink = seven.map((x) => (x.name === 'Rosé' ? { ...x, name: 'Pink' } : x))

// Merkmale, die sich ganze Baureihen teilen
const plastic: Traits = { form: 'imac', edge: 'plastic', usbc: '0', video: 'dvi', firewire: 'yes', retina: 'no', mouse: 'battery', camera: 'yes' }
const aluOld: Traits = { form: 'imac', edge: 'thick', usbc: '0', video: 'dvi', firewire: 'yes', retina: 'no', mouse: 'battery' }
const flat: Traits = { form: 'imac', edge: 'flat', size: '24', retina: 'yes' }
const thin: Traits = { form: 'imac', edge: 'thin', usbc: '0', video: 'bolt', firewire: 'no', retina: 'no', mouse: 'battery' }
const retina: Traits = { ...thin, retina: 'yes' }
const thinC: Traits = { form: 'imac', edge: 'thin', usbc: '2', retina: 'yes', mouse: 'lightning' }
const thick: Traits = { form: 'imac', edge: 'thick', usbc: '0', video: 'display', firewire: 'yes', retina: 'no', mouse: 'battery' }
const mini: Traits = { form: 'mini', width: '20', drive: 'no', firewire: 'no' }
const miniOld: Traits = { ...mini, usbc: '0', video: 'bolt', firewire: 'yes' }
const mini2009: Traits = { ...miniOld, width: '16', drive: 'yes', video: 'display' }
const miniSmall: Traits = { ...mini, width: '13', usbc: '3' }
const studioMax: Traits = { form: 'studio', usbc: '4', weight: 'light' }
const studioUltra: Traits = { form: 'studio', usbc: '4', weight: 'heavy' }
const tower: Traits = { form: 'tower', usbc: '0', bays: '2', frontPorts: 'yes' }

const white = [c('Weiß', '#f4f5f6', 'white')]

const TIP = 'Diese Jahrgänge sind von außen baugleich. Sicher unterscheiden lassen sie sich über „Über diesen Mac“, die Seriennummer oder die Nummer auf der Unterseite.'

const d = (id: string, name: string, year: number, modelNumbers: string[], colors: DeviceColor[], traits: Traits): Device => ({
  id, name, year, modelNumbers, colors, traits, tip: TIP, ...desktopCodes[id],
})

export const desktops: Device[] = [
  // iMac
  d('imac-g5-17', 'iMac G5 (17″)', 2004, ['A1058'], white, { ...plastic, camera: 'no', size: '17' }),
  d('imac-g5-20', 'iMac G5 (20″)', 2004, ['A1076'], white, { ...plastic, camera: 'no', size: '20' }),
  d('imac-g5-isight-17', 'iMac G5 (17″, iSight)', 2005, ['A1144'], white, { ...plastic, size: '17' }),
  d('imac-g5-isight-20', 'iMac G5 (20″, iSight)', 2005, ['A1145'], white, { ...plastic, size: '20' }),
  d('imac-17-2006', 'iMac (17″, 2006)', 2006, ['A1173', 'A1195', 'A1208'], white, { ...plastic, size: '17' }),
  d('imac-20-2006', 'iMac (20″, 2006)', 2006, ['A1174', 'A1207'], white, { ...plastic, size: '20' }),
  d('imac-24-2006', 'iMac (24″, 2006)', 2006, ['A1200'], white, { ...plastic, size: '24' }),
  d('imac-20-2007', 'iMac (20″, 2007 oder 2008)', 2007, ['A1224'], silver, { ...aluOld, size: '20' }),
  d('imac-24-2007', 'iMac (24″, 2007 oder 2008)', 2007, ['A1225'], silver, { ...aluOld, size: '24' }),
  d('imac-20-early-2009', 'iMac (20″, Anfang 2009)', 2009, ['A1224'], silver, { ...thick, size: '20' }),
  d('imac-24-early-2009', 'iMac (24″, Anfang 2009)', 2009, ['A1225'], silver, { ...thick, size: '24' }),
  d('imac-21-late-2009', 'iMac (21,5″, Ende 2009)', 2009, ['A1311'], silver, { ...thick, size: '21' }),
  d('imac-27-late-2009', 'iMac (27″, Ende 2009)', 2009, ['A1312'], silver, { ...thick, size: '27' }),
  d('imac-21-mid-2010', 'iMac (21,5″, Mitte 2010)', 2010, ['A1311'], silver, { ...thick, size: '21' }),
  d('imac-27-mid-2010', 'iMac (27″, Mitte 2010)', 2010, ['A1312'], silver, { ...thick, size: '27' }),
  d('imac-21-mid-2011', 'iMac (21,5″, Mitte 2011)', 2011, ['A1311'], silver, { ...thick, size: '21', video: 'bolt' }),
  d('imac-27-mid-2011', 'iMac (27″, Mitte 2011)', 2011, ['A1312'], silver, { ...thick, size: '27', video: 'bolt' }),
  d('imac-21-late-2012', 'iMac (21,5″, Ende 2012)', 2012, ['A1418'], silver, { ...thin, size: '21' }),
  d('imac-27-late-2012', 'iMac (27″, Ende 2012)', 2012, ['A1419'], silver, { ...thin, size: '27' }),
  d('imac-21-late-2013', 'iMac (21,5″, Ende 2013)', 2013, ['A1418'], silver, { ...thin, size: '21' }),
  d('imac-27-late-2013', 'iMac (27″, Ende 2013)', 2013, ['A1419'], silver, { ...thin, size: '27' }),
  d('imac-21-mid-2014', 'iMac (21,5″, Mitte 2014)', 2014, ['A1418'], silver, { ...thin, size: '21' }),
  d('imac-27-late-2014', 'iMac (Retina 5K, 27″, Ende 2014)', 2014, ['A1419'], silver, { ...retina, size: '27' }),
  d('imac-27-mid-2015', 'iMac (Retina 5K, 27″, Mitte 2015)', 2015, ['A1419'], silver, { ...retina, size: '27' }),
  d('imac-21-late-2015', 'iMac (21,5″, Ende 2015)', 2015, ['A1418'], silver, { ...thin, size: '21', mouse: 'lightning' }),
  d('imac-21-4k-2015', 'iMac (Retina 4K, 21,5″, Ende 2015)', 2015, ['A1418'], silver, { ...retina, size: '21', mouse: 'lightning' }),
  d('imac-27-late-2015', 'iMac (Retina 5K, 27″, Ende 2015)', 2015, ['A1419'], silver, { ...retina, size: '27', mouse: 'lightning' }),
  d('imac-21-2017', 'iMac (21,5″, 2017)', 2017, ['A1418'], silver, { ...thinC, size: '21', retina: 'no' }),
  d('imac-21-4k-2017', 'iMac (Retina 4K, 21,5″, 2017)', 2017, ['A1418'], silver, { ...thinC, size: '21' }),
  d('imac-27-2017', 'iMac (Retina 5K, 27″, 2017)', 2017, ['A1419'], silver, { ...thinC, size: '27' }),
  d('imac-pro', 'iMac Pro (2017)', 2017, ['A1862'], gray, { ...thinC, size: '27', usbc: '4' }),
  d('imac-21-2019', 'iMac (Retina 4K, 21,5″, 2019)', 2019, ['A2116'], silver, { ...thinC, size: '21' }),
  d('imac-27-2019', 'iMac (Retina 5K, 27″, 2019)', 2019, ['A2115'], silver, { ...thinC, size: '27' }),
  d('imac-27-2020', 'iMac (Retina 5K, 27″, 2020)', 2020, ['A2115'], silver, { ...thinC, size: '27' }),
  d('imac-24-m1-2', 'iMac (24″, M1, zwei Anschlüsse)', 2021, ['A2439'], four, { ...flat, usbc: '2', mouse: 'lightning' }),
  d('imac-24-m1-4', 'iMac (24″, M1, vier Anschlüsse)', 2021, ['A2438'], seven, { ...flat, usbc: '4', mouse: 'lightning' }),
  d('imac-24-m3-2', 'iMac (24″, M3, zwei Anschlüsse)', 2023, ['A2874'], four, { ...flat, usbc: '2', mouse: 'lightning' }),
  d('imac-24-m3-4', 'iMac (24″, M3, vier Anschlüsse)', 2023, ['A2873'], seven, { ...flat, usbc: '4', mouse: 'lightning' }),
  d('imac-24-m4-2', 'iMac (24″, M4, zwei Anschlüsse)', 2024, ['A3247'], sevenPink, { ...flat, usbc: '2', mouse: 'usbc' }),
  d('imac-24-m4-4', 'iMac (24″, M4, vier Anschlüsse)', 2024, ['A3137'], sevenPink, { ...flat, usbc: '4', mouse: 'usbc' }),
  d('imac-24-m6-2', 'iMac (24″, M6, zwei Anschlüsse)', 2026, ['A3589'], sevenPink, { ...flat, usbc: '2', mouse: 'usbc' }),
  d('imac-24-m6-4', 'iMac (24″, M6, vier Anschlüsse)', 2026, ['A3590'], sevenPink, { ...flat, usbc: '4', mouse: 'usbc' }),

  // Mac mini
  d('mini-g4', 'Mac mini G4', 2005, ['A1103'], silver, { ...mini2009, video: 'dvi' }),
  d('mini-2006', 'Mac mini (2006 oder 2007)', 2006, ['A1176'], silver, { ...mini2009, video: 'dvi' }),
  d('mini-early-2009', 'Mac mini (Anfang 2009)', 2009, ['A1283'], silver, mini2009),
  d('mini-late-2009', 'Mac mini (Ende 2009)', 2009, ['A1283'], silver, mini2009),
  d('mini-mid-2010', 'Mac mini (Mitte 2010)', 2010, ['A1347'], silver, { ...miniOld, drive: 'yes', video: 'display' }),
  d('mini-mid-2011', 'Mac mini (Mitte 2011)', 2011, ['A1347'], silver, miniOld),
  d('mini-late-2012', 'Mac mini (Ende 2012)', 2012, ['A1347'], silver, miniOld),
  d('mini-late-2014', 'Mac mini (Ende 2014)', 2014, ['A1347'], silver, { ...miniOld, firewire: 'no' }),
  d('mini-2018', 'Mac mini (2018)', 2018, ['A1993'], gray, { ...mini, usbc: '4' }),
  d('mini-m1', 'Mac mini (M1)', 2020, ['A2348'], silver, { ...mini, usbc: '2' }),
  d('mini-m2', 'Mac mini (M2)', 2023, ['A2686'], silver, { ...mini, usbc: '2' }),
  d('mini-m2-pro', 'Mac mini (M2 Pro)', 2023, ['A2816'], silver, { ...mini, usbc: '4' }),
  d('mini-2024', 'Mac mini (M4 oder M4 Pro)', 2024, ['A3238', 'A3239'], silver, miniSmall),
  d('mini-m5-pro', 'Mac mini (M5 Pro)', 2026, ['A3535'], silver, miniSmall),
  d('mini-m6', 'Mac mini (M6)', 2026, ['A3534'], silver, miniSmall),

  // Mac Studio
  d('studio-m1-max', 'Mac Studio (M1 Max)', 2022, ['A2615'], silver, studioMax),
  d('studio-m1-ultra', 'Mac Studio (M1 Ultra)', 2022, ['A2615'], silver, studioUltra),
  d('studio-m2-max', 'Mac Studio (M2 Max)', 2023, ['A2901'], silver, studioMax),
  d('studio-m2-ultra', 'Mac Studio (M2 Ultra)', 2023, ['A2901'], silver, studioUltra),
  d('studio-m4-max', 'Mac Studio (M4 Max)', 2025, ['A3143'], silver, studioMax),
  d('studio-m3-ultra', 'Mac Studio (M3 Ultra)', 2025, ['A3389'], silver, studioUltra),
  d('studio-m5-max', 'Mac Studio (M5 Max)', 2026, ['A3545'], silver, studioMax),
  d('studio-m5-ultra', 'Mac Studio (M5 Ultra)', 2026, ['A3546'], silver, studioUltra),

  // Power Mac und Mac Pro
  d('powermac-g5', 'Power Mac G5', 2003, ['A1047', 'A1093', 'A1117', 'A1177'], silver, { form: 'tower', usbc: '0', bays: '1' }),
  d('pro-2006', 'Mac Pro (2006 bis 2008)', 2006, ['A1186'], silver, { ...tower, frontPorts: 'no' }),
  d('pro-early-2009', 'Mac Pro (Anfang 2009)', 2009, ['A1289'], silver, tower),
  d('pro-mid-2010', 'Mac Pro (Mitte 2010)', 2010, ['A1289'], silver, tower),
  d('pro-mid-2012', 'Mac Pro (Mitte 2012)', 2012, ['A1289'], silver, tower),
  d('pro-late-2013', 'Mac Pro (Ende 2013)', 2013, ['A1481'], black, { form: 'cylinder', usbc: '0' }),
  // Mit Grafikkarten von Apple hat der Mac Pro von 2019 mehr als zwei USB-C-Anschlüsse
  d('pro-2019', 'Mac Pro (2019)', 2019, ['A1991'], silver, { form: 'lattice', usbc: ['2', '6'] }),
  d('pro-2019-rack', 'Mac Pro (Rack, 2019)', 2019, ['A2304'], silver, { form: 'rack', usbc: ['2', '6'] }),
  d('pro-2023', 'Mac Pro (M2 Ultra)', 2023, ['A2786'], silver, { form: 'lattice', usbc: '6' }),
  d('pro-2023-rack', 'Mac Pro (Rack, M2 Ultra)', 2023, ['A2787'], silver, { form: 'rack', usbc: '6' }),
]

export const desktopCatalog: Catalog = {
  id: 'desktop',
  label: 'Desktop-Mac',
  hint: 'iMac, mini, Studio, Pro',
  colorHelp: 'Beim farbigen iMac zählt die Rückseite, vorne ist er heller.',
  numberHelp: 'Sie steht klein auf der Unterseite, beim iMac unter dem Fuß. Läuft der Mac, hilft auch das Apple-Menü oben links: „Über diesen Mac“.',
  devices: desktops,
  questions: desktopQuestions,
}
