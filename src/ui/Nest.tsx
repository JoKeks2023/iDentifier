import type { ReactNode } from 'react'
import { Lens, Lit } from './kit'

type Trait = (id: string) => string | undefined
type Props = { trait: Trait; hex?: string }

const LINE = { stroke: '#000', strokeOpacity: 0.3, strokeWidth: 1.5 }
const DARK = '#17181b'
const PLAIN = '#c3c9d3'
const WHITE = '#eff0ef'
const MARK = '#e0342f'
const CABLE = '#8f949e'
const BODY = '#9a9ea7'
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const isDark = (hex: string) => parseInt(hex.slice(1, 3), 16) * 0.3 + parseInt(hex.slice(3, 5), 16) * 0.6 + parseInt(hex.slice(5, 7), 16) * 0.1 < 120
/** Gut sichtbar auf dem Gehäuse */
const inkOn = (hex: string) => (isDark(hex) ? '#fff' : '#1b1c1f')
const one = (question: string, value: string, rest: Record<string, string> = {}): Trait => (id) => (id === question ? value : rest[id])

/** Grundfläche mit weichem Schatten */
const Floor = ({ y, rx, x = 100 }: { y: number; rx: number; x?: number }) => <><ellipse cx={x} cy={y} rx={rx} ry="5" fill="#000" fillOpacity=".1" /><ellipse cx={x} cy={y} rx={rx * 0.86} ry="3.2" fill="#000" fillOpacity=".16" /></>

/** Stoff: gestrichelte Reihen. `half` sagt, wie weit eine Reihe auf dieser Höhe reicht. */
const Weave = ({ from, to, half, ink, x = 100, sag = 0 }: { from: number; to: number; half: (y: number) => number; ink: string; x?: number; sag?: number }) => (
  <>
    {range(Math.floor((to - from) / 3.6) + 1).map((i) => {
      const y = from + i * 3.6
      const w = Math.max(half(y) - 2, 0)
      return <path key={i} d={`M${(x - w).toFixed(1)} ${y.toFixed(1)}q${w.toFixed(1)} ${sag * 2} ${(2 * w).toFixed(1)} 0`} fill="none" stroke={ink} strokeOpacity=".2" strokeWidth="1.8" strokeDasharray="2.4 2" strokeDashoffset={i % 2 ? 2.2 : 0} />
    })}
  </>
)

/** Buchsen und Stecker, vergrößert unter dem Gerät */
const PORTS: Record<string, () => ReactNode> = {
  round: () => <><circle r="5" fill={DARK} /><circle r="1.6" fill="#d5d7dc" /></>,
  micro: () => <path d="M-7-3.4h14v3.6l-2.6 3.2h-8.8L-7 .2z" fill={DARK} stroke={DARK} strokeLinejoin="round" />,
  usbc: () => <><rect x="-8" y="-3.4" width="16" height="6.8" rx="3.4" fill={DARK} /><path d="M-4.4 0h8.8" stroke="#8a8e98" strokeWidth="1.5" /></>,
  mains: () => <><rect x="-8" y="-4.6" width="16" height="9.2" rx="4.6" fill={DARK} /><circle cx="-3.2" r="1.5" fill="#d5d7dc" /><circle cx="3.2" r="1.5" fill="#d5d7dc" /></>,
  fixed: () => <><circle r="5" fill="#74787f" stroke="#000" strokeOpacity=".4" /><path d="M0 0v13" stroke="#3a3d44" strokeWidth="4" strokeLinecap="round" /></>,
  wall: () => <path d="M0-5.4a3.2 3.2 0 0 1 1.7 5.9V5.2a1.7 1.7 0 0 1-3.4 0V.5A3.2 3.2 0 0 1 0-5.4z" fill={DARK} />,
  lan: () => <path d="M-6.4 5.6v-8h3v-3h6.8v3h3v8z" fill={DARK} stroke={DARK} strokeLinejoin="round" />,
  none: () => <>{[-5, 0, 5].map((x) => <circle key={x} cx={x} r="1.9" fill="#c9a45a" stroke="#000" strokeOpacity=".4" strokeWidth=".6" />)}</>,
}
function Ports({ list, y = 147, x = 100 }: { list: (string | undefined | false)[]; y?: number; x?: number }) {
  const known = list.filter((p): p is string => !!p)
  if (!known.length) return null
  const from = x - (known.length - 1) * 11.5
  return (
    <g>
      <Lit><rect x={from - 14} y={y - 8.5} width={known.length * 23 + 5} height="17" rx="6" fill="#b9bdc6" {...LINE} /></Lit>
      {known.map((p, i) => <g key={i} transform={`translate(${from + i * 23} ${y})`}>{PORTS[p]()}</g>)}
    </g>
  )
}

/* ---------- Lautsprecher ---------- */

