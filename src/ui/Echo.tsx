import type { ReactNode } from 'react'
import { Lit } from './kit'

type Trait = (id: string) => string | undefined
type Props = { trait: Trait; hex?: string }

const LINE = { stroke: '#000', strokeOpacity: 0.3, strokeWidth: 1.5 }
const DARK = '#17181b'
const PLAIN = '#dfe3ea'
const GLOW = '#35bdf2'
const MARK = '#e0342f'
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const isDark = (hex: string) => parseInt(hex.slice(1, 3), 16) * 0.3 + parseInt(hex.slice(3, 5), 16) * 0.6 + parseInt(hex.slice(5, 7), 16) * 0.1 < 120
/** Gut sichtbar auf der Hülle */
const inkOn = (hex: string) => (isDark(hex) ? '#fff' : '#000')
const Unknown = ({ x = 100, y, size = 38, fill = '#0c0c0e' }: { x?: number; y: number; size?: number; fill?: string }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight="600" fill={fill} fillOpacity=".6">?</text>
)
const one = (question: string, value: string, rest: Record<string, string> = {}): Trait => (id) => (id === question ? value : rest[id])

/** Gewebe: gestrichelte Bögen quer über die Hülle */
const Weave = ({ rows, hex }: { rows: [x: number, y: number, width: number][]; hex: string }) => (
  <>{rows.map(([x, y, w], i) => <path key={y} d={`M${x} ${y}q${w / 2} ${Math.min(9, w / 12)} ${w} 0`} fill="none" stroke={inkOn(hex)} strokeOpacity=".2" strokeWidth="2" strokeDasharray="3 3" strokeDashoffset={i % 2 ? 3 : 0} />)}</>
)

const Plus = ({ x, y, r = 3.4, ink }: { x: number; y: number; r?: number; ink: string }) => <path d={`M${x - r} ${y}h${2 * r}M${x} ${y - r}v${2 * r}`} stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
const Minus = ({ x, y, r = 3.4, ink }: { x: number; y: number; r?: number; ink: string }) => <path d={`M${x - r} ${y}h${2 * r}`} stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
const Mute = ({ x, y, r = 2.8, ink }: { x: number; y: number; r?: number; ink: string }) => <><circle cx={x} cy={y} r={r} fill="none" stroke={ink} strokeWidth="1.4" /><path d={`M${x - r} ${y + r}L${x + r} ${y - r}`} stroke={ink} strokeWidth="1.4" /></>

/** Runde Oberseite einer Säule oder Dose */
function Top({ trait, hex, cy, rx }: { trait: Trait; hex: string; cy: number; rx: number }) {
  const ry = rx * 0.24
  const ink = inkOn(hex)
  const volume = trait('volume')
  return (
    <g>
      <Lit><ellipse cx="100" cy={cy} rx={rx} ry={ry} fill={hex} {...LINE} /></Lit>
      {trait('light') === 'top' && <ellipse cx="100" cy={cy} rx={rx - 4} ry={ry - 2} fill="none" stroke={GLOW} strokeWidth="2.6" />}
      {trait('keys') === 'top' && (
        <g opacity=".85">
          {volume === 'buttons' && <><Plus x={100} y={cy - ry * 0.45} r={2.6} ink={ink} /><Minus x={100} y={cy + ry * 0.5} r={2.6} ink={ink} /></>}
          <Mute x={100 - rx * 0.38} y={cy} r={2.2} ink={ink} />
          <circle cx={100 + rx * 0.38} cy={cy} r="2" fill={ink} />
        </g>
      )}
    </g>
  )
}

