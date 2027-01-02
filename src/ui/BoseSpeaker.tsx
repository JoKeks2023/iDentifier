import type { ReactNode } from 'react'
import { Lit } from './kit'

type Trait = (id: string) => string | undefined
type Props = { trait: Trait; hex?: string }

const LINE = { stroke: '#000', strokeOpacity: 0.3, strokeWidth: 1.5 }
const DARK = '#17181b'
const RUBBER = '#2c2e33'
const PLAIN = '#c3c9d3'
const METAL = '#a9adb6'
const MARK = '#e0342f'
/** Frei liegende dunkle Teile bekommen einen hellen Rand: sichtbar auf Hell, Dunkel und Grau */
const EDGE = '#a3a7b1'
const Cord = ({ d, width, color = RUBBER }: { d: string; width: number; color?: string }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={EDGE} strokeWidth={width + 2} />
    <path d={d} stroke={color} strokeWidth={width} />
  </g>
)
const range = (n: number) => Array.from({ length: Math.max(0, Math.floor(n)) }, (_, i) => i)
const isDark = (hex: string) => parseInt(hex.slice(1, 3), 16) * 0.3 + parseInt(hex.slice(3, 5), 16) * 0.6 + parseInt(hex.slice(5, 7), 16) * 0.1 < 120
const inkOn = (hex: string) => (isDark(hex) ? '#fff' : '#1b1c1f')
const one = (question: string, value: string, rest: Record<string, string> = {}): Trait => (id) => (id === question ? value : rest[id])

/** Zeichen auf den Tasten, Mitte bei 0, etwa 8 breit */
const SIGNS: Record<string, (ink: string) => ReactNode> = {
  power: (ink) => <path d="M-2.2-2.4a3.3 3.3 0 1 0 4.4 0M0-3.9v3.6" fill="none" stroke={ink} strokeWidth="1.3" strokeLinecap="round" />,
  link: (ink) => <path d="M-2.2-2L2.2 2 0 3.9v-7.8L2.2-2-2.2 2" fill="none" stroke={ink} strokeWidth="1.2" strokeLinejoin="round" />,
  minus: (ink) => <path d="M-3.2 0h6.4" stroke={ink} strokeWidth="1.7" strokeLinecap="round" />,
  plus: (ink) => <path d="M-3.2 0h6.4M0-3.2v6.4" stroke={ink} strokeWidth="1.7" strokeLinecap="round" />,
  dots: (ink) => <g fill={ink}><circle cx="-3.4" r="1.15" /><circle r="1.15" /><circle cx="3.4" r="1.15" /></g>,
  play: (ink) => <><path d="M-4-3.2L.6 0-4 3.2z" fill={ink} /><path d="M2-2.8v5.6M4.4-2.8v5.6" stroke={ink} strokeWidth="1.4" /></>,
  aux: (ink) => <g fill={ink}><rect x="-1.4" y="-.6" width="2.8" height="4.4" rx=".9" /><rect x="-.7" y="-4" width="1.4" height="3.6" /></g>,
  mic: (ink) => <><rect x="-1.5" y="-4.2" width="3" height="5" rx="1.5" fill={ink} /><path d="M-3-.9q0 3 3 3t3-3M0 2.1v1.9M-3.8-4l7.6 7.4" fill="none" stroke={ink} strokeWidth="1" strokeLinecap="round" /></>,
  ...Object.fromEntries([1, 2, 3].map((n) => [`no${n}`, (ink: string) => <text y="3" textAnchor="middle" fontSize="8.6" fontWeight="600" fill={ink}>{n}</text>])),
  /** Taste zum freien Belegen */
  own: (ink) => <circle r="2.6" fill="none" stroke={ink} strokeWidth="1.4" />,
}
const Keys = ({ x, y, list, step = 13, ink, scale = 1 }: { x: number; y: number; list: string[]; step?: number; ink: string; scale?: number }) => (
  <g opacity=".9">{list.map((k, i) => <g key={i} transform={`translate(${x + (i - (list.length - 1) / 2) * step} ${y}) scale(${scale})`}>{SIGNS[k](ink)}</g>)}</g>
)
/** Die mittlere Taste ist nicht immer bekannt */
const top = (trait: Trait, mark = trait('mark')) => ['power', 'link', 'minus', ...(mark === 'dots' ? ['dots'] : mark === 'play' ? ['play'] : []), 'plus']

/** Gitter aus kleinen Löchern, das den runden Ecken folgt */
function Holes({ x, y, w, h, r = 6, ink, step = 4.6, soft = false }: { x: number; y: number; w: number; h: number; r?: number; ink: string; step?: number; soft?: boolean }) {
  const rows = Math.floor(h / (step * 0.87))
  return (
    <g stroke={ink} strokeOpacity={soft ? 0.18 : 0.42}>
      {range(rows).map((i) => {
        const at = (i + 0.5) * (h / rows)
        const edge = Math.min(at, h - at)
        const inset = edge < r ? r - Math.sqrt(r * r - (r - edge) ** 2) : 0
        return <path key={i} d={`M${(x + inset + 1.5 + (i % 2 ? step / 2 : 0)).toFixed(1)} ${(y + at).toFixed(1)}H${(x + w - inset - 1).toFixed(1)}`} strokeWidth={soft ? 2 : 1.9} strokeDasharray={soft ? '2.6 2.2' : `0 ${step}`} strokeLinecap={soft ? 'butt' : 'round'} />
      })}
    </g>
  )
}