function Vase({ hex = '#8f959b' }: Props) {
  // Unterer Teil austauschbar, oben immer weiß und schräg abgeschnitten
  const metal = ['#3b3d41', '#c98a6b', '#eceeee'].includes(hex)
  const half = (y: number) => 41 - Math.max(0, (y - 104) / 25) ** 2 * 8
  return (
    <g>
      <Floor y={132} rx={42} />
      <path d="M68 124h64l-4 7H72z" fill="#2c2e33" stroke="#8a8e98" strokeOpacity=".5" />
      <Lit round><path d="M59.5 86C58 104 60 118 70 126h60c10-8 12-22 10.5-40z" fill={hex} {...LINE} /></Lit>
      {metal ? range(8).map((i) => <path key={i} d={`M${100 - half(94 + i * 4)} ${94 + i * 4}q40 5 ${2 * half(94 + i * 4)} 0`} fill="none" stroke={inkOn(hex)} strokeOpacity=".32" strokeWidth="1.6" strokeDasharray="0 4" strokeLinecap="round" />) : <Weave from={91} to={122} half={half} ink={inkOn(hex)} sag={2} />}
      <Lit round><path d="M65 31 59.5 86q40.5 8 81 0L134 20z" fill={WHITE} {...LINE} /></Lit>
      <ellipse cx="99.5" cy="25.5" rx="35" ry="10.5" transform="rotate(-9 99.5 25.5)" fill="#fafafa" {...LINE} />
      {[84, 95, 106, 117].map((x, i) => <circle key={x} cx={x} cy={28 - i * 1.7} r="1.5" fill="#a9adb6" />)}
    </g>
  )
}

function Puck({ trait, hex = PLAIN }: Props) {
  const list = [trait('power'), trait('wall') === 'yes' && 'wall']
  const half = (y: number) => 63 * Math.sqrt(Math.max(0, 1 - ((y - 92) / 33) ** 2))
  const base = isDark(hex) ? '#3a3b3e' : hex === '#d9d8d4' || hex === PLAIN ? '#f3f3f1' : hex
  return (
    <g>
      <Floor y={124} rx={56} />
      <Lit round><path d="M37 95c4 18 32 28 63 28s59-10 63-28z" fill={base} {...LINE} /></Lit>
      <path d="M37 93c0-20 26-34 63-34s63 14 63 34c0 9-28 17-63 17s-63-8-63-17z" fill={hex} {...LINE} />
      <path d="M37 93c0-20 26-34 63-34s63 14 63 34c0 9-28 17-63 17s-63-8-63-17z" fill="url(#k-body)" />
      <Weave from={63} to={98} half={half} ink={inkOn(hex)} sag={3.4} />
      {[88, 96, 104, 112].map((x) => <circle key={x} cx={x} cy="80" r="2" fill={isDark(hex) ? '#fff' : '#55585f'} fillOpacity=".85" />)}
      <Ports list={list} />
    </g>
  )
}

function Wide({ trait, hex = PLAIN }: Props) {
  return (
    <g>
      <Floor y={129} rx={88} />
      <path d="M14 124h172v5H14z" fill="#55585f" />
      <Lit><rect x="12" y="32" width="176" height="94" rx="15" fill={hex} {...LINE} /></Lit>
      <rect x="20" y="40" width="160" height="78" rx="9" fill="#000" fillOpacity=".09" stroke="#000" strokeOpacity=".22" />
      <Weave from={45} to={115} half={() => 78} ink={inkOn(hex)} />
      <path d="M86 35.500h28" stroke={inkOn(hex)} strokeOpacity=".6" strokeWidth="2" strokeLinecap="round" />
      <Ports list={[trait('power')]} />
    </g>
  )
}

function Pillow({ trait, hex = PLAIN, unknown }: Props & { unknown?: boolean }) {
  const half = (y: number) => { const e = Math.min(y - 12, 130 - y, 30); return 41 - 30 + Math.sqrt(Math.max(0, 900 - (30 - e) ** 2)) }
  return (
    <g>
      <Floor y={131} rx={40} />
      <Lit round><rect x="59" y="12" width="82" height="118" rx="30" fill={hex} {...LINE} /></Lit>
      <Weave from={17} to={127} half={half} ink={inkOn(hex)} />
      {unknown ? <text x="100" y="86" textAnchor="middle" fontSize="44" fontWeight="600" fill={inkOn(hex)} fillOpacity=".7">?</text>
        : [85, 95, 105, 115].map((x) => <circle key={x} cx={x} cy="64" r="2.2" fill={isDark(hex) ? '#fff' : '#55585f'} fillOpacity=".85" />)}
      <Ports list={[trait('power')]} />
    </g>
  )
}

function Ball({ hex = PLAIN }: Props) {
  const half = (y: number) => (y < 76 ? 57 * Math.sqrt(Math.max(0, 1 - ((y - 76) / 48) ** 2)) : 57 * Math.sqrt(Math.max(0, 1 - ((y - 76) / 58) ** 2)))
  return (
    <g>
      <Floor y={131} rx={44} />
      <g fill="none" strokeLinecap="round"><path d="M134 118c22 2 18 14 52 13" stroke="#000" strokeOpacity=".35" strokeWidth="7" /><path d="M134 118c22 2 18 14 52 13" stroke={CABLE} strokeWidth="5" /></g>
      <ellipse cx="100" cy="124" rx="39" ry="7" fill="#fffdf4" stroke="#e8b85a" strokeWidth="2" />
      <Lit round><path d="M43 76c0-28 24-48 57-48s57 20 57 48c0 24-12 38-24 44-14 5-52 5-66 0-12-6-24-20-24-44z" fill={hex} {...LINE} /></Lit>
      <Weave from={33} to={118} half={half} ink={inkOn(hex)} sag={1.6} />
    </g>
  )
}

/* ---------- Bildschirme ---------- */

