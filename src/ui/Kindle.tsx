import { Lit } from './kit'
type Trait = (id: string) => string | undefined
type Props = { trait: Trait; hex?: string }
type Side = { side: 'front' | 'back' }

const LINE = { stroke: '#000', strokeOpacity: 0.3, strokeWidth: 1.5 }
const PLAIN = '#dfe3ea'
const RED = '#e0342f'
const one = (question: string, value: string, rest: Record<string, string> = {}): Trait => (id) => (id === question ? value : rest[id])
const isDark = (hex: string) => [1, 3, 5].reduce((sum, i) => sum + parseInt(hex.slice(i, i + 2), 16), 0) < 330
const Unknown = ({ x, y, size = 34 }: { x: number; y: number; size?: number }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight="600" fill="#fff" stroke="#0c0c0e" strokeOpacity=".55" strokeWidth="2.5" paintOrder="stroke">?</text>
)
/** Markiert in den Antwortbildern die Stelle, um die es geht */
const Mark = ({ x, y, r = 14 }: { x: number; y: number; r?: number }) => <circle cx={x} cy={y} r={r} fill="none" stroke={RED} strokeWidth="4" />

/* Kindle. Breite, Höhe und Ränder um das Display (links, oben, rechts, unten) */

interface Shape { w: number; h: number; edge: [number, number, number, number] }
function shapeOf(trait: Trait): Shape {
  const type = trait('type')
  const size = trait('size')
  if (type === 'keyboard') return { w: 136, h: 200, edge: [16, 14, 16, size === 'l' ? 52 : 66] }
  if (type === 'pad') return { w: 136, h: 198, edge: [15, 14, 15, 48] }
  if (type === 'home') return { w: 136, h: 198, edge: [15, 16, 15, 34] }
  if (type === 'side') return { w: 144, h: 166, edge: [8, 12, 34, 12] }
  if (trait('grip') === 'yes') return { w: 144, h: 170, edge: [10, 10, 28, 10] }
  if (size === 'xl') return { w: 144, h: 186, edge: [9, 9, 9, 9] }
  if (size === 'm') return { w: 136, h: 190, edge: [10, 10, 10, 20] }
  return { w: 136, h: 194, edge: [15, 16, 15, 28] }
}

function rimHex(trait: Trait, hex: string) {
  switch (trait('rim')) {
    case 'black': return '#1d1e21'
    case 'white': return '#f4f4f1'
    // Nur beim großen Scribe ohne Licht ist der Rand heller als die Rückseite
    case 'gray': return trait('light') === 'no' && trait('size') === 'xl' ? '#c6c8ca' : hex === PLAIN ? '#a5a8ac' : hex
    default: return hex
  }
}

const Key = ({ x, y, w = 8, h = 6, ink }: { x: number; y: number; w?: number; h?: number; ink: string }) => <rect x={x} y={y} width={w} height={h} rx={Math.min(w, h) / 2.6} fill={ink} fillOpacity=".16" stroke={ink} strokeOpacity=".45" strokeWidth=".8" />

function Keyboard({ board, top, ink, w }: { board?: string; top: number; ink: string; w: number }) {
  if (board === 'split')
    return (
      <g>
        {[0, 1, 2, 3].flatMap((row) => [0, 1, 2, 3, 4].flatMap((col) => [-1, 1].map((side) => (
          <g key={`${row}${col}${side}`} transform={`translate(${w / 2 + side * (13 + col * 11)} ${top + 9 + row * 11}) rotate(${side * -9})`}><Key x={-4.5} y={-4 - col * 1.3} w={9} h={8} ink={ink} /></g>
        ))))}
      </g>
    )
  const rows = board === 'letters' ? 4 : 5
  const gap = rows === 4 ? 12 : 10.5
  return (
    <g>
      {Array.from({ length: rows }, (_, row) => Array.from({ length: 10 }, (_, col) => <Key key={`${row}${col}`} x={9 + col * 10} y={top + 3 + row * gap} w={7} h={7} ink={ink} />))}
      {board === 'numbers' && Array.from({ length: 10 }, (_, i) => <text key={i} x={12.5 + i * 10} y={top + 8.8} textAnchor="middle" fontSize="6.4" fontWeight="700" fill={ink}>{(i + 1) % 10}</text>)}
      <rect x="113" y={top + 9} width="13" height="13" rx="3" fill={ink} fillOpacity=".16" stroke={ink} strokeOpacity=".5" />
    </g>
  )
}

