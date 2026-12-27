import { Lit, RoundScreen } from './kit'
type Trait = (id: string) => string | undefined
type Props = { trait: Trait; hex?: string }

const LINE = { stroke: '#000', strokeOpacity: 0.3, strokeWidth: 1.5 }
const DARK = '#17181b'
const PLAIN = '#dfe3ea'
const Unknown = ({ x, y, size = 34, fill = '#0c0c0e' }: { x: number; y: number; size?: number; fill?: string }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight="600" fill={fill} fillOpacity=".6">?</text>
)
const one = (question: string, value: string, rest: Record<string, string> = {}): Trait => (id) => (id === question ? value : rest[id])

/* Uhren. Mitte bei 60/85, das Gehäuse ist 88 breit. */

const at = (angle: number, r: number) => [60 + r * Math.cos((angle * Math.PI) / 180), 85 + r * Math.sin((angle * Math.PI) / 180)]

function Button({ kind, angle, cushion, hex }: { kind?: string; angle: number; cushion: boolean; hex: string }) {
  const [x, y] = cushion ? [105, 85 + angle * 0.72] : at(angle, 45)
  const turn = `translate(${x} ${y})${cushion ? '' : ` rotate(${angle})`}`
  if (kind === 'round')
    return <g transform={turn}><Lit><rect x="-2" y="-3.5" width="6" height="7" fill={hex} {...LINE} /></Lit><Lit><rect x="3" y="-7" width="6.5" height="14" rx="2" fill={hex} {...LINE} /></Lit></g>
  if (kind === 'wide')
    return <g transform={turn}><rect x="-3" y="-10" width="9" height="20" rx="3.5" fill="#3a3b40" {...LINE} />{[-5, 0, 5].map((d) => <path key={d} d={`M1 ${d}h4`} stroke="#8b8e96" strokeWidth="1.3" />)}</g>
  return <Lit><rect transform={turn} x="-2" y="-8" width="6" height="16" rx="2.6" fill={hex} {...LINE} /></Lit>
}

/** Bei drei Tasten sitzt eine Schnelltaste in der Mitte, bei der Ultra ist sie orange. */
const QuickButton = ({ orange, hex }: { orange: boolean; hex: string }) => <><rect x="100" y="77" width="9" height="16" rx="4" fill={orange ? '#f0772b' : hex} {...LINE} /><circle cx="105.5" cy="85" r="2.2" fill="#000" fillOpacity=".3" /></>

function Case({ trait, hex = '#ffffff', side }: Props & { side: 'front' | 'back' }) {
  const cushion = trait('shape') === 'cushion'
  const own = trait('strap') === 'own'
  const three = trait('buttons') === '3'
  const w = own ? 27 : 20
  const strap = (sign: number) => `M${60 - w} ${85 + sign * 36}l3 ${sign * 48}h${2 * w - 6}l3 ${sign * -48}z`
  return (
    <g>
      <path d={strap(-1) + strap(1)} fill="#eceae5" {...LINE} />
      {!own && !cushion && [-1, 1].map((sign) => [-1, 1].map((x) => <Lit key={`${sign}${x}`}><path d={`M${60 + x * 34} ${85 + sign * 24}L${60 + x * 28} ${85 + sign * 50}h${-x * 7}L${60 + x * 16} ${85 + sign * 36}z`} fill={hex} {...LINE} /></Lit>))}
      <g transform={side === 'back' ? 'translate(120 0) scale(-1 1)' : undefined}>
        {[-1, 1].map((sign) => <Button key={sign} kind={trait('keys')} angle={sign * (three ? 34 : 27)} cushion={cushion} hex={hex} />)}
        {three && <QuickButton orange={trait('bezel') === 'ring'} hex={hex} />}
      </g>
      {cushion ? <Lit><rect x="16" y="41" width="88" height="88" rx="30" fill={hex} {...LINE} /></Lit> : <Lit><circle cx="60" cy="85" r="44" fill={hex} {...LINE} /></Lit>}
    </g>
  )
}

