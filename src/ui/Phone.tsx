import type { Device } from '../data/types'

export interface PhoneLook {
  front?: string
  camera?: string
  size?: string
  hex?: string
}

export function lookOf(device: Device, hex = device.colors[0].hex): PhoneLook {
  const one = (id: string) => [device.traits[id]].flat()[0]
  return { front: one('front'), camera: one('camera'), size: one('size'), hex }
}

const W = 100
const H = 206
const SCALE: Record<string, number> = { xs: 0.76, s: 0.84, m: 0.93, l: 1 }

function Lens({ x, y, r = 9 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#17181b" stroke="#000" strokeOpacity=".35" />
      <circle cx={x} cy={y} r={r * 0.55} fill="#2b3040" />
      <circle cx={x - r * 0.25} cy={y - r * 0.28} r={r * 0.16} fill="#c8d4f2" />
    </g>
  )
}

const Flash = ({ x, y }: { x: number; y: number }) => <circle cx={x} cy={y} r="3" fill="#fff6dc" stroke="#000" strokeOpacity=".25" />

const Island = (p: { x: number; y: number; w: number; h: number; r: number }) => (
  <rect x={p.x} y={p.y} width={p.w} height={p.h} rx={p.r} fill="#fff" fillOpacity=".2" stroke="#000" strokeOpacity=".22" />
)

function Camera({ kind }: { kind?: string }) {
  switch (kind) {
    case 'single':
      return <><Lens x={20} y={21} /><Flash x={37} y={21} /></>
    case 'single-bar':
      return <><Island x={5} y={7} w={90} h={27} r={13.5} /><Lens x={20} y={20.5} r={10} /><Flash x={80} y={20.5} /></>
    case 'dual-horizontal':
      return <><Island x={8} y={10} w={42} h={21} r={10.5} /><Lens x={19} y={20.5} r={8} /><Lens x={39} y={20.5} r={8} /><Flash x={58} y={20.5} /></>
    case 'dual-pill':
      return <><Island x={8} y={8} w={24} h={48} r={12} /><Lens x={20} y={20} /><Lens x={20} y={44} /><Flash x={42} y={32} /></>
    case 'dual-square':
      return <><Island x={7} y={7} w={46} h={46} r={13} /><Lens x={20} y={19} /><Lens x={20} y={41} /><Flash x={42} y={30} /></>
    case 'dual-diagonal':
      return <><Island x={7} y={7} w={46} h={46} r={13} /><Lens x={20} y={20} /><Lens x={40} y={40} /><Flash x={41} y={19} /></>
    case 'dual-bar':
      return <><Island x={5} y={7} w={90} h={27} r={13.5} /><Lens x={20} y={20.5} r={10} /><Lens x={44} y={20.5} r={10} /><Flash x={80} y={20.5} /></>
    case 'triple-square':
      return <><Island x={6} y={6} w={52} h={52} r={14} /><Lens x={20} y={20} /><Lens x={20} y={44} /><Lens x={43} y={32} /><Flash x={44} y={15} /></>
    case 'triple-bar':
      return <><Island x={5} y={6} w={90} h={54} r={15} /><Lens x={20} y={20} /><Lens x={20} y={46} /><Lens x={43} y={33} /><Flash x={82} y={18} /></>
    default:
      return (
        <g>
          <rect x="7" y="7" width="46" height="46" rx="13" fill="none" stroke="#000" strokeOpacity=".4" strokeWidth="1.5" strokeDasharray="5 4" />
          <text x="30" y="39" textAnchor="middle" fontSize="25" fontWeight="600" fill="#000" fillOpacity=".5">?</text>
        </g>
      )
  }
}

function Back({ look }: { look: PhoneLook }) {
  const hex = look.hex ?? '#ffffff'
  return (
    <g>
      <rect width={W} height={H} rx="17" fill={hex} />
      <path d={`M${W - 17} 0a17 17 0 0 1 17 17v${H - 34}a17 17 0 0 1-17 17h-7V0z`} fill="#000" fillOpacity=".08" />
      <rect x=".75" y=".75" width={W - 1.5} height={H - 1.5} rx="16.2" fill="none" stroke="#000" strokeOpacity=".28" strokeWidth="1.5" />
      <rect x="2.5" y="2.5" width={W - 5} height={H - 5} rx="14.5" fill="none" stroke="#fff" strokeOpacity=".35" />
      <Camera kind={look.camera} />
    </g>
  )
}

