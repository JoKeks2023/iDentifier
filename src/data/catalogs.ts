import { airpodsCatalog } from './airpods'
import { appleTvCatalog } from './appletv'
import { desktopCatalog } from './desktop'
import { homepodCatalog } from './homepod'
import { ipadCatalog } from './ipad'
import { iphoneCatalog } from './iphone'
import { ipodCatalog } from './ipod'
import { macbookCatalog } from './macbook'
import type { Catalog, Device } from './types'
import { watchCatalog } from './watch'

export const catalogs: Catalog[] = [iphoneCatalog, ipadCatalog, macbookCatalog, desktopCatalog, watchCatalog, airpodsCatalog, ipodCatalog, appleTvCatalog, homepodCatalog]
export const catalogOf = (device: Device): Catalog => catalogs.find((c) => c.devices.includes(device))!
