import { Lit } from './kit'
type Trait = (id: string) => string | undefined

const LINE = { stroke: '#000', strokeOpacity: 0.32, strokeWidth: 1.5 }
const BOX = '0 0 130 150'
const SCREEN = 'url(#k-sky)'
const HILL = 'url(#k-wave)'
const MONO = '#c3ccb6'
const Unknown = ({ y }: { y: number }) => <text x="65" y={y} textAnchor="middle" fontSize="30" fontWeight="600" fill="#fff" stroke="#0c0c0e" strokeOpacity=".55" strokeWidth="2.5" paintOrder="stroke">?</text>
const isDarkHex = (hex: string) => parseInt(hex.slice(1, 3), 16) + parseInt(hex.slice(3, 5), 16) + parseInt(hex.slice(5, 7), 16) < 300

function Screen({ x, y, w, h, mono }: { x: number; y: number; w: number; h: number; mono?: boolean }) {
  return (
    <g>
      <rect x={x - 1.5} y={y - 1.5} width={w + 3} height={h + 3} rx="2.5" fill="#0c0c0e" />
      <rect x={x} y={y} width={w} height={h} rx="1.5" fill={mono ? MONO : SCREEN} />
      {!mono && <path d={`M${x} ${y + h * 0.7}q${w * 0.4} -${h * 0.3} ${w} ${h * 0.05}v${h * 0.25}h-${w}z`} fill={HILL} />}
      {mono && [0.25, 0.5, 0.75].map((f) => <path key={f} d={`M${x + 4} ${y + h * f}h${w * (0.9 - f * 0.5)}`} stroke="#4c5444" strokeWidth="2" />)}
    </g>
  )
}

function Wheel({ cx = 65, cy, r, fill, ink, hub, controls }: { cx?: number; cy: number; r: number; fill: string; ink: string; hub: string; controls?: string }) {
  const d = r * 0.7
  const at = controls === 'around' ? r + 5 : d
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} {...LINE} />
      {controls !== 'row' && (
        <g stroke={ink} strokeWidth="2" strokeLinecap="round">
          <path d={`M${cx - 3.5} ${cy - at}h7M${cx - 3} ${cy + at}h6M${cx - at} ${cy - 2.5}v5M${cx + at} ${cy - 2.5}v5`} />
        </g>
      )}
      <circle cx={cx} cy={cy} r={r * 0.38} fill={hub} {...LINE} />
    </g>
  )
}

function Body({ trait, hex }: { trait: Trait; hex: string }) {
  const body = trait('body')
  const portrait = trait('portrait') === 'yes'
  const wide = trait('wide') === 'yes'
  const controls = trait('controls')
  const dark = isDarkHex(hex)
  const red = trait('redwheel') === 'yes'
  // Bei Kunststoff und dunklem Gehäuse ist das Rad dunkel, sonst hell
  const wheel = red ? '#c8202f' : dark ? '#3d3e43' : '#fbfbfa'
  const ink = trait('labels') === 'match' ? `color-mix(in oklab, ${hex} 80%, #000)` : red || dark ? '#f3f3f5' : '#8d9097'
  const [w, h, r] = { mini: [64, 116, 11], slim: [50, 116, 9], fat: [80, 104, 9] }[body ?? ''] ?? [82, 136, 10]
  const x = 65 - w / 2
  const y = 75 - h / 2
  const mono = trait('display') === 'no'
  const sw = body === 'slim' ? (portrait ? 34 : 38) : body === 'fat' ? 64 : body === 'mini' ? 42 : wide ? 66 : 50
  const sh = body === 'slim' ? (portrait ? 48 : 30) : body === 'fat' ? 46 : body === 'mini' ? 32 : wide ? 50 : 39
  const wheelR = { mini: 22, slim: 18, fat: 19 }[body ?? ''] ?? (controls === 'around' ? 23 : 27)
  const bottom = controls === 'around' ? 14 : 8
  return (
    <g>
      <Lit><rect x={x} y={y} width={w} height={h} rx={r} fill={hex} {...LINE} /></Lit>
      <Screen x={65 - sw / 2} y={y + 9} w={sw} h={sh} mono={mono} />
      {controls === 'row' && [38, 56, 74, 92].map((cx) => <circle key={cx} cx={cx} cy={y + 9 + sh + 11} r="5" fill="#fbfbfa" stroke="#c0504d" strokeWidth="1.2" />)}
      <Wheel cy={y + h - wheelR - (controls === 'row' ? 5 : bottom)} r={controls === 'row' ? 24 : wheelR} fill={wheel} ink={ink} hub={hex} controls={controls} />
      {body === undefined && <Unknown y={y + 9 + sh / 2 + 11} />}
    </g>
  )
}