function Column({ trait, hex = '#ffffff' }: Props) {
  const form = trait('form')
  const cover = trait('cover')
  const [w, h] = form === 'tall' ? [46, 124] : form === 'puck' ? [cover === 'plastic' ? 100 : 116, cover === 'plastic' ? 36 : 42] : form === 'disc' ? [104, 12] : form === 'drum' ? [104, 112] : [{ s: 42, m: 60, l: 70 }[trait('width') ?? ''] ?? 66, 100]
  const rx = w / 2
  const ry = rx * 0.24
  const y = 80 - (h - ry) / 2
  const [left, bottom] = [100 - rx, y + h]
  const ink = inkOn(hex)
  const side = `M${left} ${y}v${h}a${rx} ${ry} 0 0 0 ${w} 0v${-h}z`
  return (
    <g>
      <Lit><path d={side} fill={hex} {...LINE} /></Lit>
      {cover === 'fabric' && <Weave hex={hex} rows={range(Math.floor((h - 8) / 9)).map((i) => [left + 2, y + ry + 6 + i * 9, w - 4])} />}
      {cover === 'wood' && range(5).map((i) => <path key={i} d={`M${left + 7 + i * (w / 5)} ${y + ry}q${i % 2 ? 5 : -4} ${h / 2} 0 ${h - 2}`} fill="none" stroke="#3a2413" strokeOpacity=".35" strokeWidth="1.8" />)}
      {/* Beim hohen Echo ist die untere Hälfte gelocht */}
      {form === 'tall' && range(7).map((i) => <path key={i} d={`M${left + 3} ${y + 62 + i * 8}q${rx - 3} 8 ${w - 6} 0`} fill="none" stroke={ink} strokeOpacity=".32" strokeWidth="2.4" strokeDasharray="1.5 4" strokeLinecap="round" strokeDashoffset={i % 2 ? 2.7 : 0} />)}
      {form === 'drum' && <path d={`M${left + 14} ${bottom - 20}q${rx - 14} 16 ${w - 28} 0v-9q${14 - rx} 14 ${28 - w} 0z`} fill="#0c0c0e" fillOpacity=".85" />}
      {trait('volume') === 'ring' && <path d={`M${left} ${y + 9}a${rx} ${ry} 0 0 0 ${w} 0`} fill="none" stroke={ink} strokeOpacity=".55" strokeWidth="1.8" />}
      {trait('clock') === 'yes' && <text x="100" y={y + h / 2 + ry + 5} textAnchor="middle" fontSize="17" fontWeight="700" letterSpacing="1" fill={isDark(hex) ? '#fff' : '#45484e'}>12:34</text>}
      <Top trait={trait} hex={hex} cy={y} rx={rx} />
      {form === undefined && <Unknown y={106} fill={ink} />}
    </g>
  )
}

const FACES: Record<string, () => ReactNode> = {
  panda: () => <><circle cx="80" cy="82" r="10" fill="#232427" /><circle cx="120" cy="82" r="10" fill="#232427" /></>,
  tiger: () => <path d="M100 54v15M88 57l3 12M112 57l-3 12M58 86l11 2M59 97h11M142 86l-11 2M141 97h-11" stroke="#3a2413" strokeWidth="4.5" strokeLinecap="round" />,
  owl: () => <><circle cx="82" cy="82" r="15" fill="#fff" /><circle cx="118" cy="82" r="15" fill="#fff" /></>,
  dragon: () => <path d="M80 56l1-14 12 9M120 56l-1-14-12 9" fill="#f2c14b" stroke="#8d2a25" strokeWidth="1.5" strokeLinejoin="round" />,
}
/** Vereinfachtes Tiergesicht */
const Face = ({ kind }: { kind: string }) => (
  <g>
    {FACES[kind]?.()}
    {[82, 118].map((x) => <circle key={x} cx={x} cy="82" r="4.5" fill={kind === 'panda' ? '#fff' : '#17181b'} />)}
    {kind === 'owl' ? <path d="M95 92h10l-5 9z" fill="#f0a13c" stroke="#17181b" strokeOpacity=".4" /> : <><ellipse cx="100" cy="94" rx="5" ry="3.4" fill="#17181b" /><path d="M91 101q4.5 5 9 0q4.5 5 9 0" fill="none" stroke="#17181b" strokeWidth="2" strokeLinecap="round" /></>}
  </g>
)

/** Tastenfeld vorne mit Leuchtring, wie beim Echo Dot Max */
const FrontKeys = ({ y, r, lit = true }: { y: number; r: number; lit?: boolean }) => (
  <g>
    <circle cx="100" cy={y} r={r} fill="#1f2023" stroke={lit ? GLOW : '#55585f'} strokeWidth="3" />
    <Minus x={100 - r * 0.5} y={y} r={3} ink="#fff" />
    <Mute x={100} y={y} r={2.6} ink="#fff" />
    <Plus x={100 + r * 0.5} y={y} r={3} ink="#fff" />
  </g>
)

