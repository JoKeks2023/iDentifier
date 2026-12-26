import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { catalogOf, catalogs } from '../data/catalogs'
import { traitOf, type Catalog, type Device, type DeviceColor } from '../data/types'
import { colorDistance, FAMILY_INFO } from '../engine/color'
import { COLOR, findByNumber, getResult, MAX_MATCHES, nextQuestion, SHADE, UNKNOWN, type Answer, type Question } from '../engine/engine'
import { Laptop, laptopLook, laptopLookOf, LaptopOptionArt } from './Laptop'
import { lookOf, OptionArt, Phone } from './Phone'
import { Pods, podsLook, podsLookOf, PodsOptionArt, type PodsLook } from './Pods'
import { Tablet, tabletLook, tabletLookOf, TabletOptionArt, type TabletLook } from './Tablet'
import { Watch, watchLook, watchLookOf, WatchOptionArt, type WatchLook } from './Watch'

const START_COLOR = '#ffd84d'

interface Step extends Answer {
  label: string
}
interface Match {
  device: Device
  color?: DeviceColor
}

const valueOf = (steps: Step[], id: string) => steps.find((s) => s.questionId === id && s.value !== UNKNOWN)?.value
const isDark = (hex: string) => colorDistance(hex, '#000000') < colorDistance(hex, '#ffffff')
const OPTION_ART: Record<string, typeof OptionArt> = { iphone: OptionArt, ipad: TabletOptionArt, macbook: LaptopOptionArt, watch: WatchOptionArt, airpods: PodsOptionArt }

/** Bühne in einer Farbe, vor der sich das Gerät in seiner eigenen Farbe noch abhebt. */
function Stage({ hex, children }: { hex?: string; children: ReactNode }) {
  const background = hex ? `color-mix(in oklab, ${hex} 55%, ${isDark(hex) ? '#ffffff' : '#7d8494'})` : START_COLOR
  return (
    <div className="stage" style={{ background }}>
      <p className="brand">iDentifier</p>
      <div className="drawing">{children}</div>
    </div>
  )
}

const TabletPair = ({ look }: { look: TabletLook }) => <><Tablet side="front" look={look} /><Tablet side="back" look={look} /></>
const WatchPair = ({ look }: { look: WatchLook }) => <><Watch side="front" look={look} /><Watch side="back" look={look} /></>
const PodsPair = ({ look }: { look: PodsLook }) => <><Pods side="buds" look={look} />{look.type !== 'over' && <Pods side="case" look={look} />}</>

function DeviceDrawing({ device, hex }: { device: Device; hex?: string }) {
  const { id } = catalogOf(device)
  if (id === 'macbook') return <Laptop look={laptopLookOf(device, hex)} />
  if (id === 'ipad') return <TabletPair look={tabletLookOf(device, hex)} />
  if (id === 'airpods') return <PodsPair look={podsLookOf(device, hex)} />
  if (id === 'watch') return <WatchPair look={watchLookOf(device, hex)} />
  const look = lookOf(device, hex)
  return <><Phone side="front" look={look} /><Phone side="back" look={look} /></>
}

/** Das Gerät, wie es nach den bisherigen Antworten aussieht. */
function AnswerDrawing({ catalog, steps, candidates, hex }: { catalog: Catalog; steps: Step[]; candidates: Match[]; hex?: string }) {
  const trait = (id: string) => {
    const answer = valueOf(steps, id)
    if (answer) return answer
    // Haben alle möglichen Geräte dasselbe Merkmal, steht es auch ohne eigene Antwort fest.
    const values = new Set(candidates.flatMap(({ device, color }) => traitOf(device, id, color)))
    return values.size === 1 ? [...values][0] : undefined
  }
  if (catalog.id === 'macbook') return <Laptop look={laptopLook(trait, hex)} />
  if (catalog.id === 'ipad') return <TabletPair look={tabletLook(trait, hex)} />
  if (catalog.id === 'airpods') return <PodsPair look={podsLook(trait, hex)} />
  if (catalog.id === 'watch') return <WatchPair look={watchLook(trait, hex)} />
  const look = { front: trait('front'), camera: trait('camera'), size: trait('size'), hex }
  return <><Phone side="front" look={look} /><Phone side="back" look={look} /></>
}

