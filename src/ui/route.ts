/** Eigene Adressen für Geräteseiten, Suche und Vergleich, zum Teilen und Verlinken */
export type Page =
  | { kind: 'device'; key: string; color?: number }
  | { kind: 'compare'; keys: string[] }
  | { kind: 'submit'; series?: string }
  | {
      kind: 'search'
      query: string
      /** Nur eine Marke oder Reihe */
      series?: string
    }

export const MAX_COMPARE = 4

/** Adresse relativ zur Startseite */
export function pathOf(page?: Page): string {
  if (page?.kind === 'device') return `geraet/${page.key}/`
  if (page?.kind === 'compare') return `vergleich/${page.keys.length ? `?g=${page.keys.join(',')}` : ''}`
  if (page?.kind === 'submit') return `einreichen/${page.series ? `?reihe=${page.series}` : ''}`
  if (page?.kind === 'search') {
    const params = [page.query && `q=${encodeURIComponent(page.query)}`, page.series && `reihe=${page.series}`].filter(Boolean)
    return `geraete/${params.length ? `?${params.join('&')}` : ''}`
  }
  return ''
}

const PAGE = /^(.*?\/)(?:geraet\/([a-z0-9-]+\/[a-z0-9-]+)|(vergleich)|(einreichen)|(geraete))\/?(?:index\.html)?$/

export function parseLocation({ pathname, search }: { pathname: string; search: string }): Page | undefined {
  const m = pathname.match(PAGE)
  if (!m) return undefined
  const params = new URLSearchParams(search)
  if (m[2]) return { kind: 'device', key: m[2] }
  if (m[3]) return { kind: 'compare', keys: (params.get('g') ?? '').split(',').filter(Boolean).slice(0, MAX_COMPARE) }
  if (m[4]) return { kind: 'submit', series: params.get('reihe') ?? undefined }
  return { kind: 'search', query: params.get('q') ?? '', series: params.get('reihe') ?? undefined }
}

let staticRoot: string | undefined
/** Beim Vorabrendern gibt es keine Browseradresse. Dann legt der Aufrufer den Weg zur Startseite fest. */
export const setStaticRoot = (path: string) => { staticRoot = path }

/** Ordner der Startseite, z. B. „/iDentifier/“. Undefiniert, wenn die Seite als einzelne Datei läuft. */
const root = () => {
  if (staticRoot !== undefined) return staticRoot
  if (typeof window === 'undefined' || !window.location.protocol.startsWith('http') || document.documentElement.dataset.single) return undefined
  const { pathname } = window.location
  return pathname.match(PAGE)?.[1] ?? pathname.replace(/[^/]*$/, '')
}

export const urlOf = (page?: Page) => {
  const base = root()
  return base === undefined ? undefined : base + pathOf(page)
}
