import type { ReactNode } from 'react'
import { Body, Dot, Front as Glass, GalaxyOptionArt, Lens, Picture, PORTS, Unknown } from './Galaxy'
import type { OptionArt } from './Phone'

type Trait = (id: string) => string | undefined

const W = 100
const BLACK = '#17181b'
const GRAY = '#dfe3ea'
const SCREEN = '#e4e4e6'
const EDGE = { stroke: '#8b8e95', strokeWidth: 1 }
const SCALE: Record<string, number> = { xs: 0.85, s: 0.9, m: 0.94, l: 0.97, xl: 1 }

const heightOf = (trait: Trait) => (trait('front') === 'keys' ? 190 : 206)

/** Linsen in einem Feld um den Punkt x, y; bei zwei großen Linsen bleibt der Rest klein. */
function Group({ x, y, n, gap, r, biggest }: { x: number; y: number; n: number; gap: number; r: number; biggest?: string }) {
  const places: Record<number, [number, number][]> = {
    1: [[0, 0]],
    2: [[-1, 0], [1, 0]],
    3: [[-1, -1], [1, -1], [-1, 1]],
    4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
    5: [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0]],
  }
  const size = (i: number) => (biggest === 'one' ? (i ? r * 0.72 : r * 1.2) : biggest === 'two' ? (i < 2 ? r * 1.08 : r * 0.55) : i === 4 ? r * 0.7 : r)
  return (
    <>
      {places[n].map(([dx, dy], i) => <Lens key={i} x={x + dx * gap} y={y + dy * gap} r={size(i)} />)}
      {n === 3 && <Dot x={x + gap} y={y + gap} />}{n === 4 && <Dot x={x} y={y} r={2} />}{n === 2 && <Dot x={x} y={y - gap * 0.85} r={2.4} />}
    </>
  )
}
const column = (x: number, y: number, n: number, gap: number, r: number) => Array.from({ length: n }, (_, i) => <Lens key={i} x={x} y={y + i * gap} r={r} />)

function Cameras({ trait }: { trait: Trait }) {
  const camera = trait('camera')
  const n = Number(trait('lenses') ?? { single: 1, pair: 2, strip: 2, center: 2 }[camera ?? ''] ?? 3)
  const biggest = trait('biglens')
  switch (camera) {
    case 'single':
      return <><Lens x={20} y={22} r={9} /><Dot x={36} y={22} /></>
    case 'pair':
      return <>{[19, 40].map((x) => <Lens key={x} x={x} y={20} r={8} />)}<Dot x={55} y={20} /></>
    case 'strip': {
      const gap = n > 3 ? 18 : 21
      return <><rect x="7" y="9" width="26" height={5 + n * gap} rx="13" fill={BLACK} {...EDGE} />{column(20, 22, n, gap, n > 3 ? 7.2 : 8.4)}<Dot x={20} y={n * gap + 21} /></>
    }
    case 'loose':
      return n > 3 ? <><Group x={31} y={32} n={n} gap={12.5} r={9} biggest={biggest} /></> : <>{column(21, 23, n, 25, 10)}<Dot x={41} y={n > 1 ? 35 : 23} r={3.2} /></>
    case 'rect':
      return <><rect x="7" y="8" width="50" height="50" rx="12" fill={BLACK} {...EDGE} />{n === 2 ? <>{column(20, 22, 2, 22, 8.5)}<Dot x={43} y={33} /></> : <Group x={32} y={33} n={n} gap={11.5} r={8.5} biggest={biggest} />}</>
    case 'center': {
      const h = 4 + n * 21
      return <><rect x="37.5" y="12" width="25" height={h} rx="12.5" fill={BLACK} {...EDGE} />{column(50, 24.5, n, 21, 8.4)}<Dot x={50} y={h + 18} /></>
    }
    case 'middle':
      return <><rect x="21" y="10" width="58" height="58" rx="17" fill={BLACK} {...EDGE} /><Group x={50} y={39} n={n} gap={12.5} r={9.5} biggest={biggest} /></>
    case 'circle':
      return <><circle cx="50" cy="42" r="33" fill={BLACK} {...EDGE} /><circle cx="50" cy="42" r="30" fill="none" stroke="#54565c" strokeWidth=".8" /><Group x={50} y={42} n={n} gap={12.5} r={9.5} biggest={biggest} /></>
    case 'corner':
      return <><circle cx="35" cy="35" r="28" fill={BLACK} {...EDGE} /><Group x={35} y={35} n={n} gap={10.5} r={8} biggest={biggest} /></>
    case 'across': {
      if (trait('mini') === 'yes') return <><rect x="7" y="8" width="86" height="42" rx="11" fill={BLACK} {...EDGE} /><Lens x={23} y={29} r={11} />{column(45, 20, 2, 19, 7)}<rect x="60" y="15" width="28" height="28" rx="4" fill="#0c0c0e" stroke="#54565c" strokeWidth=".8" /><text x="74" y="33" textAnchor="middle" fontSize="10" fill="#cfe3ff">12:45</text></>
      return <><rect x="4" y="7" width="92" height="50" rx="12" fill={BLACK} {...EDGE} />{n > 3 ? <Group x={32} y={32} n={n} gap={11.5} r={8.5} biggest={biggest} /> : <>{column(20, 20.5, Math.min(n, 2), 23, 9)}{n > 2 && <Lens x={42} y={32} r={8} />}</>}<Dot x={62} y={32} /></>
    }
    default:
      return <Unknown x={31} y={32} />
  }
}

