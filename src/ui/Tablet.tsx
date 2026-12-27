import { traitOf, type Device } from '../data/types'
import { Bump, Face, Flash, Lens as Eye, Shell, Wallpaper } from './kit'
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

function Camera({ kind, hex }: { kind?: string; hex: string }) {
  const Lens = (p: { x: number; y: number; r: number }) => <Eye {...p} rim={hex} />
  const Square = () => <Bump x={8} y={8} w={37} h={37} r={10} hex={hex} />
  switch (kind) {
    case 'none':
      return null
    case 'single':
      return <Lens x={18} y={18} r={7} />
    case 'single-flash':
      return <><Lens x={18} y={18} r={7} /><Flash x={18} y={32} /></>
    case 'single-square':
      return <><Square /><Lens x={19} y={19} r={8} /><Flash x={35} y={18} /><circle cx="34" cy="34" r="3.6" fill="#0c0d11" stroke="#fff" strokeOpacity=".2" strokeWidth=".5" /></>
    case 'dual-square':
      return <><Square /><Lens x={18.5} y={18.5} r={7} /><Lens x={18.5} y={35} r={6} /><Flash x={35} y={18} /><circle cx="35" cy="34" r="3.6" fill="#0c0d11" stroke="#fff" strokeOpacity=".2" strokeWidth=".5" /></>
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
  const home = look.front === 'home'
  return (
    <g>
      <Shell w={W} h={H} r={12} hex={look.hex ?? '#ffffff'} round={home} />
      <Camera kind={look.camera} hex={look.hex ?? '#ffffff'} />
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
      <Face w={W} h={H} r={12} hex={look.hex ?? '#ffffff'} glass={white ? '#fafaf9' : undefined} edge={1.8} />
      <Wallpaper {...screen} clock={look.front !== undefined} />
      {home && <circle cx={W / 2} cy={H - 11.5} r="6.8" fill={white ? '#fafaf9' : '#0c0c0e'} stroke="#8a8a90" strokeWidth="1.3" />}
      {dot && <circle cx={dot[0]} cy={dot[1]} r="1.8" fill="#5d6580" />}
      {look.front === undefined && <text x={W / 2} y="72" textAnchor="middle" fontSize="38" fontWeight="600" fill="#fff" stroke="#0c0c0e" strokeOpacity=".55" strokeWidth="2.5" paintOrder="stroke">?</text>}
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
