import { Lit } from './kit'
type Trait = (id: string) => string | undefined

const LINE = { stroke: '#000', strokeOpacity: 0.3, strokeWidth: 1.5, strokeLinejoin: 'round' as const }
const DARK = '#17181b'
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const WIDTH: Record<string, number> = { '15': 104, '17': 118, '20': 132, '22': 142, '23': 148, '24': 154, '27': 170, '30': 180, '32': 186 }

export function Display({ trait, hex = '#ffffff' }: { trait: Trait; hex?: string }) {
  const frame = trait('frame')
  const w = WIDTH[trait('size') ?? '24']
  const narrow = ['15', '17'].includes(trait('size') ?? '')
  const h = w * (narrow ? 0.78 : 0.6)
  const x = 100 - w / 2
  const y = 132 - h
  const metal = frame === 'clear' ? '#e4ebf0' : hex
  const [side, bottom] = { slim: [4, 4], glass: [7, 16], alu: [6, 8], clear: [11, 14] }[frame ?? ''] ?? [5, 5]

  if (frame === 'tube')
    return (
      <svg viewBox="0 0 200 160" aria-hidden="true">
        <Lit><path d="M44 14q56-10 112 0 18 40 0 116-56 10-112 0-18-76 0-116z" fill={hex} {...LINE} /></Lit>
        <path d="M52 146l10-16h76l10 16q-48 8-96 0z" fill="#eef2f5" {...LINE} />
        <rect x="50" y="24" width="100" height="82" rx="8" fill={DARK} />
        <rect x="56" y="30" width="88" height="70" rx="6" fill="url(#k-sky)" />
        <path d="M56 78q36-28 88 4v12q0 6-6 6H62q-6 0-6-6z" fill="url(#k-wave)" />
      </svg>
    )
  return (
    <svg viewBox="0 0 200 160" aria-hidden="true">
      {frame === 'clear' ? (
        <g fill="#e9f1f6" fillOpacity=".85" {...LINE}>
          <path d={`M${x + 14} ${y + h - 6}l-8 26h12l10-26zM${x + w - 14} ${y + h - 6}l8 26h-12l-10-26z`} />
        </g>
      ) : (
        <g fill={metal} {...LINE}>
          <path d={`M84 ${y + h - 4}h32v${152 - y - h}H84z`} />
          <rect x="66" y="149" width="68" height="5" rx="2" />
        </g>
      )}
      <rect x={x} y={y} width={w} height={h} rx={frame === 'glass' || frame === 'slim' ? 5 : 3} fill={metal} {...LINE} />
      {frame === 'holes' ? (
        <g>
          {range(Math.floor((h - 12) / 13)).flatMap((r) => range(Math.floor((w - 20) / 14) - (r % 2)).map((q) => (
            <g key={`${r}-${q}`}>
              <circle cx={x + 17 + q * 14 + (r % 2) * 7} cy={y + 13 + r * 12.5} r="5.8" fill="#8b8d92" />
              <circle cx={x + 17 + q * 14 + (r % 2) * 7} cy={y + 13 + r * 12.5} r="3.2" fill="#2d2e32" />
            </g>
          )))}
        </g>
      ) : (
        <g>
          {(frame === 'glass' || frame === 'slim') && <rect x={x + 1.5} y={y + 1.5} width={w - 3} height={h - (frame === 'glass' ? 11 : 3)} rx="4" fill={DARK} />}
          <rect x={x + side} y={y + side} width={w - 2 * side} height={h - side - bottom} rx="1" fill="url(#k-sky)" />
          <path d={`M${x + side} ${y + h * 0.68}q${w * 0.38}-${h * 0.34} ${w - 2 * side} ${h * 0.04}V${y + h - bottom}H${x + side}z`} fill="url(#k-wave)" />
        </g>
      )}
      {frame === undefined && <text x="100" y={y + h / 2 + 11} textAnchor="middle" fontSize="34" fontWeight="600" fill="#fff" stroke="#0c0c0e" strokeOpacity=".55" strokeWidth="2.5" paintOrder="stroke">?</text>}
    </svg>
  )
}

/** Kleine Zeichnung zu einer Antwortmöglichkeit, falls es eine gibt. */
export function DisplayOptionArt({ question, value }: { question: string; value: string }) {
  if (question !== 'frame') return null
  const typical: Record<string, string> = { frame: value, size: '24' }
  return <Display trait={(id) => typical[id]} hex={value === 'tube' ? '#8fb6cf' : '#d9dce2'} />
}
