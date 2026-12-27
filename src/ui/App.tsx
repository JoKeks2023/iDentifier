import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { brandOf, brands, catalogOf, catalogs } from '../data/catalogs'
import { deviceOf, keyOf } from '../data/find'
import { traitOf, type Brand, type Catalog, type Device, type DeviceColor } from '../data/types'
import { FAMILY_INFO } from '../engine/color'
import { COLOR, findByNumber, getResult, MAX_MATCHES, nextQuestion, SHADE, UNKNOWN, type Answer, type Question } from '../engine/engine'
import { artFor, artOf } from './art'
import { Console } from './Consoles'
import { Browse, SiteFooter, SiteHeader, Stage } from './Frame'
import { Laptop } from './Laptop'
import { ComparePage, DevicePage, DeviceRow, PageLink, pageMeta, SearchBox, SearchPage, UNKNOWN_NUMBER, type Navigate } from './Pages'
import { Phone } from './Phone'
import { Galaxy } from './Galaxy'
import { Pixel } from './Pixel'
import { SubmitPage } from './SubmitPage'
import { MAX_COMPARE, parseLocation, urlOf, type Page } from './route'

interface Step extends Answer {
  label: string
}
interface Match {
  device: Device
  color?: DeviceColor
}

const valueOf = (steps: Step[], id: string) => steps.find((s) => s.questionId === id && s.value !== UNKNOWN)?.value
/** Fragen, deren Antworten sich am besten als Bilder nebeneinander zeigen lassen */
const PICTURES = ['front', 'camera', 'top', 'frontCamera', 'crown', 'type', 'stem', 'form', 'edge', 'kind', 'body', 'controls', 'clip', 'shape', 'box', 'remote', 'print', 'look', 'shell', 'frame', 'thing', 'end', 'tagText', 'numpad', 'radius', 'band', 'pencilText', 'opening', 'bar', 'flash', 'sensor', 'wing', 'held', 'pixelwatch:back', 'pixelwatch:border', 'pixelbuds:body', 'galaxy:cover', 'galaxy:hinges', 'galaxy:keys', 'galaxy:home', 'galaxy:selfie', 'galaxy:corners', 'galaxy:rings', 'galaxy:bezel', 'galaxy:texture', 'galaxy:sim', 'galaxy:port', 'galaxy:pen', 'galaxy:jack', 'galaxy:back', 'galaxy:finish', 'galaxy:module', 'galaxy:ringcolor']

/** Das Gerät, wie es nach den bisherigen Antworten aussieht. */
function AnswerDrawing({ catalog, steps, candidates, hex }: { catalog: Catalog; steps: Step[]; candidates: Match[]; hex?: string }) {
  const trait = (id: string) => {
    const answer = valueOf(steps, id)
    if (answer) return answer
    // Haben alle möglichen Geräte dasselbe Merkmal, steht es auch ohne eigene Antwort fest.
    const values = new Set(candidates.flatMap(({ device, color }) => traitOf(device, id, color)))
    return values.size === 1 ? [...values][0] : undefined
  }
  return <>{artFor(catalog.id).answers(trait, hex)}</>
}

function NumberForm({ help, example, onFound }: { help: string; example: string; onFound: (d: Device[]) => void }) {
  const [input, setInput] = useState('')
  const [failed, setFailed] = useState(false)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const devices = findByNumber(catalogs, input)
    if (devices.length) onFound(devices)
    else setFailed(true)
  }
  return (
    <form className="lookup" onSubmit={submit}>
      <label htmlFor="model-number">Modellnummer bekannt?</label>
      <div>
        <input
          id="model-number"
          value={input}
          onChange={(e) => { setInput(e.target.value); setFailed(false) }}
          placeholder={`z. B. ${example}`}
          autoComplete="off"
          autoCapitalize="characters"
          aria-describedby="model-help"
        />
        <button type="submit" className="secondary">Suchen</button>
      </div>
      <p id="model-help" role={failed ? 'alert' : undefined} className={failed ? 'error' : undefined}>
        {failed ? `Diese Nummer kenne ich nicht. ${UNKNOWN_NUMBER}` : help}
      </p>
    </form>
  )
}