/** Papierweiß mit Textzeilen, beim Farbdisplay mit einem bunten Buchcover */
function Page({ x, y, w, h, trait }: { x: number; y: number; w: number; h: number; trait: Trait }) {
  const paper = trait('light') === 'no' ? '#d5d4cc' : trait('warm') === 'yes' ? '#f7efdc' : '#efefea'
  const color = trait('screen') === 'color'
  const start = y + (color ? h * 0.58 : h * 0.2)
  const lines = Math.max(0, Math.floor((y + h - 8 - start) / 8))
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="1.5" fill={paper} />
      {color ? (
        <g>
          <rect x={x + w * 0.24} y={y + 9} width={w * 0.52} height={h * 0.45} rx="2" fill="#e8b04c" />
          <circle cx={x + w * 0.6} cy={y + 9 + h * 0.14} r={w * 0.09} fill="#d9574a" />
          <path d={`M${x + w * 0.24} ${y + 9 + h * 0.34}l${w * 0.17}-${h * 0.13}l${w * 0.17} ${h * 0.1}l${w * 0.18}-${h * 0.08}v${h * 0.22}h-${w * 0.52}z`} fill="#3f8d86" />
        </g>
      ) : <path d={`M${x + w * 0.3} ${y + h * 0.1}h${w * 0.4}`} stroke="#4a4a48" strokeWidth="3.4" strokeLinecap="round" />}
      {Array.from({ length: lines }, (_, i) => <path key={i} d={`M${x + 8} ${start + i * 8}h${i % 5 === 4 ? w * 0.45 : w - 16}`} stroke="#6d6c68" strokeOpacity=".75" strokeWidth="1.9" strokeLinecap="round" />)}
    </g>
  )
}

const Nub = ({ at, w, h, hex }: { at?: string; w: number; h: number; hex: string }) => {
  if (at === 'bottom') return <Lit><rect x={w / 2 + 12} y={h - 2} width="13" height="5" rx="2" fill={hex} {...LINE} /></Lit>
  if (at === 'top') return <Lit><rect x={w - 40} y={-3} width="18" height="5" rx="2" fill={hex} {...LINE} /></Lit>
  if (at === 'side') return <Lit><rect x={w - 2} y={26} width="5" height="18" rx="2" fill={hex} {...LINE} /></Lit>
  return null
}