const NAMES: Record<string, string> = { mi: 'mi', xiaomi: 'Xiaomi', redmi: 'Redmi', poco: 'POCO', mix: 'MIX' }

/** Die Oberfläche: Spiegelung, Leder oder der Blick auf die Bauteile */
function Finish({ kind, h }: { kind?: string; h: number }) {
  if (kind === 'glossy') return <path d={`M14 ${h - 18} 86 ${h - 92}M36 ${h - 14} 90 ${h - 69}`} stroke="#fff" strokeOpacity=".28" strokeWidth="6" strokeLinecap="round" />
  if (kind === 'clear') return <g fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.2"><rect x="14" y="80" width="42" height="30" rx="3" /><rect x="14" y="118" width="72" height="66" rx="5" /><path d="M64 82v26M70 82v26M76 82v26M82 82v26" /></g>
  return null
}

function Back({ trait, hex }: { trait: Trait; hex: string }) {
  const h = heightOf(trait)
  const camera = trait('camera')
  const center = camera === 'center' || camera === 'middle' || camera === 'circle'
  const brand = NAMES[trait('brand') ?? '']
  return (
    <g>
      <Rising kind={trait('popup')} hex={hex} back />
      <Body h={h} rx={trait('frame') === 'flat' ? 17 : 15} hex={hex} trait={(id) => (id === 'texture' ? trait('finish') : trait(id))} />
      {trait('back') === 'metal' && <path d={`M1 9h98M1 ${h - 9}h98`} stroke="#fff" strokeOpacity=".55" strokeWidth="1.6" />}
      {trait('finish') !== 'glossy' && <Finish kind={trait('finish')} h={h} />}
      <Cameras trait={trait} />
      {trait('sensor') === 'back' && <circle cx="50" cy={center ? 86 : camera === 'across' ? 72 : 62} r="9.5" fill="#000" fillOpacity=".22" stroke="#fff" strokeOpacity=".55" strokeWidth="1.4" />}
      {brand && <text x="50" y={h - 20} textAnchor="middle" fontSize="11" fontWeight="600" fill="#fff" stroke="#000" strokeOpacity=".45" strokeWidth="1.6" paintOrder="stroke">{brand}</text>}
    </g>
  )
}

/** Was oben aus dem Gehäuse kommt: ein kleines Kameramodul oder der untere Teil beim Schieben */
function Rising({ kind, hex, back }: { kind?: string; hex: string; back?: boolean }) {
  if (kind === 'pop') return <><rect x="22" y="-15" width="30" height="24" rx="4" fill={hex} stroke="#000" strokeOpacity=".4" strokeWidth="1.5" />{!back && <Lens x={37} y={-6} r={5} />}</>
  if (kind === 'slide' && !back) return <><rect y="-17" width={W} height="60" rx="15" fill={hex} stroke="#000" strokeOpacity=".4" strokeWidth="1.5" /><Lens x={24} y={-8} r={4.6} /><Lens x={38} y={-8} r={4.6} /></>
  return null
}

function Front({ trait, hex }: { trait: Trait; hex: string }) {
  const front = trait('front')
  const popup = trait('popup')
  const screen: Trait = (id) => {
    if (id === 'front') return front === 'keys' ? 'home' : front === 'notch' ? 'full' : front
    if (id === 'home') return 'three'
    if (id === 'keys') return front === 'flip' ? undefined : 'none'
    if (id === 'bezel') return popup === 'below' ? 'chin' : undefined
    return id === 'edge' || id === 'selfie' ? trait(id) : undefined
  }
  return (
    <g>
      <Rising kind={popup} hex={hex} />
      <Glass trait={screen} hex={hex} />
      {front === 'notch' && <path d="M24 4h52q-5 0-5 5t-6 5H35q-6 0-6-5t-5-5z" fill="#0c0c0e" />}
      {popup === 'below' && <circle cx="80" cy="199" r="2.6" fill="#22242a" stroke="#8b8e95" strokeWidth=".9" />}
      {trait('sensor') === 'side' && <rect x="98.2" y="73.5" width="5" height="17" rx="1.8" fill="#2f6fd6" stroke="#000" strokeOpacity=".3" />}
    </g>
  )
}

