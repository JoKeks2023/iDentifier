import type { ReactNode } from 'react'
import { Body, Dot, Front as Glass, GalaxyOptionArt, Lens, Unknown } from './Galaxy'
import type { OptionArt } from './Phone'
import { XiaomiOptionArt } from './Xiaomi'

type Trait = (id: string) => string | undefined

const W = 100
const H = 206
const BLACK = '#17181b'
const GRAY = '#dfe3ea'
const SCREEN = '#e4e4e6'
const EDGE = { stroke: '#8b8e95', strokeWidth: 1 }
const LINE = { stroke: '#000', strokeOpacity: 0.35, strokeWidth: 1.2 }
const SCALE: Record<string, number> = { xxs: 0.82, xs: 0.86, s: 0.9, m: 0.94, l: 0.97, xl: 1 }

/** Farbverläufe von oben nach unten, zum Farbwert aus den Daten */
const FLOWS: Record<string, string[]> = {
  '#6a72b8': ['#8a62c4', '#4f86c6', '#3fbdb4'], // Twilight
  '#b7c4e6': ['#bfe3ee', '#c3c8ee', '#efc4d6'], // Breathing Crystal
  '#2f7fb0': ['#1c3f86', '#2f7fb0', '#35b3a0'], // Aurora
  '#d8492c': ['#a51d25', '#d8492c', '#ee7d3a'], // Amber Sunrise
  '#2465b8': ['#1b3f9a', '#2465b8', '#29a3c4'], // Peacock Blue
  '#2f7fc4': ['#2346a8', '#2f7fc4', '#38b9c0'], // Aurora Blue
  '#b9c0cf': ['#8f98ae', '#b9c0cf', '#dfe3ea'], // Space Silver
  '#d3d5da': ['#e6d5dc', '#d3d5da', '#c0d8dd'], // Mystic Silver
  '#eba3a0': ['#f3c8a0', '#eba3a0', '#e07b95'], // Guava Soda
  '#e07f5c': ['#dd5e47', '#e07f5c', '#b9a9a6'], // Orange Soda
  '#d98a68': ['#8fb0bd', '#d9b39c', '#cf5a35'], // Orange Ocean
  '#a98bc0': ['#8a6fc4', '#b490bb', '#e0a07c'], // Blaze Purple
  '#7a5fd0': ['#4a5fd8', '#7a5fd0', '#b46ad0'], // Iris Purple
  '#7d5fc4': ['#4a4bb0', '#7d5fc4', '#c07ad0'], // Midsummer Purple
  '#7f9bd6': ['#a3a5e0', '#7f9bd6', '#8fc4e0'], // Starry Blue
}

function Flow({ hex, x = 1, y = 1, w = W - 2, h = H - 2, r = 14 }: { hex: string; x?: number; y?: number; w?: number; h?: number; r?: number }) {
  const stops = FLOWS[hex]
  if (!stops) return null
  const id = `huawei-${hex.slice(1)}`
  return (
    <>
      <defs><linearGradient id={id} x1="0" y1="0" x2=".35" y2="1">{stops.map((color, i) => <stop key={color} offset={i / (stops.length - 1)} stopColor={color} />)}</linearGradient></defs>
      <rect x={x} y={y} width={w} height={h} rx={r} fill={`url(#${id})`} />
    </>
  )
}

const column = (x: number, y: number, n: number, gap: number, r: number) => Array.from({ length: n }, (_, i) => <Lens key={i} x={x} y={y + i * gap} r={r} />)

/** Linsen im Ring um eine Scheibe oder in einem Feld um den Punkt x, y */
function Group({ x, y, n, gap, r }: { x: number; y: number; n: number; gap: number; r: number }) {
  const places = [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0]].slice(0, n)
  if (n === 1) return <Lens x={x} y={y} r={r} />
  return <>{places.map(([dx, dy]) => <Lens key={`${dx}${dy}`} x={x + dx * gap} y={y + (n === 2 ? 0 : dy * gap)} r={r} />)}{n === 3 && <Dot x={x + gap} y={y + gap} />}{n === 4 && <Dot x={x} y={y} r={2} />}</>
}

