import type { ReactNode } from 'react'
import type { OptionArt } from './Phone'

type Trait = (id: string) => string | undefined

const W = 100
const H = 206
const BLACK = '#17181b'
const SCALE: Record<string, number> = { s: 0.86, m: 0.92, l: 0.96, xl: 1 }

const Lens = ({ x, y, r = 6.5 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#0b0b0d" stroke="#5b5e66" strokeWidth="1" />
    <circle cx={x} cy={y} r={r * 0.45} fill="#2b3350" />
    <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.16} fill="#fff" fillOpacity=".8" />
  </g>
)
const Dot = ({ x, y, fill = '#fff6dc', r = 2.6 }: { x: number; y: number; fill?: string; r?: number }) => <circle cx={x} cy={y} r={r} fill={fill} stroke="#000" strokeOpacity=".4" strokeWidth=".8" />

/** Schwarze Öffnung mit nebeneinanderliegenden Linsen */
const Opening = ({ x, y, n, h = 17, gap = 15 }: { x: number; y: number; n: number; h?: number; gap?: number }) => (
  <g>
    <rect x={x} y={y - h / 2} width={h + (n - 1) * gap} height={h} rx={h / 2} fill={BLACK} />
    {Array.from({ length: n }, (_, i) => <Lens key={i} x={x + h / 2 + i * gap} y={y} r={h * 0.36} />)}
  </g>
)

function Cameras({ trait }: { trait: Trait }): ReactNode {
  const camera = trait('camera')
  const n = Number(trait('lenses') ?? (camera?.startsWith('bar') ? 2 : 3))
  const temp = trait('temp') === 'yes' && <Dot x={78} y={49.5} fill="#33363d" />
  switch (camera) {
    case 'single': {
      const glass = trait('sensor') === 'glass'
      return (
        <g>
          <path d={`M1.5 16a14.5 14.5 0 0 1 14.5-14.500h68a14.5 14.5 0 0 1 14.5 14.500V${glass ? 70 : 44}h-97z`} fill="#000" fillOpacity=".16" />
          <path d={`M55 1.5h20L${glass ? 32 : 44} ${glass ? 70 : 44}h-20z`} fill="#fff" fillOpacity=".12" />
          <Lens x={21} y={21} r={8} /><Dot x={42} y={21} />
        </g>
      )
    }
    case 'square-single':
      return <><rect x="8" y="8" width="36" height="36" rx="9" fill={BLACK} /><Lens x={20} y={20} r={7} /><Dot x={34} y={34} /></>
    case 'square-dual':
      return <><rect x="8" y="8" width="42" height="42" rx="11" fill={BLACK} /><Lens x={19} y={26} r={7} /><Lens x={39} y={26} r={7} /><Dot x={29} y={40} /></>
    case 'bar-black':
      return <><rect x="0" y="32" width={W} height="25" fill={BLACK} /><Lens x={21} y={44.5} r={7.5} /><Lens x={41} y={44.5} r={7.5} />{n === 3 && <rect x="52" y="38" width="13" height="13" rx="3" fill="#0b0b0d" stroke="#5b5e66" />}<Dot x={81} y={44.5} /></>
    case 'bar-metal':
      return (
        <g>
          <rect x="0" y="32" width={W} height="25" fill="#c9ccd2" stroke="#000" strokeOpacity=".25" />
          {trait('opening') === 'no' ? <><Opening x={13} y={44.5} n={2} /><Opening x={51} y={44.5} n={1} /></> : <Opening x={13} y={44.5} n={n} />}
          <Dot x={78} y={temp ? 40 : 44.5} />{temp}
        </g>
      )
    case 'pill':
      return (
        <g>
          <rect x="7" y="30" width="86" height="29" rx="14.5" fill="#c9ccd2" stroke="#000" strokeOpacity=".3" />
          {trait('bar') === 'full' ? <><rect x="9.5" y="32.5" width="81" height="24" rx="12" fill={BLACK} /><Opening x={12} y={44.5} n={n} h={20} gap={17} /></> : <Opening x={11} y={44.5} n={n} h={21} gap={17} />}
          <Dot x={78} y={temp ? 40 : 44.5} />{temp}
        </g>
      )
    case 'flush':
      return <><Opening x={12} y={30} n={2} h={22} gap={18} /><Dot x={62} y={30} /></>
    case 'block': {
      const inside = trait('flash') === 'inside'
      return (
        <g>
          <rect x="8" y="9" width="58" height="44" rx="11" fill="#c9ccd2" stroke="#000" strokeOpacity=".3" />
          <rect x="12" y="13" width={inside ? 50 : 36} height="16" rx="8" fill={BLACK} /><rect x="12" y="33" width={inside ? 50 : 36} height="16" rx="8" fill={BLACK} />
          <Lens x={21} y={21} r={6} /><Lens x={21} y={41} r={6} /><Lens x={39} y={41} r={6} /><Dot x={55.5} y={21} />
        </g>
      )
    }
    default:
      return (
        <g>
          <rect x="7" y="7" width="46" height="46" rx="13" fill="none" stroke="#000" strokeOpacity=".4" strokeWidth="1.5" strokeDasharray="5 4" />
          <text x="30" y="39" textAnchor="middle" fontSize="25" fontWeight="600" fill="#000" fillOpacity=".5">?</text>
        </g>
      )
  }
}

const BUTTON: Record<string, string> = { mint: '#7fd3c0', orange: '#f2714f', yellow: '#e4f04c' }

