import type { Device } from '../data/types'
import { Bump, Face, Flash, Hole, Lens, Shell, SideKey, Wallpaper } from './kit'

type Trait = (id: string) => string | undefined

export interface PhoneLook {
  front?: string
  camera?: string
  size?: string
  hex?: string
  back?: string
  edges?: string
  homeIcon?: string
  action?: string
  cameraControl?: string
}

export const phoneLook = (trait: Trait, hex?: string): PhoneLook => ({
  front: trait('front'), camera: trait('camera'), size: trait('size'), back: trait('back'), edges: trait('edges'),
  homeIcon: trait('homeIcon'), action: trait('action'), cameraControl: trait('cameraControl'), hex,
})
export const lookOf = (device: Device, hex = device.colors[0].hex) => phoneLook((id) => [device.traits[id]].flat()[0], hex)

const W = 100
const H = 206
const SCALE: Record<string, number> = { xs: 0.76, s: 0.84, m: 0.93, l: 1 }

function Camera({ kind, hex }: { kind?: string; hex: string }) {
  const rim = hex
  switch (kind) {
    case 'single':
      return <><Lens x={19} y={20} r={8} rim={rim} /><Hole x={30.5} y={20} /><Flash x={38} y={20} /></>
    case 'single-bar':
      return <><Bump x={5} y={7} w={90} h={27} r={13.5} hex={hex} /><Lens x={19.5} y={20.5} r={10.5} rim={rim} /><Hole x={69} y={20.5} /><Flash x={79} y={20.5} r={3.8} /></>
    case 'dual-horizontal':
      return <><Bump x={8} y={10} w={42} h={21} r={10.5} hex={hex} /><Lens x={19} y={20.5} r={8} rim={rim} /><Lens x={39} y={20.5} r={8} rim={rim} /><Hole x={54} y={20.5} /><Flash x={61} y={20.5} /></>
    case 'dual-pill':
      return <><Bump x={8} y={8} w={24} h={50} r={12} hex={hex} /><Lens x={20} y={20} r={8.8} rim={rim} /><Flash x={20} y={33} r={2.6} /><Lens x={20} y={46} r={8.8} rim={rim} /></>
    case 'dual-square':
      return <><Bump x={7} y={7} w={46} h={46} r={13} hex={hex} /><Lens x={19} y={19.5} rim={rim} /><Lens x={19} y={40.5} rim={rim} /><Flash x={42} y={30} r={3.6} /><Hole x={42} y={42} /></>
    case 'dual-diagonal':
      return <><Bump x={7} y={7} w={46} h={46} r={13} hex={hex} /><Lens x={19.5} y={19.5} rim={rim} /><Lens x={40.5} y={40.5} rim={rim} /><Flash x={41} y={19} r={3.6} /><Hole x={19} y={41} /></>
    case 'dual-bar':
      return <><Bump x={5} y={7} w={90} h={27} r={13.5} hex={hex} /><Lens x={20} y={20.5} r={10} rim={rim} /><Lens x={44} y={20.5} r={10} rim={rim} /><Hole x={69} y={20.5} /><Flash x={80} y={20.5} r={3.6} /></>
    case 'triple-square':
      return <><Bump x={6} y={6} w={53} h={53} r={14} hex={hex} /><Lens x={20} y={20} r={10} rim={rim} /><Lens x={20} y={45} r={10} rim={rim} /><Lens x={44} y={32.5} r={10} rim={rim} /><Flash x={45} y={14.5} r={3.6} /><circle cx="45" cy="50.5" r="3.6" fill="#0c0d11" stroke="#fff" strokeOpacity=".2" strokeWidth=".5" /></>
    case 'triple-bar':
      return <><Bump x={4} y={5} w={92} h={56} r={16} hex={hex} /><Lens x={20} y={20} r={10.5} rim={rim} /><Lens x={20} y={46} r={10.5} rim={rim} /><Lens x={44} y={33} r={10.5} rim={rim} /><Flash x={82} y={17} r={3.8} /><circle cx="82" cy="49" r="3.8" fill="#0c0d11" stroke="#fff" strokeOpacity=".2" strokeWidth=".5" /><Hole x={82} y={33} /></>
    default:
      return (
        <g>
          <rect x="7" y="7" width="46" height="46" rx="13" fill="none" stroke="#000" strokeOpacity=".4" strokeWidth="1.5" strokeDasharray="5 4" />
          <text x="30" y="39" textAnchor="middle" fontSize="25" fontWeight="600" fill="#000" fillOpacity=".5">?</text>
        </g>
      )
  }
}

