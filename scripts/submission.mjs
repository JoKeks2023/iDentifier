// Prüft einen Vorschlag aus der Community oder nimmt ihn auf. Läuft in .github/workflows/community.yml.
//   node scripts/submission.mjs check <ereignis.json> <kommentar.md>
//   node scripts/submission.mjs add <ereignis.json> <kommentar.md>
// Der Vorschlag kommt aus der Ereignisdatei von GitHub: Es zählt der Stand, der freigegeben wurde.
import { readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const [mode, eventPath, commentPath] = process.argv.slice(2)
const { issue } = JSON.parse(await readFile(eventPath, 'utf8'))

const vite = await createServer({ server: { middlewareMode: true, ws: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } })
const { checkSubmission, fromIssue, summarize, toEntry } = await vite.ssrLoadModule('/src/data/submission.ts')
const { errors, submission } = checkSubmission(fromIssue(issue.body ?? ''))

if (!submission) {
  await writeFile(commentPath, `Danke für den Vorschlag! So kann er noch nicht aufgenommen werden:\n\n${errors.map((e) => `- ${e.replace(/[`<>@]/g, '')}`).join('\n')}\n\nAm einfachsten füllst du das [Formular](https://jokeks2023.github.io/iDentifier/einreichen/) noch einmal aus und ersetzt hier die Daten.\n`)
} else if (mode === 'check') {
  await writeFile(commentPath, `Danke für den Vorschlag! Die Angaben sind vollständig und werden jetzt von Hand geprüft.\n\n${summarize(submission)}\n\nAufnehmen: Label \`aufnehmen\` setzen.\n`)
} else {
  const file = new URL('../src/data/community.json', import.meta.url)
  const entries = [...JSON.parse(await readFile(file, 'utf8')), toEntry(submission, issue.number)]
  await writeFile(file, `[\n${entries.map((e) => `  ${JSON.stringify(e)}`).join(',\n')}\n]\n`)
  const exporter = new URL('../src/data/export.ts', import.meta.url)
  const today = new Date().toISOString().slice(0, 10)
  await writeFile(exporter, (await readFile(exporter, 'utf8')).replace(/(?<=const UPDATED = ')[\d-]+/, today))
  const { device, series } = entries.at(-1)
  await writeFile(commentPath, `Aufgenommen, danke! In ein paar Minuten steht das Gerät hier: https://jokeks2023.github.io/iDentifier/geraet/${series}/${device.id}/\n`)
}
await vite.close()
if (!submission) {
  console.log(errors.join('\n'))
  if (mode === 'add') process.exit(1)
}
