import type { ReactNode } from 'react'
import { Bump, Face, Flash, Hole, Lens as Eye, Selfie, Shell, Wallpaper } from './kit'
import type { OptionArt } from './Phone'

type Trait = (id: string) => string | undefined

const W = 100
const H = 206
const BLACK = '#17181b'
const SCALE: Record<string, number> = { s: 0.86, m: 0.92, l: 0.96, xl: 1 }

const Lens = ({ x, y, r = 6.5 }: { x: number; y: number; r?: number }) => <Eye x={x} y={y} r={r} rim="#3a3d45" />
const Dot = ({ x, y, fill, r = 2.8 }: { x: number; y: number; fill?: string; r?: number }) => (fill ? <Hole x={x} y={y} r={r * 0.9} /> : <Flash x={x} y={y} r={r} />)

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
          <Bump x={0} y={32} w={W} h={25} r={0} hex="#b9bdc6" />
          {trait('opening') === 'no' ? <><Opening x={13} y={44.5} n={2} /><Opening x={51} y={44.5} n={1} /></> : <Opening x={13} y={44.5} n={n} />}
          <Dot x={78} y={temp ? 40 : 44.5} />{temp}
        </g>
      )
    case 'pill':
      return (
        <g>
          <Bump x={7} y={30} w={86} h={29} r={14.5} hex="#b9bdc6" />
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
          <Bump x={8} y={9} w={58} h={44} r={11} hex="#b9bdc6" />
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
      <Shell w={W} h={H} r={16} hex={hex} round={!['pill', 'block', 'flush'].includes(trait('camera') ?? '')} />
      <Cameras trait={trait} />
      {(sensor === 'glass' || sensor === 'below') && <circle cx="50" cy={sensor === 'glass' ? 53 : 68} r="10" fill="#000" fillOpacity=".1" stroke="#000" strokeOpacity=".3" />}
    </g>
  )
}

function Front({ trait, hex }: { trait: Trait; hex: string }) {
  const front = trait('front')
  if (front === 'fold')
    return (
      <g>
        <g transform="translate(0 4)"><Face w={W} h={104} r={9} hex={hex} /></g>
        <Wallpaper x={4.5} y={8.5} w={91} h={95} r={5.5} clock={false} />
        <path d="M50 8v96" stroke="#0c0c0e" strokeOpacity=".4" strokeWidth="1.5" />
      </g>
    )
  const thick = front === 'plain' || front === 'notch'
  return (
    <g>
      <Face w={W} h={H} r={16} hex={hex} />
      {thick ? <Wallpaper x={5} y={front === 'notch' ? 6 : 23} w={90} h={front === 'notch' ? 178 : 161} r={6} /> : <Wallpaper x={5} y={5} w={90} h={H - 10} r={12} clock={front !== undefined} />}
      {front === 'plain' && <><rect x="38" y="11" width="24" height="3" rx="1.5" fill="#4a4b50" /><circle cx="26" cy="12.5" r="2.5" fill="#33363d" /></>}
      {front === 'notch' && <><path d="M26 5h48v17q0 5-5 5H31q-5 0-5-5z" fill="#0c0c0e" /><rect x="40" y="11" width="20" height="3" rx="1.5" fill="#4a4b50" /></>}
      {trait('grille') === 'yes' && <rect x="36" y="192" width="28" height="3" rx="1.5" fill="#55565c" />}
      {front === 'hole-left' && <Selfie x={18} y={17} r={4} />}
      {front === 'hole' && <Selfie x={50} y={16} r={4} />}
      {front === undefined && <text x="50" y="62" textAnchor="middle" fontSize="34" fontWeight="600" fill="#fff" stroke="#0c0c0e" strokeOpacity=".55" strokeWidth="2.5" paintOrder="stroke">?</text>}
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
