import entries from './community.json'
import type { Specs } from './specs'
import type { Device } from './types'

/** Ein Gerät aus der Community. Wird über das Formular vorgeschlagen und erst nach Freigabe aufgenommen. */
export interface CommunityEntry {
  series: string
  /** Nummer des Vorschlags auf GitHub */
  issue: number
  source: string
  device: Device
  specs: Specs
}

export const community = entries as CommunityEntry[]
const byDevice = new Map(community.map((e) => [e.device, e]))
export const communityOf = (device: Device) => byDevice.get(device)
