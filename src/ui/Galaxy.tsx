import type { ReactNode } from 'react'
import type { OptionArt } from './Phone'

type Trait = (id: string) => string | undefined

const W = 100
const BLACK = '#17181b'
const METAL = '#b4b7bf'
const LINE = { stroke: '#000', strokeOpacity: 0.3 }
const SCALE: Record<string, number> = { xxs: 0.76, xs: 0.83, s: 0.89, m: 0.93, l: 0.97, xl: 1 }

/** Höhe des Gehäuses; unten bleibt Platz für das Ende des Stifts */
const heightOf = (trait: Trait) => (trait('front') === 'home' ? 190 : 206) - (trait('pen') === 'yes' ? 9 : 0)
const cornerOf = (trait: Trait) => (trait('corners') === 'square' ? 5 : 15)

export function Lens({ x, y, r = 8, rings }: { x: number; y: number; r?: number; rings?: string }) {
  return (
    <g>
      {rings === 'thick' && <><circle cx={x} cy={y} r={r + 3} fill="#54565c" {...LINE} />{[1, 2].map((i) => <circle key={i} cx={x} cy={y} r={r + i} fill="none" stroke="#8b8e95" strokeWidth=".4" />)}</>}
      <circle cx={x} cy={y} r={r} fill="#0b0b0d" stroke={rings === 'thin' ? '#d6d8dd' : '#6a6d75'} strokeWidth={rings === 'thin' ? 1.4 : 1} />
      <circle cx={x} cy={y} r={r * 0.45} fill="#2b3350" />
      <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.16} fill="#fff" fillOpacity=".8" />
    </g>
  )
}
export const Dot = ({ x, y, fill = '#fff6dc', r = 2.8 }: { x: number; y: number; fill?: string; r?: number }) => <circle cx={x} cy={y} r={r} fill={fill} stroke="#000" strokeOpacity=".4" strokeWidth=".8" />
export const Unknown = ({ x, y }: { x: number; y: number }) => (
  <g>
    <rect x={x - 23} y={y - 23} width="46" height="46" rx="13" fill="none" stroke="#8b8e95" strokeWidth="1.5" strokeDasharray="5 4" />
    <text x={x} y={y + 9} textAnchor="middle" fontSize="25" fontWeight="600" fill="#8b8e95">?</text>
  </g>
)
const Print = ({ x, y, s = 1, color = '#fff' }: { x: number; y: number; s?: number; color?: string }) => (
  <path d="M-6 5q-1-11 6-11t6 9M-3 7q-2-9 3-9t3 11M0 1v8" transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
)

