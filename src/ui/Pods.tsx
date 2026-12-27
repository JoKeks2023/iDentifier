import type { Device } from '../data/types'
import { OptionArt } from './Phone'
import { Lit } from './kit'

export interface PodsLook {
  type?: string
  stem?: string
  light?: string
  loop?: string
  speaker?: string
  connector?: string
  hex?: string
}

const KEYS = ['type', 'stem', 'light', 'loop', 'speaker', 'connector'] as const
const LINE = { stroke: '#000', strokeOpacity: 0.3, strokeWidth: 1.5 }
const BOX = '0 0 130 150'

/** Baut die Zeichnung aus Merkmalen, egal ob aus Antworten oder aus einem Gerät. */
export function podsLook(trait: (id: string) => string | undefined, hex?: string): PodsLook {
  return { ...Object.fromEntries(KEYS.map((k) => [k, trait(k)])), hex }
}
export const podsLookOf = (device: Device, hex = device.colors[0].hex) => podsLook((id) => [device.traits[id]].flat()[0], hex)

function Bud({ look }: { look: PodsLook }) {
  const hex = look.hex ?? '#ffffff'
  const long = look.type !== 'tips' && look.stem === 'long'
  return (
    <g>
      {look.type === 'tips' && <ellipse cx="53" cy="47" rx="9" ry="15" transform="rotate(-14 53 47)" fill="#dcdde1" {...LINE} />}
      <Lit><path d={long ? 'M20 46h14v80q0 7-7 7t-7-7z' : 'M18 46h16l-3 52q-1 7-7.5 7t-7-7z'} fill={hex} {...LINE} /></Lit>
      <Lit><path d="M16 45q0-23 20-23 19 0 19 21 0 20-19 22-9 1-20-4z" fill={hex} {...LINE} /></Lit>
      <rect x="27" y="31" width="13" height="5.5" rx="2.7" fill="#26272b" transform="rotate(-18 33 34)" />
      {long ? <path d="M20.5 124h13" stroke="#9a9ca3" strokeWidth="3" /> : <path d="M18.5 97h12" stroke="#9a9ca3" strokeWidth="3" />}
    </g>
  )
}

function Buds({ look }: { look: PodsLook }) {
  return (
    <g>
      <Bud look={look} />
      <g transform="translate(130 0) scale(-1 1)"><Bud look={look} /></g>
      {look.type === undefined && <text x="65" y="126" textAnchor="middle" fontSize="34" fontWeight="600" fill="#0c0c0e" fillOpacity=".55">?</text>}
    </g>
  )
}

function Headphones({ look }: { look: PodsLook }) {
  const hex = look.hex ?? '#ffffff'
  return (
    <g>
      <path d="M28 82V62q0-46 37-46t37 46v20" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="9" />
      <path d="M28 82V62q0-46 37-46t37 46v20" fill="none" stroke="#eceae5" strokeWidth="6.5" />
      <path d="M33 38q10-18 32-18t32 18q-14-9-32-9t-32 9z" fill="#4b4d54" fillOpacity=".55" />
      {[0, 1].map((side) => (
        <g key={side} transform={side ? 'translate(130 0) scale(-1 1)' : undefined}>
          <rect x="36" y="76" width="13" height="56" rx="6.5" fill="#4b4d54" {...LINE} />
          <Lit><rect x="13" y="72" width="26" height="64" rx="12" fill={hex} {...LINE} /></Lit>
        </g>
      ))}
      <rect x="100" y="67" width="9" height="6" rx="2" fill="#c9cbd1" {...LINE} />
    </g>
  )
}

function CaseFront({ look }: { look: PodsLook }) {
  const hex = look.hex ?? '#ffffff'
  const tall = look.type !== 'tips' && look.stem === 'long'
  const [x, y, w, h, lid] = tall ? [30, 26, 70, 90, 30] : [15, 36, 100, 76, 26]
  return (
    <g>
      {look.loop === 'yes' && <rect x={x + w - 3} y={y + h - 34} width="7" height="16" rx="2.5" fill="#c9cbd1" {...LINE} />}
      <Lit><rect x={x} y={y} width={w} height={h} rx={tall ? 22 : 28} fill={hex} {...LINE} /></Lit>
      <path d={`M${x} ${y + lid}h${w}`} {...LINE} />
      {look.light === 'front' && <circle cx="65" cy={y + lid + 15} r="3" fill="#35c759" stroke="#000" strokeOpacity=".25" />}
      {look.type === undefined && <text x="65" y={y + h - 13} textAnchor="middle" fontSize="30" fontWeight="600" fill="#0c0c0e" fillOpacity=".55">?</text>}
    </g>
  )
}

export function Pods({ look, side, className }: { look: PodsLook; side: 'buds' | 'case'; className?: string }) {
  return (
    <svg className={className} viewBox={BOX} aria-hidden="true">
      {look.type === 'over' ? <Headphones look={look} /> : side === 'buds' ? <Buds look={look} /> : <CaseFront look={look} />}
    </svg>
  )
}

/** Kleine Zeichnung zu einer Antwortmöglichkeit, falls es eine gibt. */
export function PodsOptionArt({ question, value }: { question: string; value: string }) {
  const hex = '#fbfbfa'
  if (question === 'type') return <Pods side="buds" look={{ type: value, stem: 'short', hex }} />
  if (question === 'stem') return <Pods side="buds" look={{ type: 'open', stem: value, hex }} />
  if (question === 'connector') return <OptionArt question={question} value={value} />
  if (question === 'light')
    return (
      <svg viewBox="0 0 104 60" aria-hidden="true">
        <Lit><rect x="14" y="4" width="76" height="52" rx="18" fill={hex} stroke="#55585f" strokeWidth="2" /></Lit>
        {value === 'front' ? <path d="M14 22h76" stroke="#55585f" strokeWidth="2" /> : <><rect x="22" y="10" width="60" height="17" rx="8" fill="#c6c8cf" /><circle cx="38" cy="18.5" r="5.5" fill="#777a84" /><circle cx="66" cy="18.5" r="5.5" fill="#777a84" /></>}
        <circle cx="52" cy={value === 'front' ? 34 : 18.5} r="3.2" fill="#35c759" />
      </svg>
    )
  if (question === 'print')
    return (
      <svg viewBox="0 0 150 92" aria-hidden="true" textAnchor="middle" fill="#55585f" fontWeight="600">
        <Lit><rect x="6" y="4" width="138" height="84" rx="30" fill={hex} stroke="#55585f" strokeWidth="2.5" /></Lit>
        <rect x="50" y="21" width="50" height="8" rx="2" fill="#c6c8cf" stroke="#55585f" strokeWidth="1.5" />
        {value === 'short' ? <text x="75" y="49" fontSize="13">Apple • AirPods</text> : <><text x="75" y="46" fontSize="8.5">Designed by Apple in California</text><text x="75" y="58" fontSize="8.5">Assembled in …</text></>}
      </svg>
    )
  if (question === 'speaker')
    return (
      <svg viewBox="0 0 104 44" aria-hidden="true">
        <Lit><rect x="2" y="8" width="100" height="28" rx="13" fill={hex} stroke="#55585f" strokeWidth="2" /></Lit>
        <rect x="41" y="17" width="22" height="9" rx="4.5" fill="#17181b" />
        {value === 'yes' && [15, 21, 27, 33, 71, 77, 83, 89].map((x) => <circle key={x} cx={x} cy="21.5" r="1.9" fill="#17181b" />)}
      </svg>
    )
  return null
}
