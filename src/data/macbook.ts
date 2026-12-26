import { macbookCodes } from './macbook-codes'
import { macbookQuestions } from './macbook-questions'
import type { Catalog, ColorFamily, Device, DeviceColor } from './types'

const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
type Traits = Device['traits']

// Farben
const silver = c('Silber', '#d9dadc', 'silver', 'gray')
const gray = c('Space Grau', '#77787b', 'gray')
const aluminium = [silver]
const white = [c('Weiß', '#f5f5f3', 'white')]
const silverGray = [silver, gray]
const silverBlack = [silver, c('Space Schwarz', '#2e2e31', 'black', 'gray')]
const airGold = [gray, c('Gold', '#eacdb6', 'gold', 'pink'), silver]
const airM2 = [silver, c('Polarstern', '#e6ddcf', 'gold', 'silver', 'white'), gray, c('Mitternacht', '#2c313d', 'black', 'blue')]
const airM4 = [airM2[0], airM2[1], c('Himmelblau', '#c8d6e2', 'blue', 'silver'), airM2[3]]
const twelve3 = [gray, c('Gold', '#dfcaa6', 'gold'), silver]
const twelve4 = [c('Roségold', '#e6c4bb', 'pink', 'gold'), ...twelve3]

// Merkmale, die sich ganze Baureihen teilen
/** Alles vor USB-C (bis 2015, Air bis 2017) */
const classic: Traits = { top: 'none', usbc: '0', touchbar: 'no', esc: 'key', touchid: 'no', arrows: 'half', globe: 'no', keys: 'black', button: 'no', click: 'yes' }
const whiteBook: Traits = { ...classic, name: 'macbook', size: '13', power: 'magsafe1', drive: 'yes', hdmi: 'no', sd: 'no', video: 'display', bezel: 'white', keys: 'white' }
const preUnibody: Traits = { ...classic, name: 'pro', power: 'magsafe1', drive: 'yes', hdmi: 'no', sd: 'no', bezel: 'silver', keys: 'silver', button: 'yes', video: 'dvi' }
/** Aluminium-Pro mit Laufwerk; 15 und 17 Zoll gab es auch mit mattem Display und silbernem Rand */
const unibody: Traits = { ...classic, name: 'pro', power: 'magsafe1', drive: 'yes', hdmi: 'no', sd: 'yes', bezel: ['black', 'silver'] }
const oldAir: Traits = { ...classic, name: 'air', drive: 'no', hdmi: 'no', bezel: 'silver', sd: 'yes', size: '13' }
const retina: Traits = { ...classic, name: 'pro', power: 'magsafe2', drive: 'no', hdmi: 'yes', sd: 'yes', video: 'bolt', bezel: 'black' }
/** Nur USB-C, ab 2015 */
const usbc: Traits = { top: 'none', power: 'usbc', touchbar: 'no', esc: 'key', drive: 'no', hdmi: 'no', sd: 'no', bezel: 'black', keys: 'black', button: 'no', click: 'no', globe: 'no' }
const twelve: Traits = { ...usbc, name: 'macbook', size: '12', usbc: '1', touchid: 'no', arrows: 'full' }
const proKeys: Traits = { ...usbc, name: 'pro', size: '13', usbc: '2', touchid: 'no', arrows: 'full' }
const proBar: Traits = { ...proKeys, usbc: '4', touchbar: 'yes', touchid: 'yes', esc: 'bar', ctrl: 'yes' }
const newAir: Traits = { ...usbc, name: 'air', size: '13', usbc: '2', touchid: 'yes', ctrl: 'yes' }
/** Aktuelle Bauform mit MagSafe 3 */
const modern: Traits = { ...usbc, power: 'magsafe3', touchid: 'yes', arrows: 'half', ctrl: 'yes', globe: 'yes', top: 'notch' }
const airNotch: Traits = { ...modern, usbc: '2' }
const proNotch: Traits = { ...modern, name: 'pro', usbc: '3', hdmi: 'yes', sd: 'yes' }

const TIP_YEAR = 'Diese Jahrgänge sind von außen baugleich. Sicher unterscheiden lassen sie sich nur über die Nummer auf der Unterseite oder „Über diesen Mac“.'