function Cameras({ trait, w }: { trait: Trait; w: number }): ReactNode {
  const camera = trait('camera')
  const rings = trait('rings')
  const flash = trait('flash')
  const sensor = trait('sensor')
  const n = Number(trait('lenses') ?? { center: 1, single: 1, slider: 2 }[camera ?? ''] ?? 3)
  const column = (x: number, y: number, count: number, gap: number, r: number) => Array.from({ length: count }, (_, i) => <Lens key={i} x={x} y={y + i * gap} r={r} rings={rings} />)
  switch (camera) {
    case 'center': {
      const top = 14
      const inside = n > 1 && sensor === 'below'
      const h = 26 + (n - 1) * 21 + (inside ? 16 : 0)
      const y = top + 13
      return (
        <g>
          <rect x="37" y={top} width="26" height={h} rx="8" fill={BLACK} stroke="#8b8e95" strokeWidth="1" />
          {column(50, y, n, 21, 9)}
          {flash === 'left' && <Dot x={29} y={y} />}{flash === 'right' && <Dot x={71} y={y} />}{flash === 'below' && <><rect x="42" y={top + h + 4} width="16" height="7" rx="3.5" fill={BLACK} /><Dot x={50} y={top + h + 7.5} /></>}
          {sensor === 'beside' && <rect x="67" y={y - 8} width="11" height="16" rx="5" fill="#000" fillOpacity=".55" stroke="#8b8e95" />}
          {sensor === 'below' && <rect x="42" y={inside ? top + h - 13 : top + h + 4} width="16" height="10" rx="5" fill="#000" fillOpacity=".7" stroke="#8b8e95" />}
        </g>
      )
    }
    case 'row': {
      const wide = 24 + n * 17
      const x = 50 - wide / 2
      return (
        <g>
          <rect x={x} y="22" width={wide} height="24" rx="8" fill={BLACK} stroke="#8b8e95" strokeWidth="1" />
          {Array.from({ length: n }, (_, i) => <Lens key={i} x={x + 12 + i * 18} y={34} r={7.5} />)}
          <Dot x={x + wide - 9} y={34} />
          {sensor === 'beside' && <rect x={x + wide + 3} y="26" width="10" height="16" rx="5" fill="#000" fillOpacity=".55" stroke="#8b8e95" />}
          {sensor === 'below' && <rect x="41" y="50" width="18" height="10" rx="5" fill="#000" fillOpacity=".6" stroke="#8b8e95" />}
        </g>
      )
    }
    case 'single':
      return <><Lens x={20} y={22} r={9} rings={rings} />{flash !== 'none' && <Dot x={36} y={22} />}</>
    case 'strip': {
      // Beim Ultra steht die vierte Linse neben dem Streifen
      const inside = Math.min(n, 3)
      const h = 6 + inside * 21
      return (
        <g>
          <rect x="7" y="9" width="27" height={h} rx="13" fill={trait('frame') === 'flat' ? '#fff' : BLACK} fillOpacity={trait('frame') === 'flat' ? 0.22 : 1} stroke="#000" strokeOpacity=".35" strokeWidth="1.2" />
          {column(20.5, 22.5, inside, 21, 8.5)}{n > 3 && <Lens x={44} y={54} r={6.5} />}
          {flash === 'below' ? <Dot x={20.5} y={h + 15} /> : <Dot x={42} y={22} />}
        </g>
      )
    }
    case 'loose':
      if (n > 3) return <>{column(20, 21, 3, 24, 9)}<Dot x={42} y={21} fill="#33363d" r={3.4} /><Dot x={42} y={33} r={3.4} /><Lens x={42} y={52} r={n === 5 ? 5 : 6.5} rings={rings} />{n === 5 && <Lens x={42} y={67} r={5} rings={rings} />}</>
      return <>{column(20, 21, n, 24, 9)}<Dot x={38} y={n > 1 ? 33 : 21} r={3.2} /></>
    case 'rect': {
      const left = n === 4 ? 2 : Math.min(n, 3)
      const h = 10 + Math.max(left, 2) * 19
      return (
        <g>
          <rect x="8" y="9" width="43" height={h} rx="10" fill={BLACK} stroke="#8b8e95" strokeWidth="1" />
          {column(20, 23.5, left, 19, 8)}
          {n === 4 && column(39, 23.5, 2, 19, 6)}
          {n === 5 && column(39, 42.5, 2, 19, 6)}
          <Dot x={39} y={n === 4 ? 33 : 26} r={n === 4 ? 2 : 3} />
        </g>
      )
    }
    case 'corner': {
      const wide = n > 3 ? 53 : 37
      const h = 81
      const back = trait('module') === 'back'
      return (
        <g>
          <path d={`M0 ${h}V15a15 15 0 0 1 15-15h${wide - 7}a7 7 0 0 1 7 7v${h - 14}a13 13 0 0 1-13 13H6q-6 0-6 5z`} fill={back ? '#000' : METAL} fillOpacity={back ? 0.06 : 1} stroke="#000" strokeOpacity=".35" strokeWidth="1.2" />
          {column(18, 18, 3, 22, 8.5)}
          {n > 3 ? <><Dot x={40} y={18} r={3} /><Lens x={40} y={n === 5 ? 34 : 40} r={6} />{n === 5 && <Lens x={40} y={54} r={6} />}</> : <Dot x={44} y={62} r={3} />}
        </g>
      )
    }
    case 'slider':
      return (
        <g>
          <path d={`M0 15a15 15 0 0 1 15-15h${w - 30}a15 15 0 0 1 15 15v22H0z`} fill="#000" fillOpacity=".22" />
          <path d={`M0 37h${w}`} stroke="#000" strokeOpacity=".55" strokeWidth="1.5" />
          <rect x="24" y="8" width="52" height="21" rx="10.5" fill={BLACK} />
          {Array.from({ length: Math.min(n, 3) }, (_, i) => <Lens key={i} x={35 + i * 15} y={18.5} r={6.5} />)}
          <Dot x={w - 14} y={18.5} />
        </g>
      )
    default:
      return <Unknown x={31} y={32} />
  }
}

