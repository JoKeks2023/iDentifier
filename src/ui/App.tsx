import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { brandOf, brands, catalogOf, catalogs } from '../data/catalogs'
import { colorName } from '../data/facts'
import { deviceOf, keyOf } from '../data/find'
import { traitOf, type Brand, type Catalog, type Device, type DeviceColor } from '../data/types'
import { FAMILY_INFO } from '../engine/color'
import { COLOR, findByNumber, getResult, MAX_MATCHES, nextQuestion, SHADE, UNKNOWN, type Answer, type Question } from '../engine/engine'
import { language, t, tq, type Lang } from '../i18n'
import { indefinite } from '../i18n/article'
import { artFor, artOf } from './art'
import { Console } from './Consoles'
import { XboxPad } from './Controllers'
import { Doubt } from './Doubt'
import { Echo } from './Echo'
import { BoseAudio } from './BoseAudio'
import { BoseSpeaker } from './BoseSpeaker'
import { Jbl } from './Jbl'
import { Browse, LanguageHint, SiteFooter, SiteHeader, Stage } from './Frame'
import { Kindle } from './Kindle'
import { Paints } from './kit'
import { Laptop } from './Laptop'
import { ComparePage, DevicePage, DeviceRow, PageLink, pageMeta, SearchBox, SearchPage, unknownNumber, type Navigate } from './Pages'
import { Phone } from './Phone'
import { Galaxy } from './Galaxy'
import { Huawei } from './Huawei'
import { HuaweiWear } from './HuaweiWear'
import { SonyAudio } from './SonyAudio'
import { Xiaomi } from './Xiaomi'
import { Pixel } from './Pixel'
import { SubmitPage } from './SubmitPage'
import { MAX_COMPARE, parseLocation, urlOf, type Page } from './route'

type Step = Answer
interface Match {
  device: Device
  color?: DeviceColor
}

