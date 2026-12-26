import { Laptop } from './Laptop'
import { Tablet } from './Tablet'

type Trait = (id: string) => string | undefined
type Props = { trait: Trait; hex?: string }

const LINE = { stroke: '#000', strokeOpacity: 0.3, strokeWidth: 1.5 }
const DARK = '#17181b'
const Unknown = ({ x, y, size = 34, fill = '#0c0c0e' }: { x: number; y: number; size?: number; fill?: string }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight="600" fill={fill} fillOpacity=".6">?</text>
)

function Case({ trait, hex, side }: Props & { side: 'front' | 'back' }) {
  const flip = side === 'back' ? 'translate(120 0) scale(-1 1)' : undefined
  return (
    <g>
      <path d="M36 52q2-30 4-50h40q2 20 4 50zM36 118q2 30 4 50h40q2-20 4-50z" fill="#eceae5" {...LINE} />
      <g transform={flip}>
        <rect x="100" y="77" width="9" height="16" rx="3.5" fill={hex} {...LINE} />
        <path d="M95 57q6 7 7.5 14" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="5" strokeLinecap="round" />
        <path d="M95 57q6 7 7.5 14" fill="none" stroke={hex} strokeWidth="3" strokeLinecap="round" />
      </g>
      <circle cx="60" cy="85" r="44" fill={hex} {...LINE} />
      {trait('back') === 'side' && <g transform={flip}>{[80, 90].map((y) => <rect key={y} x="15" y={y - 3} width="4" height="6" rx="1.5" fill="#d9b25a" stroke="#000" strokeOpacity=".4" strokeWidth=".8" />)}</g>}
    </g>
  )
}

function WatchFront({ trait, hex }: Props) {
  const r = trait('border') === 'thin' ? 36 : 30
  const x = 60 - r
  return (
    <g>
      <Case trait={trait} hex={hex} side="front" />
      <circle cx="60" cy="85" r="41.5" fill="#0c0c0e" />
      <circle cx="60" cy="85" r={r} fill="#cfe3ff" />
      <path d={`M${x + 1} 92q${r * 0.8}-18 ${2 * r - 2} 4a${r} ${r} 0 0 1-${2 * r - 2} -4z`} fill="#8fb4ee" />
      {trait('border') === undefined && <Unknown x={60} y={82} />}
    </g>
  )
}

function WatchBack({ trait, hex }: Props) {
  const back = trait('back')
  return (
    <g>
      <Case trait={trait} hex={hex} side="back" />
      <circle cx="60" cy="85" r="33" fill={DARK} stroke="#7d818c" strokeWidth="1.2" />
      {back === undefined ? <Unknown x={60} y={97} fill="#fff" /> : <><circle cx="60" cy="85" r="17" fill="#2b3040" stroke="#5d6270" />{[52, 68].map((x) => <circle key={x} cx={x} cy="85" r="3.6" fill="#4fae74" />)}</>}
      {back === 'pins' && [45, 55, 65, 75].map((x) => <circle key={x} cx={x} cy={110 - Math.abs(x - 60) * 0.22} r="2.7" fill="#d9b25a" stroke="#000" strokeOpacity=".4" strokeWidth=".6" />)}
    </g>
  )
}

export function PixelWatch({ trait, hex = '#ffffff', side }: Props & { side: 'front' | 'back' }) {
  return (
    <svg viewBox="6 0 108 170" style={{ scale: trait('size') === '45' ? '1' : '.91' }} aria-hidden="true">
      {side === 'front' ? <WatchFront trait={trait} hex={hex} /> : <WatchBack trait={trait} hex={hex} />}
    </svg>
  )
}

function Bud({ trait, hex }: Props) {
  const wing = trait('wing')
  const body = trait('body') === 'black' ? '#3a3b3f' : hex
  return (
    <g>
      {trait('cord') === 'yes' && <path d="M34 98q-14 26 31 40" fill="none" stroke="#6b6d74" strokeWidth="3.4" />}
      <ellipse cx="52" cy="84" rx="11" ry="9" transform="rotate(35 52 84)" fill="#c9cbd1" {...LINE} />
      {wing === 'arc' && <path d="M26 50q-2-24 20-20" fill="none" stroke="#8b8e96" strokeWidth="5" strokeLinecap="round" />}
      {wing === 'nub' && <path d="M24 48q4-16 17-11l4 10z" fill={body} {...LINE} />}
      <circle cx="36" cy="68" r="24" fill={body} {...LINE} />
      <circle cx="32" cy="67" r="18" fill={hex} {...LINE} />
      <text x="32" y="73" textAnchor="middle" fontSize="17" fontWeight="600" fill="#000" fillOpacity=".32">G</text>
    </g>
  )
}