function KindleFront({ trait, hex = PLAIN }: Props) {
  const { w, h, edge: [left, top, right, bottom] } = shapeOf(trait)
  const type = trait('type')
  const rim = rimHex(trait, hex)
  const ink = isDark(rim) ? '#ffffff' : '#15161a'
  const [x, y, sw, sh] = [left, top, w - left - right, h - top - bottom]
  const under = h - bottom
  const word = trait('word')
  // Blättertasten: beim großen mit Tastatur nur rechts
  const both = trait('size') === 'l' ? [1] : [-1, 1]
  return (
    <g>
      <Nub at={trait('power')} w={w} h={h} hex={hex} />
      <Lit><rect width={w} height={h} rx={type === 'side' || trait('grip') === 'yes' ? 8 : 11} fill={hex} {...LINE} /></Lit>
      <rect x="1.8" y="1.8" width={w - 3.6} height={h - 3.6} rx="9.4" fill={rim} />
      {trait('front') === 'deep' && <path d={`M${x - 3} ${y + sh + 3}v-${sh + 6}h${sw + 6}l-3 3h-${sw}v${sh}z`} fill="#000" fillOpacity=".42" />}
      {trait('front') === 'deep' && <path d={`M${x + sw + 3} ${y - 3}v${sh + 6}h-${sw + 6}l3-3h${sw}v-${sh}z`} fill="#fff" fillOpacity={isDark(rim) ? 0.24 : 0.75} />}
      <Page x={x} y={y} w={sw} h={sh} trait={trait} />
      <rect x={x} y={y} width={sw} height={sh} rx="1.5" fill="none" stroke="#000" strokeOpacity=".25" />
      {trait('front') === 'flush' && <path d={`M${w * 0.62} 2h${w * 0.2}L${w * 0.42} ${h - 2}h-${w * 0.2}z`} fill="#fff" fillOpacity=".16" />}
      {type === 'keyboard' && (
        <>
          <Keyboard board={trait('board')} top={under + (trait('size') === 'l' ? 0 : 7)} ink={ink} w={w} />
          {both.flatMap((s) => [34, 66].map((at) => <rect key={`${s}${at}`} x={s < 0 ? 4 : w - 9} y={at} width="5" height="26" rx="2.4" fill={ink} fillOpacity=".2" stroke={ink} strokeOpacity=".45" strokeWidth=".8" />))}
          {trait('board') === 'split' && <circle cx={w - 8} cy={under + 1} r="5" fill={ink} fillOpacity=".25" stroke={ink} strokeOpacity=".6" />}
        </>
      )}
      {type === 'pad' && (
        <g>
          <rect x={w / 2 - 9} y={under + 15} width="18" height="18" rx="4" fill={ink} fillOpacity=".12" stroke={ink} strokeOpacity=".6" strokeWidth="1.4" />
          <rect x={w / 2 - 4} y={under + 20} width="8" height="8" rx="1.5" fill={ink} fillOpacity=".3" />
          {[-44, -26, 26, 44].map((d) => <rect key={d} x={w / 2 + d - 6} y={under + 21} width="12" height="6" rx="3" fill={ink} fillOpacity=".2" stroke={ink} strokeOpacity=".5" strokeWidth=".9" />)}
          {[-1, 1].flatMap((s) => [40, 74].map((at) => <rect key={`${s}${at}`} x={s < 0 ? -1.5 : w - 2} y={at} width="3.5" height="28" rx="1.5" fill={hex} {...LINE} />))}
        </g>
      )}
      {type === 'home' && [-7.5, -2.5, 2.5, 7.5].map((d) => <path key={d} d={`M${w / 2 - 8} ${under + 17 + d}h16`} stroke={ink} strokeOpacity=".7" strokeWidth="2" strokeLinecap="round" />)}
      {type === 'marks' && [7.5, w - 7.5].map((cx) => <g key={cx}><path d={`M${cx} 82v34`} stroke={ink} strokeOpacity=".75" strokeWidth="2" strokeLinecap="round" /><circle cx={cx} cy="68" r="1.8" fill={ink} fillOpacity=".75" /></g>)}
      {type === 'side' && [48, 88].map((at) => <rect key={at} x={w - 22} y={at} width="9" height="30" rx="4.5" fill={ink} fillOpacity=".12" stroke={ink} strokeOpacity=".6" strokeWidth="1.2" />)}
      {word && <text x={w / 2} y={under + 17} textAnchor="middle" fontSize="11" fontWeight="600" fill={word === 'bright' ? (isDark(rim) ? '#f1f1f1' : '#55585e') : isDark(rim) ? '#3d3f45' : '#8d9096'}>kindle</text>}
      {type === undefined && <Unknown x={w / 2} y={under + (bottom > 24 ? 25 : 20)} size={20} />}
    </g>
  )
}