function Ball({ trait, hex = '#ffffff' }: Props) {
  const r = trait('size') === 'l' ? 62 : 48
  const light = trait('light')
  const keys = trait('keys')
  const kind = trait('face')
  const ink = inkOn(hex)
  const cy = 142 - r * 0.92
  const foot = r * 0.62
  const chord = (dy: number) => Math.sqrt(r * r - dy * dy) - 3
  const rows = range(Math.floor((1.7 * r) / 9)).map((i): [number, number, number] => { const dy = -r * 0.72 + i * 9; const c = chord(dy); return [100 - c, cy + dy, 2 * c] }).filter(([, y]) => y < 137)
  const ears = kind === 'panda' || kind === 'tiger' ? hex === '#f1f0ec' ? '#232427' : hex : undefined
  return (
    <g>
      {light === 'bottom' && <ellipse cx="100" cy="143" rx={foot + 9} ry="6" fill={GLOW} fillOpacity=".95" />}
      {ears && [-1, 1].map((s) => <circle key={s} cx={100 + s * 33} cy={cy - 38} r="11" fill={ears} {...LINE} />)}
      <Lit><path d={`M${100 - foot} 142A${r} ${r} 0 1 1 ${100 + foot} 142a${foot} ${foot * 0.12} 0 0 1 ${-2 * foot} 0z`} fill={hex} {...LINE} /></Lit>
      <Weave hex={hex} rows={rows} />
      {keys === 'top' && !ears && (
        <g opacity=".85">
          <Mute x={100 - r * 0.4} y={cy - r * 0.68} r={2.4} ink={ink} />
          <Minus x={100 - r * 0.14} y={cy - r * 0.76} r={3} ink={ink} />
          <Plus x={100 + r * 0.14} y={cy - r * 0.76} r={3} ink={ink} />
          <circle cx={100 + r * 0.4} cy={cy - r * 0.68} r="2.2" fill={ink} />
        </g>
      )}
      {keys === 'front' && <FrontKeys y={cy + 4} r={r * 0.42} lit={light === 'front'} />}
      {keys === undefined && light === 'front' && <circle cx="100" cy={cy + 4} r={r * 0.42} fill="none" stroke={GLOW} strokeWidth="3.4" />}
      {light === 'line' && <path d={`M${100 - r * 0.3} ${cy + r * 0.34}q${r * 0.3} 3 ${r * 0.6} 0`} fill="none" stroke={GLOW} strokeWidth="4" strokeLinecap="round" />}
      {trait('clock') === 'yes' && <text x="100" y={cy + 9} textAnchor="middle" fontSize="21" fontWeight="700" letterSpacing="1" fill={isDark(hex) ? '#fff' : '#45484e'}>12:34</text>}
      {trait('camera') === 'center' && <circle cx="100" cy={cy - r * 0.6} r="4.6" fill={DARK} stroke="#8a8e98" strokeWidth="1.6" />}
      {kind && kind !== 'no' && <Face kind={kind} />}
    </g>
  )
}

function Half({ trait, hex = '#ffffff' }: Props) {
  return (
    <g>
      <Lit><path d="M92 24q58-4 62 54 0 48-34 62l-30 1z" fill={hex} {...LINE} /></Lit>
      <path d="M92 24q58-4 62 54 0 48-34 62l-30 1z" fill="#000" fillOpacity=".16" />
      <Lit><path d="M50 134a57 57 0 1 1 72 0q-36 14-72 0z" fill={hex} {...LINE} /></Lit>
      <Weave hex={hex} rows={range(11).map((i) => { const y = 46 + i * 8.5; const c = Math.sqrt(57 * 57 - (y - 90) ** 2) - 4; return [86 - c, y, 2 * c] })} />
      {trait('light') === 'topline' && <path d="M66 32q20-6 40 0" fill="none" stroke={GLOW} strokeWidth="4.5" strokeLinecap="round" />}
      {trait('keys') === 'top' && <g fill={inkOn(hex)} opacity=".8"><circle cx="112" cy="29" r="2.2" /><circle cx="122" cy="33" r="2.2" /><circle cx="131" cy="39" r="2.2" /></g>}
    </g>
  )
}

/** Steckt in einer angedeuteten Steckdose */
const Plug = ({ hex = '#ffffff' }: Props) => (
  <g>
    <rect x="42" y="14" width="116" height="134" rx="10" fill="#c9cdd5" {...LINE} />
    <circle cx="100" cy="50" r="28" fill="#b3b8c2" {...LINE} />
    <circle cx="88" cy="50" r="3.5" fill="#33353b" /><circle cx="112" cy="50" r="3.5" fill="#33353b" />
    <Lit><rect x="62" y="58" width="76" height="80" rx="14" fill={hex} {...LINE} /></Lit>
    <rect x="90" y="68" width="20" height="4" rx="2" fill={GLOW} />
    <circle cx="80" cy="70" r="4.5" fill="none" stroke="#6b6e78" strokeWidth="1.5" /><circle cx="120" cy="70" r="4.5" fill="none" stroke="#6b6e78" strokeWidth="1.5" />
    {range(5).map((i) => <path key={i} d={`M74 ${92 + i * 8}h52`} stroke="#000" strokeOpacity=".35" strokeWidth="3" strokeDasharray="0 6.5" strokeLinecap="round" />)}
  </g>
)

