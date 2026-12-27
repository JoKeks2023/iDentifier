import { traitOf, type Device } from '../data/types'
import { Lit, Wallpaper } from './kit'

export interface WatchLook {
  front?: string
  crown?: string
  back?: string
  border?: string
  size?: string
  hex?: string
}

const KEYS = ['front', 'crown', 'back', 'border', 'size'] as const
const RING: Record<string, string> = { 'red-dot': '#e0342f', 'red-ring': '#e0342f', 'orange-ring': '#ff7a1a' }
const SCALE: Record<string, number> = { '38': 0.82, '40': 0.86, '41': 0.88, '42': 0.9, '44': 0.93, '45': 0.95, '46': 0.96, '49': 1 }

/** Baut die Zeichnung aus Merkmalen, egal ob aus Antworten oder aus einem Gerät. */
export function watchLook(trait: (id: string) => string | undefined, hex?: string): WatchLook {
  return { ...Object.fromEntries(KEYS.map((k) => [k, trait(k)])), hex }
}
export const watchLookOf = (device: Device, hex = device.colors[0].hex) => {
  const color = device.colors.find((c) => c.hex === hex)
  return watchLook((id) => [traitOf(device, id, color)].flat()[0], hex)
}

function Case({ look, side }: { look: WatchLook; side: 'front' | 'back' }) {
  const hex = look.hex ?? '#ffffff'
  const ultra = look.front === 'ultra'
  const flip = side === 'back'
  const accent = RING[look.crown ?? '']
  const edge = { stroke: '#000', strokeOpacity: 0.3, strokeWidth: 1.4 }
  return (
    <g>
      <path d="M32 44l5-44h46l5 44zM32 126l5 44h46l5-44z" fill="#eceae5" stroke="#000" strokeOpacity=".22" strokeWidth="1.4" />
      <g transform={flip ? 'translate(120 0) scale(-1 1)' : undefined}>
        {ultra && <Lit><path d="M98 52h7q5 0 5 6v44q0 6-5 6h-7z" fill={hex} {...edge} /></Lit>}
        {ultra && <rect x="13.5" y="70" width="7" height="28" rx="3" fill="#ff7a1a" {...edge} />}
        <Lit><rect x={ultra ? 101 : 98} y="60" width="10" height="20" rx="4" fill={hex} {...edge} /></Lit>
        {accent && <rect x={ultra ? 107 : 104} y="62.5" width="3.4" height="15" rx="1.7" fill={accent} />}
        {!ultra && <Lit><rect x="99" y="90" width="4.5" height="24" rx="2.2" fill={hex} {...edge} /></Lit>}
      </g>
      <Lit><rect x="18" y="33" width="84" height="104" rx={ultra ? 25 : 27} fill={hex} {...edge} /></Lit>
    </g>
  )
}

function Front({ look }: { look: WatchLook }) {
  const square = look.front === 'square'
  const ultra = look.front === 'ultra'
  const glass = ultra ? 6 : 3
  const inset = square ? 13 : ultra ? 11 : look.border === 'thin' ? 6 : 10
  const r = square ? 2 : ultra ? 15 : 27 - inset + 2
  const [x, y, w, h] = [18 + inset, 33 + inset + (square ? 2 : 0), 84 - 2 * inset, 104 - 2 * inset - (square ? 4 : 0)]
  return (
    <g>
      <Case look={look} side="front" />
      <rect x={18 + glass} y={33 + glass} width={84 - 2 * glass} height={104 - 2 * glass} rx={ultra ? 20 : 24.5} fill="#0c0c0e" />
      <Wallpaper x={x} y={y} w={w} h={h} r={r} clock={look.front !== undefined} />
      {look.front === undefined && <text x="60" y="82" textAnchor="middle" fontSize="34" fontWeight="600" fill="#fff" stroke="#0c0c0e" strokeOpacity=".55" strokeWidth="2.5" paintOrder="stroke">?</text>}
    </g>
  )
}

function Back({ look }: { look: WatchLook }) {
  return (
    <g>
      <Case look={look} side="back" />
      {look.back === 'glossy' && <rect x="24" y="39" width="72" height="92" rx="21" fill="#26262a" />}
      {look.back === 'nylon' && <rect x="24" y="39" width="72" height="92" rx="21" fill="#fff" fillOpacity=".18" stroke="#000" strokeOpacity=".2" />}
      <circle cx="60" cy="85" r="28" fill="#17181b" stroke="#7d818c" strokeWidth="1.4" />
      {look.front === 'square' ? (
        [[48, 73], [72, 73], [48, 97], [72, 97]].map(([cx, cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="7.5" fill="#2b3040" stroke="#5d6270" />)
      ) : (
        <><circle cx="60" cy="85" r="19" fill="none" stroke="#3a4052" strokeWidth="8" strokeDasharray="12.4 2.5" /><circle cx="60" cy="85" r="8" fill="#2b3040" stroke="#5d6270" /></>
      )}
      {look.back === undefined && look.front === undefined && <text x="60" y="94" textAnchor="middle" fontSize="26" fontWeight="600" fill="#fff" fillOpacity=".8">?</text>}
    </g>
  )
}

export function Watch({ look, side, className }: { look: WatchLook; side: 'front' | 'back'; className?: string }) {
  return (
    <svg className={className} viewBox="6 0 108 170" style={{ scale: String(SCALE[look.size ?? '44']) }} aria-hidden="true">
      {side === 'back' ? <Back look={look} /> : <Front look={look} />}
    </svg>
  )
}

/** Kleine Zeichnung zu einer Antwortmöglichkeit, falls es eine gibt. */
export function WatchOptionArt({ question, value }: { question: string; value: string }) {
  if (question === 'front')
    return <svg viewBox="8 22 106 126" aria-hidden="true"><Front look={{ front: value, hex: '#dfe3ea', crown: value === 'ultra' ? 'orange-ring' : undefined }} /></svg>
  if (question === 'crown') {
    const accent = RING[value]
    return (
      <svg viewBox="0 0 60 60" aria-hidden="true">
        <circle cx="30" cy="30" r="26" fill="#dfe3ea" stroke="#55585f" strokeWidth="2.5" strokeDasharray="2.6 1.4" />
        <circle cx="30" cy="30" r="22" fill="#eef0f4" />
        {value === 'red-dot' && <circle cx="30" cy="30" r="17" fill={accent} />}
        {accent && value !== 'red-dot' && <circle cx="30" cy="30" r="16" fill="none" stroke={accent} strokeWidth="4" />}
      </svg>
    )
  }
  return null
}
