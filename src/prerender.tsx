import { renderToStaticMarkup } from 'react-dom/server'
import { allDevices, keyOf } from './data/find'
import './data/specs/all'
import { setLanguage, type Lang } from './i18n'
import { english } from './i18n/en'
import { App } from './ui/App'
import { pageMeta } from './ui/Pages'
import { pathOf, setStaticRoot, type Page } from './ui/route'

/** Alle Seiten mit eigener Adresse, fertig als HTML. Benutzt von scripts/prerender.mjs. */
export function renderPages() {
  const pages: Page[] = [
    ...allDevices.map((d): Page => ({ kind: 'device', key: keyOf(d) })),
    { kind: 'compare', keys: [] },
    { kind: 'search', query: '' },
    { kind: 'submit' },
  ]
  const render = (lang: Lang) => {
    setLanguage(lang, lang === 'en' ? english : {})
    const folder = lang === 'en' ? 'en/' : ''
    return [undefined, ...pages].map((page) => {
      const path = folder + pathOf(page)
      const root = '../'.repeat(path.split('/').length - 1)
      setStaticRoot(root)
      const paths = { de: pathOf(page, 'de'), en: `en/${pathOf(page, 'en')}` }
      return { lang, path, paths, root, ...pageMeta(page), html: renderToStaticMarkup(<App initialPage={page ?? 'start'} />) }
    })
  }
  return [...render('de'), ...render('en')]
}
