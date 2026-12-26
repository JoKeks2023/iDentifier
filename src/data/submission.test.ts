import { describe, expect, it } from 'vitest'
import { catalogs } from './catalogs'
import { community } from './community'
import { checkSubmission, fromIssue, issueLink, summarize, toEntry, type Submission } from './submission'

const good: Submission = {
  series: 'xbox', name: 'Xbox Test 9000', year: 2025, modelNumbers: ['9999'],
  colors: [{ name: 'Tiefseeblau', hex: '#123456', family: 'blue' }],
  traits: Object.fromEntries(catalogs.find((c) => c.id === 'xbox')!.questions.slice(0, 3).map((q) => [q.id, q.options[0].value])),
  specs: { chip: 'Beispiel | mit Strich' }, source: 'https://example.org/xbox',
}
const errors = (change: object) => checkSubmission({ ...good, ...change }).errors
const issue = (data: unknown) => `### Gerät\n\nX\n\n### Daten\n\n\`\`\`json\n${JSON.stringify(data)}\n\`\`\`\n\n### Noch etwas?\n\n_No response_`

describe('Vorschläge', () => {
  it('nimmt vollständige Angaben an', () => {
    expect(errors({})).toEqual([])
    expect(toEntry(good, 7)).toMatchObject({ series: 'xbox', issue: 7, device: { id: 'xbox-test-9000', colors: [{ families: ['blue'] }] } })
  })
  it('schreibt Umlaute in der Adresse aus', () => expect(toEntry({ ...good, name: 'Größe Ü+' }, 1).device.id).toBe('groesse-ue-plus'))
  it('kommt unverändert über GitHub zurück', () => {
    expect(fromIssue(issue(good))).toEqual(good)
    expect(fromIssue(issue(good).replaceAll('\n', '\r\n'))).toEqual(good)
    const { url, complete } = issueLink(good)
    expect(complete).toBe(true)
    expect(JSON.parse(new URL(url).searchParams.get('daten')!)).toEqual(good)
  })
  it('lässt zu lange Daten aus der Adresse', () => {
    const { url, complete } = issueLink({ ...good, tip: 'ä'.repeat(2000) })
    expect(complete).toBe(false)
    expect(url.length).toBeLessThan(500)
  })
  it.each([
    ['unlesbar', '### Daten\n\n```json\n{kaputt\n```'], ['ohne Daten', 'Hallo'], ['leer', ''],
  ])('meldet unbrauchbaren Text: %s', (_, body) => expect(checkSubmission(fromIssue(body)).submission).toBeUndefined())
  it.each<[string, object]>([
    ['unbekannte Reihe', { series: 'toaster' }],
    ['Reihe aus dem Prototyp', { series: '__proto__' }],
    ['vorhandenes Gerät', { name: 'xbox series x' }],
    ['HTML im Namen', { name: '<img src=x>' }],
    ['Zeilenumbruch', { name: 'Xbox\nNeu' }],
    ['unsichtbare Zeichen', { name: 'Xbox \u202egnp' }],
    ['Backticks', { specs: { chip: '`@alle`' } }],
    ['nur Sonderzeichen', { name: '???' }],
    ['Jahr als Text', { year: '2025' }],
    ['Jahr in ferner Zukunft', { year: 2999 }],
    ['Modellnummer einer anderen Reihe', { modelNumbers: ['A2882'] }],
    ['keine Farbe', { colors: [] }],
    ['Farbton mit CSS', { colors: [{ name: 'Rot', hex: 'red;x:url(//a)', family: 'red' }] }],
    ['unbekannte Farbfamilie', { colors: [{ name: 'Rot', hex: '#ff0000', family: 'constructor' }] }],
    ['zu wenige Merkmale', { traits: {} }],
    ['unbekanntes Merkmal', { traits: { ...good.traits, quatsch: 'ja' } }],
    ['unbekanntes Datenfeld', { specs: { constructor: 'x' } }],
    ['Skript als Quelle', { source: 'javascript:alert(1)' }],
    ['Quelle ohne https', { source: 'http://example.org' }],
    ['zusätzliches Feld', { admin: true }],
  ])('lehnt ab: %s', (_, change) => expect(errors(change)).not.toEqual([]))
  it('zeigt in der Übersicht alle Angaben als Code', () => {
    const text = summarize({ ...good, name: 'Xbox @alle' })
    expect(text).toContain('`Xbox @alle`')
    expect(text).toContain('`Beispiel ¦ mit Strich`')
    expect(text).toContain('`https://example.org/xbox`')
  })
  it('aufgenommene Geräte gehören zu einer Reihe und haben eine Quelle', () => {
    for (const e of community) {
      expect(catalogs.map((c) => c.id)).toContain(e.series)
      expect(e.source).toMatch(/^https:\/\//)
      expect(e.device.id).toMatch(/^[a-z0-9-]+$/)
    }
  })
})
