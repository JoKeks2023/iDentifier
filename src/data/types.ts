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
  /** Merkmale, die nur bei dieser Farbe gelten, z. B. ein weißer Displayrand */
  traits?: Record<string, string>
  /** Teure Ausführung, die man deutlich seltener antrifft, z. B. Edelstahl oder Keramik */
  rare?: boolean
}

/** Der Wert eines Merkmals für ein Gerät in einer bestimmten Farbe */
export const traitOf = (device: Device, id: string, color?: DeviceColor) => color?.traits?.[id] ?? device.traits[id]

export interface Device {
  id: string
  name: string
  year: number
  /** Modellnummern, wie sie auf dem Gerät oder in den Einstellungen stehen, z. B. „A2882“ oder „GUR25“ */
  modelNumbers: string[]
  /** Modell-Identifizierung aus den Systeminformationen, z. B. „Mac16,12“ */
  identifiers?: string[]
  /** Die ersten fünf Zeichen der Teilenummer, z. B. „MC654“ */
  partNumbers?: string[]
  /** Modellnummern des Ladecase; ein Case kann zu mehreren Geräten passen */
  caseNumbers?: string[]
  colors: DeviceColor[]
  /**
   * Merkmal-ID -> zutreffender Wert. Mehrere Werte, wenn es Varianten gibt.
   * Fehlt ein Merkmal, ist es nicht gesichert und zählt weder dafür noch dagegen.
   */
  traits: Record<string, string | string[]>
  /** Eigener Artikel, falls er vom Rest der Reihe abweicht („eine Magic Mouse“) */
  article?: string
  /** Woran man das Gerät von sehr ähnlichen Modellen unterscheidet */
  tip?: string
}

export interface TraitQuestion {
  /** Entspricht der Merkmal-ID in Device.traits */
  id: string
  text: string
  /** Stichwort für die Antwortliste, wenn die Antwort allein nicht verständlich ist („Touch Bar: Ja“) */
  topic?: string
  /** Stichwort auf der Geräteseite und im Vergleich; ohne Angabe gilt topic */
  label?: string
  help?: string
  /** 0–1: wie leicht und zuverlässig sich die Frage beantworten lässt */
  ease: number
  /** Wie oft man sich dabei vertut; ohne Angabe gilt der Standardwert der Fragelogik */
  error?: number
  /** Die Antworten stehen der Größe nach. Dann ist die Antwort daneben eher ein Versehen als eine weit entfernte. */
  ordered?: boolean
  options: { value: string; label: string; hint?: string }[]
}

/** Eine Produktreihe (iPhone, MacBook …) */
export interface Catalog {
  id: string
  label: string
  /** Kurzer Zusatz auf der Startseite, wenn der Name allein nicht reicht */
  hint?: string
  /** Mehrzahl, falls nicht einfach ein „s“ angehängt wird */
  plural?: string
  /** „ein“, falls nicht anders angegeben */
  article?: string
  /** „Das sind …“ statt „Das ist ein …“ */
  isPlural?: boolean
  colorHelp: string
  /** Wo man die Nummer findet, mit der sich das Gerät sicher bestimmen lässt */
  numberHelp: string
  devices: Device[]
  questions: TraitQuestion[]
}

/** Eine Marke mit ihren Produktreihen. Gibt es nur eine, beginnen die Fragen sofort. */
export interface Brand {
  id: string
  label: string
  hint: string
  /** „439 Apple-Geräte“ */
  plural: string
  /** Beispiel für das Suchfeld */
  numberExample: string
  catalogs: Catalog[]
}
