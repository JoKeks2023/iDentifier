import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { brandOf, brands, catalogs } from '../data/catalogs'
import { questionLabel } from '../data/facts'
import { keyOf } from '../data/find'
import { SPEC_GROUPS } from '../data/specs'
import { checkSubmission, issueLink, sameNumber, send, SEND_URL, type Submission } from '../data/submission'
import type { Catalog, ColorFamily, Device } from '../data/types'
import { colorDistance, FAMILY_INFO } from '../engine/color'
import { artFor } from './art'
import { Stage } from './Frame'
import { DeviceRow, useHeading, type Navigate } from './Pages'

const FAMILIES = Object.keys(FAMILY_INFO) as ColorFamily[]
const familyOf = (hex: string) => FAMILIES.reduce((a, b) => (colorDistance(FAMILY_INFO[b].hex, hex) < colorDistance(FAMILY_INFO[a].hex, hex) ? b : a))

interface Draft {
  series: string
  name: string
  year: string
  numbers: string
  /** Ohne „family“ gilt die Grundfarbe, die dem Farbton am nächsten kommt */
  colors: { name: string; hex: string; family?: ColorFamily }[]
  traits: Record<string, string>
  specs: Record<string, string>
  source: string
  tip: string
}
const EMPTY: Draft = { series: '', name: '', year: '', numbers: '', colors: [{ name: '', hex: '#2f6fd8' }], traits: {}, specs: {}, source: '', tip: '' }

// Der Entwurf bleibt auf diesem Gerät liegen, falls die Seite beim Wechsel zu GitHub neu lädt.
const STORE = 'identifier-vorschlag'
function savedDraft(): Draft {
  try {
    const draft = JSON.parse(localStorage.getItem(STORE) ?? 'null')
    return draft ? { ...EMPTY, ...draft } : EMPTY
  } catch {
    return EMPTY
  }
}
function save(draft: Draft) {
  try {
    if (draft === EMPTY) localStorage.removeItem(STORE)
    else localStorage.setItem(STORE, JSON.stringify(draft))
  } catch { /* Ohne Speicher geht nur der Entwurf verloren */ }
}

const numbersOf = (text: string) => [...new Set(text.toUpperCase().split(/[,;\n]/).map((n) => n.trim()).filter(Boolean))]
const filled = (fields: Record<string, string>) => Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, v.trim()]).filter(([, v]) => v))

const toSubmission = (d: Draft): Submission => ({
  series: d.series,
  name: d.name.trim(),
  year: Number(d.year),
  modelNumbers: numbersOf(d.numbers),
  colors: d.colors.map((c) => ({ name: c.name.trim(), hex: c.hex, family: c.family ?? familyOf(c.hex) })),
  traits: d.traits,
  specs: filled(d.specs),
  source: d.source.trim(),
  ...(d.tip.trim() && { tip: d.tip.trim() }),
})

/** Nur Fragen, die bei Geräten mit den bisherigen Merkmalen überhaupt vorkommen. Die für alle Geräte stehen vorn. */
function questionsFor(catalog: Catalog, traits: Record<string, string>) {
  const fits = (d: Device) => Object.entries(traits).every(([id, v]) => d.traits[id] === undefined || [d.traits[id]].flat().includes(v))
  const alike = catalog.devices.filter(fits)
  const known = (id: string, devices: Device[]) => devices.filter((d) => d.traits[id] !== undefined).length
  return catalog.questions
    .filter((q) => traits[q.id] || !alike.length || known(q.id, alike))
    .sort((a, b) => known(b.id, catalog.devices) - known(a.id, catalog.devices))
}

function Field({ label, help, children }: { label: string; help?: string; children: (id: string, help?: string) => ReactNode }) {
  const id = useId()
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children(id, help && `${id}-help`)}
      {help && <p id={`${id}-help`}>{help}</p>}
    </div>
  )
}