const valueOf = (steps: Step[], id: string) => steps.find((s) => s.questionId === id && s.value !== UNKNOWN)?.value
/** Fragen, deren Antworten sich am besten als Bilder nebeneinander zeigen lassen */
const PICTURES = ['front', 'camera', 'top', 'frontCamera', 'crown', 'type', 'stem', 'form', 'edge', 'kind', 'body', 'controls', 'clip', 'shape', 'box', 'remote', 'print', 'look', 'shell', 'frame', 'thing', 'end', 'tagText', 'numpad', 'radius', 'band', 'pencilText', 'opening', 'bar', 'flash', 'sensor', 'wing', 'held', 'pixelwatch:back', 'pixelwatch:border', 'pixelbuds:body', 'galaxywatch:bezel', 'galaxywatch:buttons', 'galaxywatch:keys', 'galaxywatch:border', 'galaxywatch:marks', 'galaxywatch:back', 'galaxytab:notch', 'galaxytab:pen', 'galaxybuds:stalk', 'galaxybuds:tips', 'galaxybuds:light', 'galaxybuds:case', 'galaxybuds:lid', 'galaxybuds:mics', 'galaxy:cover', 'galaxy:hinges', 'galaxy:keys', 'galaxy:home', 'galaxy:selfie', 'galaxy:corners', 'galaxy:rings', 'galaxy:bezel', 'galaxy:texture', 'galaxy:sim', 'galaxy:port', 'galaxy:pen', 'galaxy:jack', 'galaxy:back', 'galaxy:finish', 'galaxy:pattern', 'galaxy:module', 'galaxy:ringcolor', 'echo:stand', 'echo:inch', 'echo:face', 'echo:cover', 'echo:light', 'echo:keys', 'echo:volume', 'echo:clock', 'echo:size', 'echo:width', 'echo:cutout', 'echo:glass', 'echo:rim', 'echo:jack', 'firetv:port', 'firetv:length', 'firetv:breadth', 'firetv:sides', 'firetv:slot', 'firetv:volume', 'firetv:apps', 'firetv:numbers', 'firetv:alexa', 'kindle:power', 'kindle:rim', 'kindle:back', 'kindle:word', 'kindle:board', 'kindle:grip', 'kindle:surface', 'kindle:edges', 'firetablet:keys', 'firetablet:speakers', 'xiaomi:popup', 'xiaomi:selfie', 'xiaomi:mini', 'xiaomi:biglens', 'xiaomi:field', 'xiaomi:jack', 'xiaomi:port', 'xiaomi:infrared', 'xiaomi:finish', 'huawei:folding', 'huawei:hub', 'huawei:biglens', 'huawei:flow', 'huawei:selfie', 'huawei:jack', 'huawei:port', 'huawei:finish', 'huaweiwear:keys', 'huaweiwear:scale', 'huaweiwear:width', 'huaweiwear:tips', 'huaweiwear:stalk', 'huaweiwear:case', 'huaweiwear:denim', 'sonyaudio:label', 'sonyaudio:fold', 'sonyaudio:playkeys', 'sonyaudio:keys', 'sonyaudio:power', 'sonyaudio:nfc', 'sonyaudio:port', 'sonyaudio:portside', 'sonyaudio:jack', 'sonyaudio:padding', 'sonyaudio:logo', 'sonyaudio:press', 'sonyaudio:case', 'sonyaudio:lid', 'sonyaudio:casebutton', 'sonyaudio:opener', 'sonyaudio:finish', 'beats:port', 'beats:jack', 'beats:word', 'beats:bkey', 'beats:dots', 'beats:metal', 'beats:knit', 'beats:turn', 'beats:screws', 'beats:hold', 'beats:plug', 'beats:blocks', 'beats:magnet', 'beats:keys', 'beats:button', 'beats:casesize', 'beats:slide', 'beats:strap', 'boseaudio:power', 'boseaudio:jack', 'boseaudio:controls', 'boseaudio:leftkey', 'boseaudio:fold', 'boseaudio:yoke', 'boseaudio:logo', 'boseaudio:holes', 'boseaudio:hold', 'boseaudio:case', 'boseaudio:opener', 'boseaudio:finish', 'boseaudio:lid', 'boseaudio:stand', 'boseaudio:qi', 'boseaudio:plug', 'boseaudio:wire', 'boseaudio:press', 'boseaudio:pulse', 'boseaudio:buds', 'boseaudio:lens', 'boseaudio:gloss', 'bosespeaker:house', 'bosespeaker:width', 'bosespeaker:height', 'bosespeaker:tvform', 'bosespeaker:span', 'bosespeaker:glass', 'bosespeaker:hdmi', 'bosespeaker:mic', 'bosespeaker:grille', 'bosespeaker:charge', 'bosespeaker:aux', 'bosespeaker:strap', 'bosespeaker:mark', 'bosespeaker:flap', 'bosespeaker:screen', 'bosespeaker:pins', 'bosespeaker:battery', 'bosespeaker:disc', 'bosespeaker:lid', 'bosespeaker:plinth', 'bosespeaker:volume', 'bosespeaker:mesh', 'jblspeaker:length', 'jblspeaker:socket', 'jblspeaker:connect', 'jblspeaker:jack', 'jblspeaker:usb', 'jblspeaker:cover', 'jblspeaker:logo', 'jblspeaker:flap', 'jblspeaker:loop', 'jblspeaker:lights', 'jblspeaker:thick', 'jblspeaker:width', 'jblspeaker:hook', 'jblspeaker:pulse', 'jblspeaker:grip', 'nest:power', 'nest:wall', 'nest:inch', 'nest:eye', 'nest:rim', 'nest:mics', 'nest:lan', 'nest:ring', 'nest:seam', 'nest:level', 'nest:plate', 'nest:hatch', 'nest:mount', 'nest:cord', 'nest:plug', 'nest:length', 'nest:face', 'nest:tall', 'chromecast:mark', 'chromecast:finish', 'chromecast:output', 'chromecast:magnet', 'chromecast:width', 'chromecast:socket', 'nintendo-controller:keys', 'nintendo-controller:layout', 'nintendo-controller:side', 'nintendo-controller:rail', 'nintendo-controller:plug', 'nintendo-controller:inside', 'playstation-controller:middle', 'playstation-controller:bead', 'playstation-controller:tops', 'playstation-controller:mark', 'playstation-controller:lamp', 'playstation-controller:slit', 'playstation-controller:rear', 'xbox-controller:middle', 'xbox-controller:extra', 'xbox-controller:cross', 'xbox-controller:bw', 'xbox-controller:accent', 'xbox-controller:rear', 'surface:plug', 'surface:usb', 'surface:win', 'surface:stand', 'surface:rear', 'surface:lens', 'surface:corners', 'surface:card']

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
  // Manche Marken drucken keine Nummer auf, dann hilft nur der Hinweis.
  if (!example) return <p className="help">{help}</p>
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const devices = findByNumber(catalogs, input)
    if (devices.length) onFound(devices)
    else setFailed(true)
  }
  return (
    <form className="lookup" onSubmit={submit}>
      <label htmlFor="model-number">{t('Modellnummer bekannt?')}</label>
      <div>
        <input
          id="model-number"
          value={input}
          onChange={(e) => { setInput(e.target.value); setFailed(false) }}
          placeholder={t('z. B. {example}', { example })}
          autoComplete="off"
          autoCapitalize="characters"
          aria-describedby="model-help"
        />
        <button type="submit" className="secondary">{t('Suchen')}</button>
      </div>
      <p id="model-help" role={failed ? 'alert' : undefined} className={failed ? 'error' : undefined}>
        {failed ? `${t('Diese Nummer kenne ich nicht.')} ${unknownNumber()}` : help}
      </p>
    </form>
  )
}