function Hub({ trait, hex = PLAIN }: Props) {
  const big = trait('inch') === '10'
  const [w, h] = big ? [176, 122] : [146, 98]
  const [x, y] = [100 - w / 2, big ? 6 : 24]
  const bottom = y + h
  const mics = trait('mics')
  const edge = big ? 12 : 13
  const frame = isDark(hex) && big ? '#3a3c40' : '#f4f4f2'
  return (
    <g>
      <Floor y={big ? 140 : 138} rx={w * 0.4} />
      <Lit round><path d={`M${100 - w * 0.33} ${bottom - 8}h${w * 0.66}l5 ${big ? 18 : 22}q-${w * 0.38} 6 -${w * 0.66 + 10} 0z`} fill={hex} {...LINE} /></Lit>
      <Weave from={bottom + 2} to={bottom + (big ? 8 : 12)} half={() => w * 0.34} ink={inkOn(hex)} sag={1.4} />
      {trait('rim') === 'yes' && <rect x={x - 2.4} y={y - 2.4} width={w + 4.8} height={h + 4.8} rx="13" fill="#b7bac1" stroke="#000" strokeOpacity=".45" />}
      <rect x={x} y={y} width={w} height={h} rx="11" fill={frame} {...LINE} />
      <rect x={x + edge} y={y + edge} width={w - 2 * edge} height={h - 2 * edge} rx="2" fill="url(#k-sky)" />
      <path d={`M${x + edge} ${bottom - edge}V${bottom - edge - 26}q${w * 0.3} -26 ${w * 0.5} -6t${w - 2 * edge - w * 0.5} -8V${bottom - edge}z`} fill="url(#k-wave)" />
      {trait('clock') !== 'no' && <text x={x + edge + 10} y={y + edge + 27} fontSize="21" fontWeight="600" fill="#fff">9:41</text>}
      <rect x={x + edge} y={y + edge} width={w - 2 * edge} height={h - 2 * edge} rx="2" fill="url(#k-shine)" />
      {trait('eye') === 'yes' ? <Lens x={100} y={y + 6.2} r={4.6} /> : <circle cx="100" cy={y + 6.4} r="2" fill="#b0b4bc" />}
      {mics === '2' && [-24, 24].map((dx) => <circle key={dx} cx={100 + dx} cy={y + 6.4} r="1.3" fill={inkOn(frame)} />)}
      {mics === '3' && [-24, 14, 24].map((dx) => <circle key={dx} cx={100 + dx} cy={y + 6.4} r="1.3" fill={inkOn(frame)} />)}
    </g>
  )
}

/* ---------- WLAN ---------- */

/** Rundes Schildchen statt eines Logos */
const Seal = ({ x, y, r = 4, flat = 1, ink = '#8a8e98' }: { x: number; y: number; r?: number; flat?: number; ink?: string }) => <ellipse cx={x} cy={y} rx={r} ry={r * flat} fill="none" stroke={ink} strokeWidth={r * 0.42} />

function Router({ trait, hex = WHITE }: Props) {
  const shell = trait('shell') ?? (trait('form') === 'dome' ? 'dome' : trait('lan') === 'back' ? 'egg' : trait('lan') ? 'dome' : 'can')
  const lan = trait('lan')
  const list = [lan && lan !== 'none' && 'lan', lan === 'bottom' && 'lan', trait('power')]
  if (shell === 'can')
    return (
      <g>
        <Floor y={122} rx={62} />
        <Lit round><path d="M42 54v56a58 15 0 0 0 116 0V54z" fill={hex} {...LINE} /></Lit>
        <path d="M42 83a58 15 0 0 0 116 0v5a58 15 0 0 1-116 0z" fill="#7d828c" />
        <path d="M42 85a58 15 0 0 0 116 0" fill="none" stroke="#5cc8d8" strokeWidth="1.8" />
        <Lit><ellipse cx="100" cy="54" rx="58" ry="15" fill={hex} {...LINE} /></Lit>
        <Seal x={100} y={54} r={7} flat={0.4} />
        <Ports list={list} />
      </g>
    )
  if (shell === 'egg')
    return (
      <g>
        <Floor y={132} rx={46} />
        <Lit round><path d="M100 10c34 0 56 26 56 66 0 34-20 55-56 55s-56-21-56-55c0-40 22-66 56-66z" fill={hex} {...LINE} /></Lit>
        <path d="M60 70c0-26 12-44 28-49-10 14-16 30-16 52 0 14 3 26 8 35-13-7-20-20-20-38z" fill="#fff" fillOpacity=".75" />
        <path d="M137 46c5 9 7 20 7 30" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="4" strokeLinecap="round" />
        <circle cx="100" cy="113" r="2" fill="#8a8e98" />
      </g>
    )
  const point = lan === 'none' || trait('form') === 'dome'
  const [w, top] = point ? [51, 34] : [55, 28]
  return (
    <g>
      <Floor y={127} rx={w - 6} />
      <Lit round><path d={`M${100 - w} 84c0-34 18-${84 - top} ${w}-${84 - top}s${w} ${84 - top - 34} ${w} ${84 - top}c0 24-10 36-20 40-14 4-${2 * w - 54} 4-${2 * w - 40} 0-10-4-20-16-20-40z`} fill={hex} {...LINE} /></Lit>
      {point ? (
        <>
          {range(2).flatMap((row) => range(15).map((i) => { const a = Math.sin(((i - 7) / 7.6) * 1.45); return <circle key={`${row}-${i}`} cx={100 + a * (w - 9 - row * 3)} cy={106 + row * 7 + 5 * Math.sqrt(1 - a * a)} r={1.7 - Math.abs(a) * 0.6} fill="#3a3d44" /> }))}
          <path d={`M${100 - w + 17} 122.500q${w - 17} 7 ${2 * w - 34} 0`} fill="none" stroke="#5cc8d8" strokeWidth="2.6" strokeLinecap="round" />
        </>
      ) : (
        <>{lan && <Seal x={100} y={top + 9} r={7} flat={0.45} />}<circle cx="100" cy="112" r="1.8" fill="#8a8e98" /></>
      )}
      <Ports list={list} />
    </g>
  )
}