/** Bild auf dem Display */
const Picture = ({ x, y, w, h, rx = 2 }: { x: number; y: number; w: number; h: number; rx?: number }) => (
  <g><rect x={x} y={y} width={w} height={h} rx={rx} fill="url(#k-sky)" /><path d={`M${x} ${y + h - 2}v${-h * 0.3}q${w * 0.4} ${-h * 0.35} ${w} ${h * 0.08}v${h * 0.22}z`} fill="url(#k-wave)" /></g>
)

const INCH: Record<string, [number, number]> = { xs: [76, 46], s: [100, 54], m: [124, 80], l: [148, 94], xl: [160, 96], xxl: [188, 112] }

function Camera({ trait, x, y, w }: { trait: Trait; x: number; y: number; w: number }) {
  const place = trait('camera')
  if (place !== 'center' && place !== 'corner') return null
  const cx = place === 'center' ? x + w / 2 : x + w - 11
  const cutout = trait('cutout')
  return (
    <g>
      {trait('shutter') === 'yes' && <rect x={cx - 8} y={y - 4} width="16" height="4.5" rx="2" fill="#8a8e98" {...LINE} />}
      {cutout === 'square' ? <rect x={cx - 5} y={y + 2.5} width="10" height="9" rx="1.5" fill="#33353b" /> : cutout === 'round' && <circle cx={cx} cy={y + 7} r="5.2" fill="#33353b" />}
      <circle cx={cx} cy={y + 7} r="3" fill={DARK} stroke="#8a8e98" strokeWidth="1.2" />
    </g>
  )
}

/** Tasten auf der Oberkante */
const EdgeKeys = ({ x, y }: { x: number; y: number }) => <>{range(3).map((i) => <rect key={i} x={x + i * 13} y={y - 3} width="9" height="4" rx="1.8" fill="#8a8e98" {...LINE} />)}</>

function Show({ trait, hex = '#ffffff' }: Props) {
  const stand = trait('stand')
  const inch = trait('inch')
  const [w, h] = INCH[inch ?? (stand === 'frame' ? 'xl' : 'm')]
  const x = 100 - w / 2
  if (stand === 'round') return <Clock trait={trait} hex={hex} />
  if (stand === 'boxy') return (
    <g>
      <Lit><path d="M46 24l10-10h88l10 10 10 116q0 6-6 6H42q-6 0-6-6z" fill={hex} {...LINE} /></Lit>
      <EdgeKeys x={82} y={14} />
      <rect x="48" y="26" width="104" height="66" rx="3" fill={DARK} />
      <Picture x={54} y={34} w={92} h={54} />
      <circle cx="100" cy="30" r="2.2" fill="#8a8e98" />
      {range(4).map((i) => <path key={i} d={`M${50 - i} ${104 + i * 9}h${101 + 2 * i}`} stroke={inkOn(hex)} strokeOpacity=".4" strokeWidth="3" strokeDasharray="0 6" strokeLinecap="round" />)}
    </g>
  )
  if (stand === 'frame') {
    const y = 78 - h / 2
    const metal = trait('rim') === 'metal'
    const small = inch === 'm'
    const b = small ? 6 : metal ? 5 : 15
    return (
      <g>
        <Lit><rect x={x} y={y} width={w} height={h} rx={small ? 8 : 3} fill={hex} {...LINE} /></Lit>
        {metal && <rect x={x + 2} y={y + 2} width={w - 4} height={h - 4} rx="2" fill="none" stroke="#fff" strokeOpacity=".6" />}
        {/* Heller Rand wie ein Passepartout */}
        {!small && !metal && <rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} fill="#f4f3ef" />}
        <rect x={x + b - 1.5} y={y + b - 1.5} width={w - 2 * b + 3} height={h - 2 * b + 3} rx="2" fill={DARK} />
        <Picture x={x + b} y={y + b} w={w - 2 * b} h={h - 2 * b} />
        <g transform={small || metal ? undefined : `translate(${trait('camera') === 'corner' ? -6 : 0} 4)`}><Camera trait={(id) => (id === 'shutter' ? undefined : trait(id))} x={x} y={small || metal ? y - 1 : y} w={w} /></g>
      </g>
    )
  }
  const y = stand === 'float' ? 12 : stand === 'swivel' ? 18 : stand === undefined ? 78 - h / 2 : 80 - h / 2
  const b = stand === 'float' ? 6 : 13
  return (
    <g>
      {stand === 'wedge' && <Lit><path d={`M${x + 10} ${y + 10}h${w - 20}l16 ${h - 6}q2 9-7 9H${x + 1}q-9 0-7-9z`} fill={hex} {...LINE} /></Lit>}
      {stand === 'wedge' && <Weave hex={hex} rows={[[x - 3, y + h + 5, w + 6]]} />}
      {stand === 'swivel' && <><Lit><path d="M62 60v74a38 10 0 0 0 76 0V60z" fill={hex} {...LINE} /></Lit><Weave hex={hex} rows={range(3).map((i) => [64, 116 + i * 9, 72])} /></>}
      {stand === 'float' && <><Lit><rect x={100 - w * 0.36} y="92" width={w * 0.72} height="50" rx="25" fill={hex} {...LINE} /></Lit><Weave hex={hex} rows={range(3).map((i) => [100 - w * 0.33, 113 + i * 9, w * 0.66])} /><rect x={100 + w * 0.36 - 5} y="106" width="5" height="9" rx="2" fill="#8a8e98" /><rect x={100 + w * 0.36 - 5} y="119" width="5" height="9" rx="2" fill="#8a8e98" /></>}
      {trait('keys') === 'top' && stand !== undefined && <EdgeKeys x={x + 14} y={y} />}
      <Lit><rect x={x} y={y} width={w} height={h} rx={stand === 'float' ? 6 : 9} fill={hex} {...LINE} /></Lit>
      <rect x={x + b - 2} y={y + b - 2} width={w - 2 * b + 4} height={h - 2 * b + 4} rx="3" fill={DARK} />
      <Picture x={x + b} y={y + b} w={w - 2 * b} h={h - 2 * b} />
      <Camera trait={trait} x={x} y={stand === 'float' ? y - 3 : y} w={w} />
      {stand === 'swivel' && <><path d="M54 138q46 24 92 0" fill="none" stroke={MARK} strokeWidth="3.6" strokeLinecap="round" /><path d="M152 133l-3 12-9-7z" fill={MARK} /></>}
      {stand === undefined && <Unknown y={y + h / 2 + 13} />}
    </g>
  )
}

