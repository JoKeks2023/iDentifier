import { traitOf, type Device } from '../data/types'
import { OptionArt } from './Phone'

export interface TabletLook {
  front?: string
  size?: string
  camera?: string
  frontCamera?: string
  contacts?: string
  bezel?: string
  hex?: string
}

const KEYS = ['front', 'size', 'camera', 'frontCamera', 'contacts', 'bezel'] as const

/** Baut die Zeichnung aus Merkmalen, egal ob aus Antworten oder aus einem Gerät. */
export function tabletLook(trait: (id: string) => string | undefined, hex?: string): TabletLook {
  return { ...Object.fromEntries(KEYS.map((k) => [k, trait(k)])), hex }
}
export const tabletLookOf = (device: Device, hex = device.colors[0].hex): TabletLook => {
  const color = device.colors.find((c) => c.hex === hex)
  return tabletLook((id) => [traitOf(device, id, color)].flat()[0], hex)
}

const W = 150
const H = 206
const SCALE: Record<string, number> = { s: 0.76, m: 0.9, l: 1 }

function Lens({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#17181b" stroke="#000" strokeOpacity=".35" />
      <circle cx={x} cy={y} r={r * 0.55} fill="#2b3040" />
      <circle cx={x - r * 0.25} cy={y - r * 0.28} r={r * 0.16} fill="#c8d4f2" />
    </g>
  )
}

const Flash = ({ x, y }: { x: number; y: number }) => <circle cx={x} cy={y} r="2.6" fill="#fff6dc" stroke="#000" strokeOpacity=".3" />
const Square = () => <rect x="8" y="8" width="37" height="37" rx="10" fill="#fff" fillOpacity=".22" stroke="#000" strokeOpacity=".25" />

function Camera({ kind }: { kind?: string }) {
  switch (kind) {
    case 'none':
      return null
    case 'single':
      return <Lens x={18} y={18} r={7} />
    case 'single-flash':
      return <><Lens x={18} y={18} r={7} /><Flash x={18} y={32} /></>
    case 'single-square':
      return <><Square /><Lens x={19} y={19} r={8} /><Flash x={35} y={18} /><circle cx="34" cy="34" r="4.5" fill="#17181b" /></>
    case 'dual-square':
      return <><Square /><Lens x={18.5} y={18.5} r={7} /><Lens x={18.5} y={35} r={6} /><Flash x={35} y={18} /><circle cx="35" cy="34" r="4.5" fill="#17181b" /></>
    default:
      return (
        <g>
          <rect x="8" y="8" width="37" height="37" rx="10" fill="none" stroke="#000" strokeOpacity=".4" strokeWidth="1.5" strokeDasharray="5 4" />
          <text x="26.5" y="34" textAnchor="middle" fontSize="21" fontWeight="600" fill="#000" fillOpacity=".5">?</text>
        </g>
      )
  }
}

function Back({ look }: { look: TabletLook }) {
  return (
    <g>
      <rect width={W} height={H} rx="12" fill={look.hex ?? '#ffffff'} />
      <path d={`M${W - 12} 0a12 12 0 0 1 12 12v${H - 24}a12 12 0 0 1-12 12h-8V0z`} fill="#000" fillOpacity=".07" />
      <rect x=".75" y=".75" width={W - 1.5} height={H - 1.5} rx="11.2" fill="none" stroke="#000" strokeOpacity=".28" strokeWidth="1.5" />
      <Camera kind={look.camera} />
      {look.contacts === 'back' && [67, 75, 83].map((x) => <circle key={x} cx={x} cy={H - 12} r="2.4" fill="#fff" stroke="#000" strokeOpacity=".45" />)}
      {look.contacts === 'edge' && [95, 103, 111].map((y) => <circle key={y} cx={W - 3} cy={y} r="2.2" fill="#fff" stroke="#000" strokeOpacity=".55" />)}
    </g>
  )
}

function Front({ look }: { look: TabletLook }) {
  const home = look.front === 'home'
  const white = look.bezel === 'white'
  const screen = home ? { x: 9, y: 23, w: W - 18, h: H - 46, r: 1 } : { x: 9, y: 9, w: W - 18, h: H - 18, r: 6 }
  const dot = look.frontCamera === 'long' ? [W - 5.5, H / 2] : look.frontCamera === 'short' ? [W / 2, home ? 12 : 5.5] : null
  return (
    <g>
      <rect width={W} height={H} rx="12" fill={look.hex ?? '#ffffff'} stroke="#000" strokeOpacity=".28" strokeWidth="1.5" />
      <rect x="1.8" y="1.8" width={W - 3.6} height={H - 3.6} rx="10.5" fill={white ? '#fafaf9' : '#0c0c0e'} />
      <rect x={screen.x} y={screen.y} width={screen.w} height={screen.h} rx={screen.r} fill="#cfe3ff" />
      <path d={`M${screen.x} ${screen.y + screen.h * 0.62}q${screen.w * 0.4}-34 ${screen.w} 6v${screen.h * 0.38 - 6 - screen.r}q0 ${screen.r}-${screen.r} ${screen.r}h-${screen.w - 2 * screen.r}q-${screen.r} 0-${screen.r}-${screen.r}z`} fill="#8fb4ee" />
      {home && <circle cx={W / 2} cy={H - 11.5} r="6.8" fill={white ? '#fafaf9' : '#0c0c0e'} stroke="#8a8a90" strokeWidth="1.3" />}
      {dot && <circle cx={dot[0]} cy={dot[1]} r="1.8" fill="#5d6580" />}
      {look.front === undefined && <text x={W / 2} y="72" textAnchor="middle" fontSize="38" fontWeight="600" fill="#0c0c0e" fillOpacity=".55">?</text>}
    </g>
  )
}

export function Tablet({ look, side, className }: { look: TabletLook; side: 'front' | 'back'; className?: string }) {
  return (
    <svg className={className} viewBox={`-2 -2 ${W + 4} ${H + 4}`} style={{ scale: String(SCALE[look.size ?? 'm']) }} aria-hidden="true">
      {side === 'back' ? <Back look={look} /> : <Front look={look} />}
    </svg>
  )
}

/** Kleine Zeichnung zu einer Antwortmöglichkeit, falls es eine gibt. */
export function TabletOptionArt({ question, value }: { question: string; value: string }) {
  if (question === 'connector') return <OptionArt question={question} value={value} />
  const hex = '#dfe3ea'
  if (question === 'front' || (question === 'frontCamera' && value !== 'none')) {
    const look = question === 'front' ? { front: value } : { front: 'full', frontCamera: value }
    return (
      <svg viewBox={question === 'front' ? '-2 -2 154 210' : '-14 -14 178 234'} aria-hidden="true">
        <Front look={{ ...look, hex }} />
        {question === 'frontCamera' && <circle cx={value === 'long' ? W - 5.5 : W / 2} cy={value === 'long' ? H / 2 : 5.5} r="11" fill="none" stroke="#e0342f" strokeWidth="4" />}
      </svg>
    )
  }
  if (question === 'camera')
    return <svg viewBox="-2 -2 104 66" aria-hidden="true"><Back look={{ camera: value, hex }} /></svg>
  return null
}