/** Die Oberfläche der Rückseite, falls man sie fühlen kann */
const PATTERNS: Record<string, ReactNode> = {
  dots: <><circle cx="1.5" cy="1.5" r=".9" fill="#000" fillOpacity=".3" /><circle cx="4.5" cy="4.5" r=".9" fill="#000" fillOpacity=".3" /></>,
  ribbed: <path d="M0 6 6 0M-1 1 1-1M5 7 7 5M0 3 3 0M3 6 6 3" stroke="#8b8e95" strokeOpacity=".55" strokeWidth=".6" />,
  straight: <path d="M1.5 0v6M4.5 0v6" stroke="#fff" strokeOpacity=".4" strokeWidth=".9" />,
  waves: <path d="M0 3q1.5-2.5 3 0t3 0" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth=".9" />,
  diagonal: <path d="M0 6 6 0M-1 1 1-1M5 7 7 5" stroke="#fff" strokeOpacity=".45" strokeWidth="1.1" />,
}
function Texture({ kind, w, h, rx }: { kind?: string; w: number; h: number; rx: number }) {
  const id = `galaxy-${kind}`
  if (kind === 'leather') return <><rect x="5" y="5" width={w - 10} height={h - 10} rx={rx - 4} fill="none" stroke="#000" strokeOpacity=".45" strokeWidth="1.2" strokeDasharray="4 2.5" /><rect x="5.8" y="5.8" width={w - 11.6} height={h - 11.6} rx={rx - 5} fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth=".6" strokeDasharray="4 2.5" /></>
  const lines = PATTERNS[kind ?? '']
  if (!lines) return null
  return (
    <>
      <defs>
        <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse">
          {lines}
        </pattern>
      </defs>
      <rect width={w} height={h} rx={rx} fill={`url(#${id})`} />
    </>
  )
}

export function Body({ w = W, h, rx, hex, trait }: { w?: number; h: number; rx: number; hex: string; trait: Trait }) {
  const round = trait('edge') === 'curved' || trait('frame') === 'round'
  return (
    <g>
      {trait('frame') === 'island' && <rect x="-2.5" y="42" width="6" height="58" rx="2.5" fill={hex} stroke="#000" strokeOpacity=".4" />}
      <rect width={w} height={h} rx={rx} fill={hex} />
      <Texture kind={trait('texture')} w={w} h={h} rx={rx} />
      <g opacity=".4"><Texture kind={trait('pattern')} w={w} h={h} rx={rx} /></g>
      <path d={`M${w - rx} 0a${rx} ${rx} 0 0 1 ${rx} ${rx}v${h - 2 * rx}a${rx} ${rx} 0 0 1-${rx} ${rx}h-7V0z`} fill="#000" fillOpacity=".08" />
      {round && <path d={`M4 ${rx}v${h - 2 * rx}M${w - 4} ${rx}v${h - 2 * rx}`} stroke="#fff" strokeOpacity=".3" strokeWidth="2.5" strokeLinecap="round" />}
      <rect x=".75" y=".75" width={w - 1.5} height={h - 1.5} rx={Math.max(rx - 0.75, 1)} fill="none" stroke="#000" strokeOpacity=".3" strokeWidth="1.5" />
      {trait('frame') === 'flat' && <rect x="2.2" y="2.2" width={w - 4.4} height={h - 4.4} rx={Math.max(rx - 2, 1)} fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth=".9" />}
    </g>
  )
}