/** Echo Spot und Echo Time */
function Clock({ trait, hex = '#ffffff' }: Props) {
  const glass = trait('glass')
  const time = trait('cover') === 'fabric'
  if (glass === 'half') return (
    <g>
      <Lit><path d="M52 134a62 62 0 1 1 96 0q-48 14-96 0z" fill={hex} {...LINE} /></Lit>
      <path d="M45 84a55 55 0 0 1 110 0z" fill={DARK} />
      <text x="100" y="72" textAnchor="middle" fontSize="22" fontWeight="700" fill="#cfe3ff">12:34</text>
      <Weave hex={hex} rows={range(5).map((i) => { const y = 96 + i * 9; const c = Math.sqrt(62 * 62 - (y - 94) ** 2) - 5; return [100 - c, y, 2 * c] })} />
    </g>
  )
  return (
    <g>
      <Lit><path d="M58 138a62 62 0 1 1 84 0q-42 10-84 0z" fill={hex} {...LINE} /></Lit>
      {time && <Weave hex={hex} rows={range(12).map((i) => { const y = 40 + i * 8.5; const c = Math.sqrt(62 * 62 - (y - 92) ** 2) - 3; return [100 - c, y, 2 * c] })} />}
      {trait('keys') === 'top' && <EdgeKeys x={82} y={32} />}
      <circle cx="100" cy="90" r={time ? 40 : 50} fill={DARK} />
      {glass === undefined ? <Unknown y={103} fill="#fff" /> : <><circle cx="100" cy="90" r={time ? 36 : 42} fill="url(#k-sky)" /><text x="100" y="98" textAnchor="middle" fontSize="23" fontWeight="700" fill="#fff">12:34</text></>}
      {trait('camera') === 'center' && <circle cx="100" cy="44" r="2.6" fill="#8a8e98" />}
    </g>
  )
}

function Body(p: Props) {
  const form = p.trait('form')
  if (form === 'screen' || p.trait('stand')) return <Show {...p} />
  if (form === 'ball') return <Ball {...p} />
  if (form === 'half') return <Half {...p} />
  if (form === 'plug') return <Plug {...p} />
  return <Column {...p} />
}

export const Echo = ({ trait, hex = '#ffffff' }: Props) => <svg viewBox="0 0 200 160" aria-hidden="true"><Body trait={trait} hex={hex} /></svg>

/** Typische Merkmale zu jeder Form, damit die Antwortbilder nicht nackt aussehen */
const FORMS: Record<string, Record<string, string>> = {
  tall: { cover: 'plastic', light: 'top' },
  short: { cover: 'fabric', light: 'top' },
  puck: { cover: 'fabric', light: 'top' },
  ball: { cover: 'fabric' },
  drum: { cover: 'fabric' },
}
const STAND_INCH: Record<string, string> = { swivel: 'l', frame: 'xl', wedge: 'm', float: 'm' }