/** Außendisplay und Kameras, wenn das Handy zugeklappt ist */
const Closed = ({ hex }: { hex: string }) => (
  <g transform="translate(0 46)">
    <rect width={W} height="114" rx="13" fill={hex} stroke="#000" strokeOpacity=".3" strokeWidth="1.5" />
    <path d="M8 5h84" stroke="#000" strokeOpacity=".25" strokeWidth="2" />
    <rect x="3" y="7" width="94" height="104" rx="10" fill="#0c0c0e" /><Picture x={4.5} y={8.5} w={91} h={101} r={9} />
    <Lens x={22} y={28} r={9.5} /><Lens x={47} y={28} r={9.5} />
  </g>
)

export function Xiaomi({ trait, hex = '#ffffff', side }: { trait: Trait; hex?: string; side: 'front' | 'back' }) {
  const rising = trait('popup') === 'pop' || trait('popup') === 'slide'
  return (
    <svg viewBox={rising ? '-4 -18 108 226' : '-4 -2 108 210'} style={{ scale: String(SCALE[trait('size') ?? 'm']) }} aria-hidden="true">
      {side === 'front' ? <Front trait={trait} hex={hex} /> : trait('front') === 'flip' ? <Closed hex={hex} /> : <Back trait={trait} hex={hex} />}
    </svg>
  )
}

const Strip = ({ children }: { children: ReactNode }) => <svg viewBox="0 0 100 44" aria-hidden="true"><rect x="-10" y="4" width="120" height="36" fill={GRAY} />{children}</svg>
const holes = (from: number) => [0, 6, 12].map((x) => <circle key={x} cx={from + x} cy="22" r="1.8" fill="#0c0c0e" />)

/** Kleine Zeichnung zu einer Antwortmöglichkeit, falls es eine gibt. */
export const XiaomiOptionArt: typeof OptionArt = ({ question, value }) => {
  const only = (base: Record<string, string>): Trait => (id) => (id === question ? value : base[id])
  const back = (base: Record<string, string>, box = '-4 -2 108 92') => <svg viewBox={box} aria-hidden="true"><Back trait={only(base)} hex={GRAY} /></svg>
  switch (question) {
    case 'front':
      return <svg viewBox="-4 -2 108 210" aria-hidden="true"><Front trait={only({})} hex={SCREEN} /></svg>
    case 'camera':
      return back({})
    case 'field':
      return back({ camera: value === 'wide' ? 'across' : 'strip', lenses: '3' })
    case 'biglens':
      return back({ camera: 'middle', lenses: '3' }, '14 4 72 70')
    case 'mini':
      return value === 'yes' ? back({ camera: 'across' }, '-4 -2 108 66') : back({ camera: 'across', lenses: '3' }, '-4 -2 108 66')
    case 'popup':
      return <svg viewBox={value === 'below' ? '-4 118 108 92' : '-4 -20 108 92'} aria-hidden="true"><Front trait={only({ front: 'full' })} hex="#b9c0cc" /></svg>
    case 'selfie':
      return <svg viewBox="12 -2 76 46" aria-hidden="true"><Front trait={only({ front: 'hole' })} hex={SCREEN} /></svg>
    case 'sensor':
      return value === 'back' ? back({ camera: 'strip' }) : <GalaxyOptionArt question={question} value={value} />
    case 'jack':
      return (
        <Strip>
          {value !== 'no' && <circle cx={value === 'top' ? 74 : 20} cy="22" r="9.5" fill="#0c0c0e" stroke="#8b8e95" strokeWidth="3" />}
          {value === 'top' ? <circle cx="50" cy="22" r="1.8" fill="#0c0c0e" /> : <><g transform="translate(26 7) scale(.68)">{PORTS.usbc}</g>{holes(80)}</>}
        </Strip>
      )
    case 'infrared':
      return <Strip>{value === 'yes' && <circle cx="62" cy="22" r="5" fill="#0c0c0e" stroke="#8b8e95" strokeWidth="1.5" />}<circle cx="34" cy="22" r="1.8" fill="#0c0c0e" /></Strip>
    case 'finish':
      return <svg viewBox="-2 104 104 78" aria-hidden="true"><g><rect y="106" width={W} height="74" rx="10" fill={value === 'clear' ? '#5a5f67' : '#8fa3c4'} />{value === 'leather' ? <rect x="5" y="111" width="90" height="64" rx="7" fill="none" stroke="#000" strokeOpacity=".5" strokeWidth="1.6" strokeDasharray="5 3" /> : <g transform={value === 'clear' ? 'translate(0 60) scale(1 .64)' : undefined}><Finish kind={value} h={194} /></g>}</g></svg>
    case 'lenses': case 'edge': case 'frame': case 'port':
      return <GalaxyOptionArt question={question} value={value} />
    default:
      return null
  }
}