function Back({ trait, hex }: { trait: Trait; hex: string }) {
  const sensor = trait('sensor')
  const accent = BUTTON[trait('button') ?? '']
  return (
    <g>
      {accent && <rect x={-1.5} y="56" width="5" height="18" rx="2" fill={accent} stroke="#000" strokeOpacity=".3" />}
      <rect width={W} height={H} rx="16" fill={hex} />
      <path d={`M${W - 16} 0a16 16 0 0 1 16 16v${H - 32}a16 16 0 0 1-16 16h-7V0z`} fill="#000" fillOpacity=".08" />
      <Cameras trait={trait} />
      {(sensor === 'glass' || sensor === 'below') && <circle cx="50" cy={sensor === 'glass' ? 53 : 68} r="10" fill="#000" fillOpacity=".1" stroke="#000" strokeOpacity=".3" />}
      <rect x=".75" y=".75" width={W - 1.5} height={H - 1.5} rx="15.2" fill="none" stroke="#000" strokeOpacity=".28" strokeWidth="1.5" />
    </g>
  )
}

const Picture = ({ x, y, w, h, r }: { x: number; y: number; w: number; h: number; r: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={r} fill="#cfe3ff" />
    <path d={`M${x} ${y + h * 0.62}q${w * 0.4}-34 ${w} 6v${h * 0.38 - 6 - r}q0 ${r}-${r} ${r}h-${w - 2 * r}q-${r} 0-${r}-${r}z`} fill="#8fb4ee" />
  </g>
)

function Front({ trait, hex }: { trait: Trait; hex: string }) {
  const front = trait('front')
  if (front === 'fold')
    return (
      <g>
        <rect x="0" y="4" width={W} height="104" rx="9" fill={hex} stroke="#000" strokeOpacity=".28" strokeWidth="1.5" />
        <rect x="2" y="6" width={W - 4} height="100" rx="7.5" fill="#0c0c0e" />
        <Picture x={4.5} y={8.5} w={91} h={95} r={5.5} />
        <path d="M50 8v96" stroke="#0c0c0e" strokeOpacity=".4" strokeWidth="1.5" />
      </g>
    )
  const thick = front === 'plain' || front === 'notch'
  return (
    <g>
      <rect width={W} height={H} rx="16" fill={hex} stroke="#000" strokeOpacity=".28" strokeWidth="1.5" />
      <rect x="2" y="2" width={W - 4} height={H - 4} rx="14" fill="#0c0c0e" />
      {thick ? <Picture x={5} y={front === 'notch' ? 6 : 23} w={90} h={front === 'notch' ? 178 : 161} r={6} /> : <Picture x={5} y={5} w={90} h={H - 10} r={12} />}
      {front === 'plain' && <><rect x="38" y="11" width="24" height="3" rx="1.5" fill="#4a4b50" /><circle cx="26" cy="12.5" r="2.5" fill="#33363d" /></>}
      {front === 'notch' && <><path d="M26 5h48v17q0 5-5 5H31q-5 0-5-5z" fill="#0c0c0e" /><rect x="40" y="11" width="20" height="3" rx="1.5" fill="#4a4b50" /></>}
      {trait('grille') === 'yes' && <rect x="36" y="192" width="28" height="3" rx="1.5" fill="#55565c" />}
      {front === 'hole-left' && <circle cx="18" cy="17" r="4.5" fill="#0c0c0e" />}
      {front === 'hole' && <circle cx="50" cy="16" r="4.5" fill="#0c0c0e" />}
      {front === undefined && <text x="50" y="62" textAnchor="middle" fontSize="34" fontWeight="600" fill="#0c0c0e" fillOpacity=".55">?</text>}
    </g>
  )
}

export const Pixel = ({ trait, hex = '#ffffff', side }: { trait: Trait; hex?: string; side: 'front' | 'back' }) => (
  <svg viewBox={`-2 -2 ${W + 4} ${H + 4}`} style={{ scale: String(SCALE[trait('size') ?? 'm']) }} aria-hidden="true">
    {side === 'back' ? <Back trait={trait} hex={hex} /> : <Front trait={trait} hex={hex} />}
  </svg>
)

const TYPICAL: Record<string, Record<string, string>> = {
  camera: { sensor: 'none' },
  lenses: { camera: 'pill' },
  opening: { camera: 'bar-metal', lenses: '3' },
  bar: { camera: 'pill', lenses: '3' },
  temp: { camera: 'pill', lenses: '3', bar: 'part' },
  flash: { camera: 'block' },
}

/** Kleine Zeichnung zu einer Antwortmöglichkeit, falls es eine gibt. */
export const PixelOptionArt: typeof OptionArt = ({ question, value }) => {
  if (question === 'front') return <svg viewBox="-2 -2 104 210" aria-hidden="true"><g transform={value === 'fold' ? 'translate(0 44)' : undefined}><Front trait={(id) => (id === 'front' ? value : undefined)} hex="#e4e4e6" /></g></svg>
  if (question === 'sensor')
    return <svg viewBox="-2 -2 104 110" aria-hidden="true"><Back trait={(id) => ({ camera: 'single', sensor: value }[id])} hex="#dfe3ea" /></svg>
  if (question === 'button') return BUTTON[value] ? <svg viewBox="0 0 60 44" aria-hidden="true"><rect x="22" y="4" width="16" height="36" rx="7" fill={BUTTON[value]} stroke="#000" strokeOpacity=".3" /></svg> : null
  const typical = TYPICAL[question]
  return typical ? <svg viewBox="-2 -2 104 72" aria-hidden="true"><Back trait={(id) => (id === question ? value : typical[id])} hex="#dfe3ea" /></svg> : null
}