function Touch({ trait, hex }: { trait: Trait; hex: string }) {
  const four = trait('screen') === '4'
  // Beim größeren Modell ist die Front nur beim dunklen Gehäuse schwarz, das Gehäuse schaut am Rand hervor
  const front = four && !isDarkHex(hex) ? '#fafafa' : four ? '#1b1b1e' : hex
  return (
    <g>
      <rect x="29" y={four ? 5 : 9} width="72" height={four ? 142 : 130} rx="13" fill={four ? hex : '#c9cbd0'} {...LINE} />
      <rect x="32" y={four ? 8 : 12} width="66" height={four ? 136 : 124} rx="10.5" fill={front} />
      <Screen x={37} y={four ? 22 : 27} w={56} h={four ? 100 : 86} />
      <circle cx="65" cy={four ? 133 : 125.5} r="6.5" fill="none" stroke={isDarkHex(front) ? '#8d9097' : '#b4b6bc'} strokeWidth="1.6" />
      {trait('screen') === undefined && <Unknown y={76} />}
    </g>
  )
}

function Tiny({ trait, hex }: { trait: Trait; hex: string }) {
  if (trait('shape') === 'tall')
    return (
      <g>
        <Lit><rect x="37" y="18" width="56" height="112" rx="9" fill={hex} {...LINE} /></Lit>
        <rect x="39.5" y="20.5" width="51" height="107" rx="7" fill={isDarkHex(hex) ? '#1b1b1e' : '#fafafa'} />
        <Screen x={44} y={29} w={42} h={76} />
        <circle cx="65" cy="116.5" r="5" fill="none" stroke="#a5a8af" strokeWidth="1.5" />
      </g>
    )
  return (
    <g>
      <Lit><rect x="24" y="36" width="82" height="76" rx="9" fill={hex} {...LINE} /></Lit>
      <rect x="31" y="41" width="68" height="66" rx="5" fill="#0c0c0e" />
      <Screen x={36} y={45} w={58} h={58} />
      {trait('shape') === undefined && <Unknown y={86} />}
    </g>
  )
}

function Shuffle({ trait, hex }: { trait: Trait; hex: string }) {
  const pad = isDarkHex(hex) ? '#2b2b2e' : '#fbfbfa'
  const ink = isDarkHex(hex) ? '#f3f3f5' : '#8d9097'
  switch (trait('clip')) {
    case 'stick':
      return (
        <g>
          <rect x="56" y="122" width="18" height="20" fill="#c9cbd1" {...LINE} />
          <Lit><rect x="45" y="8" width="40" height="116" rx="5" fill={hex} {...LINE} /></Lit>
          <Wheel cy={42} r={15} fill="#eceef1" ink="#8d9097" hub={hex} />
        </g>
      )
    case 'wide':
      return (
        <g>
          <Lit><rect x="14" y="44" width="102" height="62" rx="7" fill={hex} {...LINE} /></Lit>
          <Wheel cx={51} cy={75} r={24} fill={pad} ink={ink} hub={hex} />
        </g>
      )
    case 'bare':
      return (
        <g>
          <Lit><rect x="48" y="12" width="34" height="92" rx="5" fill={hex} {...LINE} /></Lit>
          <path d="M48 24h34" stroke="#000" strokeOpacity=".25" />
          <circle cx="58" cy="18" r="2.6" fill="#17181b" />
          <rect x="66" y="15.5" width="11" height="5" rx="2.5" fill="#e9eaed" stroke="#000" strokeOpacity=".4" strokeWidth=".8" />
          <path d="M58 12V6q0-3 8-3t8 6" fill="none" stroke="#fbfbfa" strokeWidth="3" />
        </g>
      )
    case 'square':
      return (
        <g>
          <Lit><rect x="24" y="32" width="82" height="86" rx="9" fill={hex} {...LINE} /></Lit>
          <Wheel cy={75} r={34} fill={pad} ink={ink} hub={hex} />
        </g>
      )
    default:
      return (
        <g>
          <Lit><rect x="24" y="32" width="82" height="86" rx="9" fill={hex} {...LINE} /></Lit>
          <Unknown y={86} />
        </g>
      )
  }
}

export function Ipod({ trait, hex = '#ffffff' }: { trait: Trait; hex?: string }) {
  const kind = trait('kind')
  return (
    <svg viewBox={BOX} aria-hidden="true">
      {kind === 'touch' ? <Touch trait={trait} hex={hex} /> : kind === 'tiny' ? <Tiny trait={trait} hex={hex} /> : kind === 'none' ? <Shuffle trait={trait} hex={hex} /> : <Body trait={trait} hex={hex} />}
    </svg>
  )
}

/** Kleine Zeichnung zu einer Antwortmöglichkeit, falls es eine gibt. */
export function IpodOptionArt({ question, value }: { question: string; value: string }) {
  const typical: Record<string, Record<string, string>> = {
    kind: { kind: value, body: 'big', controls: 'on', shape: 'square', clip: 'square', screen: '3' },
    body: { kind: 'wheel', body: value, controls: 'on', wide: 'yes' },
    controls: { kind: 'wheel', body: 'big', controls: value, display: 'no' },
    clip: { kind: 'none', clip: value },
    shape: { kind: 'tiny', shape: value },
  }
  const look = typical[question]
  const hex = question === 'kind' && value === 'touch' ? '#1b1b1e' : '#f4f5f7'
  return look ? <Ipod trait={(id) => look[id]} hex={hex} /> : null
}