/** Kleine Zeichnungen zu Antwortmöglichkeiten, falls es welche gibt. */
export function EchoOptionArt({ question, value }: { question: string; value: string }) {
  const draw = (rest: Record<string, string>, box = '0 0 200 160', hex = PLAIN) => <svg viewBox={box} aria-hidden="true"><Body trait={one(question, value, rest)} hex={hex} /></svg>
  switch (question) {
    case 'form':
      return value === 'screen' ? draw({ stand: 'wedge', inch: 'm' }) : draw({ keys: 'top', ...FORMS[value] })
    case 'stand':
      return draw({ inch: STAND_INCH[value] ?? 'm', glass: 'round', keys: value === 'frame' ? '' : 'top' })
    case 'inch':
      return draw({ stand: value === 'xs' ? 'round' : value === 'xl' || value === 'xxl' ? 'frame' : 'wedge', glass: 'round' })
    case 'face':
      return draw({ form: 'ball' }, '30 22 140 132', { panda: '#f1f0ec', tiger: '#e48a35', owl: '#7fb9c4', dragon: '#c8403a' }[value] ?? PLAIN)
    case 'cover':
      return draw({ form: 'short' }, '50 14 100 134', value === 'wood' ? '#c9a877' : PLAIN)
    case 'light':
      return value === 'top' ? draw({ form: 'puck', cover: 'fabric' }) : value === 'topline' ? draw({ form: 'half' }) : draw({ form: 'ball', keys: value === 'front' ? 'front' : '' })
    case 'keys':
      return value === 'side' ? draw({ stand: 'float', inch: 'm' }) : draw({ form: 'ball', volume: 'buttons', light: value === 'front' ? 'front' : '' })
    case 'volume':
      return (
        <svg viewBox="30 40 140 84" aria-hidden="true">
          <Column trait={one(question, value, { form: 'puck', cover: 'plastic', keys: value === 'ring' ? '' : 'top' })} hex={PLAIN} />
          {value === 'ring' && <><path d="M52 60q48-22 96 0" fill="none" stroke={MARK} strokeWidth="4.5" strokeLinecap="round" /><path d="M154 66l-13-2 8-10z" fill={MARK} /></>}
        </svg>
      )
    case 'clock':
      return draw({ form: 'ball' }, '40 30 120 122')
    case 'size':
      return draw({ form: 'ball' })
    case 'width':
      return draw({ form: 'short', cover: 'fabric' }, '40 14 120 134')
    case 'camera':
      return draw({ stand: 'wedge', inch: 'm' }, '20 26 160 104')
    case 'cutout':
      return draw({ stand: 'wedge', inch: 's', camera: 'corner' }, '104 40 58 50')
    case 'glass':
      return draw({ stand: value === 'rect' ? 'wedge' : 'round', inch: 's' })
    case 'rim':
      return draw({ stand: 'frame', inch: 'xl' }, '14 24 172 108', value === 'metal' ? '#a9acb1' : '#26272a')
    case 'jack':
      return (
        <svg viewBox="0 0 120 60" aria-hidden="true">
          <rect x="1" y="4" width="118" height="52" rx="14" fill={PLAIN} stroke="#55585f" strokeWidth="2" />
          <circle cx={value === 'yes' ? 40 : 60} cy="30" r="12" fill={DARK} /><circle cx={value === 'yes' ? 40 : 60} cy="30" r="3.5" fill="#c9cdd5" />
          {value === 'yes' && <><circle cx="82" cy="30" r="9" fill="#9a9da6" /><circle cx="82" cy="30" r="5.5" fill={DARK} /></>}
        </svg>
      )
    default:
      return null
  }
}

/* Fire TV */

const APPS = ['#8a8e98', '#4f7fd9', '#d9534f', '#6fbf73']