/** Buchsen, vergrößert in einer Reihe unter dem Gerät */
const PORTS: Record<string, () => ReactNode> = {
  usbc: () => <><rect x="-8" y="-3.4" width="16" height="6.8" rx="3.4" fill={DARK} /><path d="M-4.4 0h8.8" stroke="#8a8e98" strokeWidth="1.5" /></>,
  micro: () => <path d="M-7-3.4h14v3.6l-2.6 3.2h-8.8L-7 .2z" fill={DARK} stroke={DARK} strokeLinejoin="round" />,
  round: () => <><circle r="5" fill={DARK} /><circle r="1.6" fill="#d5d7dc" /></>,
  jack: () => <><circle r="5" fill="#d5d7dc" stroke="#000" strokeOpacity=".4" strokeWidth=".8" /><circle r="2.8" fill={DARK} /></>,
  hdmi: () => <><path d="M-9-4H9V1L6.4 4H-6.4L-9 1z" fill={DARK} stroke={DARK} strokeLinejoin="round" /><path d="M-5.6-.6H5.6" stroke="#8a8e98" strokeWidth="1.8" /></>,
}
function Ports({ trait }: { trait: Trait }) {
  const list = [trait('charge'), trait('hdmi') === 'yes' && 'hdmi', trait('aux') === 'yes' && 'jack'].filter((p): p is string => !!p)
  if (!list.length) return null
  const from = 100 - (list.length - 1) * 12.5
  return (
    <g>
      <Lit><rect x={from - 15} y={138.5} width={list.length * 25 + 5} height="17" rx="6" fill={METAL} {...LINE} /></Lit>
      {list.map((p, i) => <g key={p} transform={`translate(${from + i * 25} 147)`}>{PORTS[p]()}</g>)}
    </g>
  )
}
const Floor = ({ y = 129, rx }: { y?: number; rx: number }) => <><ellipse cx="100" cy={y} rx={rx} ry="5" fill="#000" fillOpacity=".1" /><ellipse cx="100" cy={y} rx={rx * 0.86} ry="3.2" fill="#000" fillOpacity=".16" /></>
const Unknown = ({ x = 100, y, ink }: { x?: number; y: number; ink: string }) => <text x={x} y={y} textAnchor="middle" fontSize="34" fontWeight="600" fill={ink} fillOpacity=".75">?</text>

/** Runde Dose mit Löchern rundherum, nach unten etwas breiter */
function Can({ trait, hex = PLAIN }: Props) {
  const tall = trait('height') !== 's'
  const [a, b, h] = tall ? [31, 37, 92] : [26, 31, 72]
  const y = 122 - h
  const ink = inkOn(hex)
  const wide = (t: number) => a + (b - a) * t ** 1.6
  return (
    <g>
      <Floor rx={b + 8} />
      {trait('strap') === 'bow' && <Cord d={`M${102 - a} ${y + 3}C${94 - a} ${y - 34} ${106 + a} ${y - 34} ${98 + a} ${y + 3}`} width={6} />}
      <Lit round><path d={`M${100 - a} ${y}C${100 - a} ${y + h * 0.55} ${100 - b} ${y + h * 0.7} ${100 - b} ${y + h}a${b} ${b * 0.2} 0 0 0 ${2 * b} 0C${100 + b} ${y + h * 0.7} ${100 + a} ${y + h * 0.55} ${100 + a} ${y}a${a} ${a * 0.2} 0 0 0 ${-2 * a} 0z`} fill={hex} {...LINE} /></Lit>
      {range(tall ? 15 : 11).map((i) => {
        const t = (i + 4) / (tall ? 20 : 16)
        const r = wide(t) - 2.5
        const at = y + h * t
        return <path key={i} d={`M${(100 - r).toFixed(1)} ${at.toFixed(1)}a${r.toFixed(1)} ${(r * 0.2).toFixed(1)} 0 0 0 ${(2 * r).toFixed(1)} 0`} fill="none" stroke={ink} strokeOpacity=".42" strokeWidth="1.9" strokeDasharray="0 4.4" strokeDashoffset={i % 2 ? 2.2 : 0} strokeLinecap="round" />
      })}
      <ellipse cx="100" cy={y} rx={a} ry={a * 0.2} fill={RUBBER} stroke={EDGE} strokeWidth="1" />
      <ellipse cx="100" cy={y} rx={a * 0.62} ry={a * 0.1} fill="#000" fillOpacity=".35" />
      <Keys x={100} y={y + h * 0.16 + 3} list={trait('mic') === 'yes' ? ['link', 'minus', 'play', 'plus', 'mic'] : top(trait)} step={tall ? 10.5 : 9.2} scale={0.82} ink={ink} />
      <Ports trait={trait} />
    </g>
  )
}

/** Flaches Quadrat mit Band auf der Rückseite */
function Puck({ trait, hex = PLAIN }: Props) {
  const ink = inkOn(hex)
  return (
    <g>
      <Floor rx={52} />
      <rect x="83" y="21" width="34" height="14" rx="4" fill={RUBBER} stroke={EDGE} />
      <Lit><rect x="55" y="28" width="90" height="98" rx="25" fill={hex} {...LINE} /></Lit>
      <rect x="61" y="46" width="78" height="74" rx="20" fill="#000" fillOpacity=".1" />
      <Holes x={63} y={48} w={74} h={70} r={18} ink={ink} />
      <Keys x={100} y={38.5} list={top(trait).slice(1)} step={13} ink={ink} scale={0.95} />
      <Ports trait={trait} />
    </g>
  )
}

/** Fast quadratisch, steht aufrecht */
function Square({ trait, hex = PLAIN }: Props) {
  const ink = inkOn(hex)
  const old = trait('mark') !== 'dots'
  return (
    <g>
      <Floor rx={56} />
      <Lit><path d="M63 24q37-6 74 0 11 2 11.6 13l3.4 74q.5 15-13 15H61q-13.5 0-13-15l3.4-74Q52 26 63 24z" fill={hex} {...LINE} /></Lit>
      <path d="M62 47h76q5 0 5.3 5l2.5 62q.2 6-6 6H60.2q-6.2 0-6-6l2.5-62q.3-5 5.3-5z" fill="#000" fillOpacity={isDark(hex) ? 0.25 : 0.1} />
      <Holes x={58} y={49} w={84} h={69} r={5} ink={ink} />
      <Keys x={100} y={35} list={old ? ['power', 'aux', 'link', 'minus', 'plus'] : ['power', 'aux', 'link', 'minus', 'dots', 'plus']} step={old ? 16 : 14} ink={ink} />
      <Ports trait={trait} />
    </g>
  )
}

/** Niedriger Riegel aus Metall, oben Gummi mit Tasten */
function Brick({ trait, hex = PLAIN }: Props) {
  const ink = inkOn(hex)
  const mark = trait('mark')
  return (
    <g>
      <Floor rx={82} />
      <Lit><path d="M30 72L42 54q3-4 8-4h100q5 0 8 4l12 18z" fill={hex} {...LINE} /></Lit>
      <path d="M43 69l8-12q1.5-2 4-2h90q2.5 0 4 2l8 12z" fill={RUBBER} />
      <Keys x={100} y={62.5} list={mark === 'dots' ? ['power', 'link', 'minus', 'dots', 'plus'] : ['power', 'aux', 'link', 'minus', 'plus']} step={18} ink="#e8eaee" scale={0.9} />
      <Lit><rect x="22" y="70" width="156" height="56" rx="13" fill={hex} {...LINE} /></Lit>
      <rect x="35" y="76" width="130" height="44" rx="5" fill="#000" fillOpacity={isDark(hex) ? 0.3 : 0.16} />
      <Holes x={36} y={77} w={128} h={42} r={4} ink={ink} />
      <Ports trait={trait} />
    </g>
  )
}

