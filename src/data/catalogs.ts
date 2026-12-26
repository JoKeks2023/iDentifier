import { airpodsCatalog } from './airpods'
import { appleTvCatalog } from './appletv'
import { desktopCatalog } from './desktop'
import { displayCatalog } from './display'
import { extrasCatalog } from './extras'
import { homepodCatalog } from './homepod'
import { ipadCatalog } from './ipad'
import { iphoneCatalog } from './iphone'
import { ipodCatalog } from './ipod'
import { macbookCatalog } from './macbook'
import { pixelCatalog } from './pixel'
import { retroCatalog } from './retro'
import type { Brand, Catalog, Device } from './types'
import { watchCatalog } from './watch'

export const brands: Brand[] = [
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
  { id: 'google', label: 'Google Pixel', hint: 'Handys mit einem „G“ auf der Rückseite', plural: 'Google-Pixel-Handys', numberExample: 'GUR25', catalogs: [pixelCatalog] },
]
export const catalogs: Catalog[] = brands.flatMap((b) => b.catalogs)
export const catalogOf = (device: Device): Catalog => catalogs.find((c) => c.devices.includes(device))!
export const brandOf = (catalog: Catalog): Brand => brands.find((b) => b.catalogs.includes(catalog))!