function QuestionView({ catalog, question, onAnswer }: { catalog: Catalog; question: Question; onAnswer: (value: string, label: string) => void }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus({ preventScroll: true }), [question.id])
  const layout = question.id === COLOR || question.id === SHADE ? 'swatches' : PICTURES.includes(question.id) || PICTURES.includes(`${catalog.id}:${question.id}`) ? 'pictures' : 'list'
  const Art = artFor(catalog.id).Option
  return (
    <>
      <h1 ref={heading} tabIndex={-1}>{question.text}</h1>
      {question.help && <p className="help">{question.help}</p>}
      <div className={`options ${layout}`} data-catalog={catalog.id} data-question={question.id}>
        {question.options.map((o) => (
          <button key={o.value} onClick={() => onAnswer(o.value, o.label)}>
            {o.swatch ? <i style={{ background: o.swatch }} /> : <Art question={question.id} value={o.value} />}
            <span><b>{o.label}</b>{o.hint && <small>{o.hint}</small>}</span>
          </button>
        ))}
      </div>
      <button className="unknown" onClick={() => onAnswer(UNKNOWN, 'Weiß nicht')}>Weiß ich nicht</button>
    </>
  )
}

function DeviceFacts({ device, color }: Match) {
  return (
    <dl>
      <div><dt>Erschienen</dt><dd>{device.year}</dd></div>
      {color && device.colors.length > 1 && <div><dt>Farbe</dt><dd>vermutlich {color.name}</dd></div>}
      <div>
        <dt>{device.colors.length > 1 ? 'Farben' : 'Farbe'}</dt>
        <dd className="colors">
          {device.colors.map((c) => <span key={c.name}><i style={{ background: c.hex }} />{c.name}</span>)}
        </dd>
      </div>
      <div><dt>{device.modelNumbers.length > 1 ? 'Modellnummern' : 'Modellnummer'}</dt><dd>{device.modelNumbers.join(', ') || 'noch nicht erfasst'}</dd></div>
      {device.caseNumbers && <div><dt>Ladecase</dt><dd>{device.caseNumbers.join(', ')}</dd></div>}
      {device.identifiers && <div><dt>Kennung</dt><dd>{device.identifiers.join('; ')}</dd></div>}
    </dl>
  )
}

function leadText(device: Device, byNumber: boolean) {
  const { isPlural, article: usual = 'ein' } = catalogOf(device)
  const article = device.article ?? usual
  if (isPlural) return byNumber ? 'Laut Nummer sind es' : 'Das sind sehr wahrscheinlich'
  return `${byNumber ? 'Laut Nummer ist es' : 'Das ist sehr wahrscheinlich'} ${article}`
}

/** Unterscheidet baugleiche Geräte über die Nummer, die auf ihnen steht. */
function NumberChoice({ matches, onFound }: { matches: Match[]; onFound: (d: Device[]) => void }) {
  const devices = matches.map((m) => m.device)
  const numbers = [...new Set(devices.flatMap((d) => d.modelNumbers))].sort()
  const owners = (n: string) => devices.filter((d) => d.modelNumbers.includes(n))
  if (!numbers.some((n) => owners(n).length < devices.length)) return null
  return (
    <div className="numbers">
      <h2>Welche Modellnummer hat dein Gerät?</h2>
      <div>{numbers.map((n) => <button key={n} onClick={() => onFound(owners(n))}>{n}</button>)}</div>
    </div>
  )
}

const colorIndex = ({ device, color }: Match) => (color ? device.colors.indexOf(color) : undefined)