/** Formular, mit dem die Community Geräte vorschlägt */
export function SubmitPage({ series, go }: { series?: string; go: Navigate }) {
  const heading = useHeading('submit')
  const [draft, setDraft] = useState(() => {
    const draft = savedDraft()
    return series && !draft.series && catalogs.some((c) => c.id === series) ? { ...draft, series } : draft
  })
  const [errors, setErrors] = useState<string[]>([])
  const [sent, setSent] = useState<ReturnType<typeof issueLink> | null>(null)
  const [copied, setCopied] = useState(false)
  // Nur mit SEND_URL: Der Vorschlag geht direkt raus, ohne Umweg über GitHub.
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState<{ name: string; url: string } | null>(null)
  const [problem, setProblem] = useState('')
  const alert = useRef<HTMLDivElement>(null)
  useEffect(() => save(draft), [draft])
  useEffect(() => { if (errors.length || sent || done) alert.current?.focus() }, [errors, sent, done])

  const set = (change: Partial<Draft>) => { setDraft({ ...draft, ...change }); setSent(null); setErrors([]); setDone(null) }
  const setColor = (i: number, change: Partial<Draft['colors'][number]>) => set({ colors: draft.colors.map((c, j) => (j === i ? { ...c, ...change } : c)) })
  const catalog = catalogs.find((c) => c.id === draft.series)
  const twins = sameNumber(numbersOf(draft.numbers))

  const copy = async (json: string) => {
    try { await navigator.clipboard.writeText(json); setCopied(true) } catch { setCopied(false) }
  }
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (sending) return
    const checked = checkSubmission(toSubmission(draft))
    setErrors(checked.errors)
    setSent(null)
    setDone(null)
    setCopied(false)
    if (!checked.submission) return
    if (SEND_URL) {
      setSending(true)
      const result = await send(checked.submission)
      setSending(false)
      if ('url' in result) {
        setDraft(EMPTY)
        return setDone({ name: checked.submission.name, url: result.url })
      }
      setProblem(result.error)
    }
    setSent(issueLink(checked.submission))
  }

  return (
    <main>
      <Stage hex={catalog && draft.colors[0]?.hex}>
        {catalog ? artFor(catalog.id).answers((id) => draft.traits[id], draft.colors[0]?.hex) : artFor('iphone').answers(() => undefined)}
      </Stage>
      <section className="panel">
        <h1 ref={heading} tabIndex={-1}>Gerät vorschlagen</h1>
        <p className="help">Fehlt ein Gerät? Trag ein, was du weißt. Jeder Vorschlag wird geprüft, bevor er auf der Seite erscheint. {SEND_URL ? 'Ein Konto brauchst du nicht.' : 'Zum Absenden brauchst du ein kostenloses GitHub-Konto.'}</p>

        <form className="submit" onSubmit={submit} noValidate>
          <section>
            <h2>Das Gerät</h2>
            <Field label="Reihe">
              {(id) => (
                <select id={id} value={draft.series} onChange={(e) => set({ series: e.target.value, traits: {} })}>
                  <option value="">Bitte wählen</option>
                  {brands.map((b) => <optgroup key={b.id} label={b.label}>{b.catalogs.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}</optgroup>)}
                </select>
              )}
            </Field>
            <p className="aside">Passt in keine Reihe? <a href="https://github.com/JoKeks2023/iDentifier/issues/new?template=neue-reihe.yml">Neue Marke oder Reihe vorschlagen</a>{SEND_URL && ' (mit GitHub-Konto)'}</p>
            <Field label="Name">{(id) => <input id={id} value={draft.name} maxLength={60} autoComplete="off" placeholder={catalog ? `z. B. ${catalog.devices[0].name}` : ''} onChange={(e) => set({ name: e.target.value })} />}</Field>
            <Field label="Erschienen im Jahr">{(id) => <input id={id} className="short" inputMode="numeric" maxLength={4} autoComplete="off" value={draft.year} onChange={(e) => set({ year: e.target.value.replace(/\D/g, '') })} />}</Field>
            <Field label="Modellnummern, falls bekannt" help={`Mehrere mit Komma trennen. Bitte keine Seriennummer.${catalog ? ` ${catalog.numberHelp}` : ''}`}>
              {(id, help) => <input id={id} aria-describedby={help} autoComplete="off" autoCapitalize="characters" placeholder={catalog && `z. B. ${brandOf(catalog).numberExample}`} value={draft.numbers} onChange={(e) => set({ numbers: e.target.value })} />}
            </Field>
            {twins.length > 0 && (
              <div className="twins"><p>Diese Nummer kennt iDentifier schon:</p><ul className="matches">{twins.slice(0, 4).map((d) => <li key={keyOf(d)}><DeviceRow device={d} go={go} /></li>)}</ul></div>
            )}
          </section>

          <section>
            <h2>Farben</h2>
            <p className="help">Der Farbton muss nicht genau stimmen. {catalog?.colorHelp}</p>
            <ul className="colorlist">
              {draft.colors.map((c, i) => (
                <li key={i}>
                  <input type="color" aria-label={`Farbton ${i + 1}`} value={c.hex} onChange={(e) => setColor(i, { hex: e.target.value })} />
                  <input aria-label={`Name der Farbe ${i + 1}`} placeholder="Name, z. B. Mitternacht" maxLength={40} autoComplete="off" value={c.name} onChange={(e) => setColor(i, { name: e.target.value })} />
                  <select aria-label={`Grundfarbe ${i + 1}`} value={c.family ?? familyOf(c.hex)} onChange={(e) => setColor(i, { family: e.target.value as ColorFamily })}>
                    {FAMILIES.map((f) => <option key={f} value={f}>{FAMILY_INFO[f].label}</option>)}
                  </select>
                  {draft.colors.length > 1 && <button type="button" onClick={() => set({ colors: draft.colors.filter((_, j) => j !== i) })} aria-label={`Farbe ${c.name || i + 1} entfernen`}>Entfernen</button>}
                </li>
              ))}
            </ul>
            {draft.colors.length < 16 && <button type="button" onClick={() => set({ colors: [...draft.colors, { name: '', hex: '#c8c8cc' }] })}>Weitere Farbe</button>}
          </section>

          <section>
            <h2>Aussehen</h2>
            {catalog ? (
              <>
                <p className="help">Beantworte mindestens drei Fragen. Was du nicht weißt, lass einfach offen. Die Zeichnung ändert sich mit.</p>
                {questionsFor(catalog, draft.traits).map((q) => (
                  <fieldset key={q.id}>
                    <legend>{questionLabel(q)}</legend>
                    <p>{q.text}</p>
                    <div className="picks">
                      {q.options.map((o) => {
                        const on = draft.traits[q.id] === o.value
                        const { [q.id]: _, ...others } = draft.traits
                        return <button key={o.value} type="button" aria-pressed={on} onClick={() => set({ traits: on ? others : { ...others, [q.id]: o.value } })}>{o.label}{o.hint && <small>{o.hint}</small>}</button>
                      })}
                    </div>
                  </fieldset>
                ))}
              </>
            ) : <p className="help">Wähl oben zuerst eine Reihe, dann erscheinen hier die passenden Fragen.</p>}
          </section>

          <section>
            <h2>Technische Daten</h2>
            <p className="help">Alles hier ist freiwillig.</p>
            {SPEC_GROUPS.map((g) => (
              <details key={g.label}>
                <summary>{g.label}</summary>
                {Object.entries(g.fields).map(([k, label]) => (
                  <Field key={k} label={label}>{(id) => <input id={id} maxLength={160} autoComplete="off" value={draft.specs[k] ?? ''} onChange={(e) => set({ specs: { ...draft.specs, [k]: e.target.value } })} />}</Field>
                ))}
              </details>
            ))}
          </section>

          <section>
            <h2>Quelle</h2>
            <Field label="Link, auf dem man das nachlesen kann" help="Am besten eine Seite des Herstellers oder Wikipedia.">
              {(id, help) => <input id={id} type="url" aria-describedby={help} maxLength={300} autoComplete="off" placeholder="https://" value={draft.source} onChange={(e) => set({ source: e.target.value })} />}
            </Field>
            <Field label="Woran erkennt man es sicher? (freiwillig)">{(id) => <textarea id={id} rows={3} maxLength={300} value={draft.tip} onChange={(e) => set({ tip: e.target.value.replace(/\n/g, ' ') })} />}</Field>
          </section>

          {SEND_URL && <p className="aside notice">Dein Vorschlag ist danach öffentlich auf GitHub zu sehen, ohne deinen Namen. Verschickt wird er über Cloudflare.</p>}
          <button type="submit" className="primary" aria-disabled={sending}>{!SEND_URL ? 'Vorschlag prüfen' : sending ? 'Wird gesendet …' : 'Vorschlag abschicken'}</button>
          <div ref={alert} tabIndex={-1} role="status" className="outcome">
            {errors.length > 0 && <><h2>Da fehlt noch etwas</h2><ul>{errors.map((e) => <li key={e}>{e}</li>)}</ul></>}
            {done && <><h2>Danke, „{done.name}“ ist angekommen</h2><p>Der Vorschlag wird jetzt geprüft. Wie es weitergeht, siehst du <a href={done.url} target="_blank" rel="noreferrer">auf GitHub</a>. Zum Mitlesen brauchst du kein Konto.</p></>}
            {sent && (
              <>
                <h2>{SEND_URL ? 'Das Absenden hat nicht geklappt' : 'Alles vollständig'}</h2>
                {SEND_URL && <p>{problem} Deine Angaben sind noch da. Versuch es später noch einmal oder schick sie mit einem GitHub-Konto ab.</p>}
                <p>{sent.complete ? 'Auf GitHub ist alles schon ausgefüllt. Dort musst du nur noch absenden. Dein Vorschlag und dein GitHub-Name sind öffentlich zu sehen.' : 'Deine Angaben sind zu lang für den direkten Weg. Kopier zuerst die Daten und füg sie dann auf GitHub in das Feld „Daten“ ein. Dein Vorschlag und dein GitHub-Name sind öffentlich zu sehen.'}</p>
                <div className="actions">
                  {!sent.complete && <button type="button" onClick={() => copy(sent.json)}>{copied ? 'Kopiert' : 'Daten kopieren'}</button>}
                  <a className="button primary" href={sent.url} target="_blank" rel="noreferrer">Weiter zu GitHub</a>
                  {sent.complete && <button type="button" onClick={() => copy(sent.json)}>{copied ? 'Kopiert' : 'Daten kopieren'}</button>}
                </div>
                {sent.complete && <p className="aside">Ist das Feld „Daten“ auf GitHub leer? Dann kopier die Daten hier und füg sie dort ein.</p>}
              </>
            )}
          </div>
          {draft !== EMPTY && <button type="button" className="clear" onClick={() => { setDraft(EMPTY); setErrors([]); setSent(null); setDone(null) }}>Formular leeren</button>}
        </form>
      </section>
    </main>
  )
}
