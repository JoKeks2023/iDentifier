// Schreibt nach dem Build für jedes Gerät eine fertige Seite, damit Direktlinks auch auf GitHub Pages funktionieren
// und Suchmaschinen und Linkvorschauen Titel und Daten sehen. Danach übernimmt die App im Browser.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const SITE = 'https://jokeks2023.github.io/iDentifier/'
const dist = new URL('../dist/', import.meta.url)
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const vite = await createServer({ server: { middlewareMode: true, ws: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } })
const { renderPages } = await vite.ssrLoadModule('/src/prerender.tsx')
const pages = renderPages()
await vite.close()

const template = await readFile(new URL('index.html', dist), 'utf8')
const replace = (html, from, to) => {
  if (!html.match(from)) throw new Error(`Nicht in index.html gefunden: ${from}`)
  return html.replace(from, () => to)
}

/** Verweise auf dieselbe Seite in der anderen Sprache, für Suchmaschinen */
const alternates = (paths) => Object.entries({ ...paths, 'x-default': paths.en }).map(([lang, path]) => `\n    <link rel="alternate" hreflang="${lang}" href="${SITE}${path}" />`).join('')

for (const { lang, path, paths, root, title, description, html } of pages) {
  const url = SITE + path
  let page = template.replaceAll('="./', `="${root}`)
  page = replace(page, '<html lang="de">', `<html lang="${lang}">`)
  page = replace(page, /<title>.*?<\/title>/, `<title>${escape(title)}</title>\n    <link rel="canonical" href="${url}" />${alternates(paths)}`)
  page = replace(page, /(?<=<meta name="description" content=")[^"]*/, escape(description))
  page = replace(page, /(?<=<meta property="og:title" content=")[^"]*/, escape(title))
  page = replace(page, /(?<=<meta property="og:description" content=")[^"]*/, escape(description))
  page = replace(page, /(?<=<meta property="og:url" content=")[^"]*/, url)
  if (lang === 'en') page = replace(page, `${SITE}og.png`, `${SITE}og-en.png`)
  page = replace(page, '<div id="root"></div>', `<div id="root">${html}</div>`)
  await mkdir(new URL(path, dist), { recursive: true })
  await writeFile(new URL(`${path}index.html`, dist), page)
}

const urls = pages.map(({ path }) => path).map((p) => `  <url><loc>${SITE}${p}</loc></url>`)
await writeFile(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
await writeFile(new URL('404.html', dist), `<!DOCTYPE html>
<html lang="de"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><title>Seite nicht gefunden – iDentifier</title>
<style>:root{color-scheme:light dark}body{font:18px/1.5 system-ui,sans-serif;max-width:32em;margin:20vh auto;padding:0 20px}a{color:inherit}</style></head>
<body><h1>Diese Seite gibt es nicht</h1><p><a href="${SITE}geraete/">Alle Geräte ansehen</a> oder <a href="${SITE}">ein Gerät erkennen</a></p><p lang="en">This page does not exist. <a href="${SITE}en/devices/">See all devices</a> or <a href="${SITE}en/">identify a device</a></p></body></html>
`)
console.log(`${pages.length} Seiten vorgerendert`)