function Ring({ trait, hex = '#ffffff' }: Props) {
  // Bei den großen Uhren mit griffigen dunklen Tasten ist der Drehring immer schwarz.
  const fill = trait('keys') === 'wide' && trait('size') === 'l' ? '#26272a' : hex
  const ink = parseInt(fill.slice(1, 3), 16) < 90 ? '#d9dbe0' : '#000'
  const marks = trait('marks')
  // Nur bei der Gear S2 ist der Drehring glatt
  const smooth = trait('strap') === 'own' && trait('shape') === 'round'
  return (
    <g>
      <circle cx="60" cy="85" r="41.5" fill={fill} {...LINE} />
      {trait('bezel') === 'rotate' ? (
        <>
          {!smooth && Array.from({ length: 60 }, (_, i) => <path key={i} d={`M${at(i * 6, 40.8).join(' ')}L${at(i * 6, 38.6).join(' ')}`} stroke={ink} strokeOpacity=".5" strokeWidth="1" />)}
          {marks === 'yes' && ['15', '30', '45', '60'].map((n, i) => { const [x, y] = at(i * 90, 35.2); return <text key={n} x={x} y={y + 2.6} textAnchor="middle" fontSize="7.5" fontWeight="700" fill={ink} fillOpacity=".85">{n}</text> })}
        </>
      ) : <circle cx="60" cy="85" r="38.5" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1.6" />}
    </g>
  )
}

function WatchFront({ trait, hex }: Props) {
  const bezel = trait('bezel')
  const ring = bezel === 'rotate' || bezel === 'ring'
  const glass = !ring ? 41 : trait('marks') === 'yes' ? 30 : bezel === 'ring' ? 35.5 : 34
  const border = trait('border')
  const r = glass - (border === 'wide' ? (ring ? 5 : 9.5) : border === 'thin' ? 3.5 : ring ? 3 : 6)
  return (
    <g>
      <Case trait={trait} hex={hex} side="front" />
      {ring && <Ring trait={trait} hex={hex} />}
      <circle cx="60" cy="85" r={glass} fill="#0c0c0e" />
      <RoundScreen x={60} y={85} r={r} />
      {bezel === undefined && <Unknown x={60} y={82} />}
    </g>
  )
}

/** Ältere Pulsmesser. Belegt ist, wie viele Lichter und Felder es sind, die genaue Lage ist vereinfacht. */
function Sensor({ fields }: { fields: string }) {
  const n = Number(fields)
  const field = (x: number, y: number, size: number, angle = 0) => <rect key={`${x}${y}`} x={x - size / 2} y={y - size / 2} width={size} height={size} rx="1.8" transform={`rotate(${angle} ${x} ${y})`} fill="#39425a" stroke="#8f9ab8" strokeWidth="1" />
  return (
    <g>
      <circle cx="60" cy="85" r="21" fill="#0c0c0e" stroke="#5d6270" strokeWidth="1.2" />
      {n === 1 ? <>{field(60, 85, 10)}{[46, 74].map((x) => <circle key={x} cx={x} cy="85" r="3.6" fill="#5fd08a" />)}</> : (
        <>
          {Array.from({ length: n }, (_, i) => { const angle = (i * 360) / n; const [x, y] = at(angle, n === 4 ? 12 : 14.5); return field(x, y, n === 4 ? 9 : 6.5, angle) })}
          <circle cx="60" cy="85" r="4" fill="#5fd08a" />
        </>
      )}
    </g>
  )
}

function WatchBack({ trait, hex }: Props) {
  const modern = trait('store') === 'yes'
  const sensor = trait('sensor')
  const dots = Array.from({ length: 8 }, (_, i) => at(i * 45 + 22.5, 21))
  return (
    <g>
      <Case trait={trait} hex={hex} side="back" />
      <circle cx="60" cy="85" r={modern ? 36 : 33} fill={DARK} stroke="#7d818c" strokeWidth="1.2" />
      {modern ? (
        <>
          <circle cx="60" cy="85" r="30.5" fill="none" stroke="#6b6e78" strokeWidth="4" strokeDasharray="86 10" />
          {dots.map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="3.6" fill="#39425a" stroke="#7d87a5" strokeWidth=".8" />)}
          <circle cx="60" cy="85" r="8" fill="#2b3040" stroke="#5d6270" />
          <circle cx="60" cy="85" r="3.4" fill="#5fd08a" />
        </>
      ) : sensor ? <Sensor fields={sensor} /> : <Unknown x={60} y={97} fill="#fff" />}
    </g>
  )
}