function NumberForm({ help, onFound }: { help: string; onFound: (d: Device[]) => void }) {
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
          placeholder="z. B. A2882"
          autoComplete="off"
          autoCapitalize="characters"
          aria-describedby="model-help"
        />
        <button type="submit" className="secondary">Suchen</button>
      </div>
      <p id="model-help" role={failed ? 'alert' : undefined} className={failed ? 'error' : undefined}>
        {failed ? 'Diese Nummer kenne ich nicht. Gesucht ist ein „A“ mit vier Ziffern, bei Macs geht auch die Teilenummer (z. B. MC654D/A).' : help}
      </p>
    </form>
  )
}

function QuestionView({ catalog, question, onAnswer }: { catalog: Catalog; question: Question; onAnswer: (value: string, label: string) => void }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus(), [question.id])
  const layout = question.id === COLOR || question.id === SHADE ? 'swatches' : ['front', 'camera', 'top', 'frontCamera', 'crown', 'type', 'stem'].includes(question.id) ? 'pictures' : 'list'
  const Art = OPTION_ART[catalog.id]
  return (
    <>
      <h1 ref={heading} tabIndex={-1}>{question.text}</h1>
      {question.help && <p className="help">{question.help}</p>}
      <div className={`options ${layout}`} data-question={question.id}>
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
  const { isPlural, article = 'ein' } = catalogOf(device)
  if (isPlural) return byNumber ? 'Laut Nummer sind es' : 'Das sind sehr wahrscheinlich'
  return `${byNumber ? 'Laut Nummer ist es' : 'Das ist sehr wahrscheinlich'} ${article}`
}

function ResultView({ matches, byNumber, help, onFound }: { matches: Match[]; byNumber: boolean; help: string; onFound: (d: Device[]) => void }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus(), [matches])
  if (matches.length > MAX_MATCHES)
    return (
      <>
        <h1 ref={heading} tabIndex={-1}>Das reicht noch nicht</h1>
        <p className="help">Mit diesen Antworten kommen noch {matches.length} Modelle in Frage. Geh ein paar Fragen zurück oder such über die Modellnummer.</p>
        <NumberForm help={help} onFound={onFound} />
      </>
    )
  if (matches.length === 1) {
    const [{ device, color }] = matches
    return (
      <>
        <p className="lead">{leadText(device, byNumber)}</p>
        <h1 ref={heading} tabIndex={-1} className="result" data-long={device.name.length > 18}>{device.name}</h1>
        <DeviceFacts device={device} color={color} />
        {device.tip && !byNumber && catalogOf(device).id !== 'macbook' && <p className="tip"><b>Zur Sicherheit:</b> {device.tip}</p>}
      </>
    )
  }
  const tips = [...new Set(matches.map((m) => m.device.tip).filter(Boolean))]
  const sorted = [...matches].sort((a, b) => a.device.year - b.device.year)
  return (
    <>
      <h1 ref={heading} tabIndex={-1}>Es ist eins von diesen {matches.length}</h1>
      <p className="help">{byNumber ? 'Diese Nummer gilt für mehrere Modelle.' : 'Von außen sehen sie fast gleich aus.'}</p>
      <ul className="matches">
        {sorted.map(({ device, color }) => (
          <li key={device.id}>
            {catalogOf(device).id === 'iphone' && <Phone look={lookOf(device, color?.hex)} side="back" />}
            {catalogOf(device).id === 'ipad' && <Tablet look={tabletLookOf(device, color?.hex)} side="back" />}
            {catalogOf(device).id === 'watch' && <Watch look={watchLookOf(device, color?.hex)} side="front" />}
            {catalogOf(device).id === 'airpods' && <Pods look={podsLookOf(device, color?.hex)} side="buds" />}
            <div>
              <b>{device.name}</b>
              <span>{device.year}{color && ` · ${color.name}`}{device.modelNumbers.length > 0 && ` · ${device.modelNumbers.join(', ')}`}</span>
            </div>
          </li>
        ))}
      </ul>
      {tips.map((t) => <p className="tip" key={t}><b>Unterschied:</b> {t}</p>)}
      <NumberForm help={help} onFound={onFound} />
    </>
  )
}