/** Breit und rundum weich: Gitter vorne, Rand aus Gummi */
function Pillow({ trait, hex = PLAIN }: Props) {
  const width = trait('width') ?? '20'
  const [w, h] = { '24': [146, 68], '26': [158, 74] }[width] ?? [132, 60]
  const strap = trait('strap')
  const x = 100 - w / 2 - (strap === 'loop' ? 6 : 0)
  const y = 126 - h
  const ink = inkOn(hex)
  const r = h * 0.38
  // Beim Plus ist die Schlaufe eine dicke Kordel
  const thick = width === '24'
  return (
    <g>
      <Floor rx={w * 0.54} />
      {strap === 'loop' && <Cord d={`M${x + w - 5} ${y + h * 0.3}c26 -12 30 42 1 ${h * 0.36}`} width={thick ? 6 : 4} />}
      {strap === 'rope' && <><Cord d={`M${x + 12} ${y + 16}C${x + 12} ${y - 42} ${x + w - 12} ${y - 42} ${x + w - 12} ${y + 16}`} width={8} /><path d={`M${x + 12} ${y + 16}C${x + 12} ${y - 42} ${x + w - 12} ${y - 42} ${x + w - 12} ${y + 16}`} fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="5" strokeDasharray="2 4" /></>}
      <Lit><rect x={x} y={y} width={w} height={h} rx={r} fill={hex} {...LINE} /></Lit>
      <rect x={x + 7} y={y + 15} width={w - 14} height={h - 21} rx={r * 0.7} fill="#000" fillOpacity={isDark(hex) ? 0.28 : 0.12} />
      <Holes x={x + 9} y={y + 16.5} w={w - 18} h={h - 24} r={r * 0.62} ink={ink} />
      <Keys x={x + w / 2} y={y + 8} list={trait('mark') === 'play' ? ['power', 'link', 'own', 'minus', 'play', 'plus'] : top(trait)} step={14} ink={ink} scale={0.95} />
      {(strap === 'rope' ? [x + 12, x + w - 12] : []).map((cx) => <circle key={cx} cx={cx} cy={y + 16} r="5.5" fill={RUBBER} stroke={EDGE} />)}
      <Ports trait={trait} />
    </g>
  )
}

/** Flach wie ein Buch, mit oder ohne feste Klapphülle */
function Book({ trait, hex = PLAIN }: Props) {
  const flap = trait('flap') === 'yes'
  const screen = trait('screen') === 'yes'
  const body = flap ? '#a4a8b0' : hex
  const grille = flap || !isDark(hex) ? '#7d818a' : '#2b2d31'
  return (
    <g>
      <Floor rx={86} />
      {/* Die Hülle liegt aufgeklappt unter dem Gerät und schützt die Rückseite */}
      {flap && <Lit><path d="M14 124L26 110h148l12 14q2 5-4 5H18q-6 0-4-5z" fill={hex} stroke={EDGE} strokeWidth="1.2" /></Lit>}
      {flap && <Lit><rect x="18" y="31" width="164" height="88" rx="9" fill={hex} stroke={EDGE} strokeWidth="1.2" /></Lit>}
      <Lit><rect x="23" y="36" width="154" height={flap ? 82 : 90} rx="7" fill={body} {...LINE} /></Lit>
      <rect x="29" y="50" width="142" height={flap ? 63 : 70} rx="3" fill={grille} />
      <Holes x={30} y={51} w={140} h={flap ? 61 : 68} r={2} ink="#fff" />
      {screen
        ? <><Keys x={100} y={43} list={['power', 'link', 'no1', 'no2', 'no3', 'minus', 'plus']} step={17} ink={inkOn(body)} scale={0.85} /><rect x="76" y="70" width="48" height="26" rx="3" fill="#08090b" stroke="#fff" strokeOpacity=".35" /><path d="M82 79h28M82 87h18" stroke="#e8f0ff" strokeWidth="3" strokeLinecap="round" /></>
        : <Keys x={100} y={43} list={['power', 'aux', 'link', 'minus', 'plus']} step={20} ink={inkOn(body)} scale={0.9} />}
      <Ports trait={trait} />
    </g>
  )
}

/** Rahmen aus Metall um eine Front aus Stoff, mit breitem Fuß */
function FrameBox({ trait, hex = PLAIN }: Props) {
  const cloth = isDark(hex) ? '#55595f' : '#b9bbbc'
  return (
    <g>
      <Floor rx={74} />
      <Lit><path d="M56 112h88l7 13q1 3-3 3H52q-4 0-3-3z" fill={hex} {...LINE} /></Lit>
      <path d="M56 112h88l2 4H54z" fill="#000" fillOpacity=".3" />
      <Lit><rect x="26" y="36" width="148" height="78" rx="17" fill={hex} {...LINE} /></Lit>
      <rect x="33" y="46" width="134" height="62" rx="11" fill={cloth} stroke="#000" strokeOpacity=".4" />
      <Holes x={34} y={47} w={132} h={60} r={10} ink={inkOn(cloth)} soft />
      <Keys x={100} y={41.2} list={['power', 'link', 'minus', 'play', 'plus']} step={17} ink={inkOn(hex)} scale={0.75} />
      <Ports trait={trait} />
    </g>
  )
}

/** Front wölbt sich nach vorne, ganz aus schwarzem Gitter */
function Arch({ trait }: Props) {
  return (
    <g>
      <Floor rx={86} />
      <Lit><path d="M22 46q78-22 156 0 6 2 6 8v58q0 7-7 8-77 14-154 0-7-1-7-8V54q0-6 6-8z" fill="#3a3c42" stroke={EDGE} strokeWidth="1.3" /></Lit>
      <path d="M22 46q78-22 156 0 4 1.4 5.3 4Q100 27 16.7 50q1.3-2.6 5.3-4z" fill="#0d0e10" />
      <path d="M40 43q60-13 120 0" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="1.8" />
      {range(15).map((i) => <path key={i} d={`M${20 + (i % 2) * 2.3} ${56.5 + i * 4.2}q80 ${-16 + i * 1.85} 160 0`} fill="none" stroke="#fff" strokeOpacity=".36" strokeWidth="1.9" strokeDasharray="0 4.6" strokeLinecap="round" />)}
      <Ports trait={trait} />
    </g>
  )
}