const LOGO_Y = 100
function BackLogo({ kind, w, hex }: { kind?: string; w: number; hex: string }) {
  const dark = isDark(hex)
  const x = w / 2
  if (kind === 'smile')
    return <g fill="none" stroke={dark ? '#8f939b' : '#000'} strokeOpacity={dark ? 1 : 0.5} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d={`M${x - 22} ${LOGO_Y - 5}q22 17 43 1`} /><path d={`M${x + 12} ${LOGO_Y - 7}l10 2l-2 10`} /></g>
  if (kind !== 'kindle' && kind !== 'glossy' && kind !== 'amazon') return null
  const text = (dy: number, fill: string, opacity = 1) => <text x={x} y={LOGO_Y + dy} textAnchor="middle" fontSize="23" fontWeight="600" fill={fill} fillOpacity={opacity}>{kind === 'kindle' ? 'kindle' : 'amazon'}</text>
  if (kind === 'amazon') return <>{text(1.1, '#fff', dark ? 0.42 : 0.8)}{text(0, dark ? '#0c0d0f' : '#000', dark ? 1 : 0.3)}</>
  if (kind === 'glossy') return <>{text(-0.9, '#fff', 0.75)}{text(0, '#020203')}{[[-36, -19, 7], [45, -13, 5]].map(([dx, dy, r]) => <path key={dx} d={`M${x + dx} ${LOGO_Y + dy - r}q1 ${r - 1} ${r} ${r}q-${r - 1} 1-${r} ${r}q-1-${r - 1}-${r}-${r}q${r - 1}-1 ${r}-${r}z`} fill="#fff" />)}</>
  return text(0, dark ? '#c9ccd2' : '#4c4f55')
}

function KindleBack({ trait, hex = PLAIN }: Props) {
  const { w, h } = shapeOf(trait)
  const surface = trait('surface')
  const edges = trait('edges')
  const ink = isDark(hex) ? '#fff' : '#000'
  return (
    <g>
      <g transform={`translate(${w} 0) scale(-1 1)`}><Nub at={trait('power')} w={w} h={h} hex={hex} /></g>
      <Lit><rect width={w} height={h} rx={trait('type') === 'side' || trait('grip') === 'yes' ? 8 : 11} fill={hex} {...LINE} /></Lit>
      {surface === 'metal' && <path d={`M${w * 0.55} 1.5h${w * 0.24}L${w * 0.33} ${h - 1.5}h-${w * 0.24}z`} fill="#fff" fillOpacity=".26" />}
      {surface === 'shimmer' && Array.from({ length: 90 }, (_, i) => <circle key={i} cx={7 + ((i * 0.618) % 1) * (w - 14)} cy={7 + (i / 90) * (h - 14)} r={i % 3 ? 0.9 : 1.4} fill="#fff" fillOpacity={0.35 + (i % 4) * 0.14} />)}
      {/* Beim Oasis und beim ersten Scribe steckt die Technik in einer dickeren Seite */}
      {trait('type') === 'side' && <path d={`M${w * 0.42} 1v${h - 2}`} stroke="#000" strokeOpacity=".28" strokeWidth="2" />}
      {edges === 'slope' && <g fill="none" stroke={ink} strokeOpacity=".4" strokeWidth="1.3"><rect x="15" y="15" width={w - 30} height={h - 30} rx="2" />{[[2, 2, 15, 15], [w - 2, 2, w - 15, 15], [2, h - 2, 15, h - 15], [w - 2, h - 2, w - 15, h - 15]].map(([a, b, c, d]) => <path key={`${a}${b}`} d={`M${a} ${b}L${c} ${d}`} />)}</g>}
      {edges === 'round' && [4, 8, 12].map((d, i) => <rect key={d} x={d} y={d} width={w - 2 * d} height={h - 2 * d} rx={16 - i} fill="none" stroke={ink} strokeOpacity={0.2 - i * 0.05} strokeWidth="3" />)}
      {trait('power') === 'back' && <Lit><circle cx="24" cy="24" r="7" fill={hex} stroke={ink} strokeOpacity=".55" strokeWidth="1.6" /></Lit>}
      <BackLogo kind={trait('back')} w={w} hex={hex} />
      <path d={`M${w / 2 - 20} ${h - 22}h40M${w / 2 - 14} ${h - 17}h28`} stroke={ink} strokeOpacity=".3" strokeWidth="1.6" />
    </g>
  )
}

