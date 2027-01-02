import { chromecastCatalog } from './chromecast'
import { community } from './community'
import { airpodsCatalog } from './airpods'
import { appleTvCatalog } from './appletv'
import { desktopCatalog } from './desktop'
import { displayCatalog } from './display'
import { echoCatalog } from './echo'
import { extrasCatalog } from './extras'
import { fireTvCatalog } from './firetv'
import { fireTabletCatalog } from './firetablet'
import { galaxyCatalog } from './galaxy'
import { galaxyBudsCatalog } from './galaxybuds'
import { galaxyTabCatalog } from './galaxytab'
import { galaxyWatchCatalog } from './galaxywatch'
import { xiaomiCatalog } from './xiaomi'
import { homepodCatalog } from './homepod'
import { ipadCatalog } from './ipad'
import { iphoneCatalog } from './iphone'
import { nestCatalog } from './nest'
import { nintendoHandheldCatalog, nintendoHomeCatalog } from './nintendo'
import { ipodCatalog } from './ipod'
import { boseSpeakerCatalog } from './bosespeaker'
import { jblSpeakerCatalog } from './jblspeaker'
import { beatsCatalog } from './beats'
import { boseAudioCatalog } from './boseaudio'
import { huaweiCatalog } from './huawei'
import { huaweiWearCatalog } from './huaweiwear'
import { kindleCatalog } from './kindle'
import { macbookCatalog } from './macbook'
import { nintendoControllerCatalog } from './nintendo-controller'
import { pixelCatalog } from './pixel'
import { pixelbookCatalog } from './pixelbook'
import { pixelBudsCatalog } from './pixelbuds'
import { pixelWatchCatalog } from './pixelwatch'
import { playstationHandheldCatalog, playstationHomeCatalog } from './playstation'
import { playstationControllerCatalog } from './playstation-controller'
import { retroCatalog } from './retro'
import { sonyAudioCatalog } from './sonyaudio'
import { surfaceCatalog } from './surface'
import type { Brand, Catalog, Device } from './types'
import { watchCatalog } from './watch'
import { xboxCatalog } from './xbox'
import { xboxControllerCatalog } from './xbox-controller'

const builtIn: Brand[] = [
  {
    id: 'apple',
    label: 'Apple',
    hint: 'iPhone, iPad, Mac, Watch, AirPods und mehr',
    plural: 'Apple-Geräte',
    numberExample: 'A2882',
    catalogs: [
      iphoneCatalog, ipadCatalog, macbookCatalog, desktopCatalog, watchCatalog, airpodsCatalog,
      ipodCatalog, retroCatalog, appleTvCatalog, homepodCatalog, displayCatalog, extrasCatalog,
    ],
  },
  { id: 'google', label: 'Google', hint: 'Pixel, Nest, Google Home und Chromecast', plural: 'Google-Geräte', numberExample: 'GUR25', catalogs: [pixelCatalog, pixelWatchCatalog, pixelBudsCatalog, pixelbookCatalog, nestCatalog, chromecastCatalog] },
  { id: 'samsung', label: 'Samsung Galaxy', hint: 'Handy, Watch, Buds und Tablet', plural: 'Samsung-Geräte', numberExample: 'SM-S928B', catalogs: [galaxyCatalog, galaxyWatchCatalog, galaxyBudsCatalog, galaxyTabCatalog] },
  { id: 'amazon', label: 'Amazon', hint: 'Kindle, Fire, Echo und Fire TV', plural: 'Amazon-Geräte', numberExample: 'DP75SDI', catalogs: [kindleCatalog, fireTabletCatalog, echoCatalog, fireTvCatalog] },
  { id: 'xiaomi', label: 'Xiaomi', hint: 'Xiaomi, Redmi und Poco', plural: 'Xiaomi-Handys', numberExample: '2201123G', catalogs: [xiaomiCatalog] },
  { id: 'huawei', label: 'Huawei', hint: 'P, Pura, Mate, nova, Watch und FreeBuds', plural: 'Huawei-Geräte', numberExample: 'VOG-L29', catalogs: [huaweiCatalog, huaweiWearCatalog] },
  { id: 'sony', label: 'Sony', hint: 'Kopfhörer mit Bügel und Ohrhörer', plural: 'Sony-Kopfhörer', numberExample: 'WH-1000XM4', catalogs: [sonyAudioCatalog] },
  { id: 'beats', label: 'Beats', hint: 'Studio, Solo, Powerbeats, Buds und Pill', plural: 'Beats-Geräte', numberExample: 'A1914', catalogs: [beatsCatalog] },
  { id: 'bose', label: 'Bose', hint: 'Kopfhörer, Ohrhörer, Lautsprecher und Soundbars', plural: 'Bose-Geräte', numberExample: '', catalogs: [boseAudioCatalog, boseSpeakerCatalog] },
  { id: 'jbl', label: 'JBL', hint: 'Flip, Charge, Xtreme, Clip, Go, Pulse und Boombox', plural: 'JBL-Lautsprecher', numberExample: '', catalogs: [jblSpeakerCatalog] },
  { id: 'nintendo', label: 'Nintendo', hint: 'Game Boy bis Switch 2 und Controller', plural: 'Nintendo-Geräte', numberExample: 'HAC-001', catalogs: [nintendoHandheldCatalog, nintendoHomeCatalog, nintendoControllerCatalog] },
  { id: 'playstation', label: 'PlayStation', hint: 'PS1 bis PS5, PSP, Vita und Controller', plural: 'PlayStation-Geräte', numberExample: 'CUH-2016A', catalogs: [playstationHomeCatalog, playstationHandheldCatalog, playstationControllerCatalog] },
  { id: 'xbox', label: 'Xbox', hint: 'Konsolen und Controller', plural: 'Xbox-Geräte', numberExample: '1681', catalogs: [xboxCatalog, xboxControllerCatalog] },
  { id: 'microsoft', label: 'Microsoft Surface', hint: 'Pro, Go, Laptop, Book, Studio und Duo', plural: 'Surface-Geräte', numberExample: '1796', catalogs: [surfaceCatalog] },
]
/** Dazu kommen die freigegebenen Geräte aus der Community. */
const withCommunity = (c: Catalog): Catalog => {
  const added = community.filter((e) => e.series === c.id).map((e) => e.device)
  return added.length ? { ...c, devices: [...c.devices, ...added] } : c
}
export const brands = builtIn.map((b): Brand => ({ ...b, catalogs: b.catalogs.map(withCommunity) }))
export const catalogs: Catalog[] = brands.flatMap((b) => b.catalogs)
export const catalogOf = (device: Device): Catalog => catalogs.find((c) => c.devices.includes(device))!
export const brandOf = (catalog: Catalog): Brand => brands.find((b) => b.catalogs.includes(catalog))!