function Front({ look }: { look: PhoneLook }) {
  const hex = look.hex ?? '#ffffff'
  const isHome = look.front === 'home'
  const screen = isHome ? { x: 6, y: 27, w: 88, h: 146, r: 2 } : { x: 5, y: 5, w: 90, h: H - 10, r: 13 }
  return (
    <g>
      <rect width={W} height={H} rx="17" fill={hex} stroke="#000" strokeOpacity=".28" strokeWidth="1.5" />
      <rect x="2" y="2" width={W - 4} height={H - 4} rx="15" fill="#0c0c0e" />
      <rect x={screen.x} y={screen.y} width={screen.w} height={screen.h} rx={screen.r} fill="#cfe3ff" />
      <path d={`M${screen.x} ${screen.y + screen.h * 0.62}q${screen.w * 0.4}-34 ${screen.w} 6v${screen.h * 0.38 - 6 - screen.r}q0 ${screen.r}-${screen.r} ${screen.r}h-${screen.w - 2 * screen.r}q-${screen.r} 0-${screen.r}-${screen.r}z`} fill="#8fb4ee" />
      {isHome && <><rect x="40" y="13" width="20" height="3" rx="1.5" fill="#3a3a3e" /><circle cx="50" cy="188" r="9.5" fill="#0c0c0e" stroke="#8a8a90" strokeWidth="1.5" /></>}
      {look.front === 'notch' && <><path d="M23 4h54q-3 0-3 4v2q0 6-6 6H32q-6 0-6-6V8q0-4-3-4z" fill="#0c0c0e" /><rect x="42" y="7" width="16" height="2.4" rx="1.2" fill="#3a3a3e" /></>}
      {look.front === 'island' && <rect x="35" y="11" width="30" height="9" rx="4.5" fill="#0c0c0e" />}
      {look.front === 'fold' && <path d="M50 5v196" stroke="#0c0c0e" strokeOpacity=".35" strokeWidth="1.5" />}
      {look.front === undefined && <text x="50" y="58" textAnchor="middle" fontSize="34" fontWeight="600" fill="#0c0c0e" fillOpacity=".55">?</text>}
    </g>
  )
}

export function Phone({ look, side, className }: { look: PhoneLook; side: 'front' | 'back'; className?: string }) {
  const s = SCALE[look.size ?? 'm']
  return (
    <svg className={className} viewBox={`-2 -2 ${W + 4} ${H + 4}`} style={{ scale: String(s) }} aria-hidden="true">
      {side === 'back' ? <Back look={look} /> : <Front look={look} />}
    </svg>
  )
}

/** Kleine Zeichnung zu einer Antwortmöglichkeit, falls es eine gibt. */
export function OptionArt({ question, value }: { question: string; value: string }) {
  if (question === 'front')
    return <svg viewBox="-2 -2 104 210" aria-hidden="true"><Front look={{ front: value, hex: '#e4e4e6' }} /></svg>
  if (question === 'camera')
    return <svg viewBox="-2 -2 104 82" aria-hidden="true"><Back look={{ camera: value, hex: '#dfe3ea' }} /></svg>
  if (question === 'edges')
    return (
      <svg viewBox="0 0 104 44" aria-hidden="true">
        <rect x="4" y="8" width="96" height="28" rx={value === 'flat' ? 4 : 14} fill="#dfe3ea" stroke="#55585f" strokeWidth="2" />
      </svg>
    )
  if (question === 'connector') {
    const w = { '30pin': 64, lightning: 24, usbc: 30 }[value] ?? 30
    const h = { '30pin': 9, lightning: 8, usbc: 11 }[value] ?? 10
    return (
      <svg viewBox="0 0 104 44" aria-hidden="true">
        <rect x="2" y="8" width="100" height="28" rx="12" fill="#dfe3ea" stroke="#55585f" strokeWidth="2" />
        <rect x={52 - w / 2} y={22 - h / 2} width={w} height={h} rx={value === '30pin' ? 2 : h / 2} fill="#17181b" />
        {value === 'usbc' && <rect x="43" y="20.8" width="18" height="2.4" rx="1.2" fill="#9a9ea8" />}
      </svg>
    )
  }
  return null
}