/** Oval aus Metall, unten ringsum Löcher, oben ein Tastenfeld */
function Metal({ trait, hex = PLAIN }: Props) {
  const low = trait('height') === 's'
  const [r, h] = low ? [40, 74] : [43, 100]
  const y = 122 - h
  const ink = inkOn(hex)
  const from = low ? 0.5 : 0.56
  return (
    <g>
      <Floor rx={r + 9} />
      <Lit round><path d={`M${100 - r} ${y}V${y + h}a${r} 8 0 0 0 ${2 * r} 0V${y}z`} fill={hex} {...LINE} /></Lit>
      {range((h * (1 - from)) / 4.2).map((i) => <path key={i} d={`M${102.5 - r} ${y + h * from + i * 4.2}a${r - 2.5} 8 0 0 0 ${2 * r - 5} 0`} fill="none" stroke={ink} strokeOpacity=".42" strokeWidth="1.9" strokeDasharray="0 4.4" strokeDashoffset={i % 2 ? 2.2 : 0} strokeLinecap="round" />)}
      <ellipse cx="100" cy={y} rx={r} ry="10.5" fill={RUBBER} stroke={EDGE} strokeWidth="1.3" />
      <Keys x={100} y={y} list={trait('mic') === 'yes' ? ['mic', 'link', 'minus', 'play', 'plus'] : ['link', 'minus', 'play', 'plus']} step={13} ink="#e8eaee" scale={0.85} />
      {trait('screen') === 'yes' && <><rect x="80" y={y + 19} width="40" height="27" rx="3.5" fill="#08090b" stroke="#fff" strokeOpacity=".4" strokeWidth="1.2" /><rect x="84" y={y + 23} width="19" height="19" rx="2" fill="#ec5f87" /><circle cx="93.5" cy={y + 32.5} r="5" fill="#ffd66b" /><path d={`M107 ${y + 28}h9M107 ${y + 34}h6`} stroke="#fff" strokeWidth="2.4" strokeLinecap="round" /></>}
      <Ports trait={trait} />
    </g>
  )
}

/** Oval mit Stoff rundherum und eigenem Fuß */
function Cloth({ trait, hex = PLAIN }: Props) {
  // Die Sonderausgabe steht auf Holz
  const foot = hex === '#cdbfa9' ? '#c79a63' : isDark(hex) ? '#101113' : '#d3cfc7'
  return (
    <g>
      <Floor rx={52} />
      <Lit><path d="M58 112v9a42 8 0 0 0 84 0v-9z" fill={foot} {...LINE} /></Lit>
      {foot === '#c79a63' && <path d="M62 121q38 9 76 0M64 125q36 7 70 0" fill="none" stroke="#8a6234" strokeOpacity=".6" />}
      <Lit round><path d="M56 32v82a44 9 0 0 0 88 0V32z" fill={hex} {...LINE} /></Lit>
      {range(20).map((i) => <path key={i} d={`M57 ${37 + i * 4}a43 9 0 0 0 86 0`} fill="none" stroke={inkOn(hex)} strokeOpacity=".2" strokeWidth="2" strokeDasharray="2.6 2.2" strokeDashoffset={i % 2 ? 2.4 : 0} />)}
      <Lit><ellipse cx="100" cy="32" rx="44" ry="12" fill={hex} {...LINE} /></Lit>
      <ellipse cx="100" cy="32" rx="36" ry="8.5" fill={isDark(hex) ? '#0c0d0f' : '#fff'} fillOpacity=".4" />
      <Keys x={100} y={32} list={['mic', 'link', 'minus', 'play', 'plus']} step={13} ink={inkOn(hex)} scale={0.85} />
      <Ports trait={trait} />
    </g>
  )
}

/** Schwarze Front mit Display, Seiten und Oberteil in Gerätefarbe */
function Wide({ trait, hex = PLAIN }: Props) {
  const big = trait('width') === '43'
  const [w, h] = big ? [172, 98] : [144, 84]
  const x = 100 - w / 2
  const y = 126 - h
  return (
    <g>
      <Floor rx={w * 0.54} />
      <Lit><path d={`M${x + 12} ${y}h${w - 24}q9 0 10 9l3 ${h - 17}q1 8-8 8H${x + 7}q-9 0-8-8l3-${h - 17}q1-9 10-9z`} fill={hex} stroke={isDark(hex) ? EDGE : '#000'} strokeOpacity={isDark(hex) ? 1 : 0.3} strokeWidth="1.4" /></Lit>
      <path d={`M${x + 16} ${y + 15}h${w - 32}l2 ${h - 15}H${x + 14}z`} fill="#26282c" />
      <Holes x={x + 17} y={y + 16} w={w - 34} h={h - 17} r={1} ink="#fff" soft />
      <rect x="76" y={y + h * 0.42} width="48" height="25" rx="3" fill="#050608" stroke="#fff" strokeOpacity=".4" />
      <path d={`M82 ${y + h * 0.42 + 9}h28M82 ${y + h * 0.42 + 17}h18`} stroke="#e8f0ff" strokeWidth="3" strokeLinecap="round" />
      <Keys x={100} y={y + 7.5} list={['power', 'minus', 'no1', 'no2', 'no3', 'plus']} step={15} ink={inkOn(hex)} scale={0.85} />
      <Ports trait={trait} />
    </g>
  )
}

/** Hochkant mit Gitter, ohne Display */
function Tall({ trait, hex = PLAIN }: Props) {
  const grille = isDark(hex) ? '#2e3035' : '#c9cacb'
  return (
    <g>
      <Floor rx={44} />
      <Lit><path d="M72 20h56q8 0 8.6 8l3.4 90q.3 8-8 8H68q-8.3 0-8-8l3.4-90q.6-8 8.6-8z" fill={hex} stroke={isDark(hex) ? EDGE : '#000'} strokeOpacity={isDark(hex) ? 1 : 0.3} strokeWidth="1.4" /></Lit>
      <path d="M72 35h56q3 0 3.1 3l2.9 78q.1 4-4 4H70q-4.1 0-4-4l2.9-78q.1-3 3.1-3z" fill={grille} stroke="#000" strokeOpacity=".3" />
      <Holes x={69} y={37} w={62} h={81} r={3} ink={inkOn(grille)} soft />
      <Keys x={100} y={27.5} list={['power', 'link', 'no1', 'no2', 'no3', 'minus', 'plus']} step={10} ink={inkOn(hex)} scale={0.78} />
      <Ports trait={trait} />
    </g>
  )
}