function QuestionView({ catalog, question, onAnswer }: { catalog: Catalog; question: Question; onAnswer: (value: string) => void }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus({ preventScroll: true }), [question.id])
  const layout = question.id === COLOR || question.id === SHADE ? 'swatches' : PICTURES.includes(question.id) || PICTURES.includes(`${catalog.id}:${question.id}`) ? 'pictures' : 'list'
  const Art = artFor(catalog.id).Option
  const [all, setAll] = useState(false)
  return (
    <>
      <h1 ref={heading} tabIndex={-1}>{question.text}</h1>
      {question.help && <p className="help">{question.help}</p>}
      <div className={`options ${layout}`} data-catalog={catalog.id} data-question={question.id}>
        {[...question.options, ...(all ? question.more ?? [] : [])].map((o) => (
          <button key={o.value} onClick={() => onAnswer(o.value)}>
            {o.swatch ? <i style={{ background: o.swatch }} /> : <Art question={question.id} value={o.value} />}
            <span><b>{o.label}</b>{o.hint && <small>{o.hint}</small>}</span>
          </button>
        ))}
      </div>
      {!all && !!question.more?.length && <button className="unknown" onClick={() => setAll(true)}>{t('Nichts davon passt')}</button>}
      <button className="unknown" onClick={() => onAnswer(UNKNOWN)}>{t('Weiß ich nicht')}</button>
    </>
  )
}

function DeviceFacts({ device, color }: Match) {
  return (
    <dl>
      <div><dt>{t('Erschienen')}</dt><dd>{device.year}</dd></div>
      {color && device.colors.length > 1 && <div><dt>{t('Farbe')}</dt><dd>{t('vermutlich {color}', { color: colorName(device, color) })}</dd></div>}
      <div>
        <dt>{device.colors.length > 1 ? t('Farben') : t('Farbe')}</dt>
        <dd className="colors">
          {device.colors.map((c) => <span key={c.name}><i style={{ background: c.hex }} />{colorName(device, c)}</span>)}
        </dd>
      </div>
      {(device.modelNumbers.length > 0 || brandOf(catalogOf(device)).numberExample) && <div><dt>{device.modelNumbers.length > 1 ? t('Modellnummern') : t('Modellnummer')}</dt><dd>{device.modelNumbers.join(', ') || t('noch nicht erfasst')}</dd></div>}
      {device.caseNumbers && <div><dt>{t('Ladecase')}</dt><dd>{device.caseNumbers.join(', ')}</dd></div>}
      {device.identifiers && <div><dt>{t('Kennung')}</dt><dd>{device.identifiers.join('; ')}</dd></div>}
    </dl>
  )
}

function leadText(device: Device, byNumber: boolean) {
  const { isPlural, article: usual = 'ein' } = catalogOf(device)
  if (isPlural) return byNumber ? t('Laut Nummer sind es') : t('Das sind sehr wahrscheinlich')
  const article = language() === 'en' ? indefinite(t(device.name)) : (device.article ?? usual)
  return byNumber ? t('Laut Nummer ist es {article}', { article }) : t('Das ist sehr wahrscheinlich {article}', { article })
}

/** Unterscheidet baugleiche Geräte über die Nummer, die auf ihnen steht. */
function NumberChoice({ matches, onFound }: { matches: Match[]; onFound: (d: Device[]) => void }) {
  const devices = matches.map((m) => m.device)
  const numbers = [...new Set(devices.flatMap((d) => d.modelNumbers))].sort()
  const owners = (n: string) => devices.filter((d) => d.modelNumbers.includes(n))
  if (!numbers.some((n) => owners(n).length < devices.length)) return null
  return (
    <div className="numbers">
      <h2>{t('Welche Modellnummer hat dein Gerät?')}</h2>
      <div>{numbers.map((n) => <button key={n} onClick={() => onFound(owners(n))}>{n}</button>)}</div>
    </div>
  )
}