export function App() {
  const [catalog, setCatalog] = useState<Catalog | null>(null)
  const [steps, setSteps] = useState<Step[]>([])
  const [found, setFound] = useState<Device[] | null>(null)

  const question = useMemo(() => catalog && nextQuestion(catalog, steps), [catalog, steps])
  const candidates = useMemo(() => (catalog ? getResult(catalog, steps) : []), [catalog, steps])
  const matches = useMemo<Match[] | null>(() => (found ? found.map((device) => ({ device })) : question ? null : candidates), [found, question, candidates])
  const reset = () => { setCatalog(null); setSteps([]); setFound(null) }
  const back = () => {
    if (found) setFound(null)
    else if (steps.length) setSteps(steps.slice(0, -1))
    else setCatalog(null)
  }

  if (!catalog && !found)
    return (
      <main className="start">
        <Stage>
          <Laptop look={{ top: 'notch', size: '17', hex: '#c8d6e2' }} />
          <Phone side="back" look={{ camera: 'triple-bar', size: 'l', hex: '#f77e2d' }} />
        </Stage>
        <section className="panel">
          <h1>Welches Apple-Gerät ist das?</h1>
          <p className="help">Beantworte ein paar Fragen zu Aussehen und Farbe. Das Gerät muss dafür nicht eingeschaltet sein. Was hast du vor dir?</p>
          <div className="choose">
            {catalogs.map((c) => <button key={c.id} className="primary" onClick={() => setCatalog(c)}>{c.label}</button>)}
          </div>
          <NumberForm help="Sie steht auf dem Gerät oder in den Einstellungen und führt am schnellsten zum Ergebnis." onFound={setFound} />
          <footer>
            Kennt {new Intl.ListFormat('de').format(catalogs.map((c) => `${c.devices.length} ${c.plural ?? `${c.label}s`}`))}. Unabhängiges Projekt, nicht mit Apple verbunden.
          </footer>
        </section>
      </main>
    )

  const family = valueOf(steps, COLOR) as keyof typeof FAMILY_INFO | undefined
  const answeredHex = valueOf(steps, SHADE) ?? (family && FAMILY_INFO[family].hex)
  // Bei mehreren baugleichen Geräten steht das erste stellvertretend für alle.
  const shown = matches && matches.length <= MAX_MATCHES ? matches[0] : null
  const hex = shown ? (shown.color ?? shown.device.colors[0]).hex : answeredHex
  const numberHelp = (catalog ?? catalogOf(found![0])).numberHelp

  return (
    <main>
      <Stage hex={hex}>
        {shown ? <DeviceDrawing device={shown.device} hex={hex} /> : catalog && <AnswerDrawing catalog={catalog} steps={steps} candidates={candidates} hex={hex} />}
      </Stage>
      <section className="panel">
        <nav>
          <button onClick={back}>← Zurück</button>
          {!matches && <span>{candidates.length > 1 ? `Noch ${candidates.length} Modelle möglich` : 'Fast geschafft'}</span>}
          <button onClick={reset}>Von vorn</button>
        </nav>
        {matches ? (
          <ResultView matches={matches} byNumber={!!found} help={numberHelp} onFound={setFound} />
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