export const Picture = ({ x, y, w, h, r }: { x: number; y: number; w: number; h: number; r: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={r} fill="#cfe3ff" />
    <path d={`M${x} ${y + h * 0.62}q${w * 0.4}-${h * 0.17} ${w} ${h * 0.03}V${y + h - r}a${r} ${r} 0 0 1-${r} ${r}H${x + r}a${r} ${r} 0 0 1-${r}-${r}z`} fill="#8fb4ee" />
  </g>
)

/** Ende des Stifts, das unten herausschaut */
const Pen = ({ x, y }: { x: number; y: number }) => <><rect x={x - 3.5} y={y - 3} width="7" height="12" rx="2" fill="#3a3c42" {...LINE} /><path d={`M${x - 3.5} ${y + 5.5}h7`} stroke="#9a9da5" /></>
/** Bei neueren Modellen steckt der Stift links, davor rechts, von vorne gesehen */
const penLeft = (trait: Trait) => trait('keys') === 'none' && trait('jack') !== 'yes'

/** Zugeklappt mit dem Display auf der Außenseite */
function Cover({ kind, hex, ring }: { kind?: string; hex: string; ring?: string }) {
  const h = 114
  const lens = (x: number, y: number) => <>{ring === 'same' && <circle cx={x} cy={y} r="10.5" fill={hex} />}<Lens x={x} y={y} r={8} rings={ring === 'same' || ring === 'none' ? undefined : 'thin'} /></>
  return (
    <g>
      <rect width={W} height={h} rx="13" fill={hex} stroke="#000" strokeOpacity=".3" strokeWidth="1.5" />
      <path d={kind === 'tiny' || kind === 'strip' ? `M8 ${h - 5}h84` : 'M8 5h84'} stroke="#000" strokeOpacity=".25" strokeWidth="2" />
      {kind === 'tiny' && <>{lens(18, 19)}{lens(38, 19)}<Dot x={52} y={19} /><rect x="60" y="12" width="32" height="14" rx="4" fill="#0c0c0e" /><text x="76" y="22.5" textAnchor="middle" fontSize="9" fill="#cfe3ff">12:45</text></>}
      {kind === 'strip' && <><path d="M0 48V13A13 13 0 0 1 13 0h74a13 13 0 0 1 13 13v35z" fill="#0c0c0e" />{lens(16, 15)}{lens(16, 35)}<Dot x={30} y={25} /><Picture x={40} y={7} w={53} h={34} r={5} /></>}
      {(kind === 'folder' || kind === undefined) && <><rect x="4" y="8" width="92" height="101" rx="9" fill="#0c0c0e" /><Picture x={7} y={11} w={86} h={69} r={6} /><rect x="7" y="66" width="38" height="40" rx="6" fill="#8fb4ee" />{lens(60, 95)}{lens(82, 95)}</>}
      {kind === 'full' && <><rect x="3" y="7" width="94" height="104" rx="10" fill="#0c0c0e" /><Picture x={4.5} y={8.5} w={91} h={101} r={9} />{lens(60, 95)}{lens(81, 95)}</>}
      {kind === undefined && <text x="50" y="58" textAnchor="middle" fontSize="30" fontWeight="600" fill="#0c0c0e" fillOpacity=".55">?</text>}
    </g>
  )
}

/** Wie breit und hoch ein aufklappbares Handy geschlossen ist */
const FOLDED: Record<string, [number, number]> = { narrow: [86, 200], normal: [95, 200], wide: [104, 157] }

function FoldFront({ trait, hex, kind }: { trait: Trait; hex: string; kind: string }) {
  const [w, h] = FOLDED[trait('folded') ?? 'narrow']
  const small = kind === 'small'
  return (
    <g>
      <rect width={w} height={h} rx="9" fill={hex} stroke="#000" strokeOpacity=".3" strokeWidth="1.5" />
      <path d={`M3 6v${h - 12}`} stroke="#000" strokeOpacity=".25" strokeWidth="2" />
      {small ? <><Picture x={16} y={44} w={w - 32} h={112} r={3} /><circle cx={w / 2} cy="28" r="3.5" fill="#0c0c0e" /></> : <><rect x="6" y="3" width={w - 9} height={h - 6} rx="7" fill="#0c0c0e" /><Picture x={9} y={6} w={w - 15} h={h - 12} r={5} /><circle cx={w / 2 + 2} cy="14" r="4" fill="#0c0c0e" /></>}
    </g>
  )
}

function Back({ trait, hex }: { trait: Trait; hex: string }) {
  const front = trait('front')
  if (front === 'flip') return <g transform="translate(0 46)"><Cover kind={trait('cover')} hex={hex} ring={trait('ringcolor')} /></g>
  if (front === 'fold') {
    const [w, h] = FOLDED[trait('folded') ?? 'narrow']
    return <g transform={`translate(${(W - w) / 2} ${(206 - h) / 2})`}><Body w={w} h={h} rx={8} hex={hex} trait={trait} /><path d={`M${w - 4} 6v${h - 12}`} stroke="#000" strokeOpacity=".25" strokeWidth="2.5" /><Cameras trait={trait} w={w} /></g>
  }
  const h = heightOf(trait)
  return (
    <g>
      {trait('pen') === 'yes' && <Pen x={penLeft(trait) ? 84 : 16} y={h} />}
      <Body h={h} rx={cornerOf(trait)} hex={hex} trait={trait} />
      <Cameras trait={trait} w={W} />
    </g>
  )
}

const key = (x: number, y: number, h: number) => <rect key={`${x} ${y}`} x={x} y={y} width="5" height={h} rx="1.8" fill="#5b5e66" {...LINE} />
/** Tasten am Rahmen, von vorne gesehen */
function Keys({ kind }: { kind?: string }) {
  if (!kind) return null
  const [left, right] = { volume: [[[40, 30]], [[52, 17]]], bixby: [[[34, 28], [72, 16]], [[60, 16]]], all: [[[34, 28], [72, 16]], []], none: [[], [[36, 28], [74, 16]]] }[kind] ?? [[], []]
  return <>{left.map(([y, h]) => key(-3.2, y, h))}{right.map(([y, h]) => key(W - 1.8, y, h))}</>
}

export function Front({ trait, hex }: { trait: Trait; hex: string }) {
  const front = trait('front')
  if (front === 'fold') {
    const twice = trait('hinges') === 'twice'
    const h = twice ? 74 : trait('folded') === 'wide' ? 78 : 108
    const y = (206 - h) / 2
    return (
      <g>
        <rect x="0" y={y} width={W} height={h} rx="7" fill={hex} stroke="#000" strokeOpacity=".3" strokeWidth="1.5" />
        <rect x="1.5" y={y + 1.5} width={W - 3} height={h - 3} rx="6" fill="#0c0c0e" />
        <Picture x={3.5} y={y + 3.5} w={93} h={h - 7} r={4} />
        <path d={twice ? `M34 ${y + 3}v${h - 6}M66 ${y + 3}v${h - 6}` : `M50 ${y + 3}v${h - 6}`} stroke="#0c0c0e" strokeOpacity=".4" strokeWidth="1.5" />
      </g>
    )
  }
  const h = heightOf(trait)
  const rx = cornerOf(trait)
  const curved = trait('edge') === 'curved'
  const x = curved ? 1.5 : 4.5
  const home = front === 'home'
  const [top, bottom] = home ? [21, 26] : front === 'plain' ? [15, 14] : [4.5, trait('bezel') === 'chin' ? 10 : front === 'drop' ? 8 : 4.5]
  const two = trait('selfie') === 'two'
  const hole = (cx: number) => (two ? <rect x={cx - 11} y="11.5" width="20" height="9" rx="4.5" fill="#0c0c0e" /> : <circle cx={cx} cy="16" r="4.2" fill="#0c0c0e" />)
  return (
    <g>
      <Keys kind={trait('keys')} />
      {trait('frame') === 'island' && <rect x={W - 3.5} y="32" width="6" height="62" rx="2.5" fill={hex} stroke="#000" strokeOpacity=".4" />}
      {trait('pen') === 'yes' && <Pen x={penLeft(trait) ? 16 : 84} y={h} />}
      <rect width={W} height={h} rx={rx} fill={hex} stroke="#000" strokeOpacity=".3" strokeWidth="1.5" />
      <rect x="1.5" y="1.5" width={W - 3} height={h - 3} rx={Math.max(rx - 1.5, 2)} fill={home ? hex : '#0c0c0e'} />
      <Picture x={x} y={top} w={W - 2 * x} h={h - top - bottom} r={home ? 1.5 : Math.max(rx - 4, 2)} />
      {curved && <path d={`M${x + 3} ${top + 12}v${h - top - bottom - 24}M${W - x - 3} ${top + 12}v${h - top - bottom - 24}`} stroke="#fff" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" />}
      {(home || front === 'plain') && <><rect x="38" y={home ? 10 : 7} width="24" height="2.5" rx="1.2" fill="#3a3c42" /><circle cx="74" cy={home ? 11 : 8} r="2.4" fill="#22242a" stroke="#6d7078" strokeWidth=".5" /></>}
      {home && trait('home') !== 'three' && <><rect x="35" y={h - 18} width="30" height="11" rx="5.5" fill={hex} stroke="#4a4c52" strokeWidth="1.2" /><rect x="35" y={h - 18} width="30" height="11" rx="5.5" fill="#fff" fillOpacity=".15" /></>}
      {home && trait('home') === 'three' && [17, 40, 63].map((k) => <rect key={k} x={k} y={h - 17} width="20" height="8" rx="4" fill="#9a9da5" stroke="#33363d" />)}
      {front === 'drop' && <path d="M39 4q6 0 7 5 1 5 4 5t4-5q1-5 7-5z" fill="#0c0c0e" />}
      {front === 'hole-right' && hole(80)}{front === 'hole-left' && hole(19)}{front === 'hole' && hole(50)}
      {front === 'flip' && <><circle cx="50" cy="13" r="3.8" fill="#0c0c0e" /><path d={`M4.5 ${h / 2}h91`} stroke="#0c0c0e" strokeOpacity=".35" strokeWidth="1.5" /><path d={`M0 ${h / 2 - 5}v10M${W} ${h / 2 - 5}v10`} stroke="#4a4c52" strokeWidth="2.5" /></>}
      {front === undefined && <text x="50" y="82" textAnchor="middle" fontSize="34" fontWeight="600" fill="#0c0c0e" fillOpacity=".55">?</text>}
    </g>
  )
}

export const Galaxy = ({ trait, hex = '#ffffff', side }: { trait: Trait; hex?: string; side: 'front' | 'back' }) => (
  <svg viewBox="-4 -2 108 210" style={{ scale: String(trait('front') === 'fold' ? 1 : SCALE[trait('size') ?? 'm']) }} aria-hidden="true">
    {side === 'back' ? <Back trait={trait} hex={hex} /> : <Front trait={trait} hex={hex} />}
  </svg>
)

const GRAY = '#dfe3ea'
/** So sieht der Rest des Handys aus, wenn nur nach einem Merkmal gefragt wird */
const BACKS: Record<string, Record<string, string>> = {
  camera: {},
  flash: { camera: 'center' },
  rings: { camera: 'loose', lenses: '2' },
}
/** Schnitt quer durch das Handy, oben das Display */
const Slice = ({ rx, curved }: { rx: number; curved?: boolean }) => (
  <svg viewBox="0 0 104 44" aria-hidden="true">
    <rect x="4" y="8" width="96" height="28" rx={rx} fill={GRAY} stroke="#000" strokeOpacity=".4" strokeWidth="1.5" />
    <path d={curved ? 'M5 24Q5 10 18 9.500H86Q99 10 99 24' : `M${Math.max(rx, 4) + 4} 9.500H${96 - Math.max(rx, 4) + 4}`} fill="none" stroke="#5b8de0" strokeWidth="4.5" strokeLinecap="round" />
  </svg>
)

export const PORTS: Record<string, ReactNode> = {
  usbc: <><rect x="28" y="14" width="44" height="16" rx="8" fill="#0c0c0e" stroke="#6d7078" strokeWidth="2" /><rect x="37" y="20.5" width="26" height="3" rx="1.5" fill="#8b8e95" /></>,
  micro: <><path d="M29 13h42v9l-6 8H35l-6-8z" fill="#0c0c0e" stroke="#6d7078" strokeWidth="2" strokeLinejoin="round" /><rect x="38" y="19" width="24" height="3" rx="1" fill="#8b8e95" /></>,
  micro3: <><path d="M12 13h40v9l-5 8H17l-5-8zM55 13h32v17H58l-3-6z" fill="#0c0c0e" stroke="#6d7078" strokeWidth="2" strokeLinejoin="round" /><path d="M20 19h22v3H20zM62 19h18v3H62z" fill="#8b8e95" /></>,
}

function Sim({ value }: { value: string }) {
  const card = (x: number, y: number, turn = 0) => <g transform={`translate(${x} ${y}) rotate(${turn})`}><rect x="-8" y="-13" width="16" height="22" rx="2" fill="#f2c14e" stroke="#000" strokeOpacity=".4" /><rect x="-4" y="-7" width="8" height="8" rx="1.5" fill="#fff" fillOpacity=".7" /></g>
  return (
    <svg viewBox="0 0 130 130" aria-hidden="true">
      {value === 'top' && card(48, 16)}{value === 'bottom' && card(65, 117)}{value === 'right' && card(107, 48, 90)}
      <rect x="35" y="18" width="60" height="94" rx="9" fill={GRAY} stroke="#000" strokeOpacity=".4" strokeWidth="1.5" />
      {value === 'battery' ? <><rect x="42" y="44" width="46" height="58" rx="3" fill="#33363d" /><text x="65" y="78" textAnchor="middle" fontSize="16" fill="#fff">+ −</text>{card(80, 34, 90)}</> : <Picture x={38} y={21} w={54} h={88} r={6} />}
    </svg>
  )
}

/** Kleine Zeichnung zu einer Antwortmöglichkeit, falls es eine gibt. */
export const GalaxyOptionArt: typeof OptionArt = ({ question, value }) => {
  const only = (base: Record<string, string>): Trait => (id) => (id === question ? value : base[id])
  if (question === 'front') return <svg viewBox="-4 -2 108 210" aria-hidden="true"><Front trait={only({})} hex="#e4e4e6" /></svg>
  if (BACKS[question]) return <svg viewBox={question === 'rings' ? '2 2 58 50' : '-4 -2 108 92'} aria-hidden="true"><Back trait={only(BACKS[question])} hex={GRAY} /></svg>
  switch (question) {
    case 'lenses': {
      const n = Number(value)
      return <svg viewBox="0 0 114 26" aria-hidden="true">{Array.from({ length: n }, (_, i) => <Lens key={i} x={57 + (i - (n - 1) / 2) * 22} y={13} r={9} />)}</svg>
    }
    case 'pen':
      return <svg viewBox="-4 150 108 88" aria-hidden="true">{value === 'yes' && <><rect x="17" y="190" width="10" height="42" rx="4" fill="#3a3c42" {...LINE} /><path d="M17 224h10" stroke="#9a9da5" strokeWidth="1.5" /></>}<Front trait={() => 'hole'} hex="#e4e4e6" /></svg>
    case 'keys':
      return <svg viewBox="-12 10 124 100" aria-hidden="true"><Front trait={only({ front: 'hole' })} hex="#e4e4e6" /></svg>
    case 'edge':
      return <Slice rx={10} curved={value === 'curved'} />
    case 'frame':
      return value === 'island' ? <svg viewBox="40 14 68 96" aria-hidden="true"><Front trait={(id) => ({ front: 'hole', frame: 'island' })[id]} hex={GRAY} /><g>{key(W + 1, 38, 28)}{key(W + 1, 72, 16)}</g></svg> : <Slice rx={value === 'round' ? 13 : 3} />
    case 'sensor': {
      if (value === 'beside' || value === 'below') return <svg viewBox="-4 -2 108 92" aria-hidden="true"><Back trait={only({ camera: 'center' })} hex={GRAY} /></svg>
      if (value === 'home') return <svg viewBox="-4 106 108 92" aria-hidden="true"><Front trait={only({ front: 'home' })} hex="#e4e4e6" /><rect x="35" y="172" width="30" height="11" rx="5.5" fill="#2f6fd6" /><Print x={50} y={176.5} s={0.6} /></svg>
      if (value === 'none') return <svg viewBox="0 0 108 92" aria-hidden="true"><Print x={54} y={44} s={4} color="#8b8e95" /><path d="M22 78 86 14" stroke="#c0392b" strokeWidth="6" strokeLinecap="round" /></svg>
      return (
        <svg viewBox={value === 'side' ? '20 20 88 75' : '-4 116 108 92'} aria-hidden="true">
          <Front trait={(id) => ({ front: 'hole', keys: 'none' })[id]} hex="#e4e4e6" />
          {value === 'side' ? <><rect x="97" y="73" width="6" height="18" rx="2" fill="#2f6fd6" stroke="#000" strokeOpacity=".4" /><Print x={82} y={80} s={1.3} color="#2f6fd6" /></> : <Print x={50} y={165} s={2} color="#17356b" />}
        </svg>
      )
    }
    case 'jack':
      return <svg viewBox="0 0 100 44" aria-hidden="true"><rect x="-10" y="4" width="120" height="36" fill={GRAY} />{value === 'yes' && <circle cx="24" cy="22" r="10" fill="#0c0c0e" stroke="#8b8e95" strokeWidth="3" />}<g transform="translate(26 7) scale(.68)">{PORTS.usbc}</g>{[78, 84, 90].map((x) => <circle key={x} cx={x + 2} cy="22" r="1.8" fill="#0c0c0e" />)}</svg>
    case 'port':
      return <svg viewBox="0 0 100 44" aria-hidden="true"><rect x="-10" y="2" width="120" height="40" fill={GRAY} />{PORTS[value]}</svg>
    case 'cover':
      return value === 'small' || value === 'big' ? <svg viewBox="-12 -2 110 204" aria-hidden="true"><FoldFront trait={() => undefined} hex={GRAY} kind={value} /></svg> : <svg viewBox="-3 -3 106 120" aria-hidden="true"><Cover kind={value} hex="#c7cedb" /></svg>
    case 'hinges':
      return (
        <svg viewBox="0 0 120 60" aria-hidden="true">
          <path d={value === 'twice' ? 'M12 44 38 14 80 44 108 16' : 'M20 14 60 46 100 14'} fill="none" stroke="#4a4c52" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
          <path d={value === 'twice' ? 'M12 44 38 14 80 44 108 16' : 'M20 14 60 46 100 14'} fill="none" stroke="#8fb4ee" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      )
    case 'gap': {
      // Von unten gesehen, links das Gelenk
      const open = value === 'yes'
      const half = <rect x="16" width="92" height="12" rx="4" fill={GRAY} stroke="#000" strokeOpacity=".4" strokeWidth="1.5" />
      return (
        <svg viewBox="0 0 120 50" aria-hidden="true">
          <g transform={open ? 'translate(0 7) rotate(4 108 12)' : 'translate(0 12)'}>{half}</g>
          <g transform={open ? 'translate(0 31) rotate(-4 108 0)' : 'translate(0 26)'}>{half}</g>
          <rect x="8" y={open ? 3 : 11} width="11" height={open ? 44 : 28} rx="5.5" fill="#6d7078" />
        </svg>
      )
    }
    case 'print':
      return (
        <svg viewBox="-4 116 108 92" aria-hidden="true">
          <Body h={206} rx={15} hex={GRAY} trait={() => undefined} />
          {value === 'yes' && <><text x="50" y="160" textAnchor="middle" fontSize="13" fontWeight="600" fill="#33363d">Galaxy</text><text x="50" y="175" textAnchor="middle" fontSize="13" fontWeight="600" fill="#33363d">Note FE</text></>}
        </svg>
      )
    case 'home':
      return <svg viewBox="-4 134 108 60" aria-hidden="true"><Front trait={only({ front: 'home' })} hex="#e4e4e6" /></svg>
    case 'selfie':
      return <svg viewBox="22 -2 82 46" aria-hidden="true"><Front trait={only({ front: 'hole-right' })} hex="#e4e4e6" /></svg>
    case 'corners':
      return <svg viewBox="-4 -4 62 52" aria-hidden="true"><Front trait={only({ front: 'full' })} hex="#e4e4e6" /></svg>
    case 'bezel':
      return <svg viewBox="-4 156 108 54" aria-hidden="true"><Front trait={only({ front: 'hole' })} hex="#e4e4e6" /></svg>
    case 'back':
      return (
        <svg viewBox="0 0 104 44" aria-hidden="true">
          <path d={value === 'curved' ? 'M4 12h96q-1 8-8 14-6 6-18 6H30q-12 0-18-6-7-6-8-14z' : 'M4 12h96v14q0 6-6 6H10q-6 0-6-6z'} fill={GRAY} stroke="#000" strokeOpacity=".4" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M8 12h88" stroke="#5b8de0" strokeWidth="4" strokeLinecap="round" /><path d="M0 34h104" stroke="#8b8e95" strokeWidth="2" />
        </svg>
      )
    case 'finish':
      return <svg viewBox="-2 -2 64 48" aria-hidden="true"><rect width="60" height="44" rx="8" fill="#8fa3c4" />{value === 'glossy' && <path d="M10 36 38 8M20 40 52 8" stroke="#fff" strokeOpacity=".85" strokeWidth="5" strokeLinecap="round" />}{value === 'pattern' && <Texture kind="diagonal" w={60} h={44} rx={8} />}</svg>
    case 'pattern':
      return <svg viewBox="-1 -1 38 28" aria-hidden="true"><rect width="36" height="26" rx="5" fill="#6f8bbb" /><Texture kind={value} w={36} h={26} rx={5} /></svg>
    case 'module':
      return <svg viewBox="-4 -4 82 92" aria-hidden="true"><Back trait={(id) => ({ camera: 'corner', module: value })[id]} hex="#b9a7d3" /></svg>
    case 'ringcolor':
      return (
        <svg viewBox="0 0 92 48" aria-hidden="true">
          <rect width="92" height="48" rx="8" fill="#a9c4e0" />
          {[25, 67].map((x, i) => <g key={x}>{value !== 'none' && <circle cx={x} cy="24" r="17" fill={value === 'same' ? '#7fa3c9' : i ? '#2b2c2f' : '#d6d8dd'} stroke="#000" strokeOpacity=".35" />}<Lens x={x} y={24} r={13} /></g>)}
        </svg>
      )
    case 'texture':
      return <svg viewBox="-2 -2 64 48" aria-hidden="true"><rect width="60" height="44" rx="8" fill="#b9c0cc" /><Texture kind={value} w={60} h={44} rx={8} />{value === 'smooth' && <path d="M12 34 34 8M22 38 48 10" stroke="#fff" strokeOpacity=".6" strokeWidth="4" strokeLinecap="round" />}</svg>
    case 'sim':
      return <Sim value={value} />
    default:
      return null
  }
}