/* ---------- Thermostate ---------- */

const Number21 = ({ y = 86, size = 30, ink = '#fff' }: { y?: number; size?: number; ink?: string }) => <text x="100" y={y} textAnchor="middle" fontSize={size} fontWeight="500" fill={ink}>21</text>
const Ticks = ({ r, ink = '#fff', from = -130, to = 130 }: { r: number; ink?: string; from?: number; to?: number }) => <>{range(27).map((i) => { const a = ((from + ((to - from) * i) / 26 - 90) * Math.PI) / 180; return <path key={i} d={`M${100 + Math.cos(a) * r} ${76 + Math.sin(a) * r}L${100 + Math.cos(a) * (r - 6)} ${76 + Math.sin(a) * (r - 6)}`} stroke={ink} strokeOpacity={i === 13 ? 1 : 0.55} strokeWidth={i === 13 ? 2.4 : 1.2} /> })}</>

const BUBBLE: Record<string, string> = { yellow: '#f0cf2e', blue: '#4aa8e8', green: '#5fc46a' }
/** Sockel hinter dem Display mit der kleinen Wasserwaage */
function Socket({ level, cx = 100, cy = 76, r = 58 }: { level?: string; cx?: number; cy?: number; r?: number }) {
  const [color, side] = (level ?? 'blue-top').split('-')
  const at = side === 'top' ? cy - r * 0.6 : cy + r * 0.6
  return (
    <g>
      <Lit><circle cx={cx} cy={cy} r={r} fill="#e9eae9" {...LINE} /></Lit>
      <circle cx={cx} cy={cy} r={r * 0.17} fill="#55585f" />
      {[-1, 1].map((s) => range(4).map((i) => <rect key={`${s}${i}`} x={cx + s * r * 0.56 - r * 0.16} y={cy - r * 0.37 + i * r * 0.2} width={r * 0.32} height={r * 0.13} rx="1.5" fill="#b9bdc6" stroke="#000" strokeOpacity=".25" strokeWidth=".8" />))}
      <rect x={cx - r * 0.33} y={at - r * 0.13} width={r * 0.66} height={r * 0.26} rx={r * 0.13} fill={BUBBLE[color]} stroke="#000" strokeOpacity=".5" strokeWidth="1.2" />
      <ellipse cx={cx} cy={at} rx={r * 0.12} ry={r * 0.08} fill="#fff" fillOpacity=".9" />
      <path d={`M${cx - r * 0.17} ${at - r * 0.13}v${r * 0.26}M${cx + r * 0.17} ${at - r * 0.13}v${r * 0.26}`} stroke="#000" strokeOpacity=".55" strokeWidth="1.2" />
    </g>
  )
}

function Dial({ trait, hex = '#c3c6ca' }: Props) {
  const ring = trait('ring') ?? 'metal'
  const level = trait('level')
  // Der Bildschirm der ersten beiden ist deutlich kleiner
  const small = level === 'yellow-top' || level === 'yellow-bottom'
  const drop = <ellipse cx="102" cy="82" rx="62" ry="60" fill="#000" fillOpacity=".12" />
  if (ring === 'touch')
    return (
      <g>
        {drop}
        <Lit><circle cx="100" cy="76" r="62" fill={hex} {...LINE} /></Lit>
        <circle cx="100" cy="76" r="57" fill="#8d949f" />
        <circle cx="100" cy="76" r="57" fill="url(#k-ring)" />
        <path d="M58 104 118 24M72 116 142 40" stroke="#fff" strokeOpacity=".35" strokeWidth="9" strokeLinecap="round" />
        <Number21 size={34} y={88} />
        <path d="M148.5 52a54 54 0 0 1 0 48" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    )
  if (ring === 'dome')
    return (
      <g>
        {drop}
        <Lit><circle cx="100" cy="76" r="64" fill={hex} {...LINE} /></Lit>
        <circle cx="100" cy="76" r="60" fill="#0b0c0f" />
        <Ticks r={50} />
        <Number21 size={38} y={89} />
        <path d="M44 66c4-23 20-41 42-46" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round" />
      </g>
    )
  if (ring === 'plastic')
    return (
      <g>
        {drop}
        <Lit><circle cx="100" cy="76" r="62" fill={hex} {...LINE} /></Lit>
        <circle cx="100" cy="76" r="50" fill="#dfe3e6" stroke="#000" strokeOpacity=".18" />
        <circle cx="100" cy="76" r="50" fill="url(#k-body)" />
        <Ticks r={34} ink="#6b707a" />
        <Number21 size={24} y={85} ink="#4a4e57" />
      </g>
    )
  return (
    <g>
      {drop}
      <circle cx="100" cy="76" r="62" fill={hex} stroke="#000" strokeOpacity=".4" strokeWidth="1.5" />
      <circle cx="100" cy="76" r="62" fill="url(#k-ring)" />
      <circle cx="100" cy="76" r="50" fill="#101114" stroke="#000" strokeOpacity=".5" />
      <circle cx="100" cy="76" r={small ? 31 : 40} fill="#1f5fb0" />
      <Ticks r={small ? 28 : 37} />
      <Number21 size={small ? 22 : 28} y={small ? 84 : 86} />
      {trait('seam') === 'yes' && <path d="M56 32 64.5 40.5" stroke="#2a2b2e" strokeWidth="2.4" />}
    </g>
  )
}