const d = (id: string, name: string, year: number, modelNumbers: string[], colors: DeviceColor[], traits: Traits, tip = TIP_YEAR): Device => ({
  id, name, year, modelNumbers, colors, traits, tip, ...macbookCodes[id],
})

export const macbooks: Device[] = [
  // MacBook
  // Beim schwarzen MacBook sind auch Rand und Tasten schwarz
  { ...d('mb-13-2006', 'MacBook (13″, 2006 bis 2008)', 2006, ['A1181'], [...white, { ...c('Schwarz', '#2f2f31', 'black'), traits: { bezel: 'black', keys: 'black' } }], { ...whiteBook, button: 'yes', video: 'dvi' }), identifiers: ['MacBook1,1', 'MacBook2,1', 'MacBook3,1', 'MacBook4,1'] },
  { ...d('mb-13-late-2008', 'MacBook (13″, Aluminium, Ende 2008)', 2008, ['A1278'], aluminium, { ...unibody, name: 'macbook', size: '13', sd: 'no', video: 'display', bezel: 'black' }), identifiers: ['MacBook5,1'] },
  d('mb-13-early-2009', 'MacBook (13″, Anfang 2009)', 2009, ['A1181'], white, { ...whiteBook, button: 'yes', video: 'dvi' }),
  d('mb-13-mid-2009', 'MacBook (13″, Mitte 2009)', 2009, ['A1181'], white, { ...whiteBook, button: 'yes', video: 'dvi' }),
  d('mb-13-late-2009', 'MacBook (13″, Ende 2009)', 2009, ['A1342'], white, whiteBook),
  d('mb-13-mid-2010', 'MacBook (13″, Mitte 2010)', 2010, ['A1342'], white, whiteBook),
  d('mb-12-2015', 'MacBook (Retina, 12″, Anfang 2015)', 2015, ['A1534'], twelve3, { ...twelve, ctrl: 'no' }),
  d('mb-12-2016', 'MacBook (Retina, 12″, Anfang 2016)', 2016, ['A1534'], twelve4, { ...twelve, ctrl: 'no' }),
  d('mb-12-2017', 'MacBook (Retina, 12″, 2017)', 2017, ['A1534'], twelve4, { ...twelve, ctrl: 'yes' }),
  d('neo-13', 'MacBook Neo (13″, A18 Pro)', 2026, ['A3404'], [c('Silber', '#e2e3e4', 'silver', 'white'), c('Rosa', '#efd1ce', 'pink'), c('Zitrus', '#dfe07a', 'yellow', 'green'), c('Indigo', '#4b5878', 'blue', 'purple')], { ...usbc, size: '13', usbc: '2', touchid: ['yes', 'no'], arrows: 'half', globe: 'yes', keys: ['tint', 'white'], click: 'yes', bezel: 'black', ctrl: 'yes' }, 'Das Neo hat kein MagSafe, keine Notch und helle, zum Gehäuse passende Tasten.'),

  // MacBook Air
  { ...d('air-13-early-2008', 'MacBook Air (Anfang 2008)', 2008, ['A1237'], aluminium, { ...oldAir, power: 'magsafe1', video: 'dvi', sd: 'no', button: 'yes' }), identifiers: ['MacBookAir1,1'] },
  { ...d('air-13-late-2008', 'MacBook Air (Ende 2008)', 2008, ['A1304'], aluminium, { ...oldAir, power: 'magsafe1', video: 'display', sd: 'no', button: 'yes' }), identifiers: ['MacBookAir2,1'] },
  d('air-13-mid-2009', 'MacBook Air (Mitte 2009)', 2009, ['A1304'], aluminium, { ...oldAir, power: 'magsafe1', video: 'display', sd: 'no', button: 'yes' }),
  d('air-11-late-2010', 'MacBook Air (11″, Ende 2010)', 2010, ['A1370'], aluminium, { ...oldAir, size: '11', sd: 'no', power: 'magsafe1', video: 'display' }),
  d('air-13-late-2010', 'MacBook Air (13″, Ende 2010)', 2010, ['A1369'], aluminium, { ...oldAir, power: 'magsafe1', video: 'display' }),
  d('air-11-mid-2011', 'MacBook Air (11″, Mitte 2011)', 2011, ['A1370'], aluminium, { ...oldAir, size: '11', sd: 'no', power: 'magsafe1', video: 'bolt', mics: 'one' }),
  d('air-13-mid-2011', 'MacBook Air (13″, Mitte 2011)', 2011, ['A1369'], aluminium, { ...oldAir, power: 'magsafe1', video: 'bolt', mics: 'one' }),
  d('air-11-mid-2012', 'MacBook Air (11″, Mitte 2012)', 2012, ['A1465'], aluminium, { ...oldAir, size: '11', sd: 'no', power: 'magsafe2', video: 'bolt', mics: 'one' }),
  d('air-13-mid-2012', 'MacBook Air (13″, Mitte 2012)', 2012, ['A1466'], aluminium, { ...oldAir, power: 'magsafe2', video: 'bolt', mics: 'one' }),
  ...(
    [
      ['mid-2013', 'Mitte 2013', 2013],
      ['early-2014', 'Anfang 2014', 2014],
      ['early-2015', 'Anfang 2015', 2015],
    ] as const
  ).flatMap(([id, label, year]) => [
    d(`air-11-${id}`, `MacBook Air (11″, ${label})`, year, ['A1465'], aluminium, { ...oldAir, size: '11', sd: 'no', power: 'magsafe2', video: 'bolt', mics: 'two' }),
    d(`air-13-${id}`, `MacBook Air (13″, ${label})`, year, ['A1466'], aluminium, { ...oldAir, power: 'magsafe2', video: 'bolt', mics: 'two' }),
  ]),
  d('air-13-2017', 'MacBook Air (13″, 2017)', 2017, ['A1466'], aluminium, { ...oldAir, power: 'magsafe2', video: 'bolt', mics: 'two' }),
  d('air-13-2018', 'MacBook Air (Retina, 13″, 2018)', 2018, ['A1932'], airGold, { ...newAir, arrows: 'full' }),
  d('air-13-2019', 'MacBook Air (Retina, 13″, 2019)', 2019, ['A1932'], airGold, { ...newAir, arrows: 'full' }),
  d('air-13-2020', 'MacBook Air (Retina, 13″, 2020)', 2020, ['A2179'], airGold, { ...newAir, arrows: 'half' }),
  d('air-13-m1', 'MacBook Air (M1, 2020)', 2020, ['A2337'], airGold, { ...newAir, arrows: 'half', globe: 'yes' }),
  d('air-13-m2', 'MacBook Air (M2, 2022)', 2022, ['A2681'], airM2, { ...airNotch, size: '13' }),
  d('air-15-m2', 'MacBook Air (15″, M2, 2023)', 2023, ['A2941'], airM2, { ...airNotch, size: '15' }),
  d('air-13-m3', 'MacBook Air (13″, M3, 2024)', 2024, ['A3113'], airM2, { ...airNotch, size: '13' }),
  d('air-15-m3', 'MacBook Air (15″, M3, 2024)', 2024, ['A3114'], airM2, { ...airNotch, size: '15' }),
  d('air-13-m4', 'MacBook Air (13″, M4, 2025)', 2025, ['A3240'], airM4, { ...airNotch, size: '13' }),
  d('air-15-m4', 'MacBook Air (15″, M4, 2025)', 2025, ['A3241'], airM4, { ...airNotch, size: '15' }),
  d('air-13-m5', 'MacBook Air (13″, M5)', 2026, ['A3449'], airM4, { ...airNotch, size: '13' }),
  d('air-15-m5', 'MacBook Air (15″, M5)', 2026, ['A3448'], airM4, { ...airNotch, size: '15' }),

  // MacBook Pro mit Laufwerk
  { ...d('pro-15-2006', 'MacBook Pro (15″, 2006)', 2006, ['A1150', 'A1211'], aluminium, { ...preUnibody, size: '15' }), identifiers: ['MacBookPro1,1', 'MacBookPro2,2'] },
  { ...d('pro-17-2006', 'MacBook Pro (17″, 2006)', 2006, ['A1151', 'A1212'], aluminium, { ...preUnibody, size: '17' }), identifiers: ['MacBookPro1,2', 'MacBookPro2,1'] },
  { ...d('pro-15-mid-2007', 'MacBook Pro (15″, Mitte 2007)', 2007, ['A1226'], aluminium, { ...preUnibody, size: '15' }), identifiers: ['MacBookPro3,1'] },
  { ...d('pro-17-mid-2007', 'MacBook Pro (17″, Mitte 2007)', 2007, ['A1229'], aluminium, { ...preUnibody, size: '17' }), identifiers: ['MacBookPro3,1'] },
  d('pro-15-early-2008', 'MacBook Pro (15″, Anfang 2008)', 2008, ['A1260'], aluminium, { ...preUnibody, size: '15' }),
  d('pro-17-early-2008', 'MacBook Pro (17″, Anfang 2008)', 2008, ['A1261'], aluminium, { ...preUnibody, size: '17' }),
  d('pro-15-late-2008', 'MacBook Pro (15″, Ende 2008)', 2008, ['A1286'], aluminium, { ...unibody, size: '15', sd: 'no', video: 'display', bezel: 'black' }),
  d('pro-17-early-2009', 'MacBook Pro (17″, Anfang 2009)', 2009, ['A1297'], aluminium, { ...unibody, size: '17', sd: 'no', video: 'display' }),
  d('pro-13-mid-2009', 'MacBook Pro (13″, Mitte 2009)', 2009, ['A1278'], aluminium, { ...unibody, size: '13', video: 'display', bezel: 'black' }),
  d('pro-15-mid-2009', 'MacBook Pro (15″, Mitte 2009)', 2009, ['A1286'], aluminium, { ...unibody, size: '15', video: 'display' }),
  d('pro-15-253-mid-2009', 'MacBook Pro (15″, 2,53 GHz, Mitte 2009)', 2009, ['A1286'], aluminium, { ...unibody, size: '15', video: 'display' }),
  d('pro-17-mid-2009', 'MacBook Pro (17″, Mitte 2009)', 2009, ['A1297'], aluminium, { ...unibody, size: '17', sd: 'no', video: 'display' }),
  d('pro-13-mid-2010', 'MacBook Pro (13″, Mitte 2010)', 2010, ['A1278'], aluminium, { ...unibody, size: '13', video: 'display', bezel: 'black' }),
  d('pro-15-mid-2010', 'MacBook Pro (15″, Mitte 2010)', 2010, ['A1286'], aluminium, { ...unibody, size: '15', video: 'display' }),
  d('pro-17-mid-2010', 'MacBook Pro (17″, Mitte 2010)', 2010, ['A1297'], aluminium, { ...unibody, size: '17', sd: 'no', video: 'display' }),
  d('pro-13-early-2011', 'MacBook Pro (13″, Anfang 2011)', 2011, ['A1278'], aluminium, { ...unibody, size: '13', video: 'bolt', bezel: 'black' }),
  d('pro-15-early-2011', 'MacBook Pro (15″, Anfang 2011)', 2011, ['A1286'], aluminium, { ...unibody, size: '15', video: 'bolt' }),
  d('pro-17-early-2011', 'MacBook Pro (17″, Anfang 2011)', 2011, ['A1297'], aluminium, { ...unibody, size: '17', sd: 'no', video: 'bolt' }),
  d('pro-13-late-2011', 'MacBook Pro (13″, Ende 2011)', 2011, ['A1278'], aluminium, { ...unibody, size: '13', video: 'bolt', bezel: 'black' }),
  d('pro-15-late-2011', 'MacBook Pro (15″, Ende 2011)', 2011, ['A1286'], aluminium, { ...unibody, size: '15', video: 'bolt' }),
  d('pro-17-late-2011', 'MacBook Pro (17″, Ende 2011)', 2011, ['A1297'], aluminium, { ...unibody, size: '17', sd: 'no', video: 'bolt' }),
  d('pro-13-mid-2012', 'MacBook Pro (13″, Mitte 2012)', 2012, ['A1278'], aluminium, { ...unibody, size: '13', video: 'bolt', bezel: 'black' }),
  d('pro-15-mid-2012', 'MacBook Pro (15″, Mitte 2012)', 2012, ['A1286'], aluminium, { ...unibody, size: '15', video: 'bolt' }),

  // MacBook Pro Retina
  d('pro-15r-mid-2012', 'MacBook Pro (Retina, 15″, Mitte 2012)', 2012, ['A1398'], aluminium, { ...retina, size: '15' }),
  d('pro-13r-late-2012', 'MacBook Pro (Retina, 13″, Ende 2012)', 2012, ['A1425'], aluminium, { ...retina, size: '13' }),
  d('pro-13r-early-2013', 'MacBook Pro (Retina, 13″, Anfang 2013)', 2013, ['A1425'], aluminium, { ...retina, size: '13' }),
  d('pro-15r-early-2013', 'MacBook Pro (Retina, 15″, Anfang 2013)', 2013, ['A1398'], aluminium, { ...retina, size: '15' }),
  d('pro-13r-late-2013', 'MacBook Pro (Retina, 13″, Ende 2013)', 2013, ['A1502'], aluminium, { ...retina, size: '13' }),
  d('pro-15r-late-2013', 'MacBook Pro (Retina, 15″, Ende 2013)', 2013, ['A1398'], aluminium, { ...retina, size: '15' }),
  d('pro-13r-mid-2014', 'MacBook Pro (Retina, 13″, Mitte 2014)', 2014, ['A1502'], aluminium, { ...retina, size: '13' }),
  d('pro-15r-mid-2014', 'MacBook Pro (Retina, 15″, Mitte 2014)', 2014, ['A1398'], aluminium, { ...retina, size: '15' }),
  d('pro-13r-early-2015', 'MacBook Pro (Retina, 13″, Anfang 2015)', 2015, ['A1502'], aluminium, { ...retina, size: '13', click: 'no' }),
  d('pro-15r-mid-2015', 'MacBook Pro (Retina, 15″, Mitte 2015)', 2015, ['A1398'], aluminium, { ...retina, size: '15', click: 'no' }),

  // MacBook Pro nur mit USB-C
  d('pro-13-2016-2p', 'MacBook Pro (13″, 2016, zwei Thunderbolt-3-Anschlüsse)', 2016, ['A1708'], silverGray, { ...proKeys, ctrl: 'no' }),
  d('pro-13-2016-4p', 'MacBook Pro (13″, 2016, vier Thunderbolt-3-Anschlüsse)', 2016, ['A1706'], silverGray, { ...proBar, ctrl: 'no' }),
  d('pro-15-2016', 'MacBook Pro (15″, 2016)', 2016, ['A1707'], silverGray, { ...proBar, size: '15', ctrl: 'no' }),
  d('pro-13-2017-2p', 'MacBook Pro (13″, 2017, zwei Thunderbolt-3-Anschlüsse)', 2017, ['A1708'], silverGray, { ...proKeys, ctrl: 'yes' }),
  d('pro-13-2017-4p', 'MacBook Pro (13″, 2017, vier Thunderbolt-3-Anschlüsse)', 2017, ['A1706'], silverGray, proBar),
  d('pro-15-2017', 'MacBook Pro (15″, 2017)', 2017, ['A1707'], silverGray, { ...proBar, size: '15' }),
  d('pro-13-2018-4p', 'MacBook Pro (13″, 2018, vier Thunderbolt-3-Anschlüsse)', 2018, ['A1989'], silverGray, proBar),
  d('pro-15-2018', 'MacBook Pro (15″, 2018)', 2018, ['A1990'], silverGray, { ...proBar, size: '15' }),
  d('pro-13-2019-2p', 'MacBook Pro (13″, 2019, zwei Thunderbolt-3-Anschlüsse)', 2019, ['A2159'], silverGray, { ...proBar, usbc: '2' }),
  d('pro-13-2019-4p', 'MacBook Pro (13″, 2019, vier Thunderbolt-3-Anschlüsse)', 2019, ['A1989'], silverGray, proBar),
  d('pro-15-2019', 'MacBook Pro (15″, 2019)', 2019, ['A1990'], silverGray, { ...proBar, size: '15' }),
  d('pro-16-2019', 'MacBook Pro (16″, 2019)', 2019, ['A2141'], silverGray, { ...proBar, size: '16', esc: 'key', arrows: 'half' }),
  d('pro-13-2020-2p', 'MacBook Pro (13″, 2020, zwei Thunderbolt-3-Anschlüsse)', 2020, ['A2289'], silverGray, { ...proBar, usbc: '2', esc: 'key', arrows: 'half' }),
  d('pro-13-2020-4p', 'MacBook Pro (13″, 2020, vier Thunderbolt-3-Anschlüsse)', 2020, ['A2251'], silverGray, { ...proBar, esc: 'key', arrows: 'half' }),
  d('pro-13-m1', 'MacBook Pro (13″, M1, 2020)', 2020, ['A2338'], silverGray, { ...proBar, usbc: '2', esc: 'key', arrows: 'half', globe: 'yes' }),
  d('pro-13-m2', 'MacBook Pro (13″, M2, 2022)', 2022, ['A2338'], silverGray, { ...proBar, usbc: '2', esc: 'key', arrows: 'half', globe: 'yes' }),

  // MacBook Pro mit Notch
  d('pro-14-2021', 'MacBook Pro (14″, 2021)', 2021, ['A2442'], silverGray, { ...proNotch, size: '14' }),
  d('pro-16-2021', 'MacBook Pro (16″, 2021)', 2021, ['A2485'], silverGray, { ...proNotch, size: '16' }),
  d('pro-14-2023', 'MacBook Pro (14″, 2023)', 2023, ['A2779'], silverGray, { ...proNotch, size: '14' }),
  d('pro-16-2023', 'MacBook Pro (16″, 2023)', 2023, ['A2780'], silverGray, { ...proNotch, size: '16' }),
  d('pro-14-m3', 'MacBook Pro (14″, M3, Nov. 2023)', 2023, ['A2918'], silverGray, { ...proNotch, size: '14', usbc: '2' }),
  d('pro-14-m3p', 'MacBook Pro (14″, M3 Pro oder M3 Max, Nov. 2023)', 2023, ['A2992'], silverBlack, { ...proNotch, size: '14' }),
  d('pro-16-m3p', 'MacBook Pro (16″, M3 Pro oder M3 Max, Nov. 2023)', 2023, ['A2991'], silverBlack, { ...proNotch, size: '16' }),
  d('pro-14-m4', 'MacBook Pro (14″, M4, 2024)', 2024, ['A3112'], silverBlack, { ...proNotch, size: '14' }),
  d('pro-14-m4p', 'MacBook Pro (14″, M4 Pro oder M4 Max, 2024)', 2024, ['A3401', 'A3185'], silverBlack, { ...proNotch, size: '14' }),
  d('pro-16-m4p', 'MacBook Pro (16″, M4 Pro oder M4 Max, 2024)', 2024, ['A3403', 'A3186'], silverBlack, { ...proNotch, size: '16' }),
  d('pro-14-m5', 'MacBook Pro (14″, M5)', 2025, ['A3434'], silverBlack, { ...proNotch, size: '14' }),
  d('pro-14-m5p', 'MacBook Pro (14″, M5 Pro oder M5 Max)', 2026, ['A3426', 'A3427'], silverBlack, { ...proNotch, size: '14' }),
  d('pro-16-m5p', 'MacBook Pro (16″, M5 Pro oder M5 Max)', 2026, ['A3428', 'A3429'], silverBlack, { ...proNotch, size: '16' }),
  d('pro-14-m6', 'MacBook Pro (14″, M6)', 2026, ['A3536'], silverBlack, { ...proNotch, size: '14' }),
  // A-Nummern der PROLED-Modelle sind noch nicht zuverlässig bestätigt
  d('pro-14-proled', 'MacBook Pro (14″ PROLED XDR, M5 Pro oder M5 Max)', 2026, [], silverBlack, { ...proNotch, size: '14', top: 'island' }),
  d('pro-16-proled', 'MacBook Pro (16″ PROLED XDR, M5 Pro oder M5 Max)', 2026, [], silverBlack, { ...proNotch, size: '16', top: 'island' }),
]

export const macbookCatalog: Catalog = {
  id: 'macbook',
  label: 'MacBook',
  colorHelp: 'Schau auf den Deckel, am besten bei Tageslicht.',
  numberHelp:
    'Sie steht in kleiner Schrift auf der Unterseite. Läuft der Mac noch, findest du das genaue Modell im Apple-Menü unter „Über diesen Mac“.',
  devices: macbooks,
  questions: macbookQuestions,
}