function Remote({ trait }: { trait: Trait }) {
  const flat = trait('remote') === 'flat'
  const [volume, apps, numbers, alexa] = ['volume', 'apps', 'numbers', 'alexa'].map(trait)
  const key = (cx: number, cy: number, r = 3) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="#4a4c53" />
  return (
    <g>
      <path d={flat ? 'M-13 16h26v116q0 13-13 13t-13-13z' : 'M-13 27q0-11 11-11h4q11 0 11 11v106q0 11-11 11h-4q-11 0-11-11z'} fill="#232428" stroke="#8a8e98" strokeOpacity=".6" strokeWidth="1.2" />
      <circle cx="0" cy="27" r="4.6" fill={alexa === 'blue' ? '#2aa9e8' : '#4a4c53'} />
      {alexa === 'black' && <rect x="-1.2" y="24" width="2.4" height="4.5" rx="1.2" fill="#fff" />}
      <circle cx="0" cy="48" r="10" fill="#4a4c53" /><circle cx="0" cy="48" r="5.5" fill="#232428" />
      {[66, 76].flatMap((y) => [-7.5, 0, 7.5].map((x) => key(x, y)))}
      {volume === 'yes' && <><rect x="-4" y="83" width="8" height="19" rx="4" fill="#4a4c53" /><Plus x={0} y={87.5} r={2.2} ink="#fff" /><Minus x={0} y={98} r={2.2} ink="#fff" /></>}
      {numbers === 'yes' && ['1', '2'].map((n, i) => <g key={n}><circle cx={i ? 7.5 : -7.5} cy="109" r="4.3" fill="#4a4c53" /><text x={i ? 7.5 : -7.5} y="111.6" textAnchor="middle" fontSize="7" fontWeight="700" fill="#fff">{n}</text></g>)}
      {apps === 'yes' && APPS.map((c, i) => <rect key={c} x={i % 2 ? 1 : -10} y={116 + Math.floor(i / 2) * 9} width="9" height="6" rx="2" fill={c} />)}
    </g>
  )
}