const WATCH_SCALE: Record<string, string> = { s: '.88', m: '.94', l: '1' }

export function GalaxyWatch({ trait, hex = '#ffffff', side }: Props & { side: 'front' | 'back' }) {
  return (
    <svg viewBox="4 0 112 170" style={{ scale: WATCH_SCALE[trait('size') ?? 'm'] }} aria-hidden="true">
      {side === 'front' ? <WatchFront trait={trait} hex={hex} /> : <WatchBack trait={trait} hex={hex} />}
    </svg>
  )
}

/** Kleine Zeichnungen zu Antwortmöglichkeiten, falls es welche gibt. */
export function GalaxyWatchOptionArt({ question, value }: { question: string; value: string }) {
  const front = (trait: Trait, box = '4 32 112 106') => <svg viewBox={box} aria-hidden="true"><WatchFront trait={trait} hex={PLAIN} /></svg>
  switch (question) {
    case 'bezel':
      return (
        <svg viewBox="4 32 112 106" aria-hidden="true">
          <WatchFront trait={one(question, value)} hex={PLAIN} />
          {value === 'rotate' && <><path d="M41 66a27 27 0 0 1 38 0" fill="none" stroke="#e0342f" strokeWidth="4.5" strokeLinecap="round" /><path d="M85.5 72.5l-12 -1.5l8.5 -9.5z" fill="#e0342f" /></>}
        </svg>
      )
    case 'shape':
      return front(one(question, value, { bezel: 'none', border: 'wide', strap: value === 'cushion' ? 'own' : '20' }), '4 20 112 130')
    case 'buttons':
      return front(one(question, value, { bezel: 'none' }), '58 40 58 90')
    case 'keys':
      return <svg viewBox="70 44 48 82" aria-hidden="true"><WatchFront trait={one(question, value, { bezel: value === 'flat' ? 'none' : 'rotate' })} hex={PLAIN} /></svg>
    case 'border':
      return front(one(question, value, { bezel: 'none' }))
    case 'marks':
      return front(one(question, value, { bezel: 'rotate' }))
    case 'sensor':
      return <svg viewBox="24 49 72 72" aria-hidden="true"><WatchBack trait={one(question, value, { strap: '20' })} hex={PLAIN} /></svg>
    case 'strap':
      return front(one(question, value, { bezel: 'none' }), '4 0 112 90')
    default:
      return null
  }
}

/* Ohrhörer. Gezeichnet wird der linke, der rechte ist gespiegelt. */

const Tip = () => <ellipse cx="52" cy="60" rx="11" ry="9" transform="rotate(35 52 60)" fill="#c9cbd1" {...LINE} />
const Shine = () => <path d="M22 38q5-9 14-9" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="3" strokeLinecap="round" />