/** Länge der Leiste im Verhältnis zum Fernseher */
const SPAN: Record<string, number> = { '55': 92, '60': 102, '69': 116, '80': 134, '97': 158, '105': 170, '110': 180 }
const Television = ({ y }: { y: number }) => (
  <g>
    <Lit><rect x="28" y="18" width="144" height={y - 30} rx="4" fill="#3b3e46" stroke={EDGE} strokeWidth="1.4" /></Lit>
    <rect x="32" y="22" width="136" height={y - 38} rx="2" fill="#7f8fae" /><path d={`M32 ${y - 16}V22h74z`} fill="#fff" fillOpacity=".16" />
    <path d={`M86 ${y - 12}h28l3 11H83z`} fill="#3b3e46" stroke={EDGE} />
  </g>
)
function Bar({ trait, hex = PLAIN }: Props) {
  const w = SPAN[trait('span') ?? '69'] ?? 116
  const x = 100 - w / 2
  const glass = trait('glass') === 'glass'
  const soft = trait('grille') === 'cloth'
  const ink = inkOn(hex)
  const front = isDark(hex) ? '#2b2d31' : hex
  const mic = trait('mic') === 'yes'
  return (
    <g>
      <Television y={101} />
      <Floor rx={Math.min(w * 0.54, 96)} />
      <Lit><path d={`M${x + 8} 99h${w - 16}q3 0 4.4 2.4L${x + w} 111H${x}l3.6-9.6Q${x + 5} 99 ${x + 8} 99z`} fill={glass && isDark(hex) ? '#0b0c0e' : hex} stroke={isDark(hex) ? EDGE : '#000'} strokeOpacity={isDark(hex) ? 1 : 0.35} strokeWidth="1.3" /></Lit>
      {glass && <path d={`M${x + w * 0.16} 109.5l6-9h${w * 0.22}l-6 9zM${x + w * 0.7} 109.5l6-9h${w * 0.07}l-6 9z`} fill={isDark(hex) ? '#fff' : '#9fb4d8'} fillOpacity=".55" />}
      {mic && <g><circle cx={x + w * 0.5} cy="105" r="5" fill={isDark(hex) ? '#33363c' : '#fff'} /><g transform={`translate(${x + w * 0.5} 105) scale(.82)`}>{SIGNS.mic(ink)}</g></g>}
      <Lit><rect x={x} y="110" width={w} height="17" rx="4" fill={front} stroke={isDark(hex) ? EDGE : '#000'} strokeOpacity={isDark(hex) ? 1 : 0.35} strokeWidth="1.3" /></Lit>
      <Holes x={x + 2} y={111.5} w={w - 4} h={14} r={2} ink={inkOn(front)} step={3.6} soft={soft} />
      <Ports trait={trait} />
    </g>
  )
}
function Base({ trait, hex = PLAIN }: Props) {
  const wide = trait('span') !== '55'
  const w = wide ? 128 : 108
  const x = 100 - w / 2
  const soft = trait('grille') !== 'metal'
  return (
    <g>
      <Television y={96} />
      <Floor rx={w * 0.55} />
      <Lit><path d={`M${x + 12} 90h${w - 24}l12 15H${x}z`} fill={hex} stroke={isDark(hex) ? EDGE : '#000'} strokeOpacity={isDark(hex) ? 1 : 0.35} strokeWidth="1.3" /></Lit>
      <path d="M85 88h30l4 9H81z" fill="#55585f" stroke={EDGE} />
      <Lit><rect x={x} y="104" width={w} height="23" rx="3" fill={isDark(hex) ? '#2b2d31' : hex} stroke={isDark(hex) ? EDGE : '#000'} strokeOpacity={isDark(hex) ? 1 : 0.35} strokeWidth="1.3" /></Lit>
      <Holes x={x + 2} y={106} w={w - 4} h={19} r={1} ink={inkOn(hex)} step={3.6} soft={soft} />
      <Ports trait={trait} />
    </g>
  )
}

/** Dock mit aufgestecktem Spieler: iPod bei breitem Stecker, Handy bei Lightning */
function Dock({ trait, hex = PLAIN }: Props) {
  const big = trait('width') === '43'
  const w = big ? 176 : 148
  const h = big ? 88 : 76
  const x = 100 - w / 2
  const y = 117 - h
  const pins = trait('pins')
  // Helle Geräte haben ein graues Gitter, die gelbe Ausgabe ein gelbes
  const grille = hex === '#efe9c4' ? '#e6c934' : isDark(hex) ? '#35373c' : '#8b8f97'
  return (
    <g>
      <Floor rx={w * 0.54} />
      <Lit><path d={`M${x + 8} ${y}q${w / 2 - 8}-9 ${w - 16} 0 7 1 7.5 8l2.5 ${h - 16}q.4 9-8 10-${w / 2 - 8} 7-${w - 20} 0-8.4-1-8-10l2.5-${h - 16}q.5-7 7.5-8z`} fill={hex} stroke={isDark(hex) ? EDGE : '#000'} strokeOpacity={isDark(hex) ? 1 : 0.3} strokeWidth="1.4" /></Lit>
      <rect x={x + 8} y={y + 7} width={w - 16} height={h - 15} rx="5" fill={grille} />
      <Holes x={x + 9} y={y + 8} w={w - 18} h={h - 17} r={4} ink={inkOn(grille)} />
      {trait('battery') === 'yes' && <g><rect x={x + w - 31} y={y + 13} width="17" height="9" rx="2" fill={DARK} stroke="#fff" strokeWidth="1.4" /><rect x={x + w - 14} y={y + 15.5} width="2.6" height="4" fill="#fff" /><rect x={x + w - 28.5} y={y + 15.5} width="9" height="4" fill="#63d471" /></g>}
      {/* Fuß vorne in der Mitte */}
      <Lit><path d="M74 116q26-8 52 0l5 9q1 4-4 4H73q-5 0-4-4z" fill={hex} stroke={isDark(hex) ? EDGE : '#000'} strokeOpacity={isDark(hex) ? 1 : 0.3} strokeWidth="1.4" /></Lit>
      {pins === 'lightning'
        ? <g><Lit><rect x="84" y="57" width="32" height="61" rx="5.5" fill="#e9ebef" stroke="#000" strokeOpacity=".5" /></Lit><rect x="86.5" y="64" width="27" height="46" rx="1" fill="#6f8fd8" /><circle cx="100" cy="114" r="2" fill="none" stroke="#8a8e98" /></g>
        : pins && <g><Lit><rect x="82" y="58" width="36" height="60" rx="5" fill="#f2f3f5" stroke="#000" strokeOpacity=".5" /></Lit><rect x="86" y="62.5" width="28" height="20" rx="1.5" fill="#6f8fd8" /><circle cx="100" cy="100" r="12" fill="#d3d6dc" stroke="#9a9ea8" /><circle cx="100" cy="100" r="4.5" fill="#f2f3f5" stroke="#9a9ea8" /></g>}
      <Ports trait={trait} />
    </g>
  )
}

