import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { iphoneCatalog } from '../data/iphone'
import type { Device, DeviceColor } from '../data/types'
import { colorDistance, FAMILY_INFO } from '../engine/color'
import { COLOR, findByModelNumber, getResult, nextQuestion, SHADE, UNKNOWN, type Answer, type Question } from '../engine/engine'
import { lookOf, OptionArt, Phone, type PhoneLook } from './Phone'

const catalog = iphoneCatalog
const START_COLOR = '#ffd84d'

interface Step extends Answer {
  label: string
}

const valueOf = (steps: Step[], id: string) => steps.find((s) => s.questionId === id && s.value !== UNKNOWN)?.value
const isDark = (hex: string) => colorDistance(hex, '#000000') < colorDistance(hex, '#ffffff')

/** Bühne in einer Farbe, vor der sich das Gerät in seiner eigenen Farbe noch abhebt. */
function Stage({ hex, children }: { hex?: string; children: ReactNode }) {
  const background = hex ? `color-mix(in oklab, ${hex} 55%, ${isDark(hex) ? '#ffffff' : '#7d8494'})` : START_COLOR
  return (
    <div className="stage" style={{ background }}>
      <p className="brand">iDentifier</p>
      <div className="phones">{children}</div>
    </div>
  )
}

function ModelNumberForm({ onFound }: { onFound: (d: Device) => void }) {
  const [input, setInput] = useState('')
  const [failed, setFailed] = useState(false)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const device = findByModelNumber(catalog, input)
    if (device) onFound(device)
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
        {failed
          ? 'Diese Nummer kenne ich nicht. Gesucht ist ein „A“ mit vier Ziffern, nicht die Bestellnummer mit Schrägstrich.'
          : 'Bis iPhone 7 steht sie auf der Rückseite, danach in Einstellungen → Allgemein → Info. Dort auf die Nummer tippen, bis sie mit „A“ beginnt. Ist das Gerät aus, steht sie oft im SIM-Schacht.'}
      </p>
    </form>
  )
}

function QuestionView({ question, onAnswer }: { question: Question; onAnswer: (value: string, label: string) => void }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus(), [question.id])
  const layout = question.id === COLOR || question.id === SHADE ? 'swatches' : question.id === 'front' || question.id === 'camera' ? 'pictures' : 'list'
  return (
    <>
      <h1 ref={heading} tabIndex={-1}>{question.text}</h1>
      {question.help && <p className="help">{question.help}</p>}
      <div className={`options ${layout}`} data-question={question.id}>
        {question.options.map((o) => (
          <button key={o.value} onClick={() => onAnswer(o.value, o.label)}>
            {o.swatch ? <i style={{ background: o.swatch }} /> : <OptionArt question={question.id} value={o.value} />}
            <span><b>{o.label}</b>{o.hint && <small>{o.hint}</small>}</span>
          </button>
        ))}
      </div>
      <button className="unknown" onClick={() => onAnswer(UNKNOWN, 'Weiß nicht')}>Weiß ich nicht</button>
    </>
  )
}

function DeviceFacts({ device, color }: { device: Device; color?: DeviceColor }) {
  return (
    <dl>
      <div><dt>Erschienen</dt><dd>{device.year}</dd></div>
      {color && <div><dt>Farbe</dt><dd>vermutlich {color.name}</dd></div>}
      <div>
        <dt>Farben</dt>
        <dd className="colors">
          {device.colors.map((c) => <span key={c.name}><i style={{ background: c.hex }} />{c.name}</span>)}
        </dd>
      </div>
      <div><dt>Modellnummern</dt><dd>{device.modelNumbers.join(', ') || 'noch nicht erfasst'}</dd></div>
    </dl>
  )
}

