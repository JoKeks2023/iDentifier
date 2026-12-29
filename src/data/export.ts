import { brandOf, catalogs } from './catalogs'
import { ifixitTitle, ifixitUrl } from './ifixit'
import { specsOf } from './specs'
import './specs/all'
import type { Catalog, Device } from './types'

/** Bei jeder Änderung an den Daten anpassen */
const UPDATED = '2026-12-27'
const SOURCE = 'https://github.com/JoKeks2023/iDentifier'

const exportDevice = (d: Device) => ({
  id: d.id,
  name: d.name,
  year: d.year,
  modelNumbers: d.modelNumbers,
  caseNumbers: d.caseNumbers,
  identifiers: d.identifiers,
  partNumbers: d.partNumbers,
  colors: d.colors.map(({ name, hex, families, rare, traits }) => ({ name, hex, families, rare: rare || undefined, traits })),
  traits: d.traits,
  tip: d.tip,
  specs: specsOf(d),
  ifixit: ifixitTitle(d) && ifixitUrl(ifixitTitle(d)!),
})

const exportQuestion = ({ id, text, help, options }: Catalog['questions'][number]) => ({ id, text, help, options })

/** Ein Eintrag je Zeile, damit Änderungen im Verlauf lesbar bleiben */
const lines = (items: unknown[]) => `[\n${items.map((x) => `    ${JSON.stringify(x)}`).join(',\n')}\n  ]`
const document = (head: Record<string, string>, lists: Record<string, unknown[]>) =>
  `{\n${[
    ...Object.entries({ ...head, updated: UPDATED, license: 'MIT', source: SOURCE }).map(([k, v]) => `  "${k}": ${JSON.stringify(v)}`),
    ...Object.entries(lists).map(([k, v]) => `  "${k}": ${lines(v)}`),
  ].join(',\n')}\n}\n`

const cell = (value: string | number) => (/[",\n]/.test(String(value)) ? `"${String(value).replaceAll('"', '""')}"` : String(value))
const list = (values: string[] = []) => values.join(' | ')

/** Die offenen Daten: Dateiname in public/data/ -> Inhalt */
export function exportFiles(): Record<string, string> {
  const files: Record<string, string> = {}
  for (const c of catalogs)
    files[`${c.id}.json`] = document({ brand: brandOf(c).id, series: c.id, label: c.label }, { questions: c.questions.map(exportQuestion), devices: c.devices.map(exportDevice) })
  files['all.json'] = document({}, {
    series: catalogs.map((c) => ({ id: c.id, brand: brandOf(c).id, label: c.label, devices: c.devices.length, file: `${c.id}.json` })),
    devices: catalogs.flatMap((c) => c.devices.map((d) => ({ brand: brandOf(c).id, series: c.id, ...exportDevice(d) }))),
  })
  const rows = catalogs.flatMap((c) =>
    c.devices.map((d) => [c.id, d.id, d.name, d.year, list(d.modelNumbers), list(d.caseNumbers), list(d.identifiers), list(d.partNumbers), list(d.colors.map((x) => x.name)), brandOf(c).id]))
  files['devices.csv'] = [['series', 'id', 'name', 'year', 'model_numbers', 'case_numbers', 'identifiers', 'part_numbers', 'colors', 'brand'], ...rows].map((r) => `${r.map(cell).join(',')}\n`).join('')
  return files
}
