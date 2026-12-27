import { language, type Lang } from '../i18n'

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

/** Wörter in den Adressen je Sprache. Gelesen werden immer beide. */
const WORDS = {
  de: { device: 'geraet', compare: 'vergleich', submit: 'einreichen', search: 'geraete', series: 'reihe' },
  en: { device: 'device', compare: 'compare', submit: 'suggest', search: 'devices', series: 'series' },
}

/** Adresse relativ zur Startseite der Sprache */
export function pathOf(page?: Page, lang = language()): string {
  const w = WORDS[lang]
  if (page?.kind === 'device') return `${w.device}/${page.key}/`
  if (page?.kind === 'compare') return `${w.compare}/${page.keys.length ? `?g=${page.keys.join(',')}` : ''}`
  if (page?.kind === 'submit') return `${w.submit}/${page.series ? `?${w.series}=${page.series}` : ''}`
  if (page?.kind === 'search') {
    const params = [page.query && `q=${encodeURIComponent(page.query)}`, page.series && `${w.series}=${page.series}`].filter(Boolean)
    return `${w.search}/${params.length ? `?${params.join('&')}` : ''}`
  }
  return ''
}

const PAGE = /^(.*?\/)(?:(?:geraet|device)\/([a-z0-9-]+\/[a-z0-9-]+)|(vergleich|compare)|(einreichen|suggest)|(geraete|devices))\/?(?:index\.html)?$/

export function parseLocation({ pathname, search }: { pathname: string; search: string }): Page | undefined {
  const m = pathname.match(PAGE)
  if (!m) return undefined
  const params = new URLSearchParams(search)
  const series = params.get('reihe') ?? params.get('series') ?? undefined
  if (m[2]) return { kind: 'device', key: m[2] }
  if (m[3]) return { kind: 'compare', keys: (params.get('g') ?? '').split(',').filter(Boolean).slice(0, MAX_COMPARE) }
  if (m[4]) return { kind: 'submit', series }
  return { kind: 'search', query: params.get('q') ?? '', series }
}

let staticRoot: string | undefined
/** Beim Vorabrendern gibt es keine Browseradresse. Dann legt der Aufrufer den Weg zur deutschen Startseite fest. */
export const setStaticRoot = (path: string) => { staticRoot = path }

/** Startseite im Browser, auf Englisch samt „en/“ */
const start = ({ pathname }: { pathname: string }) => pathname.match(PAGE)?.[1] ?? pathname.replace(/[^/]*$/, '')
export const languageOf = (location: { pathname: string }): Lang => (/\/en\/$/.test(start(location)) ? 'en' : 'de')

/** Ordner der deutschen Startseite, z. B. „/iDentifier/“. Undefiniert, wenn die Seite als einzelne Datei läuft. */
const root = () => {
  if (staticRoot !== undefined) return staticRoot
  if (typeof window === 'undefined' || !window.location.protocol.startsWith('http') || document.documentElement.dataset.single) return undefined
  return start(window.location).replace(/\/en\/$/, '/')
}

/** Adresse einer Datei aus public/. Läuft die Seite als einzelne Datei, gibt es dort keine. */
export const fileUrl = (path: string) => {
  const base = root()
  return base === undefined ? undefined : base + path
}

/** Adresse einer Seite, auch in der anderen Sprache */
export const urlOf = (page?: Page, lang = language()) => {
  const base = root()
  return base === undefined ? undefined : base + (lang === 'en' ? 'en/' : '') + pathOf(page, lang)
}
