/** Grundfarben, wie man sie im Alltag nennen würde. */
export type ColorFamily =
  | 'black' | 'gray' | 'silver' | 'white' | 'gold' | 'yellow' | 'orange'
  | 'red' | 'pink' | 'purple' | 'blue' | 'green'

export interface DeviceColor {
  /** Offizieller Farbname */
  name: string
  /** Ungefährer Farbton der Rückseite, nur zur Orientierung */
  hex: string
  /** Wie die Farbe wahrgenommen wird; die naheliegendste zuerst */
  families: ColorFamily[]
}

export interface Device {
  id: string
  name: string
  year: number
  /** Modellnummern, wie sie auf dem Gerät oder in den Einstellungen stehen */
  modelNumbers: string[]
  colors: DeviceColor[]
  /**
   * Merkmal-ID -> zutreffender Wert. Mehrere Werte, wenn es Varianten gibt.
   * Fehlt ein Merkmal, ist es nicht gesichert und zählt weder dafür noch dagegen.
   */
  traits: Record<string, string | string[]>
  /** Woran man das Gerät von sehr ähnlichen Modellen unterscheidet */
  tip?: string
}

export interface TraitQuestion {
  /** Entspricht der Merkmal-ID in Device.traits */
  id: string
  text: string
  help?: string
  /** 0–1: wie leicht und zuverlässig sich die Frage beantworten lässt */
  ease: number
  options: { value: string; label: string; hint?: string }[]
}

/** Eine Produktreihe (iPhone, später MacBook …). Neue Reihen brauchen nur Daten. */
export interface Catalog {
  id: string
  label: string
  colorHelp: string
  devices: Device[]
  questions: TraitQuestion[]
}
