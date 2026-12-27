// Misst, wie gut das Fragespiel Geräte erkennt, wenn sich Leute auch mal vertun.
// Aufruf: node scripts/simulate.mjs [reihe] [--runden=40] [--start=1] [--details]
import { createServer } from 'vite'

const args = process.argv.slice(2)
const number = (name, usual) => Number(args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? usual)
const only = args.find((a) => !a.startsWith('--'))
const details = args.includes('--details')

const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' })
try {
  const { catalogs } = await vite.ssrLoadModule('/src/data/catalogs.ts')
  const { simulate } = await vite.ssrLoadModule('/src/engine/simulate.ts')
  const engine = await vite.ssrLoadModule('/src/engine/engine.ts')
  const percent = (x) => (100 * x).toFixed(1).padStart(6)
  const start = performance.now()
  const reports = []
  console.log('Reihe              genau  Liste falsch zu_viel  vorn gezeigt Fragen  max Länge')
  const row = (name, r) => console.log(name.padEnd(17), percent(r.exact), percent(r.listed), percent(r.wrong), percent(r.tooMany), percent(r.first), percent(r.shown), r.questions.toFixed(2).padStart(6), String(Math.round(r.most)).padStart(4), r.listLength.toFixed(2).padStart(5))
  for (const catalog of catalogs.filter((c) => !only || c.id === only)) {
    const r = simulate(catalog, number('runden', 40), number('start', 1), engine.getAlternatives, details)
    reports.push(r)
    row(catalog.id, r)
    if (details) {
      console.log('   Verwechslungen:', r.confusions.slice(0, 12).map(([pair, n]) => `${pair} (${n})`).join('; ') || 'keine')
      console.log('   Wenig Nutzen:', r.useless.filter((q) => q.bits < 0.35 || q.unknown > 0.25).map((q) => `${q.id} ${q.bits.toFixed(2)} Bit, ${Math.round(100 * q.unknown)} % weiß nicht, in ${Math.round(100 * q.asked)} % der Spiele`).join('; ') || 'keine')
    }
  }
  if (reports.length > 1) {
    // Jedes Gerät zählt gleich viel
    const total = reports.reduce((s, r) => s + r.games, 0)
    const mean = (key) => reports.reduce((s, r) => s + r[key] * r.games, 0) / total
    row('Alle', { exact: mean('exact'), listed: mean('listed'), wrong: mean('wrong'), tooMany: mean('tooMany'), first: mean('first'), shown: mean('shown'), questions: mean('questions'), most: Math.max(...reports.map((r) => r.most)), listLength: mean('listLength') })
  }
  console.log(`${((performance.now() - start) / 1000).toFixed(1)} s`)
} finally {
  await vite.close()
}