function Bud({ trait, hex = '#ffffff' }: Props) {
  const form = trait('form')
  const mics = trait('mics')
  switch (form) {
    case 'bean':
      return (
        <g transform="rotate(14 34 64)">
          <Lit><path d="M34 26c17 0 25 12 21 25c-3 9-3 15 0 25c4 14-5 26-21 26s-23-13-21-28c1-7 1-14 0-21c-2-15 6-27 21-27z" fill={hex} {...LINE} /></Lit>
          <ellipse cx="35" cy="45" rx="9" ry="10" fill="#000" fillOpacity=".12" />
          <ellipse cx="35" cy="83" rx="9" ry="10" fill="#000" fillOpacity=".12" />
          <path d="M23 40q3-8 10-9" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="3" strokeLinecap="round" />
        </g>
      )
    case 'clip':
      return (
        <g>
          <path d="M45 88C68 80 66 34 38 34" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="13" strokeLinecap="round" />
          <path d="M45 88C68 80 66 34 38 34" fill="none" stroke={hex} strokeWidth="10.5" strokeLinecap="round" />
          <Lit><circle cx="32" cy="40" r="15" fill={hex} {...LINE} /></Lit>
          <Lit><rect x="18" y="74" width="32" height="26" rx="13" fill={hex} {...LINE} /></Lit>
          {[26, 32, 38].map((x) => <circle key={x} cx={x} cy="40" r="1.7" fill="#8b8e96" />)}
        </g>
      )
    case 'stem': {
      const metal = trait('stalk') === 'metal'
      const known = trait('stalk') !== undefined
      return (
        <g>
          {trait('tips') === 'yes' && <ellipse cx="56" cy="48" rx="10" ry="12" transform="rotate(-20 56 48)" fill="#c9cbd1" {...LINE} />}
          <Lit><path d="M22 36q8-13 24-9q14 5 11 20q-4 15-20 15z" fill={hex} {...LINE} /></Lit>
          {metal ? (
            <><Lit><rect x="19" y="30" width="19" height="86" rx="7" fill={hex} {...LINE} /></Lit><rect x="19" y="30" width="19" height="86" rx="7" fill="#8b8e96" fillOpacity=".3" />{[24, 28.5, 33].map((x) => <path key={x} d={`M${x} 38v70`} stroke="#fff" strokeOpacity=".4" strokeWidth="1" />)}</>
          ) : (
            <>
              <Lit><path d="M18 32q10-6 20 0v72l-10 13l-10-13z" fill={hex} {...LINE} /></Lit>
              {known && <path d="M28 29q6 0 10 3v72l-10 13z" fill="#000" fillOpacity=".16" />}
              {trait('light') === 'yes' && <><path d="M28 62v44" stroke="#1d6fd8" strokeOpacity=".45" strokeWidth="7" strokeLinecap="round" /><path d="M28 62v44" stroke="#e6f6ff" strokeWidth="3.2" strokeLinecap="round" /></>}
            </>
          )}
        </g>
      )
    }
    default:
      return (
        <g>
          {trait('tips') !== 'no' && <Tip />}
          {form === 'wing' && <path d="M20 26q-3-19 9-17q11 3 17 15z" fill="#b9bcc3" {...LINE} />}
          <Lit><circle cx="36" cy="44" r="24" fill={hex} {...LINE} /></Lit>
          <ellipse cx="32" cy="43" rx="17" ry="18.5" fill="#000" fillOpacity=".07" stroke="#000" strokeOpacity=".2" />
          {trait('finish') !== 'matte' && form && <Shine />}
          {(mics === '1' || mics === '2') && <circle cx="32" cy="65" r="1.9" fill={DARK} stroke="#fff" strokeOpacity=".5" strokeWidth=".6" />}
          {mics === '2' && <circle cx="32" cy="21.5" r="1.9" fill={DARK} stroke="#fff" strokeOpacity=".5" strokeWidth=".6" />}
        </g>
      )
  }
}

/** Breite, Höhe von Deckel und Unterteil sowie Rundung */
const CASES: Record<string, { w: number; lid: number; base: number; r: number }> = {
  long: { w: 108, lid: 34, base: 40, r: 32 },
  square: { w: 84, lid: 42, base: 48, r: 28 },
  tall: { w: 74, lid: 42, base: 66, r: 22 },
}