function ResultView({ matches, byNumber, help, example, onFound, open }: { matches: Match[]; byNumber: boolean; help: string; example: string; onFound: (d: Device[]) => void; open: Navigate }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus({ preventScroll: true }), [matches])
  if (matches.length > MAX_MATCHES)
    return (
      <>
        <h1 ref={heading} tabIndex={-1}>Das reicht noch nicht</h1>
        <p className="help">Mit diesen Antworten kommen noch {matches.length} Modelle in Frage. Geh ein paar Fragen zurück oder such über die Modellnummer.</p>
        <NumberForm help={help} example={example} onFound={onFound} />
      </>
    )
  if (matches.length === 1) {
    const [{ device, color }] = matches
    return (
      <>
        <p className="lead">{leadText(device, byNumber)}</p>
        <h1 ref={heading} tabIndex={-1} className="result" data-long={device.name.length > 18}>{device.name}</h1>
        <DeviceFacts device={device} color={color} />
        <div className="actions">
          <PageLink className="button primary" page={{ kind: 'device', key: keyOf(device), color: colorIndex({ device, color }) }} go={open}>Alle Daten ansehen</PageLink>
          <PageLink className="button" page={{ kind: 'compare', keys: [keyOf(device)] }} go={open}>Vergleichen</PageLink>
        </div>
        {device.tip && !byNumber && !['macbook', 'desktop'].includes(catalogOf(device).id) && <p className="tip"><b>Zur Sicherheit:</b> {device.tip}</p>}
      </>
    )
  }
  const tips = [...new Set(matches.map((m) => m.device.tip).filter(Boolean))]
  const sorted = [...matches].sort((a, b) => a.device.year - b.device.year)
  return (
    <>
      <h1 ref={heading} tabIndex={-1}>Es ist eins von diesen {matches.length}</h1>
      <p className="help">{byNumber ? 'Diese Nummer gilt für mehrere Modelle.' : 'Von außen sehen sie fast gleich aus.'}</p>
      {!byNumber && <NumberChoice matches={matches} onFound={onFound} />}
      <ul className="matches">
        {sorted.map(({ device, color }) => (
          <li key={device.id}>
            <DeviceRow device={device} color={colorIndex({ device, color })} go={open} note={<>{device.year}{color && ` · ${color.name}`}{device.modelNumbers.length > 0 && ` · ${device.modelNumbers.join(', ')}`}</>} />
          </li>
        ))}
      </ul>
      <div className="actions"><PageLink className="button" page={{ kind: 'compare', keys: sorted.slice(0, MAX_COMPARE).map((m) => keyOf(m.device)) }} go={open}>{sorted.length > MAX_COMPARE ? `Die ersten ${MAX_COMPARE} vergleichen` : 'Alle Daten vergleichen'}</PageLink></div>
      {tips.map((t) => <p className="tip" key={t}><b>Unterschied:</b> {t}</p>)}
      <NumberForm help={help} example={example} onFound={onFound} />
    </>
  )
}

/** Was gerade zu sehen ist. Liegt im Browserverlauf, damit „Zurück“ eine Frage zurückgeht und Neuladen nichts verliert. */
interface View {
  brandId?: string
  catalogId?: string
  steps: Step[]
  /** Über die Nummer gefunden: „Reihe/Gerät“ */
  found?: string[]
  /** Unterseite mit eigener Adresse: Gerät, Vergleich oder Suche */
  page?: Page
}
const START: View = { steps: [] }
const saved = () => window.history.state as { view: View; depth: number } | null
const pageView = (page?: Page): View => ({ steps: [], page })
const currentView = () => saved()?.view ?? pageView(parseLocation(window.location))

const listFormat = new Intl.ListFormat('de')

const heroPixel: Record<string, string> = { camera: 'pill', lenses: '3', bar: 'part', size: 'l' }
const PixelHero = () => <Pixel side="back" trait={(id) => heroPixel[id]} hex="#5468b8" />

const heroUltra: Record<string, string> = { front: 'hole', camera: 'loose', lenses: '4', corners: 'square', pen: 'yes', rings: 'thin' }
const heroFlip: Record<string, string> = { front: 'flip', cover: 'full' }

const hero = (traits: Record<string, string>, hex: string) => <Console trait={(id) => traits[id]} hex={hex} />
/** Zwei typische Geräte je Marke für deren Auswahlseite: erst das große, dann das kleine */
const BRAND_ART: Record<string, () => ReactNode> = {
  apple: () => <><Laptop look={{ top: 'notch', size: '17', hex: '#c8d6e2' }} /><Phone side="back" look={{ camera: 'triple-bar', size: 'l', hex: '#f77e2d' }} /></>,
  google: () => <><Laptop look={{ top: 'plain', size: '17', hex: '#eccdc2' }} /><PixelHero /></>,
  samsung: () => <><Galaxy side="back" trait={(id) => heroFlip[id]} hex="#3f4e78" /><Galaxy side="back" trait={(id) => heroUltra[id]} hex="#b9c6dc" /></>,
  nintendo: () => <>{hero({ held: 'wide', joycon: 'yes', stand: 'narrow' }, '#1fb6d9')}{hero({ box: 'cube' }, '#5a5596')}</>,
  playstation: () => <>{hero({ box: 'ps5' }, '#f1f1f0')}{hero({ held: 'psp', mic: 'yes' }, '#2a2b2e')}</>,
}