const DEFAULT: Record<string, number> = { single: 1, pair: 2, center: 2, circles: 2, oval: 2, corner: 1 }

function Cameras({ trait, hex }: { trait: Trait; hex: string }): ReactNode {
  const camera = trait('camera')
  const n = Number(trait('lenses') ?? DEFAULT[camera ?? ''] ?? 3)
  const big = trait('biglens') === 'one'
  switch (camera) {
    case 'single':
      return <><Lens x={19} y={20} r={8.5} /><Dot x={36} y={20} /></>
    case 'pair':
      return <><rect x="8" y="9.5" width="58" height="21" rx="10.5" fill={BLACK} {...EDGE} />{[19.5, 39].map((x) => <Lens key={x} x={x} y={20} r={7.6} />)}<Dot x={56} y={20} /></>
    case 'strip': {
      const gap = n > 3 ? 17 : 20
      return <><rect x="8" y="9" width="24" height={5 + n * gap} rx="12" fill={BLACK} {...EDGE} />{column(20, 21.5, n, gap, n > 3 ? 7 : 8)}<Dot x={20} y={n * gap + 21} /></>
    }
    case 'circles': {
      // Eine Linse sitzt oben, die übrigen teilen sich den unteren Kreis oder umgekehrt
      const [top, bottom] = [Math.ceil(n / 2), Math.floor(n / 2)]
      const part = (y: number, count: number) => <><circle cx="25" cy={y} r="17.5" fill={BLACK} {...EDGE} />{count > 1 ? <>{[-7, 7].map((d) => <Lens key={d} x={25 + d} y={y} r={6} />)}</> : <Lens x={25} y={y} r={11} />}</>
      return <>{part(27, top)}{part(65, bottom)}<Dot x={50} y={27} /></>
    }
    case 'oval':
      return <><rect x="7" y="9" width="40" height="80" rx="20" fill={BLACK} stroke="#c9a86a" strokeWidth="2.5" />{column(27, n > 2 ? 27 : 30, Math.min(n, 3), n > 2 ? 22 : 38, n > 2 ? 9 : 12)}{n > 3 && <Dot x={40} y={49} r={2} />}</>
    case 'rect':
      return big
        ? <><rect x="7" y="8" width="42" height="80" rx="13" fill={hex} {...LINE} /><rect x="7" y="8" width="42" height="80" rx="13" fill="#000" fillOpacity=".18" /><Lens x={20} y={21} r={7} /><Lens x={28} y={48} r={14.5} /><Lens x={20} y={76} r={7} /><Dot x={36} y={21} /></>
        : <><rect x="7" y="8" width="48" height="52" rx="12" fill={BLACK} {...EDGE} /><Group x={31} y={34} n={n} gap={11.5} r={8.5} /></>
    case 'triangle':
      return <><path d="M9 21Q9 8 21 12L60 34Q71 41 60 49L22 74Q9 80 9 66Z" fill={hex} {...LINE} /><path d="M9 21Q9 8 21 12L60 34Q71 41 60 49L22 74Q9 80 9 66Z" fill="#000" fillOpacity=".25" /><Lens x={20.5} y={23.5} r={8.5} /><Lens x={20.5} y={62} r={8.5} /><Lens x={47} y={42} r={big ? 13.5 : 11} /><Dot x={21} y={43} /></>
    case 'corner':
      return <><circle cx="33" cy="35" r="26" fill={GRAY} {...EDGE} /><circle cx="33" cy="35" r="19.5" fill={BLACK} />{n > 1 ? [-8, 8].map((d) => <Lens key={d} x={33} y={35 + d} r={6.5} />) : <Lens x={33} y={35} r={12} />}<Dot x={33} y={56.5} r={2} /></>
    case 'center': {
      const h = 4 + n * 20
      return <><rect x="38" y="13" width="24" height={h} rx="12" fill={BLACK} {...EDGE} />{column(50, 25, n, 20, 8)}<Dot x={28} y={25} /></>
    }
    case 'middle':
      return <><rect x="22" y="14" width="56" height="56" rx="16" fill={BLACK} {...EDGE} /><Dot x={38} y={30} r={4} /><Lens x={62} y={30} r={9} /><Lens x={38} y={54} r={9} /><Lens x={62} y={54} r={9} /></>
    case 'circle': case 'octagon':
      return (
        <>
          {camera === 'circle' ? <circle cx="50" cy="44" r="32" fill={BLACK} stroke="#8b8e95" strokeWidth="1.6" /> : <path d="M36 11h28l19 19v28l-19 19H36L17 58V30z" fill={BLACK} stroke="#8b8e95" strokeWidth="2" strokeLinejoin="round" />}
          {trait('hub') === 'disc'
            ? <>{[[50, 20], [27, 44], [73, 44]].map(([x, y]) => <Lens key={x} x={x} y={y} r={6} />)}<Dot x={50} y={68} r={2.4} /><circle cx="50" cy="44" r="15" fill="#d6d8dd" stroke="#000" strokeOpacity=".4" /></>
            : <Group x={50} y={44} n={n} gap={12.5} r={9} />}
        </>
      )
    default:
      return <Unknown x={31} y={32} />
  }
}