const KINDLE_SCALE: Record<string, string> = { s: '.8', m: '.87', l: '.98', xl: '1' }

export function Kindle({ trait, hex, side }: Props & Side) {
  return (
    <svg viewBox="-8 -5 160 208" style={{ scale: KINDLE_SCALE[trait('size') ?? 'm'] }} aria-hidden="true">
      {side === 'front' ? <KindleFront trait={trait} hex={hex} /> : <KindleBack trait={trait} hex={hex} />}
    </svg>
  )
}

export function KindleOptionArt({ question, value }: { question: string; value: string }) {
  const front = (trait: Trait, box = '-8 -5 160 212', hex = PLAIN) => <svg viewBox={box} aria-hidden="true"><KindleFront trait={trait} hex={hex} /></svg>
  const back = (trait: Trait, box = '-8 -5 152 208', hex = PLAIN) => <svg viewBox={box} aria-hidden="true"><KindleBack trait={trait} hex={hex} /></svg>
  switch (question) {
    case 'type':
      return front(one(question, value, { grip: value === 'side' ? 'yes' : 'no', board: 'letters' }))
    case 'front':
      return (
        <svg viewBox="0 0 120 62" aria-hidden="true">
          <path d={value === 'deep' ? 'M6 26q0-6 6-6h22v9h52v-9h22q6 0 6 6v14q0 6-6 6h-96q-6 0-6-6z' : 'M6 26q0-6 6-6h96q6 0 6 6v14q0 6-6 6h-96q-6 0-6-6z'} fill={PLAIN} {...LINE} />
          <path d={value === 'deep' ? 'M35 29.5h50' : 'M35 21h50'} stroke="#7a7d86" strokeWidth="3.4" />
          <path d={value === 'deep' ? 'M14 10h19l5 9h14' : 'M14 10h70'} fill="none" stroke={RED} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d={value === 'deep' ? 'M60 19l-9-6v12z' : 'M93 10l-10-6v12z'} fill={RED} />
        </svg>
      )
    case 'power': {
      const spot: Record<string, [number, number]> = { bottom: [86, 194], top: [105, 2], side: [135, 35] }
      return (
        <svg viewBox="-16 -20 172 234" aria-hidden="true">
          {value === 'back' ? <KindleBack trait={one(question, value)} /> : <KindleFront trait={one(question, value, { type: 'touch' })} hex={PLAIN} />}
          {value === 'back' ? <Mark x={24} y={24} r={16} /> : <Mark x={spot[value][0]} y={spot[value][1]} />}
        </svg>
      )
    }
    case 'rim':
      return front(one(question, value, { type: 'touch' }), '-6 -4 148 202', value === 'color' ? '#7f9fbc' : PLAIN)
    case 'back':
      return back(one(question, value), '-2 -2 140 202', '#4a4c52')
    case 'word':
      return front(one(question, value, { type: 'touch', rim: 'black' }), '14 142 108 58')
    case 'board':
      return front(one(question, value, { type: 'keyboard', size: 's' }), '-4 126 144 78')
    case 'grip':
      return front(one(question, value, { type: 'touch' }))
    case 'surface':
      return back(one(question, value), '-2 -2 100 100', value === 'plastic' ? '#77797e' : '#8b9aa8')
    case 'edges':
      return back(one(question, value), '-2 -2 84 74', '#8a8d93')
    default:
      return null
  }
}

/* Fire Tablets, hochkant gezeichnet. Quer gehalten liegt die rechte Seite oben. */