/** Widerspricht sich kein bekanntes Merkmal, sind die Geräte von außen kaum zu unterscheiden. */
const lookAlike = (matches: Match[]) =>
  matches.every((a) => matches.every((b) => Object.keys(a.device.traits).every((id) => {
    const [x, y] = [a, b].map(({ device, color }) => traitOf(device, id, color))
    return x === undefined || y === undefined || [x].flat().some((v) => [y].flat().includes(v))
  })))

const colorIndex = ({ device, color }: Match) => (color ? device.colors.indexOf(color) : undefined)

function ResultView({ matches, byNumber, help, example, onFound, open }: { matches: Match[]; byNumber: boolean; help: string; example: string; onFound: (d: Device[]) => void; open: Navigate }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus({ preventScroll: true }), [matches])
  if (matches.length > MAX_MATCHES)
    return (
      <>
        <h1 ref={heading} tabIndex={-1}>{t('Das reicht noch nicht')}</h1>
        <p className="help">{t('Mit diesen Antworten kommen noch {n} Modelle in Frage. Geh ein paar Fragen zurück oder such über die Modellnummer.', { n: matches.length })}</p>
        <NumberForm help={help} example={example} onFound={onFound} />
      </>
    )
  if (matches.length === 1) {
    const [{ device, color }] = matches
    return (
      <>
        <p className="lead">{leadText(device, byNumber)}</p>
        <h1 ref={heading} tabIndex={-1} className="result" data-long={t(device.name).length > 18}>{t(device.name)}</h1>
        <DeviceFacts device={device} color={color} />
        <div className="actions">
          <PageLink className="button primary" page={{ kind: 'device', key: keyOf(device), color: colorIndex({ device, color }) }} go={open}>{t('Alle Daten ansehen')}</PageLink>
          <PageLink className="button" page={{ kind: 'compare', keys: [keyOf(device)] }} go={open}>{t('Vergleichen')}</PageLink>
        </div>
        {device.tip && !byNumber && !['macbook', 'desktop'].includes(catalogOf(device).id) && <p className="tip"><b>{t('Zur Sicherheit:')}</b> {t(device.tip)}</p>}
      </>
    )
  }
  const tips = [...new Set(matches.map((m) => m.device.tip).filter(Boolean))]
  const sorted = [...matches].sort((a, b) => b.device.year - a.device.year)
  return (
    <>
      <h1 ref={heading} tabIndex={-1}>{t('Es ist eins von diesen {n}', { n: matches.length })}</h1>
      <p className="help">{byNumber ? t('Diese Nummer gilt für mehrere Modelle.') : lookAlike(matches) ? t('Von außen sehen sie fast gleich aus.') : t('Deine Antworten passen zu mehreren Geräten.')}</p>
      {!byNumber && <NumberChoice matches={matches} onFound={onFound} />}
      <ul className="matches">
        {sorted.map(({ device, color }) => (
          <li key={device.id}>
            <DeviceRow device={device} color={colorIndex({ device, color })} go={open} note={<>{device.year}{color && ` · ${colorName(device, color)}`}{device.modelNumbers.length > 0 && ` · ${device.modelNumbers.join(', ')}`}</>} />
          </li>
        ))}
      </ul>
      <div className="actions"><PageLink className="button" page={{ kind: 'compare', keys: sorted.slice(0, MAX_COMPARE).map((m) => keyOf(m.device)) }} go={open}>{sorted.length > MAX_COMPARE ? t('Die ersten {n} vergleichen', { n: MAX_COMPARE }) : t('Alle Daten vergleichen')}</PageLink></div>
      {tips.map((tip) => <p className="tip" key={tip}><b>{t('Unterschied:')}</b> {t(tip!)}</p>)}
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
const currentView = () => saved()?.view ?? takeAlong() ?? pageView(parseLocation(window.location))

/** Beim Wechsel der Sprache geht das angefangene Quiz mit auf die andere Seite. */
const LUGGAGE = 'identifier-quiz'
function carry(view: View, lang: Lang) {
  try { sessionStorage.setItem(LUGGAGE, JSON.stringify({ lang, view })) } catch { /* Dann beginnt das Quiz von vorn */ }
}
function takeAlong(): View | undefined {
  try {
    const { lang, view } = JSON.parse(sessionStorage.getItem(LUGGAGE) ?? '{}')
    return lang === language() && !parseLocation(window.location) ? view : undefined
  } catch {
    return undefined
  }
}

/** Kurzer Text einer Antwort für die Liste unter der Frage, immer in der Sprache der Seite */
function answerLabel(catalog: Catalog, steps: Step[], i: number) {
  const { questionId, value } = steps[i]
  const known = catalog.questions.find((q) => q.id === questionId)
  const topic = known?.topic && `${tq(questionId, known.topic)}: `
  if (value === UNKNOWN) return `${topic ?? ''}${t('Weiß nicht')}`
  if (questionId === COLOR) return t(FAMILY_INFO[value as keyof typeof FAMILY_INFO].label)
  // Die Namen eines Farbtons stehen nur in der Frage selbst.
  if (!known) return nextQuestion(catalog, steps.slice(0, i))?.options.find((o) => o.value === value)?.label ?? t('Farbton')
  return `${topic ?? ''}${tq(questionId, known.options.find((o) => o.value === value)?.label ?? value)}`
}

const heroPixel: Record<string, string> = { camera: 'pill', lenses: '3', bar: 'part', size: 'l' }
const PixelHero = () => <Pixel side="back" trait={(id) => heroPixel[id]} hex="#5468b8" />

const heroUltra: Record<string, string> = { front: 'hole', camera: 'loose', lenses: '4', corners: 'square', pen: 'yes', rings: 'thin' }
const heroFold: Record<string, string> = { front: 'fold', cover: 'big' }

const hero = (traits: Record<string, string>, hex: string) => <Console trait={(id) => traits[id]} hex={hex} />
const heroKindle: Record<string, string> = { type: 'touch', size: 'm', front: 'flush', rim: 'black', warm: 'yes' }
/** Zwei typische Geräte je Marke für deren Auswahlseite: erst das große, dann das kleine */
const BRAND_ART: Record<string, () => ReactNode> = {
  apple: () => <><Laptop look={{ top: 'notch', size: '17', hex: '#c8d6e2' }} /><Phone side="back" look={{ camera: 'triple-bar', size: 'l', hex: '#f77e2d' }} /></>,
  google: () => <><Laptop look={{ top: 'plain', size: '17', hex: '#eccdc2' }} /><PixelHero /></>,
  samsung: () => <><Galaxy side="front" trait={(id) => heroFold[id]} hex="#3f4e78" /><Galaxy side="back" trait={(id) => heroUltra[id]} hex="#b9c6dc" /></>,
  amazon: () => <><Kindle side="front" trait={(id) => heroKindle[id]} hex="#2a2b2d" /><Echo trait={(id) => ({ form: 'ball', size: 'l', light: 'bottom', keys: 'top' })[id]} hex="#4a5f78" /></>,
  xiaomi: () => <><Xiaomi side="front" trait={(id) => ({ front: 'hole', size: 'l' })[id]} hex="#2b2d31" /><Xiaomi side="back" trait={(id) => ({ camera: 'circle', lenses: '4', size: 'l' })[id]} hex="#e8824a" /></>,
  huawei: () => <><Huawei side="back" trait={(id) => ({ camera: 'triangle', lenses: '3', size: 'l' })[id]} hex="#5f8f7c" /><HuaweiWear trait={(id) => ({ kind: 'round', keys: 'crown', size: 's' })[id]} hex="#c9ccd2" /></>,
  sony: () => <><SonyAudio side="main" trait={(id) => ({ kind: 'over', fold: 'yes' })[id]} hex="#2b3650" /><SonyAudio side="main" trait={(id) => ({ kind: 'buds', press: 'no' })[id]} hex="#d9d5cd" /></>,
  bose: () => <><BoseAudio side="main" trait={(id) => ({ kind: 'over', yoke: 'shiny' })[id]} hex="#c8bcad" /><BoseSpeaker trait={(id) => ({ form: 'pillow', strap: 'loop', mark: 'dots' })[id]} hex="#4a7f97" /></>,
  jbl: () => <><Jbl trait={(id) => ({ form: 'roll', length: 'm', logo: 'large', connect: 'infinity' })[id]} hex="#c4272f" /><Jbl trait={(id) => ({ form: 'clip', hook: 'frame', shape: 'oval' })[id]} hex="#2fa4a4" /></>,
  nintendo: () => <>{hero({ held: 'wide', joycon: 'yes', stand: 'narrow' }, '#1fb6d9')}{hero({ box: 'cube' }, '#5a5596')}</>,
  playstation: () => <>{hero({ box: 'ps5' }, '#f1f1f0')}{hero({ held: 'psp', mic: 'yes' }, '#2a2b2e')}</>,
  xbox: () => <>{hero({ box: 'seriesx' }, '#2a2b2e')}<XboxPad trait={(id) => ({ middle: 'flush', extra: 'share', cross: 'dish' })[id]} hex="#2266c8" /></>,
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
        <h1>{t('Welches Gerät ist das?')}</h1>
        <p className="help">{t('Beantworte ein paar Fragen zu Aussehen und Farbe. Das Gerät muss dafür nicht eingeschaltet sein. Von welcher Marke ist es?')}</p>
        <div className="choose">
          {brands.map((b) => <button key={b.id} className="primary" onClick={() => onPick(b)}>{t(b.label)}<small>{t(b.hint)}</small></button>)}
        </div>
        <SearchBox
          label={t('Oder direkt suchen')}
          placeholder={t('Name oder Modellnummer')}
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
    // Was mitgebracht wurde, gehört ab jetzt zu diesem Eintrag im Verlauf.
    if (!saved()) window.history.replaceState({ view, depth: 0 }, '')
    try { sessionStorage.removeItem(LUGGAGE) } catch { /* Ohne Speicher gibt es nichts wegzuräumen */ }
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
      <Paints />
      <LanguageHint page={view.page} />
      <SiteHeader page={view.page} home={home} go={open} onLanguage={(lang) => view.page || carry(view, lang)} />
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
      <main className={['amazon', 'bose', 'jbl', 'nintendo', 'playstation', 'xbox'].includes(brand.id) ? 'start duo' : 'start'}>
        <Stage>
          {(BRAND_ART[brand.id] ?? BRAND_ART.apple)()}
        </Stage>
        <section className="panel">
          <div className="bar"><button onClick={back}>← {t('Zurück')}</button></div>
          <h1>{t('Was hast du vor dir?')}</h1>
          <div className="choose">
            {brand.catalogs.map((c) => <button key={c.id} className="primary" onClick={() => go({ brandId: brand.id, catalogId: c.id, steps: [] })}>{t(c.label)}{c.hint && <small>{t(c.hint)}</small>}</button>)}
          </div>
          <NumberForm example={brand.numberExample} help={t('Sie steht auf dem Gerät oder in den Einstellungen.')} onFound={setFound} />
          <footer>{t('Kennt {list}.', { list: new Intl.ListFormat(language()).format(brand.catalogs.map((c) => `${c.devices.length} ${c.plural ? t(c.plural) : `${t(c.label)}s`}`)) })}</footer>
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
          <button onClick={back}>← {t('Zurück')}</button>
          {!matches && <span>{candidates.length > 1 ? t('Noch {n} Modelle möglich', { n: candidates.length }) : t('Fast geschafft')}</span>}
          <button onClick={reset}>{t('Von vorn')}</button>
        </div>
        {matches ? (
          <ResultView matches={matches} byNumber={!!found} help={t(shownCatalog.numberHelp)} example={brandOf(shownCatalog).numberExample} onFound={setFound} open={open} />
        ) : (
          catalog && question && (
            <QuestionView
              key={question.id}
              catalog={catalog}
              question={question}
              onAnswer={(value) => setSteps([...steps, { questionId: question.id, value, shades: question.id === SHADE ? question.options.map((o) => o.value) : undefined }])}
            />
          )
        )}
        {catalog && !found && matches && matches.length <= MAX_MATCHES && steps.length > 0 && (
          <Doubt catalog={catalog} answers={steps} label={(i) => answerLabel(catalog, steps, i)} open={open} onJump={(i) => setSteps(steps.slice(0, i))} />
        )}
        {catalog && steps.length > 0 && !found && (
          <div className="history">
            <span>{t('Deine Antworten, zum Ändern antippen:')}</span>
            {steps.map((s, i) => <button key={s.questionId} onClick={() => setSteps(steps.slice(0, i))}>{answerLabel(catalog, steps, i)}</button>)}
          </div>
        )}
      </section>
    </main>
  )
}
