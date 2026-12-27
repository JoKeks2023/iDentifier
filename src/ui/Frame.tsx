import { useState, type MouseEvent, type ReactNode } from 'react'
import { brands } from '../data/catalogs'
import { allDevices, keyOf } from '../data/find'
import type { Device } from '../data/types'
import { colorDistance } from '../engine/color'
import { language, t, type Lang } from '../i18n'
import { EXAMPLES, PageLink, SearchBox, Thumb, type Navigate } from './Pages'
import { urlOf, type Page } from './route'

const START_COLOR = '#ffd84d'
const isDark = (hex: string) => colorDistance(hex, '#000000') < colorDistance(hex, '#ffffff')

const REPO = 'https://github.com/JoKeks2023/iDentifier'
const SEARCH: Page = { kind: 'search', query: '' }
const SUBMIT: Page = { kind: 'submit' }
const COMPARE: Page = { kind: 'compare', keys: [] }

const Logo = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true">
    <rect width="32" height="32" rx="7" fill="#ffd84d" />
    <rect x="10" y="5" width="12" height="22" rx="3" fill="#17181b" />
    <rect x="13.5" y="7.5" width="5" height="1.8" rx=".9" fill="#ffd84d" />
  </svg>
)

/** Bühne in einer Farbe, vor der sich das Gerät in seiner eigenen Farbe noch abhebt. */
export function Stage({ hex, children }: { hex?: string; children: ReactNode }) {
  const background = hex ? `color-mix(in oklab, ${hex} 55%, ${isDark(hex) ? '#ffffff' : '#7d8494'})` : START_COLOR
  return (
    <div className="stage" style={{ background }}>
      <div className="drawing">{children}</div>
    </div>
  )
}

/** Dieselbe Seite in der anderen Sprache. Ein normaler Link: Die Sprache steht beim Laden fest. */
function LanguageLink({ page, onLanguage }: { page?: Page; onLanguage: (lang: Lang) => void }) {
  const [lang, name] = language() === 'en' ? (['de', 'Deutsch'] as const) : (['en', 'English'] as const)
  const href = urlOf(page, lang)
  if (href === undefined) return null
  const onClick = (e: MouseEvent) => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey) onLanguage(lang) }
  return <a className="language" href={href} lang={lang} hrefLang={lang} aria-label={name} title={name} onClick={onClick}>{lang.toUpperCase()}</a>
}

const HINT = 'identifier-english'
const wantsHint = () => {
  if (typeof window === 'undefined' || language() !== 'de' || /^de\b/i.test(navigator.language)) return false
  try { return !localStorage.getItem(HINT) } catch { return true }
}
/** Schmaler Hinweis über der deutschen Seite, wenn der Browser auf eine andere Sprache eingestellt ist */
export function LanguageHint({ page }: { page?: Page }) {
  const [open, setOpen] = useState(wantsHint)
  const href = urlOf(page, 'en')
  if (!open || href === undefined) return null
  const close = () => {
    setOpen(false)
    try { localStorage.setItem(HINT, 'no') } catch { /* Dann kommt der Hinweis beim nächsten Besuch wieder */ }
  }
  return (
    <aside className="hint" lang="en" aria-label="Language">
      <p>This page is also available <a href={href} hrefLang="en">in English</a></p>
      <button type="button" aria-label="Close" onClick={close}>×</button>
    </aside>
  )
}

/** Kopfzeile auf jeder Seite */
export function SiteHeader({ page, home, go, onLanguage }: { page?: Page; home: boolean; go: Navigate; onLanguage: (lang: Lang) => void }) {
  const skip = (e: MouseEvent) => {
    e.preventDefault()
    document.querySelector<HTMLElement>('main h1')?.focus()
  }
  return (
    <header className="site-head">
      <a className="skip" href="#root" onClick={skip}>{t('Zum Inhalt')}</a>
      <div>
        <PageLink go={go} className="logo"><Logo />iDentifier</PageLink>
        <nav aria-label={t('Hauptmenü')}>
          <PageLink go={go} current={!page && (home ? 'page' : 'true')}>{t('Quiz')}</PageLink>
          <PageLink go={go} page={SEARCH} current={page?.kind === 'search' ? 'page' : page?.kind === 'device' && 'true'}>{t('Geräte')}</PageLink>
          <PageLink go={go} page={COMPARE} current={page?.kind === 'compare' && 'page'}>{t('Vergleich')}</PageLink>
        </nav>
        {!home && page?.kind !== 'search' && (
          <SearchBox label={t('Gerät suchen')} placeholder={t('Gerät suchen')} onPick={(d) => go({ kind: 'device', key: keyOf(d) })} onSubmit={(query) => go({ kind: 'search', query })} />
        )}
        <LanguageLink page={page} onLanguage={onLanguage} />
      </div>
    </header>
  )
}

