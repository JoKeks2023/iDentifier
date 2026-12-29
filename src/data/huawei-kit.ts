import type { ColorFamily, Device, DeviceColor } from './types'

export const c = (name: string, hex: string, ...families: ColorFamily[]): DeviceColor => ({ name, hex, families })
const having = (traits: Record<string, string>, x: DeviceColor): DeviceColor => ({ ...x, traits: { ...x.traits, ...traits } })
/** Eine Farbe geht in die andere über. Der Farbwert steht für die Mitte, die Familien für alle Töne. */
export const flow = (x: DeviceColor) => having({ flow: 'yes' }, x)
export const solid = (x: DeviceColor) => having({ flow: 'no' }, x)
/** Rückseite, wenn sie sich bei diesem Modell nach der Farbe richtet */
export const finish = (value: 'glossy' | 'matte' | 'leather', x: DeviceColor) => having({ finish: value }, x)

/** Die Stufe zur Höhe in Millimetern. Knapp an der Grenze gelten beide Stufen. */
const STEPS: [string, number][] = [['xxs', 148], ['xs', 155], ['s', 160], ['m', 163], ['l', 166], ['xl', Infinity]]
const step = (mm: number) => STEPS.find(([, max]) => mm < max)![0]
const sizeOf = (mm: number) => {
  const near = [...new Set([step(mm - 0.3), step(mm + 0.3)])]
  return near.length > 1 ? near : near[0]
}
/** Ein Handy; ist die Höhe nicht belegt, bleibt sie weg */
export const phone = (id: string, title: string, year: number, modelNumbers: string[], height: number | null, colors: DeviceColor[], traits: Device['traits'], tip?: string): Device => ({
  id, name: `Huawei ${title}`, year, modelNumbers, colors, traits: height ? { ...traits, size: sizeOf(height) } : traits, ...(tip ? { tip } : {}),
})

/** Eine Kopfhörerbuchse gibt es, die Stelle ist nicht belegt */
export const JACK = ['top', 'bottom']