function Back({ trait, hex }: { trait: Trait; hex: string }) {
  const camera = trait('camera')
  const middle = camera === 'center' ? 86 : camera === 'middle' ? 88 : camera === 'circle' ? 92 : 62
  return (
    <g>
      <Body h={H} rx={15} hex={hex} trait={(id) => (id === 'texture' ? trait('finish') : trait(id))} />
      {trait('flow') === 'yes' && <Flow hex={hex} />}
      {trait('back') === 'metal' && <path d={`M1 9h98M1 ${H - 9}h98`} stroke="#fff" strokeOpacity=".55" strokeWidth="1.6" />}
      {trait('front') === 'fold' && <path d={`M${W - 4} 7v${H - 14}${trait('folding') === 'twice' ? `M${W - 8} 7v${H - 14}` : ''}`} stroke="#000" strokeOpacity=".3" strokeWidth="1.8" />}
      <Cameras trait={trait} hex={hex} />
      {trait('sensor') === 'back' && <circle cx="50" cy={middle} r="9.5" fill="#000" fillOpacity=".22" stroke="#fff" strokeOpacity=".55" strokeWidth="1.4" />}
    </g>
  )
}

/** Längliche Taste unter dem Display, sie liest den Fingerabdruck */
const Key = ({ blue }: { blue?: boolean }) => <><path d={`M4.500 ${H - 19}h91v8a7 7 0 0 1-7 7h-77a7 7 0 0 1-7-7z`} fill="#0c0c0e" /><rect x="35" y={H - 16} width="30" height="9" rx="4.5" fill={blue ? '#2f6fd6' : '#2b2d33'} stroke="#a9adb8" strokeWidth="1.4" /></>

function Front({ trait, hex, blue }: { trait: Trait; hex: string; blue?: boolean }) {
  const front = trait('front')
  const screen: Trait = (id) => {
    if (id === 'front') return front === 'notch' ? 'full' : front
    if (id === 'keys') return front === 'flip' || front === 'fold' ? undefined : 'none'
    if (id === 'folded') return 'normal'
    if (id === 'hinges') return trait('folding') === 'twice' ? 'twice' : undefined
    return id === 'edge' || id === 'selfie' ? trait(id) : undefined
  }
  return (
    <g>
      {front === 'full' && <><rect x="22" y="-15" width="30" height="24" rx="4" fill={hex} stroke="#000" strokeOpacity=".4" strokeWidth="1.5" /><Lens x={37} y={-6} r={5} /></>}
      <Glass trait={screen} hex={hex} />
      {front === 'notch' && <path d="M27 4h46q-5 0-5 5t-6 5H38q-6 0-6-5t-5-5z" fill="#0c0c0e" />}
      {trait('sensor') === 'front' && <Key blue={blue} />}
      {trait('sensor') === 'side' && front !== 'fold' && <rect x="98.2" y="73.5" width="5" height="17" rx="1.8" fill="#2f6fd6" stroke="#000" strokeOpacity=".3" />}
    </g>
  )
}