/* ---------- Rauchmelder ---------- */

function Smoke({ trait, hex = WHITE }: Props) {
  const soft = trait('edge') === 'round'
  const ink = inkOn(hex)
  return (
    <g>
      <rect x="16" y="22" width="112" height="112" rx={soft ? 26 : 16} fill="#000" fillOpacity=".12" />
      <Lit><rect x="14" y="18" width="112" height="112" rx={soft ? 26 : 16} fill={hex} {...LINE} /></Lit>
      {/* Löcher wie eine Blüte um die Taste */}
      {range(7).flatMap((row) => range(16 + row * 3).map((i) => { const a = (i / (16 + row * 3)) * Math.PI * 2 + row * 0.13; const r = 23 + row * 4.3; return <circle key={`${row}-${i}`} cx={70 + Math.cos(a) * r} cy={74 + Math.sin(a) * r} r={1.25} fill={ink} fillOpacity=".5" /> }))}
      <circle cx="70" cy="74" r="17" fill={hex} stroke="#5aa9ee" strokeWidth="3" />
      {/* Von der Seite */}
      <Lit round><path d={soft ? 'M150 18h6c16 0 26 26 26 56s-10 56-26 56h-6z' : 'M150 18h30v112h-30z'} fill={hex} {...LINE} /></Lit>
      <path d="M144 28h6v92h-6z" fill={BODY} stroke="#000" strokeOpacity=".35" />
    </g>
  )
}
/** Rückseite mit Halterung und Klappe */
const SmokeBack = ({ plate, hatch }: { plate?: string; hatch?: string }) => (
  <g>
    <Lit><rect x="12" y="8" width="116" height="116" rx="20" fill={WHITE} {...LINE} /></Lit>
    {plate === 'square' && <rect x="30" y="26" width="80" height="80" rx="7" fill="#a9adb6" {...LINE} />}
    {plate === 'round' && <circle cx="70" cy="66" r="44" fill="#a9adb6" {...LINE} />}
    {plate && <><circle cx="70" cy="66" r="12" fill={WHITE} {...LINE} />{[-1, 1].map((s) => <path key={s} d={`M${70 + s * 25 - 5} 66h10`} stroke="#3a3d44" strokeWidth="3.5" strokeLinecap="round" />)}</>}
    {!plate && <circle cx="70" cy="66" r="44" fill="none" stroke="#000" strokeOpacity=".2" strokeWidth="2" />}
    {hatch === 'yes' && <><rect x="40" y="46" width="60" height="40" rx="6" fill="#c9cdd5" stroke="#3a3d44" strokeWidth="2.5" /><path d="M62 53h16" stroke="#3a3d44" strokeWidth="3.5" strokeLinecap="round" /><path d="M52 70h12m-6-6v12M77 70h12" stroke={MARK} strokeWidth="3.5" strokeLinecap="round" /></>}
  </g>
)

/* ---------- Kameras ---------- */

const Cord = ({ d, width = 4 }: { d: string; width?: number }) => <g fill="none" strokeLinecap="round"><path d={d} stroke="#000" strokeOpacity=".35" strokeWidth={width + 2} /><path d={d} stroke={CABLE} strokeWidth={width} /></g>