function BudsCase({ trait, hex = '#ffffff' }: Props) {
  const shape = trait('case')
  const { w, lid, base, r } = CASES[shape ?? 'square']
  const outside = trait('whiteCase') === 'yes' ? '#f7f7f5' : hex
  const x = 65 - w / 2
  const seam = 24 + lid
  const top = `M${x} ${seam}v${r - lid}q0-${r} ${r}-${r}h${w - 2 * r}q${r} 0 ${r} ${r}v${lid - r}z`
  const clear = trait('lid') === 'clear'
  return (
    <g>
      {clear && [-1, 1].map((s) => <Lit key={s}><rect x={65 + s * 15 - 7} y={seam - 24} width="14" height="34" rx="6" fill={hex} {...LINE} /></Lit>)}
      <path d={top} fill={clear ? '#aeb6c4' : outside} fillOpacity={clear ? 0.45 : 1} {...LINE} />
      {!clear && <path d={top} transform={`translate(65 ${seam}) scale(.84 .8) translate(-65 -${seam})`} fill={trait('lid') === undefined && shape === undefined ? '#c6c8cf' : hex} {...LINE} />}
      <path d={`M${x} ${seam}h${w}v${base - r}q0 ${r}-${r} ${r}h-${w - 2 * r}q-${r} 0-${r}-${r}z`} fill={outside} {...LINE} />
      {/* Buds3 und Buds3 Pro: links ein blauer, rechts ein roter Streifen am Platz der Ohrhörer */}
      {shape === 'tall' && trait('wireless') === 'yes' && [['#2f6fd6', 50], ['#d8403c', 80]].map(([fill, cx]) => <rect key={cx} x={Number(cx) - 6} y={seam - 3} width="12" height="2.6" rx="1.3" fill={String(fill)} />)}
      <circle cx="65" cy={seam + 14} r="2.4" fill="#5fd08a" stroke="#000" strokeOpacity=".35" />
      {shape === undefined && <Unknown x={65} y={seam - 9} size={26} />}
    </g>
  )
}

export function GalaxyBuds({ trait, hex = '#ffffff', side }: Props & { side: 'buds' | 'case' }) {
  const form = trait('form')
  const flat = form === undefined || form === 'wing' || form === 'round'
  const [x, y, size] = flat ? [33, 55, 34] : [28, 86, 17]
  const open = form === undefined || (form === 'stem' && trait('stalk') === undefined)
  const left = form === 'clip' ? -9 : 0
  return (
    <svg viewBox="0 0 130 150" aria-hidden="true">
      {side === 'case' ? <BudsCase trait={trait} hex={hex} /> : (
        <g transform={`translate(0 ${flat ? 26 : 4})`}>
          <g transform={`translate(${left} 0)`}><Bud trait={trait} hex={hex} /></g>
          <g transform={`translate(${130 - left} 0) scale(-1 1)`}><Bud trait={trait} hex={hex} /></g>
          {open && [x, 130 - x].map((at) => <Unknown key={at} x={at} y={y} size={size} />)}
        </g>
      )}
    </svg>
  )
}

export function GalaxyBudsOptionArt({ question, value }: { question: string; value: string }) {
  const bud = (trait: Trait, box = '0 6 80 116') => <svg viewBox={box} aria-hidden="true"><Bud trait={trait} hex={PLAIN} /></svg>
  switch (question) {
    case 'form':
      return bud(one(question, value, { stalk: 'angular' }), value === 'wing' || value === 'round' ? '0 -14 80 116' : undefined)
    case 'stalk':
      return bud(one(question, value, { form: 'stem' }))
    case 'tips':
      return bud(one(question, value, { form: 'stem', stalk: 'metal' }))
    case 'light':
      return bud(one(question, value, { form: 'stem', stalk: 'angular' }))
    case 'mics':
      return bud(one(question, value, { form: 'wing' }), '0 0 76 78')
    case 'case':
      return <svg viewBox="6 16 118 122" aria-hidden="true"><BudsCase trait={one(question, value, { lid: value === 'tall' ? 'clear' : 'solid' })} hex={PLAIN} /></svg>
    case 'lid':
      return <svg viewBox="6 16 118 106" aria-hidden="true"><BudsCase trait={one(question, value, { case: 'square' })} hex={PLAIN} /></svg>
    default:
      return null
  }
}