const FIRE_H = 204
/** Die Tablets, die man quer hält, sind etwas breiter gebaut */
const fireWidth = (trait: Trait) => (trait('frontCamera') === 'long' || trait('shape') === 'strip' || trait('shape') === 'angled' ? 136 : 124)

function FireFront({ trait, hex = PLAIN }: Props) {
  const w = fireWidth(trait)
  const [mx, my] = [10, 14]
  const camera = trait('frontCamera')
  return (
    <g>
      <Lit><rect width={w} height={FIRE_H} rx={trait('shape') === 'angled' ? 4 : 10} fill={hex} {...LINE} /></Lit>
      <rect x="1.8" y="1.8" width={w - 3.6} height={FIRE_H - 3.6} rx={trait('shape') === 'angled' ? 3 : 8.6} fill="#0c0c0e" />
      <rect x={mx} y={my} width={w - 2 * mx} height={FIRE_H - 2 * my} rx="2" fill="#ffe0c2" />
      <path d={`M${mx} 128q${w * 0.36}-34 ${w - 2 * mx} 8v${FIRE_H - my - 136}h-${w - 2 * mx}z`} fill="#f2a267" />
      {camera === 'short' && <circle cx={w / 2} cy="7.6" r="2.2" fill="#7c86a8" />}
      {camera === 'long' && <circle cx={w - 5.6} cy={FIRE_H / 2} r="2.2" fill="#7c86a8" />}
      {camera === undefined && trait('camera') === undefined && <Unknown x={w / 2} y={84} />}
    </g>
  )
}

const Slots = ({ x, y }: { x: number; y: number }) => <>{[0, 5, 10, 15].map((d) => <path key={d} d={`M${x} ${y + d}h16`} stroke="#000" strokeOpacity=".5" strokeWidth="2.2" strokeLinecap="round" />)}</>

function FireBack({ trait, hex = PLAIN }: Props) {
  const w = fireWidth(trait)
  const mid = FIRE_H / 2
  const shape = trait('shape')
  const keys = trait('keys')
  const camera = trait('camera')
  const ink = isDark(hex) ? '#fff' : '#000'
  const [cx, cy] = shape === 'angled' ? [11, mid] : [17, 18]
  return (
    <g>
      {keys === 'edge' && <><Lit><rect x="30" y="-3" width="13" height="5" rx="2" fill={hex} {...LINE} /></Lit><Lit><rect x={w - 52} y="-3" width="28" height="5" rx="2" fill={hex} {...LINE} /></Lit></>}
      <Lit><rect width={w} height={FIRE_H} rx={shape === 'angled' ? 4 : 10} fill={hex} {...LINE} /></Lit>
      {shape === 'strip' && (
        <g>
          <rect x={w / 2 - 15} y="1" width="30" height={FIRE_H - 2} fill="#0c0c0e" />
          <path d={`M${w / 2 - 9} 1v${FIRE_H - 2}`} stroke="#fff" strokeOpacity=".3" strokeWidth="4" />
          {[10, FIRE_H - 25].map((y) => <g key={y} stroke="#8d919a" strokeWidth="2" strokeLinecap="round">{[0, 5, 10, 15].map((d) => <path key={d} d={`M${w / 2 - 9} ${y + d}h18`} />)}</g>)}
        </g>
      )}
      {shape === 'angled' && (
        <g>
          <path d={`M1 1L22 24h${w - 44}L${w - 1} 1z`} fill="#fff" fillOpacity=".16" />
          <path d={`M1 ${FIRE_H - 1}L22 ${FIRE_H - 24}h${w - 44}L${w - 1} ${FIRE_H - 1}z`} fill="#000" fillOpacity=".28" />
          <rect x="22" y="24" width={w - 44} height={FIRE_H - 48} fill="none" stroke={ink} strokeOpacity=".4" strokeWidth="1.3" />
        </g>
      )}
      {keys === 'back' && <><Lit><rect x={w / 2 - 8} y="8" width="16" height="10" rx="5" fill={hex} stroke={ink} strokeOpacity=".6" strokeWidth="1.4" /></Lit><Lit><rect x={w / 2 - 15} y={FIRE_H - 18} width="30" height="10" rx="5" fill={hex} stroke={ink} strokeOpacity=".6" strokeWidth="1.4" /></Lit></>}
      {trait('speakers') === 'back' && shape !== 'strip' && <g stroke={ink} strokeOpacity=".6" strokeWidth="2.2" strokeLinecap="round">{[0, 5, 10, 15].map((d) => <path key={d} d={`M${w - 34} ${FIRE_H - 34 + d}h18`} />)}</g>}
      {trait('speakers') === 'edge' && <path d={shape === 'angled' ? `M1 34v24M1 ${FIRE_H - 58}v24` : `M${w - 1} 34v24M${w - 1} ${FIRE_H - 58}v24`} stroke="#0c0c0e" strokeWidth="3.4" strokeDasharray="2 2.6" />}
      {camera === 'yes' && <g><circle cx={cx} cy={cy} r="7.6" fill="#17181b" stroke="#fff" strokeOpacity=".35" /><circle cx={cx} cy={cy} r="3.8" fill="#2b3040" /><circle cx={cx - 1.6} cy={cy - 1.8} r="1.1" fill="#c8d4f2" /></g>}
      {camera === undefined && <><rect x="7" y="8" width="28" height="28" rx="8" fill="none" stroke={ink} strokeOpacity=".45" strokeWidth="1.5" strokeDasharray="5 4" /><Unknown x={21} y={29} size={18} /></>}
    </g>
  )
}

