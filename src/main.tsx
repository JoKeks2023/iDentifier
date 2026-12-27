import '@fontsource-variable/hanken-grotesk'
import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { setLanguage } from './i18n'
import { App } from './ui/App'
import { languageOf } from './ui/route'
import './ui/style.css'

const lang = languageOf(window.location)
document.documentElement.lang = lang
// Das englische Wörterbuch lädt nur, wer es braucht.
if (lang === 'en') setLanguage('en', (await import('./i18n/en')).english)

declare global {
  interface Window { appReady?: boolean; earlyTap?: string }
}
const root = createRoot(document.getElementById('root')!)
flushSync(() => root.render(<StrictMode><App /></StrictMode>))
window.appReady = true
if (window.earlyTap) [...document.querySelectorAll('button')].find((b) => b.textContent === window.earlyTap)?.click()