/* Tablets, hochkant gezeichnet. Die Frontkamera sitzt je nach Modell an der kurzen oder langen Seite. */

const TAB_W = 134
const TAB_H = 208
const TAB_SCALE: Record<string, string> = { s: '.74', m: '.84', l: '.93', xl: '1' }

function TabLens({ y, ring = false, x = 18 }: { y: number; ring?: boolean; x?: number }) {
  return (
    <g transform={`translate(${x - 18} 0)`}>
      {ring && <circle cx="18" cy={y} r="9.5" fill="#fff" fillOpacity=".3" stroke="#000" strokeOpacity=".3" />}
      <circle cx="18" cy={y} r="7" fill={DARK} stroke="#000" strokeOpacity=".35" />
      <circle cx="18" cy={y} r="3.8" fill="#2b3040" />
      <circle cx="16.4" cy={y - 1.8} r="1.1" fill="#c8d4f2" />
    </g>
  )
}

function TabBack({ trait, hex = '#ffffff' }: Props) {
  const camera = trait('camera')
  const pen = trait('pen')
  const y = camera === 'rings' ? 60 : camera === 'field' ? 52 : 34
  return (
    <g>
      <Lit><rect width={TAB_W} height={TAB_H} rx="10" fill={hex} {...LINE} /></Lit>
      {pen === 'back' && <rect x="13" y={y} width="10" height="104" rx="5" fill="#000" fillOpacity={camera === 'field' ? 0.5 : 0.14} stroke="#000" strokeOpacity=".2" />}
      {pen === 'side' && <><rect x={TAB_W + 1} y="42" width="8" height="104" rx="4" fill="#eceae5" {...LINE} /><path d={`M${TAB_W + 2} 146h6l-3 9z`} fill="#8b8e96" /></>}
      {camera === 'single' && <TabLens y={18} ring />}
      {camera === 'center' && <TabLens x={TAB_W / 2} y={18} ring />}
      {camera === 'rings' && <><TabLens y={18} ring /><TabLens y={41} ring /></>}
      {camera === 'field' && <><rect x="7" y="7" width="22" height="42" rx="11" fill="#2a2b2f" {...LINE} /><TabLens y={18} /><TabLens y={38} /></>}
      {trait('flash') === 'yes' && <circle cx={camera === 'center' ? TAB_W / 2 + 19 : 37} cy={camera === 'field' ? 28 : 18} r="2.8" fill="#fff6dc" stroke="#000" strokeOpacity=".4" />}
      {camera === undefined && <><rect x="7" y="7" width="32" height="32" rx="9" fill="none" stroke="#000" strokeOpacity=".4" strokeWidth="1.5" strokeDasharray="5 4" /><Unknown x={23} y={30} size={20} /></>}
    </g>
  )
}

