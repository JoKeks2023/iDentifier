import type { Device } from '../data/types'
import { Lit, Wallpaper } from './kit'

export interface LaptopLook {
  top?: string
  size?: string
  bezel?: string
  keys?: string
  touchbar?: string
  button?: string
  hex?: string
}

const KEYS = ['top', 'size', 'bezel', 'keys', 'touchbar', 'button'] as const

/** Baut die Zeichnung aus Merkmalen, egal ob aus Antworten oder aus einem Gerät. */
export function laptopLook(trait: (id: string) => string | undefined, hex?: string): LaptopLook {
  return { ...Object.fromEntries(KEYS.map((k) => [k, trait(k)])), hex }
}
export const laptopLookOf = (device: Device, hex = device.colors[0].hex) => laptopLook((id) => [device.traits[id]].flat()[0], hex)

const SCALE: Record<string, number> = { '11': 0.78, '12': 0.82, '13': 0.88, '14': 0.91, '15': 0.95, '16': 0.97, '17': 1 }
const BEZEL: Record<string, string> = { black: '#0c0c0e', silver: '#c3c4c8', white: '#fbfbfa' }
const KEY: Record<string, string> = { black: '#1b1b1e', white: '#fdfdfc', silver: '#b4b6bb' }

function Lid({ look }: { look: LaptopLook }) {
  const bezel = BEZEL[look.bezel ?? 'black']
  const old = look.bezel === 'silver' || look.bezel === 'white'
  const x = old ? 32 : 26
  return (
    <g>
      <rect x="20" y="3" width="220" height="145" rx="9" fill={look.hex ?? '#fff'} stroke="#000" strokeOpacity=".3" strokeWidth="1.5" />
      <rect x="22.5" y="5.5" width="215" height="140" rx="7" fill={bezel} />
      <Wallpaper x={x} y={x - 17} w={260 - 2 * x} h={old ? 119 : 130} r={old ? 0 : 4} clock={false} />
      {look.top === 'notch' && <path d="M112 8h36v5q0 4-4 4h-28q-4 0-4-4z" fill={bezel} />}
      {look.top === 'island' && <rect x="116" y="13" width="28" height="7" rx="3.5" fill={bezel} />}
      {look.top === undefined && <text x="130" y="68" textAnchor="middle" fontSize="34" fontWeight="600" fill="#fff" stroke="#0c0c0e" strokeOpacity=".55" strokeWidth="2.5" paintOrder="stroke">?</text>}
    </g>
  )
}

export function Laptop({ look, className }: { look: LaptopLook; className?: string }) {
  const hex = look.hex ?? '#ffffff'
  const key = look.keys === 'tint' ? `color-mix(in oklab, ${hex} 60%, #fff)` : KEY[look.keys ?? 'black']
  const rows = [155.5, 161, 167, 173.5]
  return (
    <svg className={className} viewBox="0 0 260 212" style={{ scale: String(SCALE[look.size ?? '14']) }} aria-hidden="true">
      <Lid look={look} />
      <Lit><path d="M22 149h216l18 50H4z" fill={hex} stroke="#000" strokeOpacity=".3" strokeWidth="1.5" /></Lit>
      <Lit><path d="M4 199h252v3q0 6-8 6H12q-8 0-8-6z" fill={hex} stroke="#000" strokeOpacity=".3" strokeWidth="1.5" /></Lit>
      <path d="M4 199h252v3q0 6-8 6H12q-8 0-8-6z" fill="#000" fillOpacity=".14" />
      {rows.map((y, i) => {
        const half = 88 + i * 2.2
        const bar = i === 0 && look.touchbar === 'yes'
        return bar ? (
          <g key={y}>
            <path d={`M${130 - half} ${y}h${2 * half}`} stroke="#0c0c0e" strokeWidth="4.4" />
            <path d={`M${132 - half} ${y}h${2 * half - 4}`} stroke="#6fb3ff" strokeWidth="2.2" strokeDasharray="13 3 20 3 8 3" />
          </g>
        ) : (
          <g key={y} strokeDasharray={`${11.2 + i * 0.3} 1.6`}>
            <path d={`M${130 - half} ${y}h${2 * half}`} stroke="#000" strokeOpacity=".35" strokeWidth="5" />
            <path d={`M${130 - half} ${y}h${2 * half}`} stroke={key} strokeWidth="4.2" />
          </g>
        )
      })}
      <path d="M97 180h66l4 15H93z" fill="#fff" fillOpacity=".25" stroke="#000" strokeOpacity=".28" />
      {look.button === 'yes' && <path d="M94 191h72" stroke="#000" strokeOpacity=".4" strokeWidth="1.2" />}
    </svg>
  )
}

/** Kleine Zeichnung zu einer Antwortmöglichkeit, falls es eine gibt. */
export function LaptopOptionArt({ question, value }: { question: string; value: string }) {
  if (question === 'top')
    return <svg viewBox="18 0 224 150" aria-hidden="true"><Lid look={{ top: value, hex: '#dfe3ea' }} /></svg>
  if (question === 'power') {
    // Maße der echten Stecker, 1 mm = 4 Einheiten
    const [w, h, r] = { usbc: [34, 11, 5.5], magsafe3: [62, 13, 6.5], magsafe2: [64, 14, 2], magsafe1: [52, 22, 3] }[value] ?? [40, 12, 4]
    const pins = value === 'usbc' ? 0 : 5
    return (
      <svg viewBox="0 0 104 44" aria-hidden="true">
        <rect x="1" y="4" width="102" height="36" rx="8" fill="#dfe3ea" stroke="#55585f" strokeWidth="2" />
        <rect x={52 - w / 2} y={22 - h / 2} width={w} height={h} rx={r} fill="#17181b" />
        {value === 'usbc' && <rect x="42" y="20.8" width="20" height="2.4" rx="1.2" fill="#9a9ea8" />}
        {Array.from({ length: pins }, (_, i) => <circle key={i} cx={36 + i * 8} cy="22" r="2.2" fill="#d9b45c" />)}
      </svg>
    )
  }
  if (question === 'arrows') {
    const y = value === 'half' ? 23 : 5
    const h = value === 'half' ? 16 : 34
    return (
      <svg viewBox="0 0 104 44" aria-hidden="true" fill="#2b2c30">
        <rect x="3" y={y} width="30" height={h} rx="4" />
        <rect x="37" y="5" width="30" height="16" rx="4" />
        <rect x="37" y="23" width="30" height="16" rx="4" />
        <rect x="71" y={y} width="30" height={h} rx="4" />
      </svg>
    )
  }
  return null
}