/** Breites Radio, oben gewölbt, vorne Uhr */
function WaveBox({ trait, hex = PLAIN }: Props) {
  const plinth = trait('plinth') === 'yes'
  const up = plinth ? 16 : 0
  const lid = trait('lid')
  const ink = inkOn(hex)
  const rim = { stroke: isDark(hex) ? EDGE : '#000', strokeOpacity: isDark(hex) ? 1 : 0.32, strokeWidth: 1.4 }
  return (
    <g>
      <Floor rx={92} />
      {plinth && <Lit><path d="M24 110h152l6 16q0 3-4 3H22q-4 0-4-3z" fill={isDark(hex) ? '#17181b' : hex} {...rim} /></Lit>}
      <g transform={`translate(0 ${-up})`}>
        <Lit><path d="M38 52q62-11 124 0l16 27H22z" fill={hex} {...rim} /></Lit>
        {lid === 'keys' && [0, 1].map((row) => range(8).map((i) => <rect key={`${row}-${i}`} x={60 + i * 10.3 - row * 2 + (i - 3.5) * row} y={55 + row * 9} width="7.6" height="5" rx="1.4" fill={isDark(hex) ? '#8a8e98' : '#6d717b'} />))}
        {lid === 'pad' && <><path d="M78 54q22-3 44 0l5 15q-27-4-54 0z" fill={isDark(hex) ? '#fff' : '#000'} fillOpacity=".2" stroke={ink} strokeOpacity=".55" /><g transform="translate(100 60)">{SIGNS.power(ink)}</g></>}
        <Lit><path d="M20 78q80-11 160 0 5 1 5 6v32q0 6-6 7-79 8-158 0-6-1-6-7V84q0-5 5-6z" fill={hex} {...rim} /></Lit>
        {/* Schallöffnungen links und rechts */}
        {[26, 129].map((x) => <g key={x}><rect x={x} y="86" width="45" height="30" rx="4" fill="#1f2125" /><Holes x={x + 1} y={87} w={43} h={28} r={3} ink="#fff" soft /></g>)}
        <rect x="76" y="85" width="48" height={trait('disc') === 'yes' ? 20 : 30} rx="3" fill="#08090b" stroke="#fff" strokeOpacity=".3" />
        <text x="100" y={trait('disc') === 'yes' ? 100 : 105} textAnchor="middle" fontSize="14" fontWeight="600" fill="#8fe6c4">9:41</text>
        {trait('disc') === 'yes' && <path d="M79 112h42" stroke={isDark(hex) ? '#000' : '#1b1c1f'} strokeWidth="4" strokeLinecap="round" />}
        {trait('disc') === 'yes' && <path d="M81 110.8h38" stroke="#fff" strokeOpacity=".4" strokeWidth=".8" />}
      </g>
    </g>
  )
}

/** Zwei kleine Boxen für den Computer */
function Pair({ trait, hex = PLAIN }: Props) {
  const volume = trait('volume')
  const mesh = trait('mesh')
  const tiny = volume === 'remote'
  const slim = volume === 'pod'
  const [w, h] = tiny ? [34, 62] : slim ? [42, 96] : [46, 92]
  const y = 126 - h
  const gap = volume === 'pod' || volume === 'remote' ? 38 : 24
  const rim = { stroke: isDark(hex) ? EDGE : '#000', strokeOpacity: isDark(hex) ? 1 : 0.32, strokeWidth: 1.4 }
  const grille = isDark(hex) ? '#2b2d31' : tiny ? '#35373c' : '#9da1a9'
  return (
    <g>
      <Floor rx={w + gap / 2 + 8} />
      {[100 - gap / 2 - w, 100 + gap / 2].map((x, i) => (
        <g key={x}>
          <Lit><path d={`M${x + 5} ${y}h${w - 10}q5 0 5 5l1 ${h - 10}q0 5-5 5H${x + 4}q-5 0-5-5l1-${h - 10}q0-5 5-5z`} fill={hex} {...rim} /></Lit>
          {mesh === 'round'
            ? <><circle cx={x + w / 2} cy={y + h * 0.4} r={w * 0.4} fill={grille} stroke="#000" strokeOpacity=".4" /><Holes x={x + w * 0.1} y={y + h * 0.4 - w * 0.4} w={w * 0.8} h={w * 0.8} r={w * 0.4} ink={inkOn(grille)} step={4} /></>
            : <><rect x={x + 5} y={y + 5} width={w - 10} height={h - (volume === 'knob' ? 27 : 12)} rx="3" fill={grille} /><Holes x={x + 6} y={y + 6} w={w - 12} h={h - (volume === 'knob' ? 29 : 14)} r={2} ink={inkOn(grille)} step={4} soft={!tiny} /></>}
          {volume === 'knob' && i === 1 && <><circle cx={x + w / 2} cy={y + h - 11} r="7" fill="#c9cdd5" stroke="#000" strokeOpacity=".5" /><circle cx={x + w / 2} cy={y + h - 11} r="7" fill="url(#k-ring)" /><path d={`M${x + w / 2} ${y + h - 16}v4`} stroke="#1b1c1f" strokeWidth="1.6" /></>}
        </g>
      ))}
      {slim && <><Cord d="M100 138C86 144 78 124 100 112S112 96 116 92" width={1.8} /><Lit><ellipse cx="100" cy="139" rx="19" ry="9" fill="#c9cdd5" stroke="#000" strokeOpacity=".5" /></Lit><ellipse cx="100" cy="137" rx="14" ry="5.5" fill={DARK} /></>}
      {tiny && <g transform="translate(100 124) rotate(16)"><Lit><rect x="-9" y="-27" width="18" height="40" rx="4" fill="#dfe2e7" stroke="#000" strokeOpacity=".5" /></Lit>{[-20, -12, -4].flatMap((by) => [-4, 4].map((bx) => <circle key={`${by}${bx}`} cx={bx} cy={by} r="2" fill="#5c606a" />))}</g>}
      {!volume && <Unknown y={104} ink="#8a8e98" />}
    </g>
  )
}