function Camera({ trait, hex = WHITE }: Props) {
  const cord = trait('cord')
  const plug = trait('plug')
  const mount = trait('mount') ?? (trait('length') || cord === 'none' ? 'wall' : 'foot')
  const list = [cord, cord === 'fixed' && plug === 'usba' ? 'usbaPlug' : cord === 'fixed' && plug === 'usbc' ? 'usbcPlug' : undefined]
  const wood = hex === '#e3cdbf'
  if (mount === 'flood')
    return (
      <g>
        <Lit><rect x="66" y="16" width="68" height="34" rx="14" fill={hex} {...LINE} /></Lit>
        <path d="M70 34 46 48M130 34l24 14M100 48v24" stroke="#000" strokeOpacity=".35" strokeWidth="11" /><path d="M70 34 46 48M130 34l24 14M100 48v24" stroke={hex} strokeWidth="9" />
        {[8, 134].map((x) => <g key={x}><ellipse cx={x + 29} cy="78" rx="42" ry="32" fill="#ffd86a" fillOpacity=".22" /><Lit><rect x={x} y="46" width="58" height="48" rx="15" fill={hex} {...LINE} /></Lit><rect x={x + 6} y="52" width="46" height="36" rx="10" fill="#fff6d2" stroke="#e3b94e" strokeWidth="1.5" /></g>)}
        <Lit><circle cx="100" cy="98" r="31" fill={hex} {...LINE} /></Lit>
        <circle cx="100" cy="98" r="22" fill="#101114" /><Lens x={100} y={95} r={9} />
      </g>
    )
  if (mount === 'wall') {
    const scale = { s: 0.94, m: 1, l: 1.28 }[trait('length') ?? 's'] ?? 1
    const long = trait('length') === 'l' ? 74 : trait('length') === 'm' ? 54 : 48
    const [x, y, r] = [70, 70, 34 * (scale > 1.1 ? 1.12 : scale)]
    return (
      <g>
        <rect x="172" y="8" width="12" height="122" fill="#aeb2bb" stroke="#000" strokeOpacity=".25" />
        <Lit><rect x="158" y={y - 22} width="14" height="44" rx="6" fill={hex} {...LINE} /></Lit>
        <path d={`M${x + long - 6} ${y}h${162 - x - long + 4}`} stroke="#000" strokeOpacity=".3" strokeWidth="17" /><path d={`M${x + long - 6} ${y}h${162 - x - long + 4}`} stroke={hex} strokeWidth="15" />
        {cord && cord !== 'none' && <Cord d={cord === 'fixed' ? `M${x + long - 8} ${y + r * 0.7}q14 26 34 40t52 10` : `M${x + long - 8} ${y + r * 0.7}q14 26 34 40t52 10`} width={5} />}
        <Lit><path d={`M${x} ${y - r}h${long * 0.35}q${long * 0.65} 0 ${long * 0.65} ${r}t${-long * 0.65} ${r}H${x}z`} fill={hex} {...LINE} /></Lit>
        <Lit><ellipse cx={x} cy={y} rx={r * 0.62} ry={r} fill={hex} {...LINE} /></Lit>
        <ellipse cx={x - 1} cy={y} rx={r * 0.48} ry={r * 0.78} fill="#101114" />
        <g transform={`translate(${x - 2} ${y - 3}) scale(.62 1)`}><Lens x={0} y={0} r={11} /></g>
        <CameraPorts list={list} x={64} />
      </g>
    )
  }
  if (cord === 'micro')
    return (
      <g>
        <Floor y={129} rx={36} />
        <Cord d="M112 116c26 4 30 12 58 12" />
        <Lit><ellipse cx="100" cy="122" rx="33" ry="8" fill={hex} stroke="#8a8e98" strokeOpacity=".7" strokeWidth="1.2" /></Lit>
        <path d="M100 92v28" stroke="#8a8e98" strokeWidth="9" /><path d="M100 92v28" stroke={hex} strokeWidth="6" />
        <Lit><circle cx="100" cy="57" r="38" fill={hex} stroke="#8a8e98" strokeOpacity=".8" strokeWidth="1.5" /></Lit>
        <circle cx="100" cy="57" r="29" fill="#08090b" stroke="#55585f" /><Lens x={100} y={55} r={12} />
        <CameraPorts list={list} />
      </g>
    )
  if (cord === 'usbc')
    return (
      <g>
        <Floor y={129} rx={34} />
        <Cord d="M112 120c26 2 30 8 58 8" />
        <Lit round><path d="M92 84h16l3 30c11 1 20 4 20 9 0 8-62 8-62 0 0-5 9-8 20-9z" fill={hex} {...LINE} /></Lit>
        <Lit round><rect x="64" y="18" width="72" height="76" rx="34" fill={hex} {...LINE} /></Lit>
        <circle cx="100" cy="54" r="28" fill="#101114" stroke="#4f9cf0" strokeWidth="3" /><Lens x={100} y={52} r={13} />
        <CameraPorts list={list} />
      </g>
    )
  return (
    <g>
      <Floor y={129} rx={36} />
      <Cord d="M122 116c22 2 24 12 52 12" />
      <Lit round><path d="M80 78h40l12 44q0 6-32 6t-32-6z" fill={wood ? '#c79a6a' : hex} {...LINE} /></Lit>
      {wood && <path d="M84 90q14 4 34-2M80 104q20 6 42-1M76 118q20 5 50 0" fill="none" stroke="#8a6238" strokeOpacity=".7" strokeWidth="1.5" />}
      <Lit round><rect x="66" y="14" width="68" height="76" rx="32" fill={hex} {...LINE} /></Lit>
      <circle cx="100" cy="50" r="19" fill="#101114" /><Lens x={100} y={49} r={10} />
      <circle cx="100" cy="78" r="1.8" fill="#5fc46a" />
      <CameraPorts list={list} />
    </g>
  )
}
/** Stecker am Ende des Kabels */
const Plug = ({ kind }: { kind: string }) => (
  <g>
    <rect x="-11" y="-5" width="11" height="10" rx="2.5" fill="#f3f3f1" stroke="#3a3d44" strokeWidth="1.2" />
    {kind === 'usba' ? <><rect x="0" y="-4" width="11" height="8" fill="#d5d7dc" stroke="#3a3d44" strokeWidth="1.2" /><path d="M4-1.500v1M7.5-1.500v1" stroke="#3a3d44" strokeWidth="1.6" /></> : <rect x="0" y="-2.2" width="7.5" height="4.4" rx="2.2" fill="#d5d7dc" stroke="#3a3d44" strokeWidth="1.2" />}
  </g>
)
function CameraPorts({ list, x = 100 }: { list: (string | undefined | false)[]; x?: number }) {
  const [socket, end] = list
  if (socket === 'fixed') return end ? <g><Lit><rect x={x - 20} y="138" width="40" height="18" rx="6" fill="#b9bdc6" {...LINE} /></Lit><g transform={`translate(${x} 147)`}><Plug kind={end === 'usbaPlug' ? 'usba' : 'usbc'} /></g></g> : null
  return <Ports list={[socket]} x={x} />
}

/* ---------- Türklingeln ---------- */

