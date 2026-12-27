import '@fontsource-variable/hanken-grotesk'
import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { loadSpecs } from './data/specs'
import { setLanguage } from './i18n'
import { App } from './ui/App'
import { languageOf, parseLocation } from './ui/route'
import './ui/style.css'

const lang = languageOf(window.location)
document.documentElement.lang = lang
// Das englische Wörterbuch lädt nur, wer es braucht.
const words = lang === 'en' ? import('./i18n/en').then((m) => setLanguage('en', m.english)) : undefined
// Auf Geräteseiten bleibt die fertige Seite stehen, bis auch die technischen Daten da sind. Fehlen sie, sagt die Seite das.
const page = parseLocation(window.location)
const specs = page?.kind === 'device' || page?.kind === 'compare' ? loadSpecs().catch(() => {}) : undefined
await Promise.all([words, specs])

declare global {
  interface Window { appReady?: boolean; earlyTap?: string }
}
const root = createRoot(document.getElementById('root')!)
flushSync(() => root.render(<StrictMode><App /></StrictMode>))
window.appReady = true
if (window.earlyTap) [...document.querySelectorAll('button')].find((b) => b.textContent === window.earlyTap)?.click()
