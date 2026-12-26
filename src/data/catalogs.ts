import { ipadCatalog } from './ipad'
import { iphoneCatalog } from './iphone'
import { macbookCatalog } from './macbook'
import type { Catalog, Device } from './types'

export const catalogs: Catalog[] = [iphoneCatalog, ipadCatalog, macbookCatalog]
export const catalogOf = (device: Device): Catalog => catalogs.find((c) => c.devices.includes(device))!
