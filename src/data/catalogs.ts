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
import { retroCatalog } from './retro'
import type { Catalog, Device } from './types'
import { watchCatalog } from './watch'

export const catalogs: Catalog[] = [
  iphoneCatalog, ipadCatalog, macbookCatalog, desktopCatalog, watchCatalog, airpodsCatalog,
  ipodCatalog, retroCatalog, appleTvCatalog, homepodCatalog, displayCatalog, extrasCatalog,
]
export const catalogOf = (device: Device): Catalog => catalogs.find((c) => c.devices.includes(device))!