/** Vergrößerte Buchse unter dem Gerät */
const Port = ({ kind, x, y, scale = 1 }: { kind: string; x: number; y: number; scale?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <rect x="-19" y="-11" width="38" height="22" rx="5" fill="#9a9da6" {...LINE} />
    {kind === 'micro' && <path d="M-11-5h22v5l-4 5h-14l-4-5z" fill={DARK} />}
    {kind === 'usbc' && <><rect x="-13" y="-5" width="26" height="10" rx="5" fill={DARK} /><path d="M-7 0h14" stroke="#8a8e98" strokeWidth="2" /></>}
    {kind === 'optical' && <><path d="M-8-7h16v10l-4 4h-8l-4-4z" fill={DARK} /><circle cx="0" cy="-1" r="2.5" fill={MARK} /></>}
    {kind === 'card' && <rect x="-13" y="-2" width="26" height="4" rx="1" fill={DARK} />}
  </g>
)

const PRINT: Record<string, (x: number, y: number) => ReactNode> = {
  amazon: (x, y) => <text x={x} y={y + 4} textAnchor="middle" fontSize="13" fontWeight="600" fill="#d5d7dc">amazon</text>,
  firetv: (x, y) => <text x={x} y={y + 4} textAnchor="middle" fontSize="13" fontWeight="600" fill="#d5d7dc">fire tv</text>,
  arrow: (x, y) => <><path d={`M${x - 12} ${y - 2}q11 8 22 1`} fill="none" stroke="#d5d7dc" strokeWidth="2.2" strokeLinecap="round" /><path d={`M${x + 13} ${y - 5}l-1.5 7-5-4z`} fill="#d5d7dc" /></>,
}

function Stick({ trait, hex = '#26272a', x = 72, y = 72 }: Props & { x?: number; y?: number }) {
  const w = trait('length') === 'l' ? 104 : 88
  const h = trait('breadth') === 's' ? 27 : 33
  const edge = trait('edge')
  const left = x - w / 2 + 7
  return (
    <g>
      <rect x={left - 17} y={y - 8.5} width="19" height="17" rx="1.5" fill="#b9bcc4" {...LINE} />
      <Lit><rect x={left} y={y - h / 2} width={w} height={h} rx={edge === 'square' ? 2 : edge === 'round' ? 11 : 6} fill={hex} stroke="#8a8e98" strokeOpacity=".7" strokeWidth="1.5" /></Lit>
      {PRINT[trait('print') ?? '']?.(left + w / 2, y)}
    </g>
  )
}

const Cube = ({ trait, hex = '#26272a' }: Props) => (
  <g>
    <Lit><path d="M26 58l16-20h64l16 20z" fill={hex} stroke="#8a8e98" strokeOpacity=".7" strokeWidth="1.5" /></Lit>
    <g fill="#8a8e98"><circle cx="62" cy="48" r="2.4" /><circle cx="74" cy="44" r="2.4" /><circle cx="86" cy="48" r="2.4" /><circle cx="74" cy="52" r="2.4" /></g>
    <Lit><rect x="26" y="58" width="96" height="80" rx="4" fill={hex} stroke="#8a8e98" strokeOpacity=".7" strokeWidth="1.5" /></Lit>
    <path d="M30 61.5h88" stroke={GLOW} strokeWidth="3.5" strokeLinecap="round" />
    {trait('sides') === 'gloss' && <path d="M36 70h24l-20 60h-4z" fill="#fff" fillOpacity=".22" />}
    {trait('sides') === 'fabric' && range(7).map((i) => <path key={i} d={`M30 ${74 + i * 9}h88`} stroke="#fff" strokeOpacity=".32" strokeWidth="2" strokeDasharray="3 3" strokeDashoffset={i % 2 ? 3 : 0} />)}
  </g>
)

const Box = ({ trait, hex = '#26272a' }: Props) => (
  <g>
    <Lit><path d="M14 84l16-34q2-4 6-4h76q4 0 6 4l16 34z" fill={hex} stroke="#8a8e98" strokeOpacity=".7" strokeWidth="1.5" /></Lit>
    <Lit><rect x="12" y="84" width="124" height="20" rx="3" fill={hex} stroke="#8a8e98" strokeOpacity=".7" strokeWidth="1.5" /></Lit>
    {trait('slot') && <Port kind={trait('slot')!} x={74} y={128} />}
  </g>
)

const Pendant = ({ hex = '#26272a' }: Props) => (
  <g>
    <path d="M36 32q-14 16 12 26" fill="none" stroke="#4a4c53" strokeWidth="6" strokeLinecap="round" />
    <rect x="28" y="10" width="17" height="24" rx="2" fill="#b9bcc4" {...LINE} />
    <Lit><rect x="42" y="56" width="62" height="62" rx="8" transform="rotate(45 73 87)" fill={hex} stroke="#8a8e98" strokeOpacity=".7" strokeWidth="1.5" /></Lit>
  </g>
)

function Player(p: Props) {
  switch (p.trait('kind')) {
    case 'cube': return <Cube {...p} />
    case 'box': return <Box {...p} />
    case 'pendant': return <Pendant {...p} />
    case 'stick': return <><Stick {...p} />{p.trait('port') && <Port kind={p.trait('port')!} x={76} y={114} />}</>
    default: return <><rect x="20" y="44" width="108" height="72" rx="12" fill="#26272a" {...LINE} /><Unknown x={74} y={93} fill="#fff" /></>
  }
}

const hasRemote = (trait: Trait) => ['volume', 'apps', 'numbers', 'alexa', 'remote'].some((id) => trait(id))

export const FireTv = ({ trait, hex }: Props) => (
  <svg viewBox="0 0 200 160" aria-hidden="true">
    <g transform={hasRemote(trait) ? undefined : 'translate(26 0)'}><Player trait={trait} hex={hex} /></g>
    {hasRemote(trait) && <g transform="translate(172 0)"><Remote trait={trait} /></g>}
  </svg>
)

export function FireTvOptionArt({ question, value }: { question: string; value: string }) {
  const trait = (rest: Record<string, string> = {}) => one(question, value, rest)
  // Etwas heller als das echte Schwarz, damit es sich auch im dunklen Modus abhebt
  const hex = '#484a52'
  switch (question) {
    case 'kind':
      return <svg viewBox="4 6 140 142" aria-hidden="true"><Player trait={trait({ print: 'none' })} hex={hex} /></svg>
    case 'print':
    case 'edge':
      return <svg viewBox="8 44 128 56" aria-hidden="true"><Stick trait={trait({ print: 'none', edge: question === 'print' ? '' : value })} hex={hex} /></svg>
    case 'length':
    case 'breadth':
      return <svg viewBox="0 40 144 64" aria-hidden="true"><Stick trait={trait({ print: 'none', length: 's' })} hex={hex} /></svg>
    case 'port':
    case 'slot':
      return <svg viewBox="0 0 60 40" aria-hidden="true"><Port kind={value} x={30} y={20} scale={1.4} /></svg>
    case 'sides':
      return <svg viewBox="14 28 120 118" aria-hidden="true"><Cube trait={trait()} hex={hex} /></svg>
    case 'remote':
      return <svg viewBox="-40 10 80 140" aria-hidden="true"><Remote trait={trait()} /></svg>
    // Nur der Ausschnitt, um den es geht
    case 'alexa':
      return <svg viewBox="-28 12 56 48" aria-hidden="true"><Remote trait={trait()} /></svg>
    case 'volume':
      return <svg viewBox="-28 60 56 48" aria-hidden="true"><Remote trait={trait()} /></svg>
    case 'apps':
    case 'numbers':
      return <svg viewBox="-28 100 56 48" aria-hidden="true"><Remote trait={trait()} /></svg>
    default:
      return null
  }
}
