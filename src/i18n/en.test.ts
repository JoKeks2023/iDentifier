import { expect, it } from 'vitest'
import { brands, catalogs } from '../data/catalogs'
import { communityOf } from '../data/community'
import { SPEC_GROUPS } from '../data/specs'
import { FAMILY_INFO } from '../engine/color'
import { english } from './en'

const known = (text: string, questionId?: string) => text in english || (questionId !== undefined && `${questionId}|${text}` in english)
/** Namen und Farben sind oft schon englisch. Nur wenn deutsche Wörter darin stehen, brauchen sie einen Eintrag. */
const GERMAN = /[äöüß]|\b(Generation|Anfang|Mitte|Ende|oder|und|mit|ohne|bis|zwei|vier|kabellos\w*|Batterien|kompakt|Kunststoff|Aluminium|Schwarz|Grau|Silber|Blau|Gelb|Rot|Rosa|Lila|Violett|Transparent|Durchsichtig|Natur|Titan|Platin|Edelstahl|Keramik|Koralle|Salbei|Lavendel|Orange|Mitternacht|Polarstern|Zitrus|Schiefer|Karat|Flachbildschirm|Gletscher|Anthrazit|Graphit|Weinrot|Nacht\w*|Dunkel\w*|Hell\w*|Tief\w*|Metallic-\w+)\b|\w(blau|grau|schwarz|gelb|rot|gold|silber|rosa|lila)\b|\d,\d/i
/** Vorschläge aus der Community kommen ohne Übersetzung. Sie sollen die Freigabe nicht aufhalten. */
const ours = catalogs.map((c) => ({ ...c, devices: c.devices.filter((d) => !communityOf(d)) }))
const sources = import.meta.glob<string>(['../ui/*.tsx', '../data/*.ts', '../engine/*.ts', '!../**/*.test.ts'], { eager: true, query: '?raw', import: 'default' })

it('übersetzt alle Fragen, Antworten und Hinweise', () => {
  const missing = ours.flatMap((c) => [
    ...[c.label, c.hint, c.plural, c.colorHelp, c.numberHelp].filter((x) => x !== undefined && !known(x)),
    ...c.devices.flatMap((d) => (d.tip && !known(d.tip) ? [d.tip] : [])),
    ...c.questions.flatMap((q) => [q.text, q.help, q.topic, q.label, ...q.options.flatMap((o) => [o.label, o.hint])].filter((x) => x !== undefined && !known(x, q.id)).map((x) => `${c.id}/${q.id}: ${x}`)),
  ])
  expect([...new Set(missing)]).toEqual([])
})
it('übersetzt Marken, Grundfarben und die Felder der technischen Daten', () => {
  const texts = [...brands.flatMap((b) => [b.label, b.hint, b.plural]), ...Object.values(FAMILY_INFO).map((f) => f.label), ...SPEC_GROUPS.flatMap((g) => [g.label, ...Object.values(g.fields)])]
  expect(texts.filter((x) => !known(x))).toEqual([])
})
it('übersetzt Gerätenamen und Farben mit deutschen Wörtern', () => {
  const texts = new Set(ours.flatMap((c) => c.devices.flatMap((d) => [d.name, ...d.colors.map((x) => x.name)])))
  expect([...texts].filter((x) => GERMAN.test(x) && !known(x))).toEqual([])
})
it('übersetzt alle Texte der Oberfläche', () => {
  const missing = Object.entries(sources).flatMap(([file, code]) => [...code.matchAll(/\bt\(\s*(['"`])((?:\\.|(?!\1).)*)\1/g)].map((m) => m[2].replace(/\\(.)/g, '$1')).filter((x) => !known(x)).map((x) => `${file}: ${x}`))
  expect(missing).toEqual([])
})
it('kennt zu jedem Farbnamen „reihe/gerät|Farbe“ Gerät und Farbe', () => {
  const colors = new Set(catalogs.flatMap((c) => c.devices.flatMap((d) => d.colors.map((x) => `${c.id}/${d.id}|${x.name}`))))
  const keys = Object.keys(english).filter((k) => /^[a-z0-9-]+\/[a-z0-9-]+\|/.test(k))
  expect(keys.length).toBeGreaterThan(0)
  expect(keys.filter((k) => !colors.has(k))).toEqual([])
})
it('behält alle Platzhalter', () => {
  const slots = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join()
  expect(Object.entries(english).filter(([de, en]) => slots(de) !== slots(en))).toEqual([])
})
it('hat für jeden Text nur eine Übersetzung', () => {
  const files = import.meta.glob<Record<string, string>>(['./en/*.json', '!./en/specs.json'], { eager: true, import: 'default' })
  const found = new Map<string, Set<string>>()
  for (const [german, translated] of Object.values(files).flatMap(Object.entries<string>)) found.set(german, (found.get(german) ?? new Set()).add(translated))
  expect([...found].filter(([, all]) => all.size > 1).map(([german, all]) => `${german}: ${[...all].join(' / ')}`)).toEqual([])
})
