import type { ReactNode } from 'react'
import { OptionArt } from './Phone'
import { Lit } from './kit'

type Trait = (id: string) => string | undefined

const LINE = { stroke: '#000', strokeOpacity: 0.3, strokeWidth: 1.5 }
const DARK = '#17181b'
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const Unknown = ({ x, y }: { x: number; y: number }) => <text x={x} y={y} textAnchor="middle" fontSize="34" fontWeight="600" fill="#fff" stroke="#0c0c0e" strokeOpacity=".55" strokeWidth="2.5" paintOrder="stroke">?</text>

const IMAC_SCALE: Record<string, number> = { '17': 0.76, '20': 0.84, '21': 0.87, '24': 0.92, '27': 1 }

function IMac({ trait, hex }: { trait: Trait; hex: string }) {
  const edge = trait('edge')
  const flat = edge === 'flat'
  const plastic = edge === 'plastic'
  // Farbige iMacs sind vorne heller als hinten
  const chin = flat ? `color-mix(in oklab, ${hex} 55%, #fff)` : hex
  const scale = IMAC_SCALE[trait('size') ?? '24']
  return (
    <g transform={`translate(${100 - 100 * scale} ${152 - 152 * scale}) scale(${scale})`}>
      {flat ? <path d="M78 116h44v31H78z" fill={chin} {...LINE} /> : <Lit><path d="M80 116h40l6 28H74z" fill={hex} {...LINE} /></Lit>}
      <rect x={flat ? 70 : 62} y="145" width={flat ? 60 : 76} height="5" rx="2" fill={flat ? chin : hex} {...LINE} />
      <rect x="12" y="6" width="176" height="114" rx={flat ? 6 : 5} fill={chin} {...LINE} />
      {!plastic && <path d={`M13 ${flat ? 98 : 96}V12q0-5 5-5h164q5 0 5 5v${flat ? 86 : 84}z`} fill={flat ? '#fafafa' : DARK} />}
      {trait('camera') === 'yes' && <rect x="97" y="7.5" width="6" height="4" fill={DARK} />}
      <rect x="19" y="13" width="162" height={flat ? 80 : 78} fill="url(#k-sky)" />
      <path d={`M19 66q60-34 162 6v${flat ? 21 : 19}H19z`} fill="url(#k-wave)" />
      {edge === undefined && <Unknown x={100} y={62} />}
    </g>
  )
}

function Mini({ trait, hex }: { trait: Trait; hex: string }) {
  const width = trait('width')
  const [w, h] = { '13': [104, 41], '16': [130, 42] }[width ?? ''] ?? [164, 30]
  const x = 100 - w / 2
  const y = 122 - h
  return (
    <g>
      <Lit><rect x={x} y={y} width={w} height={h} rx="7" fill={hex} {...LINE} /></Lit>
      {width === '16' && <path d={`M${x} ${y + 9}v-2q0-7 7-7h${w - 14}q7 0 7 7v2z`} fill="#fbfbfa" {...LINE} />}
      {trait('drive') === 'yes' && <rect x={100 - w * 0.36} y={y + h / 2 - 1.5} width={w * 0.72} height="3.5" rx="1.7" fill={DARK} />}
      {width === '13' && [72, 86].map((cx) => <rect key={cx} x={cx} y={y + h / 2 - 2} width="9" height="4" rx="2" fill={DARK} />)}
      {width === '13' && <circle cx="106" cy={y + h / 2} r="2" fill={DARK} />}
      <circle cx={x + w - 10} cy={y + h - 9} r="1.6" fill="#fff" stroke="#000" strokeOpacity=".3" strokeWidth=".6" />
      {width === undefined && <Unknown x={100} y={y + h / 2 + 12} />}
    </g>
  )
}

const Studio = ({ hex }: { hex: string }) => (
  <g>
    <Lit><rect x="22" y="48" width="156" height="75" rx="9" fill={hex} {...LINE} /></Lit>
    <path d="M26 118h148" stroke="#000" strokeOpacity=".18" strokeWidth="3" />
    {[42, 58].map((x) => <rect key={x} x={x} y="94" width="10" height="4.5" rx="2.2" fill={DARK} />)}
    <rect x="76" y="94.5" width="26" height="3" rx="1.5" fill={DARK} />
    <circle cx="164" cy="108" r="1.8" fill="#fff" stroke="#000" strokeOpacity=".3" strokeWidth=".6" />
  </g>
)

const Tower = ({ hex, bays }: { hex: string; bays?: string }) => (
  <g>
    <path d="M58 24V9h84v15M58 136v13h84v-13" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="7" strokeLinejoin="round" />
    <path d="M58 24V9h84v15M58 136v13h84v-13" fill="none" stroke={hex} strokeWidth="4.5" strokeLinejoin="round" />
    <Lit><rect x="56" y="21" width="88" height="116" fill={hex} {...LINE} /></Lit>
    {(bays === '1' ? [30] : [30, 40]).map((y) => <rect key={y} x="68" y={y} width="64" height="5" rx="1" fill="none" stroke="#000" strokeOpacity=".4" />)}
    {range(19).map((r) => <path key={r} d={`M66 ${54 + r * 4.2}h69`} stroke="#000" strokeOpacity=".5" strokeWidth="1.8" strokeDasharray="0 4" strokeLinecap="round" />)}
  </g>
)