/** Box für Auftritte, daneben ein Blick auf die Regler hinten */
function Stage({ trait, hex = PLAIN }: Props) {
  const screen = trait('screen')
  const back = screen !== undefined
  return (
    <g>
      <Floor rx={back ? 84 : 52} />
      <g transform={back ? 'translate(-36 0)' : undefined}>
        <Lit><path d="M62 34l8-12q3-5 9-5h42q6 0 9 5l8 12 8 82q1 10-9 10H63q-10 0-9-10z" fill={hex} stroke={EDGE} strokeWidth="1.4" /></Lit>
        <path d="M78 27q1-4 5-4h34q4 0 5 4l1 4H77z" fill="#0a0b0c" stroke="#fff" strokeOpacity=".25" />
        <path d="M66 39h68l7 76q.5 5-5 5H64q-5.5 0-5-5z" fill="#35373c" />
        <Holes x={65} y={41} w={70} h={77} r={3} ink="#fff" />
      </g>
      {back && (
        <g>
          <Lit><rect x="122" y="40" width="62" height="86" rx="9" fill="#3a3c42" stroke={EDGE} strokeWidth="1.4" /></Lit>
          {[0, 1].map((i) => (
            <g key={i} transform={`translate(${138 + i * 30} 0)`}>
              {screen === 'yes' && <><rect x="-11" y="48" width="22" height="16" rx="2" fill="#05060a" stroke="#fff" strokeOpacity=".5" /><path d="M-7 53h14M-7 58.5h9" stroke="#bfe3ff" strokeWidth="2" /></>}
              {(screen === 'yes' ? [77] : [52, 66, 80]).map((cy) => <g key={cy}><circle cy={cy} r={screen === 'yes' ? 7.5 : 5} fill="#9a9ea8" stroke="#000" strokeOpacity=".5" /><path d={`M0 ${cy}v${screen === 'yes' ? -6 : -4}`} stroke="#fff" strokeWidth="1.6" /></g>)}
              <circle cy="105" r="10" fill="#14151a" stroke={EDGE} /><circle cy="105" r="4" fill="#5c606a" />{[0, 1, 2].map((k) => <circle key={k} cx={Math.cos((k * 2 * Math.PI) / 3 - Math.PI / 2) * 6.5} cy={105 + Math.sin((k * 2 * Math.PI) / 3 - Math.PI / 2) * 6.5} r="1.1" fill="#d5d7dc" />)}
            </g>
          ))}
        </g>
      )}
    </g>
  )
}

const FORMS: Record<string, (p: Props) => ReactNode> = { can: Can, puck: Puck, square: Square, brick: Brick, pillow: Pillow, book: Book, frame: FrameBox, arch: Arch }
const HOUSES: Record<string, (p: Props) => ReactNode> = { metal: Metal, cloth: Cloth, wide: Wide, tall: Tall, arch: Arch }

/** Noch nichts Genaues bekannt: schlichte Box mit Fragezeichen */
const Mystery = ({ hex = PLAIN }: Props) => <g><Floor rx={66} /><Lit><rect x="42" y="42" width="116" height="84" rx="20" fill={hex} {...LINE} /></Lit><Holes x={50} y={50} w={100} h={68} r={14} ink={inkOn(hex)} soft /><Unknown y={97} ink={inkOn(hex)} /></g>

function Body(p: Props) {
  const { trait } = p
  const kind = trait('kind')
  const Draw = HOUSES[trait('house') ?? ''] ?? FORMS[trait('form') ?? '']
    ?? (kind === 'tv' || trait('tvform') ? (trait('tvform') === 'base' ? Base : Bar) : undefined)
    ?? { dock: Dock, wave: WaveBox, desk: Pair, stage: Stage }[kind ?? '']
    ?? Mystery
  return <Draw {...p} />
}

export const BoseSpeaker = ({ trait, hex = PLAIN }: Props) => <svg viewBox="0 0 200 160" aria-hidden="true"><Body trait={trait} hex={hex} /></svg>

const Ruler = ({ from, to, y }: { from: number; to: number; y: number }) => <path d={`M${from} ${y - 5}v10M${to} ${y - 5}v10M${from} ${y}H${to}`} fill="none" stroke={MARK} strokeWidth="3.4" strokeLinecap="round" />

/** Typische Merkmale, damit die Antwortbilder nicht nackt aussehen */
const KINDS: Record<string, Record<string, string>> = {
  portable: { form: 'pillow', strap: 'loop', mark: 'dots' },
  home: { house: 'metal' },
  tv: { tvform: 'bar', span: '97' },
  dock: { pins: 'wide' },
  wave: { lid: 'plain', disc: 'yes' },
  desk: { mesh: 'rect', volume: 'knob' },
  stage: {},
}
const SHAPES: Record<string, Record<string, string>> = { can: { mark: 'dots' }, puck: { mark: 'dots' }, brick: { mark: 'dots' }, pillow: { mark: 'dots' } }
/** Breiten als Kästen im gleichen Maßstab */
const WIDTHS: Record<string, [w: number, h: number]> = { '10': [40, 40], '18': [72, 24], '20': [84, 36], '24': [98, 42], '26': [110, 48], '30': [128, 64], '43': [178, 88] }

