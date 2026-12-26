import { airpodsCatalog } from './airpods'
import { ipadCatalog } from './ipad'
import { iphoneCatalog } from './iphone'
import { macbookCatalog } from './macbook'
import type { Catalog, Device } from './types'
import { watchCatalog } from './watch'

export const catalogs: Catalog[] = [iphoneCatalog, ipadCatalog, macbookCatalog, watchCatalog, airpodsCatalog]
export const catalogOf = (device: Device): Catalog => catalogs.find((c) => c.devices.includes(device))!