export function PixelBuds({ trait, hex = '#ffffff', side }: Props & { side: 'buds' | 'case' }) {
  const inside = { black: '#2a2b2e', color: hex }[trait('inside') ?? ''] ?? '#c6c8cf'
  return (
    <svg viewBox="0 0 130 150" aria-hidden="true">
      {side === 'buds' ? (
        <>
          <Bud trait={trait} hex={hex} />
          <g transform="translate(130 0) scale(-1 1)"><Bud trait={trait} hex={hex} /></g>
          {trait('wing') === undefined && <Unknown x={65} y={36} />}
        </>
      ) : trait('cord') === 'yes' ? (
        <><rect x="18" y="34" width="94" height="82" rx="14" fill="#8a8c92" {...LINE} /><path d="M18 66h94" {...LINE} /><text x="65" y="98" textAnchor="middle" fontSize="20" fontWeight="600" fill="#fff" fillOpacity=".6">G</text></>
      ) : (
        <>
          <path d="M26 66q0-44 39-44t39 44z" fill="#fbfbfa" {...LINE} />
          <path d="M34 66q2-34 31-34t31 34z" fill={inside} {...LINE} />
          <path d="M26 66h78v28q0 36-39 36T26 94z" fill="#fbfbfa" {...LINE} />
          <ellipse cx="65" cy="66" rx="39" ry="7" fill={inside} {...LINE} />
          <circle cx="65" cy="88" r="2.6" fill="#fff6dc" stroke="#000" strokeOpacity=".35" />
          {trait('speaker') === 'yes' && [58, 65, 72].map((x) => <circle key={x} cx={x} cy="121" r="1.7" fill={DARK} />)}
        </>
      )}
    </svg>
  )
}

/** Vier Farbstriche, wie sie bei Chromebook Pixel und Pixel C leuchten */
const LightBar = () => <svg viewBox="0 0 80 14" aria-hidden="true" style={{ position: 'absolute', left: '50%', bottom: 14, width: 80, translate: '-50% 0' }}>{['#4285f4', '#ea4335', '#fbbc05', '#34a853'].map((f, i) => <rect key={f} x={i * 20} y="2" width="19" height="9" rx="2" fill={f} {...LINE} />)}</svg>

export function Pixelbook({ trait, hex }: Props) {
  const tablet = trait('form') === 'tablet'
  const look = { front: 'full', size: { s: 's', m: 'm', l: 'l' }[trait('length') ?? ''], camera: 'single', hex }
  return (
    <>
      {tablet ? <><Tablet side="front" look={look} /><Tablet side="back" look={{ ...look, contacts: trait('dots') === 'yes' ? 'back' : undefined }} /></> : <Laptop look={{ top: trait('form') && 'plain', size: '13', hex }} />}
      {trait('lightbar') === 'yes' && <LightBar />}
    </>
  )
}

/** Kleine Zeichnungen zu Antwortmöglichkeiten, falls es welche gibt. */
export function PixelWatchOptionArt({ question, value }: { question: string; value: string }) {
  const trait: Trait = (id) => (id === question ? value : undefined)
  if (question === 'back') return <svg viewBox="6 34 108 102" aria-hidden="true"><WatchBack trait={trait} hex="#dfe3ea" /></svg>
  if (question === 'border') return <svg viewBox="6 34 108 102" aria-hidden="true"><WatchFront trait={trait} hex="#dfe3ea" /></svg>
  return null
}
export function PixelBudsOptionArt({ question, value }: { question: string; value: string }) {
  if (question === 'wing' || question === 'body')
    return <svg viewBox="8 22 62 78" aria-hidden="true"><Bud trait={(id) => (id === question ? value : id === 'wing' ? 'none' : undefined)} hex="#dfe3ea" /></svg>
  return null
}
export function PixelbookOptionArt({ question, value }: { question: string; value: string }) {
  if (question !== 'form') return null
  return value === 'tablet' ? <Tablet side="front" look={{ front: 'full', size: 'l', hex: '#dfe3ea' }} /> : <Laptop look={{ top: 'plain', size: '13', hex: '#dfe3ea' }} />
}
