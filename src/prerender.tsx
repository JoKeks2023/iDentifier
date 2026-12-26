import { renderToStaticMarkup } from 'react-dom/server'
import { allDevices, keyOf } from './data/find'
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
  return pages.map((page) => {
    const path = pathOf(page)
    const root = '../'.repeat(path.split('/').length - 1)
    setStaticRoot(root)
    return { path, root, ...pageMeta(page), html: renderToStaticMarkup(<App initialPage={page} />) }
  })
}
