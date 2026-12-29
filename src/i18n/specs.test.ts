import { beforeAll, expect, it } from 'vitest'
import { unbroken } from '../data/specs'
import { setLanguage } from '.'
import { english } from './en'
import { specText } from './specs'

beforeAll(() => setLanguage('en', english))

// Ohne Vorschläge aus der Community: Ein deutsches Wort darin soll die Freigabe nicht aufhalten.
const files = import.meta.glob<Record<string, Record<string, string>>>('../data/specs/*.json', { eager: true, import: 'default' })
const values = [...new Set(Object.values(files).flatMap((f) => Object.values(f)).flatMap((s) => Object.entries(s).filter(([k]) => k !== 'source').map(([, v]) => v)))]

/** Namen und Fachwörter, die auf Englisch genauso heißen. Fehlt hier oder in en/specs.json ein Wort, meldet der Test es. */
const SAME = new Set(`Intel Core Duo Solo Xeon Celeron Pentium Extreme Quad-Core Dual-Core PowerPC Bionic Pro Max Ultra Mini Plus Turbo Fusion Engine
  Apple Mac Retina Liquid Super Always-On Micro-OLED Mini-LED IPS-LCD Dynamic Infinity Flex True Tone ProMotion Digital Crown
  AMD ATI Nvidia Radeon GeForce Rage Mobility Quadro Vega Iris Graphics FirePro Maxwell Ampere Xenos Flipper Hollywood Broadway Gekko Espresso Latte Xenon Tegra
  Emotion Synthesizer Reality Cell Broadband Jaguar Zen Ryzen Expansion Pak Mali Adreno Kryo Mongoose Exynos Snapdragon Tensor Qualcomm MediaTek Dimensity Helio Samsung Sharp Google Titan
  Broadcom Unisoc Octa Hexa Elite Gorilla Glass Kirin
  Cortex Android Wear ChromeOS Linux Windows Home One Tizen TouchWiz Experience Galaxy Go
  Face Touch Optic Lightning MagSafe Thunderbolt FireWire AirPort DisplayPort Ethernet Modem Bluetooth Thread Pixelsnap Wi-Fi Micro-DVI Micro-USB
  Memory Stick Card Micro Disc Discs Blu-ray GameCube Game Boy Switch Joy-Con Wii Virtual Vita PlayStation Xbox Nintendo Famicom Color Pocket Series Ricoh Flash
  iSight iPad iOS PowerVR eDRAM Mini-DVI Mini-VGA Gen
  Unisoc Tiger Gorilla Elite
  Ink Kaleido Freescale Marvell XScale i SoloLite Texas Instruments Mini-USB Micro-HDMI
  mAh mm cm m kg g ppi x p`.split(/\s+/))
const translated = new Set(Object.entries(english).filter(([k]) => k.startsWith('spec|')).flatMap(([, v]) => v.match(/\p{L}[\p{L}-]*/gu) ?? []).map((w) => w.toLowerCase()))
const FROM_RULES = new Set('to up from each at fps st nd rd th generation inch hour minute core january february march april may june july august september october november december'.split(' '))

it('überträgt alle Werte ohne deutsche Wörter', () => {
  const left = values.flatMap((value) => {
    const words = specText(value).match(/(?<![\p{L}\d-])\p{L}[\p{L}\d-]*/gu) ?? []
    const unknown = words.filter((w) => !SAME.has(w) && !translated.has(w.toLowerCase()) && !FROM_RULES.has(w.toLowerCase()) && !/\d/.test(w) && !/^[A-Z-]+[a-z]?$/.test(w))
    return unknown.length || /[äöüßÄÖÜ„]/.test(specText(value)) ? [`${value} → ${specText(value)} (${unknown.join(', ')})`] : []
  })
  expect(left).toEqual([])
})
it('überträgt alle Zahlen, Daten und Preise', () => {
  const wrong = values.filter((value) => {
    const text = specText(value)
    const thousands = [...text.matchAll(/\d+(?:,\d+)+/g)].some(([n]) => !/^\d{1,3}(,\d{3})+$/.test(n))
    const german = text.match(/\d+\.\d{3}(?!\d)/)?.[0]
    return thousands || (german && !value.includes(german.replace('.', ','))) || /[€$£]/.test(text.replace(/[€$£]\d/g, '')) || /\d\. [A-Z]|US-/.test(text)
  })
  expect(wrong.map((v) => `${v} → ${specText(v)}`)).toEqual([])
})
it.each([
  ['1.300 mAh, 3,5 bis 5,5 Std.', '1,300 mAh, 3.5 to 5.5 hours'],
  ['bis 16 Std. Video, bis 11 Std. Surfen, 36,5 Wh', 'up to 16 hours of video, up to 11 hours of browsing, 36.5 Wh'],
  ['bis 1 Std., mit Case 24', 'up to 1 hour, 24 with the case'],
  ['297 g (mit Joy-Con 398 g)', '297 g (398 g with Joy-Con)'],
  ['534 g (mit Joy-Con 2)', '534 g (with Joy-Con 2)'],
  ['299 oder 1.349,99 US-$', '$299 or $1,349.99'],
  ['ab 899 €', 'from €899'],
  ['7. Dezember 2012 (Kanada), 22. März 2013 (Europa)', 'December 7, 2012 (Canada), March 22, 2013 (Europe)'],
  ['101,63 Mio. (alle Wii, Stand November 2026)', '101.63 million (all Wii, as of November 2026)'],
  ['4K mit bis zu 120 Bildern/s', '4K at up to 120 fps'],
  ['bis 4K mit 60 Hz über HDMI', 'up to 4K at 60 Hz via HDMI'],
  ['zu 139,7 × 79,5 × 12,1 mm, offen 139,7 × 158,7 × 5,8 mm', 'closed 139.7 × 79.5 × 12.1 mm, open 139.7 × 158.7 × 5.8 mm'],
  ['168 × 142 mm (H × B)', '168 × 142 mm (H × W)'],
  ['PowerPC G4, 700 MHz bis 1,42 GHz', 'PowerPC G4, 700 MHz to 1.42 GHz'],
  ['1,4 GHz Quad-Core Intel Core i5 der 8. Generation', '1.4 GHz Quad-Core Intel Core i5 (8th generation)'],
  ['A13 Bionic (6-Kern-CPU)', 'A13 Bionic (6-core CPU)'],
  ['Kopfhörer (auch zum Laden)', 'Headphone jack (also for charging)'],
  ['Mac OS 8.5.1', 'Mac OS 8.5.1'],
])('%s', (german, text) => expect(specText(german)).toBe(text))
it('trennt auch englische Einheiten nicht von der Zahl', () => expect(unbroken('6.1 inches, 10 hours, 5 × 5 mm')).toBe('6.1\u00a0inches, 10\u00a0hours, 5\u00a0× 5\u00a0mm'))
it('lässt auf der deutschen Seite alles, wie es ist', () => {
  setLanguage('de')
  expect(specText('bis 2,5 Std.')).toBe('bis 2,5 Std.')
  setLanguage('en', english)
})