const FIRE_SCALE: Record<string, string> = { '6': '.72', '7': '.8', '8': '.86', '9': '.92', '10': '.96', '11': '1' }

export function FireTablet({ trait, hex, side }: Props & Side) {
  const w = fireWidth(trait)
  return (
    <svg viewBox={`${(w - 160) / 2} -5 160 212`} style={{ scale: FIRE_SCALE[trait('size') ?? '8'] }} aria-hidden="true">
      {side === 'front' ? <FireFront trait={trait} hex={hex} /> : <FireBack trait={trait} hex={hex} />}
    </svg>
  )
}

export function FireTabletOptionArt({ question, value }: { question: string; value: string }) {
  const known = { camera: 'no' }
  // Quer gedreht, damit alles so liegt wie in der Frage beschrieben
  const turned = (trait: Trait) => <svg viewBox="-6 -6 216 148" aria-hidden="true"><g transform={`rotate(90) translate(0 -${FIRE_H})`}><FireBack trait={trait} /></g></svg>
  switch (question) {
    case 'camera':
      return <svg viewBox="-4 -6 132 90" aria-hidden="true"><FireBack trait={one(question, value)} /></svg>
    case 'frontCamera':
      return (
        <svg viewBox="-14 -14 164 232" aria-hidden="true">
          <FireFront trait={one(question, value, known)} hex={PLAIN} />
          {value === 'short' && <Mark x={62} y={7.6} />}
          {value === 'long' && <Mark x={130.4} y={102} />}
        </svg>
      )
    case 'shape':
      return turned(one(question, value, known))
    case 'keys':
      return value === 'back' ? turned(one(question, value, { ...known, shape: 'angled' })) : <svg viewBox="-6 -16 136 92" aria-hidden="true"><FireBack trait={one(question, value, known)} />{value === 'edge' && <Mark x={86} y={0} r={15} />}</svg>
    case 'speakers':
      return value === 'back'
        ? <svg viewBox="28 128 102 82" aria-hidden="true"><FireBack trait={one(question, value, known)} /></svg>
        : <svg viewBox="0 0 120 80" aria-hidden="true"><rect x="8" y="24" width="104" height="32" rx="14" fill={PLAIN} {...LINE} /><Slots x={24} y={32.5} /><Slots x={80} y={32.5} /></svg>
    default:
      return null
  }
}