/** Startseite: erst die Marke, dann das Gerät */
function BrandStart({ onPick, open }: { onPick: (b: Brand) => void; open: Navigate }) {
  return (
    <main className="start home">
      <Stage>
        <Phone side="back" look={{ camera: 'triple-bar', size: 'l', hex: '#f77e2d' }} />
        <PixelHero />
      </Stage>
      <section className="panel">
        <h1>Welches Gerät ist das?</h1>
        <p className="help">Beantworte ein paar Fragen zu Aussehen und Farbe. Das Gerät muss dafür nicht eingeschaltet sein. Von welcher Marke ist es?</p>
        <div className="choose">
          {brands.map((b) => <button key={b.id} className="primary" onClick={() => onPick(b)}>{b.label}<small>{b.hint}</small></button>)}
        </div>
        <SearchBox
          label="Oder direkt suchen"
          placeholder="Name oder Modellnummer"
          onPick={(d) => open({ kind: 'device', key: keyOf(d) })}
          onSubmit={(query) => open({ kind: 'search', query })}
        />
      </section>
    </main>
  )
}

function useView(initial?: View) {
  const [view, setView] = useState<View>(() => initial ?? currentView())
  useEffect(() => {
    const onPop = () => setView(currentView())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  const go = (next: View, replace = false) => {
    const depth = saved()?.depth ?? 0
    if (replace) window.history.replaceState({ view: next, depth }, '', urlOf(next.page))
    else window.history.pushState({ view: next, depth: depth + 1 }, '', urlOf(next.page))
    setView(next)
    if (!replace) window.scrollTo(0, 0)
  }
  const back = () => (saved()?.depth ? window.history.back() : go(START, true))
  return { view, go, back }
}

function DeviceView({ device, color: given = 0, open, onQuiz }: { device: Device; color?: number; open: Navigate; onQuiz: () => void }) {
  const [color, setColor] = useState(given)
  const { hex } = device.colors[color] ?? device.colors[0]
  return (
    <main>
      <Stage hex={hex}>{artOf(device).device(device, hex)}</Stage>
      <section className="panel">
        <DevicePage device={device} color={color} onColor={setColor} go={open} onQuiz={onQuiz} />
      </section>
    </main>
  )
}

/** Geräteseite, Vergleich und Suche */
function PageView({ page, open, onQuiz }: { page: Page; open: Navigate; onQuiz: (d: Device) => void }) {
  const device = page.kind === 'device' ? deviceOf(page.key) : undefined
  if (device && page.kind === 'device') return <DeviceView key={page.key} device={device} color={page.color} open={open} onQuiz={() => onQuiz(device)} />
  if (page.kind === 'submit') return <SubmitPage series={page.series} go={open} />
  return (
    <main className="wide">
      <section className="panel">
        {page.kind === 'compare' ? <ComparePage keys={page.keys} go={open} /> : <SearchPage query={page.kind === 'search' ? page.query : ''} series={page.kind === 'search' ? page.series : undefined} go={open} />}
      </section>
    </main>
  )
}

/** Beim Vorabrendern steht die Seite fest; „start“ ist die Startseite. Im Browser zählt die Adresse. */
export function App({ initialPage }: { initialPage?: Page | 'start' }) {
  const { view, go, back } = useView(initialPage && pageView(initialPage === 'start' ? undefined : initialPage))
  const home = !view.page && !view.brandId && !view.catalogId && !view.found
  const open: Navigate = (page, replace) => (home && !page ? window.scrollTo(0, 0) : go(pageView(page), replace))
  useEffect(() => { document.title = pageMeta(view.page).title }, [view.page])
  return (
    <>
      <SiteHeader page={view.page} home={home} go={open} />
      {view.page ? (
        <PageView page={view.page} open={open} onQuiz={(d) => go({ brandId: brandOf(catalogOf(d)).id, catalogId: catalogOf(d).id, steps: [] })} />
      ) : home ? (
        <>
          <BrandStart open={open} onPick={(b) => go(b.catalogs.length === 1 ? { catalogId: b.catalogs[0].id, steps: [] } : { brandId: b.id, steps: [] })} />
          <Browse go={open} />
        </>
      ) : (
        <Quiz view={view} go={go} back={back} open={open} />
      )}
      <SiteFooter go={open} />
    </>
  )
}

/** Das Fragespiel: Reihe wählen, Fragen beantworten, Ergebnis */
function Quiz({ view, go, back, open }: { view: View; go: (next: View) => void; back: () => void; open: Navigate }) {
  const { steps } = view
  const catalog = catalogs.find((c) => c.id === view.catalogId) ?? null
  const found = useMemo(() => {
    const devices = view.found?.map(deviceOf).filter((d) => d !== undefined)
    return devices?.length ? devices : null
  }, [view])
  const setFound = (devices: Device[]) => go({ ...view, found: devices.map(keyOf) })
  const setSteps = (next: Step[]) => go({ ...view, steps: next })
  const reset = () => go(START)

  const question = useMemo(() => catalog && nextQuestion(catalog, steps), [catalog, steps])
  const candidates = useMemo(() => (catalog ? getResult(catalog, steps) : []), [catalog, steps])
  const matches = useMemo<Match[] | null>(() => (found ? found.map((device) => ({ device })) : question ? null : candidates), [found, question, candidates])

  const brand = brands.find((b) => b.id === view.brandId)
  if (!catalog && !found && brand)
    return (
      <main className={['nintendo', 'playstation'].includes(brand.id) ? 'start duo' : 'start'}>
        <Stage>
          {(BRAND_ART[brand.id] ?? BRAND_ART.apple)()}
        </Stage>
        <section className="panel">
          <div className="bar"><button onClick={back}>← Zurück</button></div>
          <h1>Was hast du vor dir?</h1>
          <div className="choose">
            {brand.catalogs.map((c) => <button key={c.id} className="primary" onClick={() => go({ brandId: brand.id, catalogId: c.id, steps: [] })}>{c.label}{c.hint && <small>{c.hint}</small>}</button>)}
          </div>
          <NumberForm example={brand.numberExample} help="Sie steht auf dem Gerät oder in den Einstellungen." onFound={setFound} />
          <footer>Kennt {listFormat.format(brand.catalogs.map((c) => `${c.devices.length} ${c.plural ?? `${c.label}s`}`))}.</footer>
        </section>
      </main>
    )

  const family = valueOf(steps, COLOR) as keyof typeof FAMILY_INFO | undefined
  const answeredHex = valueOf(steps, SHADE) ?? (family && FAMILY_INFO[family].hex)
  // Bei mehreren baugleichen Geräten steht das erste stellvertretend für alle.
  const shown = matches && matches.length <= MAX_MATCHES ? matches[0] : null
  const hex = shown ? (shown.color ?? shown.device.colors[0]).hex : answeredHex
  const shownCatalog = catalog ?? catalogOf(found![0])

  return (
    <main>
      <Stage hex={hex}>
        {shown ? artOf(shown.device).device(shown.device, hex) : catalog && <AnswerDrawing catalog={catalog} steps={steps} candidates={candidates} hex={hex} />}
      </Stage>
      <section className="panel">
        <div className="bar">
          <button onClick={back}>← Zurück</button>
          {!matches && <span>{candidates.length > 1 ? `Noch ${candidates.length} Modelle möglich` : 'Fast geschafft'}</span>}
          <button onClick={reset}>Von vorn</button>
        </div>
        {matches ? (
          <ResultView matches={matches} byNumber={!!found} help={shownCatalog.numberHelp} example={brandOf(shownCatalog).numberExample} onFound={setFound} open={open} />
        ) : (
          catalog && question && (
            <QuestionView
              key={question.id}
              catalog={catalog}
              question={question}
              onAnswer={(value, label) =>
                setSteps([...steps, { questionId: question.id, value, label: question.topic ? `${question.topic}: ${label}` : label, shades: question.id === SHADE ? question.options.map((o) => o.value) : undefined }])
              }
            />
          )
        )}
        {steps.length > 0 && !found && (
          <div className="history">
            <span>Deine Antworten, zum Ändern antippen:</span>
            {steps.map((s, i) => <button key={s.questionId} onClick={() => setSteps(steps.slice(0, i))}>{s.label}</button>)}
          </div>
        )}
      </section>
    </main>
  )
}