/** Zugeklappt: oben ein Kreis mit den Kameras, darunter ein rundes Display */
const Closed = ({ hex }: { hex: string }) => (
  <g transform="translate(0 46)">
    <rect width={W} height="114" rx="13" fill={hex} stroke="#000" strokeOpacity=".3" strokeWidth="1.5" />
    <path d="M8 5h84" stroke="#000" strokeOpacity=".25" strokeWidth="2" />
    <circle cx="50" cy="33" r="22" fill={BLACK} {...EDGE} /><Lens x={50} y={22} r={7} /><Lens x={40.5} y={38} r={7} /><Lens x={59.5} y={38} r={7} />
    <circle cx="50" cy="83" r="22" fill="#0c0c0e" {...EDGE} /><text x="50" y="87.5" textAnchor="middle" fontSize="13" fill="#cfe3ff">12:45</text>
  </g>
)

export function Huawei({ trait, hex = '#ffffff', side }: { trait: Trait; hex?: string; side: 'front' | 'back' }) {
  return (
    <svg viewBox={trait('front') === 'full' ? '-4 -18 108 226' : '-4 -2 108 210'} style={{ scale: String(SCALE[trait('size') ?? 'm']) }} aria-hidden="true">
      {side === 'front' ? <Front trait={trait} hex={hex} /> : trait('front') === 'flip' ? <Closed hex={hex} /> : <Back trait={trait} hex={hex} />}
    </svg>
  )
}

/** Von der Kante gesehen: der Körper grau, das große Display blau */
const FOLDS: Record<string, ReactNode> = {
  inside: <><path d="M18 14 60 48 102 14" /><path d="M25 12 60 40 95 12" stroke="#5b8de0" strokeWidth="3.5" /></>,
  outside: <><path d="M18 48 60 14 102 48" /><path d="M13 42 60 5 107 42" stroke="#5b8de0" strokeWidth="3.5" /></>,
  twice: <><path d="M12 44 40 16 78 44 106 16" /><path d="M9 36 40 7 78 35 103 9" stroke="#5b8de0" strokeWidth="3.5" /></>,
}

/** Kleine Zeichnung zu einer Antwortmöglichkeit, falls es eine gibt. */
export const HuaweiOptionArt: typeof OptionArt = ({ question, value }) => {
  const only = (base: Record<string, string>): Trait => (id) => (id === question ? value : base[id])
  const back = (base: Record<string, string>, box = '-4 -2 108 92') => <svg viewBox={box} aria-hidden="true"><Back trait={only(base)} hex={GRAY} /></svg>
  switch (question) {
    case 'front':
      return value === 'flip'
        ? <svg viewBox="-4 40 108 126" aria-hidden="true"><Closed hex="#c7cedb" /></svg>
        : <svg viewBox={value === 'full' ? '-4 -18 108 226' : value === 'fold' ? '-4 44 108 118' : '-4 -2 108 210'} aria-hidden="true"><Front trait={only({})} hex={SCREEN} /></svg>
    case 'folding':
      return <svg viewBox="0 0 120 58" fill="none" stroke="#6d7078" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{FOLDS[value]}</svg>
    case 'camera':
      return back({})
    case 'hub':
      return back({ camera: 'circle' }, '12 6 76 76')
    case 'biglens':
      return back({ camera: 'triangle' }, '0 0 80 84')
    case 'flow':
      return (
        <svg viewBox="-2 -2 64 48" aria-hidden="true">
          {value === 'yes' ? <Flow hex="#6a72b8" x={0} y={0} w={60} h={44} r={8} /> : <rect width="60" height="44" rx="8" fill="#6a72b8" />}
          <rect width="60" height="44" rx="8" fill="none" {...LINE} />
        </svg>
      )
    case 'selfie':
      return <svg viewBox="12 -2 76 36" aria-hidden="true"><Front trait={only({ front: 'hole' })} hex={SCREEN} /></svg>
    case 'sensor':
      if (value === 'back') return back({ camera: 'strip', lenses: '2' })
      if (value === 'front') return <svg viewBox="-4 116 108 92" aria-hidden="true"><Front trait={only({ front: 'plain' })} hex={SCREEN} blue /></svg>
      return <GalaxyOptionArt question={question} value={value} />
    case 'jack': case 'port': case 'finish': case 'lenses': case 'edge':
      return <XiaomiOptionArt question={question} value={value} />
    default:
      return null
  }
}