/** Kleine Zeichnungen zu Antwortmöglichkeiten, falls es welche gibt. */
export function BoseSpeakerOptionArt({ question, value }: { question: string; value: string }) {
  const draw = (rest: Record<string, string> = {}, box = '0 8 200 128', hex = PLAIN) => <svg viewBox={box} aria-hidden="true"><Body trait={one(question, value, rest)} hex={hex} /></svg>
  const port = (kind?: string) => (
    <svg viewBox="0 0 120 60" aria-hidden="true">
      <Lit><rect x="2" y="4" width="116" height="52" rx="14" fill={PLAIN} {...LINE} /></Lit>
      {kind ? <g transform="translate(60 30) scale(2.7)">{PORTS[kind]()}</g> : <path d="M46 16l28 28M74 16l-28 28" stroke="#6b6e78" strokeWidth="4" strokeLinecap="round" />}
    </svg>
  )
  const keys = (list: string[], on?: number) => (
    <svg viewBox="0 0 120 60" aria-hidden="true">
      <Lit><rect x="2" y="8" width="116" height="44" rx="16" fill={PLAIN} {...LINE} /></Lit>
      {on !== undefined && <circle cx={60 + (on - (list.length - 1) / 2) * 34} cy="30" r="16" fill="#fff" stroke={MARK} strokeWidth="2.6" />}
      <Keys x={60} y={30} list={list} step={34} scale={2.2} ink="#1b1c1f" />
    </svg>
  )
  switch (question) {
    case 'kind':
      return draw(KINDS[value])
    case 'form':
      return draw(SHAPES[value])
    case 'house':
      return draw(value === 'wide' ? { width: '30' } : {})
    case 'width': {
      const [w, h] = WIDTHS[value]
      return <svg viewBox="0 30 200 108" aria-hidden="true"><Lit><rect x={100 - w / 2} y={120 - h} width={w} height={h} rx={Math.min(12, h / 3)} fill={PLAIN} {...LINE} /></Lit><Holes x={104 - w / 2} y={124 - h} w={w - 8} h={h - 8} r={7} ink="#1b1c1f" soft /><Ruler from={100 - w / 2} to={100 + w / 2} y={130} /></svg>
    }
    case 'height': {
      const y = value === 's' ? 50 : 30
      return <svg viewBox="20 2 160 134" aria-hidden="true"><Can trait={one(question, value)} hex={PLAIN} /><path d={`M44 ${y}h12M44 126h12M50 ${y}V126`} stroke={MARK} strokeWidth="3.4" strokeLinecap="round" /></svg>
    }
    case 'tvform':
      return draw({ span: '97' })
    case 'span': {
      const w = SPAN[value]
      return <svg viewBox="0 12 200 136" aria-hidden="true"><Bar trait={one(question, value)} hex={PLAIN} /><Ruler from={100 - w / 2} to={100 + w / 2} y={140} /></svg>
    }
    case 'glass':
      return draw({ tvform: 'bar', span: '80' }, '26 96 148 38', '#232427')
    case 'hdmi':
      return port(value === 'yes' ? 'hdmi' : undefined)
    case 'aux':
      return port(value === 'yes' ? 'jack' : undefined)
    case 'charge':
      return port(value)
    case 'mic':
      return value === 'yes' ? keys(['minus', 'mic', 'plus'], 1) : keys(['minus', 'play', 'plus'])
    case 'mark':
      return value === 'other' ? keys(['link', 'minus', 'plus']) : keys(['minus', value, 'plus'], 1)
    case 'grille':
      return (
        <svg viewBox="0 0 120 70" aria-hidden="true">
          <Lit><rect x="2" y="3" width="116" height="64" rx="10" fill={value === 'metal' ? '#4a4d55' : '#5a5d65'} stroke={EDGE} /></Lit>
          {value !== 'metal' && range(9).map((i) => <path key={i} d={`M8 ${10 + i * 6.2}h104`} stroke="#fff" strokeOpacity=".4" strokeWidth="3.6" strokeDasharray="6 4" strokeDashoffset={i % 2 ? 5 : 0} />)}
          {value === 'metal' && range(5).map((i) => <path key={i} d={`M12 ${14 + i * 10.5}h98`} stroke="#0b0c0e" strokeWidth="5" strokeLinecap="round" strokeDasharray="0 10" strokeDashoffset={i % 2 ? 5 : 0} />)}
        </svg>
      )
    case 'strap':
      if (value === 'band') return (
        <svg viewBox="0 8 200 128" aria-hidden="true"><Lit><rect x="48" y="16" width="104" height="112" rx="28" fill={PLAIN} {...LINE} /></Lit><Lit><rect x="82" y="22" width="36" height="98" rx="8" fill={RUBBER} stroke={EDGE} strokeWidth="2" /></Lit><path d="M88 34h24M88 108h24" stroke="#fff" strokeOpacity=".5" strokeWidth="2" strokeDasharray="4 3" /></svg>
      )
      if (value === 'bow') return draw({ form: 'can', mark: 'dots' }, '0 0 200 136')
      return draw( value === 'rope' ? { form: 'pillow', width: '26', mark: 'play' } : value === 'loop' ? { form: 'pillow', mark: 'dots' } : { form: 'brick', mark: 'dots' })
    case 'flap':
      return draw({ form: 'book' }, '0 20 200 116', value === 'yes' ? '#8c4a3c' : PLAIN)
    case 'screen':
      return (
        <svg viewBox="0 0 120 70" aria-hidden="true">
          <Lit><rect x="2" y="3" width="116" height="64" rx="10" fill={PLAIN} {...LINE} /></Lit>
          <Holes x={8} y={9} w={104} h={52} r={4} ink="#1b1c1f" />
          {value === 'yes' && <><rect x="32" y="18" width="56" height="34" rx="4" fill="#08090b" /><path d="M41 30h34M41 41h22" stroke="#e8f0ff" strokeWidth="4.5" strokeLinecap="round" /></>}
        </svg>
      )
    case 'pins':
      return (
        <svg viewBox="0 0 120 70" aria-hidden="true">
          <Lit><path d="M12 40q48-12 96 0l8 18q2 8-7 8H11q-9 0-7-8z" fill={PLAIN} {...LINE} /></Lit>
          <path d="M24 46q36-7 72 0v4q-36-6-72 0z" fill="#000" fillOpacity=".35" />
          {value === 'wide' ? <><rect x="36" y="22" width="48" height="24" rx="2.5" fill="#e9ebef" stroke="#4c4f57" strokeWidth="1.6" /><rect x="41" y="26" width="38" height="6" fill={DARK} />{range(9).map((i) => <path key={i} d={`M${43 + i * 4.2} 26v6`} stroke="#e7c768" strokeWidth="1.6" />)}</> : <><rect x="50" y="18" width="20" height="28" rx="4" fill="#e9ebef" stroke="#4c4f57" strokeWidth="1.6" />{range(5).map((i) => <path key={i} d={`M${54 + i * 3} 23v9`} stroke="#c79a2e" strokeWidth="1.7" />)}</>}
        </svg>
      )
    case 'battery':
      return (
        <svg viewBox="0 0 120 60" aria-hidden="true">
          {value === 'yes'
            ? <><Lit><rect x="18" y="12" width="76" height="36" rx="7" fill={PLAIN} stroke="#6b6e78" strokeWidth="3" /></Lit><rect x="95" y="23" width="7" height="14" rx="2" fill="#8a8e98" /><rect x="25" y="19" width="42" height="22" rx="3" fill="#3da653" /></>
            : <><path d="M2 30h40" stroke="#8a8e98" strokeWidth="6" strokeLinecap="round" /><Lit><rect x="40" y="13" width="44" height="34" rx="8" fill={PLAIN} stroke="#6b6e78" strokeWidth="2" /></Lit><path d="M84 23h20M84 37h20" stroke="#8a8e98" strokeWidth="5" strokeLinecap="round" /></>}
        </svg>
      )
    case 'disc':
      return draw({ kind: 'wave', lid: 'plain' }, '60 70 80 56')
    case 'lid':
      return draw({ kind: 'wave' }, '14 36 172 92')
    case 'plinth':
      return draw({ kind: 'wave', lid: 'plain', disc: 'yes' }, '8 24 184 110')
    case 'volume':
      return draw({ kind: 'desk', mesh: 'rect' }, '20 24 160 128')
    case 'mesh':
      return draw({ kind: 'desk', volume: 'knob' }, '30 24 140 110')
  }
  return null
}