function Bell({ trait, hex = WHITE }: Props) {
  const black = trait('face') === 'black'
  const [w, h] = { s: [40, 106], m: [42, 122], l: [46, 146] }[trait('tall') ?? 'm'] ?? [42, 122]
  const [x, y] = [100 - w / 2, 80 - h / 2]
  const body = black ? WHITE : hex
  return (
    <g>
      <rect x={x + 3} y={y + 4} width={w} height={h} rx={w / 2} fill="#000" fillOpacity=".14" />
      <Lit round><rect x={x} y={y} width={w} height={h} rx={w / 2} fill={body} stroke="#000" strokeOpacity=".4" strokeWidth="1.5" /></Lit>
      {isDark(body) && <rect x={x - 1} y={y - 1} width={w + 2} height={h + 2} rx={w / 2 + 1} fill="none" stroke="#a3a7b1" strokeOpacity=".7" />}
      {black ? <rect x={x + 3.5} y={y + 3.5} width={w - 7} height={h - 7} rx={w / 2 - 3.5} fill="#15161a" /> : <rect x={x + 4} y={y + 4} width={w - 8} height={h * 0.43} rx={w / 2 - 4} fill="#15161a" stroke="#fff" strokeOpacity=".25" />}
      <Lens x={100} y={y + w / 2 + 1} r={9.5} />
      <circle cx="100" cy={y + h - w / 2} r={w / 2 - 8} fill={black ? '#26282e' : body} stroke={black ? '#9ad4ea' : isDark(body) || body === '#8b9088' ? '#eef0f2' : '#7d828c'} strokeWidth="2.2" />
    </g>
  )
}

function Body(p: Props) {
  const { trait } = p
  const kind = trait('kind')
  const form = trait('form')
  if (kind === 'router' || form === 'dome' || trait('shell') || trait('lan')) return <Router {...p} hex={p.hex ?? WHITE} />
  if (kind === 'display' || trait('inch') || trait('eye') || trait('rim') || trait('mics')) return <Hub {...p} />
  if (kind === 'thermostat' || trait('ring') || trait('level') || trait('seam')) return <Dial {...p} />
  if (kind === 'smoke' || trait('edge') || trait('plate') || trait('hatch')) return <Smoke {...p} />
  if (kind === 'camera' || trait('mount') || trait('cord') || trait('length') || trait('plug')) return <Camera {...p} />
  if (kind === 'bell' || trait('face') || trait('tall')) return <Bell {...p} />
  if (form === 'vase') return <Vase {...p} />
  if (form === 'puck' || trait('wall') || trait('power') === 'micro') return <Puck {...p} />
  if (form === 'wide' || trait('power') === 'mains') return <Wide {...p} />
  if (form === 'ball' || trait('power') === 'fixed') return <Ball {...p} />
  return <Pillow {...p} unknown={form === undefined} />
}

export const Nest = ({ trait, hex }: Props) => <svg viewBox="0 0 200 160" aria-hidden="true"><Body trait={trait} hex={hex} /></svg>

/** Maßlinie mit Endstrichen */
const Ruler = ({ from, to, y }: { from: number; to: number; y: number }) => <path d={`M${from} ${y - 5}v10M${to} ${y - 5}v10M${from} ${y}H${to}`} fill="none" stroke={MARK} strokeWidth="3.4" strokeLinecap="round" />
const RulerDown = ({ from, to, x }: { from: number; to: number; x: number }) => <path d={`M${x - 5} ${from}h10M${x - 5} ${to}h10M${x} ${from}V${to}`} fill="none" stroke={MARK} strokeWidth="3.4" strokeLinecap="round" />

/** Typische Merkmale, damit die Antwortbilder nicht nackt aussehen */
const KINDS: Record<string, Record<string, string>> = {
  speaker: { form: 'pillow' },
  display: { inch: '7' },
  router: { shell: 'can' },
  thermostat: { ring: 'metal' },
  smoke: { edge: 'round' },
  camera: { mount: 'foot' },
  bell: { face: 'half', tall: 'm' },
}