/** Tasten an der Seite. Von hinten gesehen sind sie vertauscht. */
function Keys({ look, hex, from }: { look: PhoneLook; hex: string; from: 'front' | 'back' }) {
  const [near, far] = from === 'front' ? (['left', 'right'] as const) : (['right', 'left'] as const)
  const at = (side: 'left' | 'right') => (side === 'left' ? 0 : W)
  const old = look.size === 'xs' && look.front === 'home'
  return (
    <g>
      {look.action && <SideKey side={near} x={at(near)} y={38} h={look.action === 'switch' ? 8 : 9} hex={hex} />}
      <SideKey side={near} x={at(near)} y={55} h={14} hex={hex} />
      <SideKey side={near} x={at(near)} y={73} h={14} hex={hex} />
      {!old && <SideKey side={far} x={at(far)} y={58} h={22} hex={hex} />}
      {look.cameraControl === 'yes' && <SideKey side={far} x={at(far)} y={118} h={19} hex={hex} />}
    </g>
  )
}

function Back({ look }: { look: PhoneLook }) {
  const hex = look.hex ?? '#ffffff'
  const radius = look.front === 'home' ? 15 : 18
  const glossy = look.back === 'glossy' || look.back === 'plastic'
  return (
    <g>
      <Keys look={look} hex={hex} from="back" />
      <Shell w={W} h={H} r={radius} hex={hex} round={look.edges === 'round'} glossy={glossy} />
      {look.back === 'metal-glass' && <rect x="9" y="70" width={W - 18} height={H - 82} rx="11" fill="#fff" fillOpacity=".16" stroke="#000" strokeOpacity=".16" strokeWidth=".6" />}
      <Camera kind={look.camera} hex={hex} />
    </g>
  )
}

function Front({ look }: { look: PhoneLook }) {
  const hex = look.hex ?? '#ffffff'
  const isHome = look.front === 'home'
  const radius = isHome ? 15 : 18
  const screen = isHome ? { x: 6.5, y: 27, w: 87, h: 146, r: 1.5 } : { x: 5.4, y: 5.4, w: 89.2, h: H - 10.8, r: 13 }
  return (
    <g>
      <Keys look={look} hex={hex} from="front" />
      <Face w={W} h={H} r={radius} hex={hex} />
      <Wallpaper {...screen} clock={look.front !== undefined} />
      {isHome && (
        <>
          <rect x="41" y="13.5" width="18" height="2.6" rx="1.3" fill="#26272c" stroke="#fff" strokeOpacity=".15" strokeWidth=".4" />
          <circle cx="33" cy="14.8" r="1.7" fill="url(#k-glass)" stroke="#33363f" strokeWidth=".4" />
          <circle cx="50" cy="189" r="9.5" fill="#0c0c0e" stroke={look.homeIcon === 'ring' ? '#a9adb6' : '#2c2e34'} strokeWidth={look.homeIcon === 'ring' ? 1.5 : 1} />
          {look.homeIcon !== 'ring' && <rect x="46.2" y="185.2" width="7.6" height="7.6" rx="2" fill="none" stroke="#8d9099" strokeWidth="1" />}
        </>
      )}
      {look.front === 'notch' && <><path d="M22 4.400h56q-3.500 0-3.500 4v1.600q0 6.500-6.500 6.500H32q-6.500 0-6.500-6.500V8.400q0-4-3.500-4z" fill="#08080a" /><rect x="42" y="7.4" width="16" height="2.2" rx="1.1" fill="#2a2c32" /><circle cx="64" cy="9.5" r="1.8" fill="url(#k-glass)" /></>}
      {look.front === 'island' && <><rect x="35" y="10.5" width="30" height="9" rx="4.5" fill="#050506" /><circle cx="59.5" cy="15" r="2" fill="url(#k-glass)" /></>}
      {look.front === 'fold' && <path d="M50 5.400v195.200" stroke="#000" strokeOpacity=".35" strokeWidth="1.5" />}
      {!isHome && look.front !== undefined && <rect x="34" y="194.5" width="32" height="1.8" rx=".9" fill="#fff" fillOpacity=".85" />}
      {look.front === undefined && <text x="50" y="58" textAnchor="middle" fontSize="34" fontWeight="600" fill="#fff" stroke="#0c0c0e" strokeOpacity=".55" strokeWidth="2.5" paintOrder="stroke">?</text>}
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