function TabFront({ trait, hex = '#ffffff' }: Props) {
  const notch = trait('notch')
  const side = trait('frontCamera')
  const m = notch === 'wide' || notch === 'small' ? 5.5 : 8.5
  const half = notch === 'wide' ? 15 : 7
  const mid = TAB_H / 2
  const home = trait('home')
  // Mit Tasten vorne ist der Rand an zwei Seiten breit
  const [mx, my] = [home === 'long' ? 17 : m, home === 'short' ? 19 : m]
  const w = TAB_W - 2 * mx
  const h = TAB_H - 2 * my
  const right = TAB_W - m
  return (
    <g>
      <Lit><rect width={TAB_W} height={TAB_H} rx="10" fill={hex} {...LINE} /></Lit>
      <rect x="1.8" y="1.8" width={TAB_W - 3.6} height={TAB_H - 3.6} rx="8.6" fill="#0c0c0e" />
      <rect x={mx} y={my} width={w} height={h} rx="4" fill="url(#k-sky)" />
      <path d={`M${mx} 132q${w * 0.4}-34 ${w} 6v${TAB_H - my - 142}q0 4-4 4h-${w - 8}q-4 0-4-4z`} fill="url(#k-wave)" />
      {(home === 'short' || home === 'long') && (
        <g transform={home === 'short' ? `translate(${TAB_W / 2} ${TAB_H - 10})` : `translate(9.5 ${mid}) rotate(90)`}>
          <rect x="-13" y="-4.5" width="26" height="9" rx="4.5" fill="#2b2d33" stroke="#a9adb8" strokeWidth="1.4" />
          {[-31, 31].map((x) => <path key={x} d={`M${x - 5} 0h10`} stroke="#8b8e96" strokeWidth="1.8" strokeLinecap="round" />)}
        </g>
      )}
      {(notch === 'wide' || notch === 'small') && <path d={`M${right + 0.5} ${mid - half - 4}q0 4-4 4q-4 0-4 4v${2 * half - 8}q0 4 4 4q4 0 4 4z`} fill="#0c0c0e" />}
      {notch === 'wide' && [-6, 6].map((d) => <circle key={d} cx={right - 2.4} cy={mid + d} r="1.9" fill="#5d6580" />)}
      {notch === 'small' && <circle cx={right - 2.4} cy={mid} r="1.9" fill="#5d6580" />}
      {notch !== 'wide' && notch !== 'small' && side && <circle cx={side === 'long' ? TAB_W - mx / 2 - 0.7 : TAB_W / 2} cy={side === 'long' ? mid : my / 2 + 0.7} r="1.8" fill="#6d7694" />}
      {notch === undefined && side === undefined && <Unknown x={TAB_W / 2} y={78} />}
    </g>
  )
}

export function GalaxyTab({ trait, hex = '#ffffff', side }: Props & { side: 'front' | 'back' }) {
  return (
    <svg viewBox={`-10 -2 ${TAB_W + 20} ${TAB_H + 4}`} style={{ scale: TAB_SCALE[trait('size') ?? 'm'] }} aria-hidden="true">
      {side === 'front' ? <TabFront trait={trait} hex={hex} /> : <TabBack trait={trait} hex={hex} />}
    </svg>
  )
}

export function GalaxyTabOptionArt({ question, value }: { question: string; value: string }) {
  const back = (trait: Trait, box: string) => <svg viewBox={box} aria-hidden="true"><TabBack trait={trait} hex={PLAIN} /></svg>
  const long = value === 'long'
  switch (question) {
    case 'camera':
      return back(one(question, value), value === 'center' ? `-2 -2 ${TAB_W + 4} 99` : '-2 -2 92 66')
    case 'flash':
      return back(one(question, value, { camera: 'single' }), '-2 -2 76 50')
    case 'pen':
      return back(one(question, value, { camera: 'single' }), `-14 -2 ${TAB_W + 28} ${TAB_H + 4}`)
    case 'notch':
      // Quer gedreht, damit die Einkerbung oben sitzt wie in der Frage beschrieben
      return <svg viewBox="50 -4 108 62" aria-hidden="true"><g transform={`rotate(-90) translate(-${TAB_W} 0)`}><TabFront trait={one(question, value, { frontCamera: 'long' })} hex={PLAIN} /></g></svg>
    case 'home':
      return <svg viewBox={long ? `-6 -6 ${TAB_H + 12} ${TAB_W + 12}` : `-6 -6 ${TAB_W + 12} ${TAB_H + 12}`} aria-hidden="true"><g transform={long ? `rotate(-90) translate(-${TAB_W} 0)` : undefined}><TabFront trait={one(question, value, { notch: 'none' })} hex={PLAIN} /></g></svg>
    case 'frontCamera':
      return (
        <svg viewBox={`-14 -14 ${TAB_W + 28} ${TAB_H + 28}`} aria-hidden="true">
          <TabFront trait={one(question, value, { notch: 'none' })} hex={PLAIN} />
          <circle cx={long ? TAB_W - 5 : TAB_W / 2} cy={long ? TAB_H / 2 : 5} r="11" fill="none" stroke="#e0342f" strokeWidth="4" />
        </svg>
      )
    default:
      return null
  }
}