/** Fußzeile auf jeder Seite */
export function SiteFooter({ go }: { go: Navigate }) {
  return (
    <footer className="site-foot">
      <div>
        <p><b>iDentifier</b>{t('Kennt {n} Geräte. Unabhängiges Projekt, nicht mit den Herstellern verbunden.', { n: allDevices.length })}</p>
        <ul aria-label={t('Seiten')}>
          <li><PageLink go={go}>{t('Quiz starten')}</PageLink></li>
          <li><PageLink go={go} page={SEARCH}>{t('Alle Geräte')}</PageLink></li>
          <li><PageLink go={go} page={COMPARE}>{t('Geräte vergleichen')}</PageLink></li>
        </ul>
        <ul aria-label={t('Projekt')}>
          <li><PageLink go={go} page={SUBMIT}>{t('Gerät vorschlagen')}</PageLink></li>
          <li><a href={`${REPO}/tree/main/public/data`}>{t('Offene Daten')}</a></li>
          <li><a href={REPO}>{t('Code auf GitHub')}</a></li>
          <li><a href={`${REPO}/issues/new/choose`}>{t('Fehler melden')}</a></li>
        </ul>
      </div>
    </footer>
  )
}

/** Die kräftigste Farbe eines Geräts, damit die Übersicht nicht nur schwarz und weiß ist */
const vividness = (hex: string) => {
  const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  return Math.max(...rgb) - Math.min(...rgb)
}
const vivid = (device: Device) => device.colors.map((c) => c.hex).reduce((a, b) => (vividness(b) > vividness(a) ? b : a))

/** Unterer Teil der Startseite: alle Reihen zum Stöbern und fertige Vergleiche */
export function Browse({ go }: { go: Navigate }) {
  return (
    <div className="browse">
      <section>
        <h2>{t('Nach Reihe stöbern')}</h2>
        {brands.map((b) => (
          <div key={b.id} className="series">
            <h3>{t(b.label)}</h3>
            <ul>
              {b.catalogs.map((c) => {
                const year = Math.max(...c.devices.map((d) => d.year))
                const shown = c.devices.filter((d) => d.year >= year - 1).reduce((a, d) => (vividness(vivid(d)) > vividness(vivid(a)) ? d : a))
                return (
                  <li key={c.id}>
                    <PageLink go={go} page={{ kind: 'search', query: '', series: c.id }}>
                      <Thumb device={shown} hex={vivid(shown)} />
                      <span><b>{t(c.label)}</b><small>{t('{n} Modelle', { n: c.devices.length })}</small></span>
                    </PageLink>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </section>
      <section>
        <h2>{t('Direkt vergleichen')}</h2>
        <ul className="pairs">
          {EXAMPLES.map((devices) => (
            <li key={keyOf(devices[0])}>
              <PageLink go={go} page={{ kind: 'compare', keys: devices.map(keyOf) }}>
                <span>{devices.map((d) => <Thumb key={d.id} device={d} hex={vivid(d)} />)}</span>
                <b>{devices.map((d) => t(d.name)).join(` ${t('gegen')} `)}</b>
              </PageLink>
            </li>
          ))}
        </ul>
      </section>
      <section className="missing">
        <h2>{t('Fehlt ein Gerät?')}</h2>
        <p>{t('Schlag es vor. Du beantwortest die Fragen für das Gerät einmal, danach finden es alle.')}</p>
        <PageLink go={go} page={SUBMIT} className="button primary">{t('Gerät vorschlagen')}</PageLink>
      </section>
    </div>
  )
}
