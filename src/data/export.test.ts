import { expect, it } from 'vitest'
import { catalogs } from './catalogs'
import { exportFiles } from './export'

const files = exportFiles()

// Schlägt fehl, wenn die offenen Daten nicht zum Stand in src/data/ passen. Neu erzeugen: npm run data
it.each(Object.keys(files))('%s ist aktuell', async (name) => {
  await expect(files[name]).toMatchFileSnapshot(`../../public/data/${name}`)
})

it('exportiert jedes Gerät genau einmal', () => {
  const all = JSON.parse(files['all.json'])
  const total = catalogs.reduce((n, c) => n + c.devices.length, 0)
  expect(all.devices).toHaveLength(total)
  expect(new Set(all.devices.map((d: { series: string; id: string }) => `${d.series}/${d.id}`)).size).toBe(total)
  expect(files['devices.csv'].trim().split('\n')).toHaveLength(total + 1)
  for (const c of catalogs) expect(JSON.parse(files[`${c.id}.json`]).devices).toHaveLength(c.devices.length)
})