function ResultView({ results, sure, onPick }: { results: { device: Device; color?: DeviceColor }[]; sure?: boolean; onPick: (d: Device) => void }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus(), [results])
  if (results.length > 5)
    return (
      <>
        <h1 ref={heading} tabIndex={-1}>Das reicht noch nicht</h1>
        <p className="help">Mit diesen Antworten kommen noch {results.length} Modelle in Frage. Geh ein paar Fragen zurück oder such über die Modellnummer.</p>
        <ModelNumberForm onFound={onPick} />
      </>
    )
  if (results.length === 1) {
    const [{ device, color }] = results
    return (
      <>
        <p className="lead">{sure ? 'Laut Modellnummer ist es ein' : 'Das ist sehr wahrscheinlich ein'}</p>
        <h1 ref={heading} tabIndex={-1} className="result">{device.name}</h1>
        <DeviceFacts device={device} color={color} />
        {device.tip && !sure && <p className="tip"><b>Zur Sicherheit:</b> {device.tip}</p>}
      </>
    )
  }
  const tips = [...new Set(results.map((r) => r.device.tip).filter(Boolean))]
  return (
    <>
      <h1 ref={heading} tabIndex={-1}>Es ist eins von diesen {results.length}</h1>
      <p className="help">Von außen sehen sie fast gleich aus.</p>
      <ul className="matches">
        {results.map(({ device, color }) => (
          <li key={device.id}>
            <Phone look={lookOf(device, color?.hex)} side="back" />
            <div><b>{device.name}</b><span>{device.year}{color && ` · ${color.name}`}</span><span>{device.modelNumbers.join(', ')}</span></div>
          </li>
        ))}
      </ul>
      {tips.map((t) => <p className="tip" key={t}><b>Unterschied:</b> {t}</p>)}
      <ModelNumberForm onFound={onPick} />
    </>
  )
}

export function App() {
  const [started, setStarted] = useState(false)
  const [steps, setSteps] = useState<Step[]>([])
  const [picked, setPicked] = useState<Device | null>(null)

  const question = useMemo(() => nextQuestion(catalog, steps), [steps])
  const results = useMemo(() => getResult(catalog, steps), [steps])
  const reset = () => { setStarted(false); setSteps([]); setPicked(null) }
  const back = () => {
    if (picked) setPicked(null)
    else if (steps.length) setSteps(steps.slice(0, -1))
    else setStarted(false)
  }

  if (!started && !picked)
    return (
      <main className="start">
        <Stage>
          <Phone className="p1" side="back" look={{ camera: 'dual-horizontal', size: 'l', hex: '#a50b1f' }} />
          <Phone className="p2" side="front" look={{ front: 'island', size: 'l', hex: '#f77e2d' }} />
          <Phone className="p3" side="back" look={{ camera: 'triple-square', size: 'l', hex: '#a7c1d9' }} />
        </Stage>
        <section className="panel">
          <h1>Welches iPhone ist das?</h1>
          <p className="help">Beantworte ein paar Fragen zu Aussehen und Farbe. Das iPhone muss dafür nicht eingeschaltet sein.</p>
          <button className="primary" onClick={() => setStarted(true)}>Los geht’s</button>
          <ModelNumberForm onFound={setPicked} />
          <footer>Kennt {catalog.devices.length} Modelle von 2007 bis 2026. Unabhängiges Projekt, nicht mit Apple verbunden.</footer>
        </section>
      </main>
    )

  const final: { device: Device; color?: DeviceColor }[] | null = picked ? [{ device: picked }] : question ? null : results
  const single = final?.length === 1 ? final[0] : null
  const family = valueOf(steps, COLOR) as keyof typeof FAMILY_INFO | undefined
  const look: PhoneLook = single
    ? lookOf(single.device, single.color?.hex)
    : {
        front: valueOf(steps, 'front'),
        camera: valueOf(steps, 'camera'),
        size: valueOf(steps, 'size'),
        hex: valueOf(steps, SHADE) ?? (family && FAMILY_INFO[family].hex),
      }

  return (
    <main>
      <Stage hex={look.hex}>
        <Phone side="front" look={look} />
        <Phone side="back" look={look} />
      </Stage>
      <section className="panel">
        <nav>
          <button onClick={back}>← Zurück</button>
          {question && !picked && <span>{results.length > 1 ? `Noch ${results.length} Modelle möglich` : 'Fast geschafft'}</span>}
          <button onClick={reset}>Von vorn</button>
        </nav>
        {final ? (
          <ResultView results={final} sure={!!picked} onPick={setPicked} />
        ) : (
          question && (
            <QuestionView
              key={question.id}
              question={question}
              onAnswer={(value, label) =>
                setSteps([...steps, { questionId: question.id, value, label, shades: question.id === SHADE ? question.options.map((o) => o.value) : undefined }])
              }
            />
          )
        )}
        {steps.length > 0 && !picked && (
          <div className="history">
            <span>Deine Antworten, zum Ändern antippen:</span>
            {steps.map((s, i) => <button key={s.questionId} onClick={() => setSteps(steps.slice(0, i))}>{s.label}</button>)}
          </div>
        )}
      </section>
    </main>
  )
}