/** Kleine Zeichnungen zu Antwortmöglichkeiten, falls es welche gibt. */
export function NestOptionArt({ question, value }: { question: string; value: string }) {
  const draw = (rest: Record<string, string>, box = '0 0 200 160', hex?: string) => <svg viewBox={box} aria-hidden="true"><Body trait={one(question, value, rest)} hex={hex} /></svg>
  const port = (kinds: string[]) => (
    <svg viewBox="0 0 120 60" aria-hidden="true">
      <Lit><rect x="2" y="4" width="116" height="52" rx="14" fill={PLAIN} {...LINE} /></Lit>
      {kinds.map((k, i) => <g key={i} transform={`translate(${60 + (i - (kinds.length - 1) / 2) * 50} 30) scale(2.5)`}>{PORTS[k]()}</g>)}
      {!kinds.length && <path d="M46 16l28 28M74 16l-28 28" stroke="#6b6e78" strokeWidth="4" strokeLinecap="round" />}
    </svg>
  )
  switch (question) {
    case 'kind':
      return draw(KINDS[value] ?? {}, undefined, value === 'speaker' ? PLAIN : value === 'display' ? '#9aa3b0' : value === 'thermostat' ? '#c3c6ca' : WHITE)
    case 'form':
      return draw({}, undefined, value === 'vase' ? '#8f959b' : value === 'dome' ? WHITE : PLAIN)
    case 'power':
      return port([value])
    case 'wall':
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <Lit><circle cx="60" cy="60" r="54" fill={PLAIN} {...LINE} /></Lit>
          <circle cx="60" cy="60" r="38" fill="#a9adb6" {...LINE} />
          {value === 'yes' && <g transform="translate(60 60) scale(2.6)">{PORTS.wall()}</g>}
          {value === 'no' && <circle cx="60" cy="60" r="7" fill="none" stroke="#000" strokeOpacity=".25" strokeWidth="2" />}
        </svg>
      )
    case 'inch':
      return (
        <svg viewBox="0 0 200 172" aria-hidden="true">
          <Hub trait={one(question, value, { kind: 'display' })} hex="#9aa3b0" />
          <Ruler from={value === '10' ? 12 : 27} to={value === '10' ? 188 : 173} y={161} />
        </svg>
      )
    case 'eye':
      return draw({ inch: '10', clock: 'no' }, '40 0 120 60', '#9aa3b0')
    case 'mics':
      return draw({ inch: '7', clock: 'no' }, '50 18 100 46', '#9aa3b0')
    case 'rim':
      return (
        <svg viewBox="0 0 120 70" aria-hidden="true">
          {/* Schnitt durch den Rand */}
          <rect x="4" y="34" width="112" height="30" rx="6" fill={PLAIN} {...LINE} />
          <rect x={value === 'yes' ? 22 : 4} y="26" width={value === 'yes' ? 94 : 112} height="12" rx="3" fill="#2f6fd0" {...LINE} />
          {value === 'yes' && <Lit><path d="M4 60V20q0-7 8-7t8 7v40z" fill={PLAIN} {...LINE} /></Lit>}
          {value === 'yes' && <path d="M12 8V1m-5 4 5-5 5 5" fill="none" stroke={MARK} strokeWidth="2.5" strokeLinecap="round" transform="translate(0 1)" />}
        </svg>
      )
    case 'shell':
      return draw({}, '30 0 140 140', WHITE)
    case 'lan':
      return value === 'none' ? port([]) : value === 'bottom' ? (
        <svg viewBox="0 0 120 100" aria-hidden="true">
          <Lit><ellipse cx="60" cy="50" rx="54" ry="44" fill={PLAIN} {...LINE} /></Lit>
          <ellipse cx="60" cy="50" rx="42" ry="33" fill="#a9adb6" {...LINE} />
          {[42, 78].map((x) => <g key={x} transform={`translate(${x} 50) scale(2)`}>{PORTS.lan()}</g>)}
        </svg>
      ) : (
        <svg viewBox="0 0 120 130" aria-hidden="true">
          <Lit round><path d="M60 4c32 0 50 24 50 62 0 36-18 58-50 58S10 102 10 66C10 28 28 4 60 4z" fill={PLAIN} {...LINE} /></Lit>
          {[42, 78].map((x) => <g key={x} transform={`translate(${x} 96) scale(2)`}>{PORTS.lan()}</g>)}
          <Seal x={60} y={66} r={8} ink="#6b6e78" />
        </svg>
      )
    case 'ring':
      return draw({}, '30 8 140 136', value === 'plastic' ? WHITE : value === 'touch' ? '#e3cdbf' : value === 'dome' ? '#d8bd8c' : '#c3c6ca')
    case 'seam':
      return draw({ ring: 'metal' }, '36 12 44 40', '#c3c6ca')
    case 'level':
      return <svg viewBox="40 16 120 120" aria-hidden="true"><Socket level={value} /></svg>
    case 'edge':
      return (
        <svg viewBox="0 0 160 76" aria-hidden="true">
          <rect x="26" y="4" width="108" height="8" fill={BODY} {...LINE} />
          <Lit><path d={value === 'round' ? 'M14 12h132v8c0 26-30 44-66 44S14 46 14 20z' : 'M14 12h132v46H14z'} fill={PLAIN} {...LINE} /></Lit>
        </svg>
      )
    case 'plate':
      return <svg viewBox="4 0 132 132" aria-hidden="true"><SmokeBack plate={value} /></svg>
    case 'hatch':
      return <svg viewBox="4 0 132 132" aria-hidden="true"><SmokeBack hatch={value} /></svg>
    case 'mount':
      return draw(value === 'wall' ? { length: 's' } : {}, undefined, WHITE)
    case 'cord':
      return port([value])
    case 'plug':
      return <svg viewBox="0 0 120 60" aria-hidden="true"><path d="M0 30h30" stroke={CABLE} strokeWidth="7" /><g transform="translate(62 30) scale(3.4)"><Plug kind={value} /></g></svg>
    case 'length': {
      const long = { s: 48, m: 54, l: 74 }[value] ?? 48
      return <svg viewBox="20 18 160 130" aria-hidden="true"><Camera trait={one(question, value, { mount: 'wall' })} hex={WHITE} /><Ruler from={48} to={70 + long} y={136} /></svg>
    }
    case 'face':
      return draw({ tall: 'm' }, '50 10 100 140', value === 'half' ? '#a9c0b0' : undefined)
    case 'tall': {
      const h = { s: 106, m: 122, l: 146 }[value] ?? 122
      return <svg viewBox="40 0 120 160" aria-hidden="true"><Bell trait={one(question, value, { face: value === 's' ? 'black' : 'half' })} hex={WHITE} /><RulerDown from={80 - h / 2} to={80 + h / 2} x={142} /></svg>
    }
    default:
      return null
  }
}