const Holes = ({ x, y, cols, rows }: { x: number; y: number; cols: number; rows: number }) => (
  <g>
    {range(rows).flatMap((r) => range(cols - (r % 2)).map((q) => (
      <g key={`${r}-${q}`}>
        <circle cx={x + q * 14 + (r % 2) * 7} cy={y + r * 12} r="5.8" fill="#8b8d92" />
        <circle cx={x + q * 14 + (r % 2) * 7} cy={y + r * 12} r="3.2" fill="#2d2e32" />
      </g>
    )))}
  </g>
)

const Lattice = ({ hex }: { hex: string }) => (
  <g>
    <path d="M62 22V9q0-4 4-4h12q4 0 4 4v13M118 22V9q0-4 4-4h12q4 0 4 4v13" fill="none" stroke="#7f8186" strokeWidth="4" />
    <path d="M64 138v14M136 138v14" stroke="#7f8186" strokeWidth="7" strokeLinecap="round" />
    <Lit><rect x="54" y="20" width="92" height="122" rx="3" fill={hex} {...LINE} /></Lit>
    <Holes x={65} y={33} cols={6} rows={9} />
  </g>
)

const Rack = ({ hex }: { hex: string }) => (
  <g>
    <Lit><rect x="8" y="46" width="184" height="72" rx="2" fill={hex} {...LINE} /></Lit>
    <Holes x={37} y={58} cols={10} rows={5} />
    {[18, 182].map((x) => <path key={x} d={`M${x} 58v48`} stroke="#7f8186" strokeWidth="6" strokeLinecap="round" />)}
  </g>
)

const Cylinder = ({ hex }: { hex: string }) => (
  <g>
    <Lit><path d="M60 28v106q0 12 40 12t40-12V28z" fill={hex} {...LINE} /></Lit>
    <path d="M72 38v101q8 4 16 5V40z" fill="#fff" fillOpacity=".2" />
    <ellipse cx="100" cy="28" rx="40" ry="13" fill="#4a4b50" {...LINE} />
    <ellipse cx="100" cy="29" rx="27" ry="8" fill="#0c0c0e" />
  </g>
)

const AnyMac = ({ hex }: { hex: string }) => (
  <g>
    <IMac trait={(id) => (id === 'edge' ? 'thin' : undefined)} hex={hex} />
    <Unknown x={100} y={66} />
  </g>
)

export function Desktop({ trait, hex = '#ffffff' }: { trait: Trait; hex?: string }) {
  const parts: Record<string, () => ReactNode> = {
    imac: () => <IMac trait={trait} hex={hex} />,
    mini: () => <Mini trait={trait} hex={hex} />,
    studio: () => <Studio hex={hex} />,
    tower: () => <Tower hex={hex} bays={trait('bays')} />,
    lattice: () => <Lattice hex={hex} />,
    rack: () => <Rack hex={hex} />,
    cylinder: () => <Cylinder hex={hex} />,
  }
  return <svg viewBox="0 0 200 160" aria-hidden="true">{(parts[trait('form') ?? ''] ?? (() => <AnyMac hex={hex} />))()}</svg>
}

/** Kleine Zeichnung zu einer Antwortmöglichkeit, falls es eine gibt. */
export function DesktopOptionArt({ question, value }: { question: string; value: string }) {
  const hex = '#d9dce2'
  if (question === 'form') {
    const typical: Record<string, string> = { form: value, edge: 'thin', width: '20' }
    return <Desktop trait={(id) => typical[id]} hex={value === 'cylinder' ? '#2b2b2e' : hex} />
  }
  if (question === 'edge')
    return (
      <svg viewBox="0 0 200 160" aria-hidden="true" stroke="#55585f" strokeWidth="2.5" strokeLinejoin="round" fill={hex}>
        <path d="M104 92l20 52" strokeWidth="9" />
        <path d="M74 146h62" strokeWidth="7" strokeLinecap="round" />
        {value === 'flat' && <rect x="94" y="8" width="8" height="116" rx="3" />}
        {value === 'thin' && <path d="M95 8h3q30 28 30 58t-30 58h-3z" />}
        {value === 'plastic' && <><path d="M86 8h26v116H86z" fill="#fbfbfa" /><path d="M105 26v44" stroke="#17181b" strokeWidth="4" strokeLinecap="round" /></>}
        {value === 'thick' && <><path d="M88 8h22q16 28 16 58t-16 58H88z" /><path d="M99 34v52" stroke="#17181b" strokeWidth="4" strokeLinecap="round" /></>}
      </svg>
    )
  if (question === 'mouse' && value !== 'battery') return <OptionArt question="connector" value={value} />
  if (question === 'video')
    return (
      <svg viewBox="0 0 104 44" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
        {value === 'bolt' ? <path d="M58 4L40 25h11l-4 15 18-21H54z" fill="currentColor" stroke="none" /> : <path d="M38 7v30M66 7v30M38 8h28M38 36h28" />}
      </svg>
    )
  return null
}
