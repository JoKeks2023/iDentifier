import type { ReactNode } from 'react'
import { Lit } from './kit'

/** Controller von Nintendo, PlayStation und Xbox, von vorne gesehen. Zeichen der Hersteller sind nur angedeutet. */

type Trait = (id: string) => string | undefined
type Props = { trait: Trait; hex?: string }
type Point = [x: number, y: number]

const LINE = { stroke: '#000', strokeOpacity: 0.32, strokeWidth: 1.4 }
/** Rand für dunkle Teile, die frei vor dem Hintergrund stehen: sichtbar auf Hell und Dunkel */
const EDGE = '#8a8e98'
const DARK = '#222327'
const KEY = '#33353b'
const PLAIN = '#c3c9d3'
const MARK = '#e0342f'
const GOLD = '#f2c230'
const RAINBOW = { top: '#2f5fc4', left: '#3f9b4a', right: '#d0323a', bottom: '#f0c330' }
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const light = (hex: string) => parseInt(hex.slice(1, 3), 16) * 0.3 + parseInt(hex.slice(3, 5), 16) * 0.6 + parseInt(hex.slice(5, 7), 16) * 0.1
const isDark = (hex: string) => light(hex) < 110
const inkOn = (hex: string) => (isDark(hex) ? '#fff' : '#1b1c1f')
/** Dunkle Geräte bekommen einen hellen Rand, sonst verschwinden sie auf dunklem Grund */
const rim = (hex: string) => (isDark(hex) ? { stroke: EDGE, strokeOpacity: 0.85, strokeWidth: 1.4 } : LINE)

/** Kontur aus der linken Hälfte: Bézierbögen von oben Mitte bis unten Mitte, rechts gespiegelt */
type Curve = [number, number, number, number, number, number]
function outline(top: number, left: Curve[]): string {
  const ends: Point[] = [[100, top], ...left.map((s): Point => [s[4], s[5]])]
  const back = left.map((s, i) => [200 - s[2], s[3], 200 - s[0], s[1], 200 - ends[i][0], ends[i][1]]).reverse()
  return `M100 ${top}${[...left, ...back].map((s) => `C${s.join(' ')}`).join('')}z`
}

const SHAPES = {
  /** PS1 bis PS3 und Classic Controller Pro */
  sony: outline(50, [[92, 50, 86, 50, 80, 46], [68, 36, 44, 36, 36, 48], [24, 68, 14, 104, 17, 124], [20, 142, 40, 142, 46, 128], [51, 116, 56, 106, 66, 104], [78, 102, 88, 102, 100, 102]]),
  /** Dual Analog: längere Griffe */
  long: outline(46, [[92, 46, 86, 46, 80, 42], [68, 32, 44, 32, 36, 44], [24, 64, 10, 110, 13, 134], [16, 154, 38, 152, 44, 136], [50, 118, 56, 104, 66, 101], [78, 99, 88, 98, 100, 98]]),
  ds4: outline(42, [[84, 42, 72, 42, 62, 40], [44, 34, 32, 44, 28, 62], [20, 86, 11, 116, 17, 130], [25, 146, 42, 138, 49, 122], [54, 108, 58, 104, 68, 104], [80, 104, 90, 104, 100, 104]]),
  ds5: outline(40, [[84, 40, 72, 39, 62, 38], [42, 32, 28, 44, 23, 66], [15, 92, 8, 118, 15, 134], [24, 150, 44, 144, 51, 126], [56, 112, 60, 108, 70, 108], [82, 108, 90, 108, 100, 108]]),
  xbox: outline(38, [[84, 36, 72, 33, 58, 36], [40, 40, 32, 56, 26, 78], [18, 104, 11, 126, 21, 137], [33, 147, 48, 126, 58, 113], [66, 104, 82, 104, 100, 104]]),
  duke: outline(30, [[80, 27, 48, 24, 32, 40], [13, 60, 5, 102, 11, 124], [18, 146, 44, 144, 57, 126], [66, 115, 84, 113, 100, 113]]),
  small: outline(40, [[84, 37, 62, 34, 48, 42], [32, 52, 24, 78, 21, 102], [18, 126, 28, 142, 40, 134], [52, 126, 56, 112, 66, 108], [78, 104, 88, 104, 100, 104]]),
  cube: outline(46, [[92, 42, 84, 36, 66, 34], [40, 32, 26, 50, 22, 74], [18, 98, 14, 124, 22, 135], [32, 146, 46, 136, 52, 120], [57, 108, 64, 102, 74, 100], [84, 98, 90, 98, 100, 98]]),
  pro: outline(38, [[82, 38, 60, 33, 46, 38], [31, 44, 27, 66, 23, 88], [17, 112, 13, 132, 24, 139], [38, 146, 50, 124, 58, 112], [66, 103, 82, 102, 100, 102]]),
  wiiu: outline(42, [[82, 38, 58, 34, 42, 40], [27, 46, 22, 66, 19, 90], [16, 112, 18, 134, 30, 135], [43, 136, 52, 120, 62, 113], [74, 108, 86, 107, 100, 107]]),
  n64: outline(34, [[84, 32, 66, 34, 52, 39], [34, 45, 26, 54, 22, 70], [16, 92, 13, 114, 20, 125], [28, 135, 42, 130, 47, 114], [51, 100, 58, 90, 68, 88], [79, 87, 82, 96, 84, 110], [87, 130, 90, 146, 100, 146]]),
  max: outline(56, [[86, 56, 78, 46, 60, 44], [38, 42, 24, 60, 20, 84], [16, 108, 16, 128, 26, 134], [38, 140, 48, 122, 58, 108], [66, 98, 82, 96, 100, 96]]),
  bow: outline(54, [[78, 52, 56, 48, 42, 52], [22, 58, 12, 82, 14, 104], [16, 124, 36, 130, 48, 118], [60, 106, 78, 100, 100, 100]]),
  /** Flach mit runden Enden, ohne Griffe */
  bone: 'M52 52H148A34 34 0 1 1 131 111Q100 104 69 111A34 34 0 1 1 52 52z',
}

const Floor = ({ y = 146, rx = 76 }: { y?: number; rx?: number }) => <ellipse cx="100" cy={y} rx={rx} ry="4.5" fill="#000" fillOpacity=".12" />

/** Das Kabel steht frei vor dem Hintergrund, deshalb mit hellem Rand */
const Cord = ({ d, color = '#5b5e66' }: { d: string; color?: string }) => <g fill="none" strokeLinecap="round"><path d={d} stroke={isDark(color) ? '#c9ccd3' : '#000'} strokeOpacity={isDark(color) ? 0.75 : 0.35} strokeWidth="7" /><path d={d} stroke={color} strokeWidth="4.6" /></g>

const Stick = ({ x, y, r = 11, hex = KEY, hollow, well = true }: { x: number; y: number; r?: number; hex?: string; hollow?: boolean; well?: boolean }) => (
  <g>
    {well && <circle cx={x} cy={y} r={r * 1.32} fill="#000" fillOpacity=".34" />}
    <Lit><circle cx={x} cy={y} r={r} fill={hex} stroke="#000" strokeOpacity=".5" /></Lit>
    {hollow === undefined
      ? <circle cx={x} cy={y} r={r * 0.64} fill="#000" fillOpacity=".12" stroke="#fff" strokeOpacity=".22" />
      : hollow
        ? <><circle cx={x} cy={y} r={r * 0.7} fill="#000" fillOpacity=".45" /><path d={`M${x - r * 0.55} ${y + r * 0.3}a${r * 0.65} ${r * 0.65} 0 0 0 ${r * 1.1} 0`} fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.3" /></>
        : <ellipse cx={x - r * 0.25} cy={y - r * 0.3} rx={r * 0.42} ry={r * 0.3} fill="#fff" fillOpacity=".4" />}
  </g>
)

const plus = (x: number, y: number, r: number, w: number) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`
function Cross({ x, y, r = 11, hex = KEY, kind = 'plus' }: { x: number; y: number; r?: number; hex?: string; kind?: string }) {
  const pen = { stroke: isDark(hex) ? '#fff' : '#000', strokeOpacity: isDark(hex) ? 0.32 : 0.4, strokeWidth: 0.9, strokeLinejoin: 'round' as const }
  if (kind === 'sony') {
    const arm = (turn: number) => <path key={turn} transform={`rotate(${turn} ${x} ${y})`} d={`M${x - r * 0.34} ${y - r * 1.05}h${r * 0.68}v${r * 0.5}l${-r * 0.34} ${r * 0.36}l${-r * 0.34} ${-r * 0.36}z`} fill={hex} {...pen} />
    return <g><circle cx={x} cy={y} r={r * 1.32} fill="#000" fillOpacity=".1" />{[0, 90, 180, 270].map(arm)}</g>
  }
  if (kind === 'disc' || kind === 'lift')
    return (
      <g>
        <Lit><circle cx={x} cy={y} r={r * 1.25} fill={kind === 'lift' ? '#c6c9cf' : hex} stroke="#000" strokeOpacity=".5" /></Lit>
        {kind === 'lift' && <path d={`M${x - r * 1.75} ${y + r * 0.5}a${r * 1.85} ${r * 1.85} 0 0 0 ${r * 1.7} ${r * 1.35}m-4.4-3.2l4.6 3.3-4.8 2.6`} fill="none" stroke={MARK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />}
        <Lit><path d={plus(x, y, r * 1.05, r * 0.33)} fill={kind === 'lift' ? '#e3e5e9' : hex} {...pen} strokeWidth="1.2" /></Lit>
      </g>
    )
  if (kind === 'dish')
    return (
      <g>
        <circle cx={x} cy={y} r={r * 1.25} fill={hex} stroke="#fff" strokeOpacity=".4" />
        {[45, 135, 225, 315].map((a) => <path key={a} transform={`rotate(${a} ${x} ${y})`} d={`M${x} ${y - 1}L${x - r * 0.5} ${y - r * 1.02}a${r * 1.1} ${r * 1.1} 0 0 1 ${r} 0z`} fill="#fff" fillOpacity={a > 180 ? 0.1 : 0.34} />)}
        <path d={plus(x, y, r * 1.1, r * 0.24)} fill={hex} {...pen} />
      </g>
    )
  return <g><path d={plus(x, y + 1, r * 1.1, r * 0.42)} fill="#000" fillOpacity=".25" /><Lit><path d={plus(x, y, r, r * 0.35)} fill={hex} {...pen} /></Lit></g>
}

/** Vier Tasten im Kreuz: oben, links, rechts, unten */
function Four({ x, y, gap = 10, r = 5.6, colors, signs }: { x: number; y: number; gap?: number; r?: number; colors: string[]; signs?: string[] }) {
  const at: Point[] = [[x, y - gap], [x - gap, y], [x + gap, y], [x, y + gap]]
  return <>{at.map(([a, b], i) => <g key={i}><Lit><circle cx={a} cy={b} r={r} fill={colors[i % colors.length]} stroke={isDark(colors[i % colors.length]) ? '#fff' : '#000'} strokeOpacity=".35" /></Lit>{signs && <circle cx={a} cy={b} r={r * 0.4} fill="none" stroke={signs[i % signs.length]} strokeWidth="1.5" />}</g>)}</>
}

/** Die vier Zeichen der PlayStation-Tasten */
function Shapes({ x, y, gap = 11, r = 5.8, hex, bright }: { x: number; y: number; gap?: number; r?: number; hex: string; bright?: string }) {
  const s = r * 0.46
  const pen = (color: string) => ({ fill: 'none', stroke: bright ?? color, strokeWidth: 1.4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const })
  const key = (a: number, b: number) => <Lit><circle cx={a} cy={b} r={r} fill={hex} stroke={isDark(hex) ? '#fff' : '#000'} strokeOpacity=".35" /></Lit>
  return (
    <g>
      {key(x, y - gap)}<path d={`M${x} ${y - gap - s}l${s * 1.1} ${s * 1.8}h${-s * 2.2}z`} {...pen('#3fb59a')} />
      {key(x + gap, y)}<circle cx={x + gap} cy={y} r={s} {...pen('#e0525f')} />
      {key(x, y + gap)}<path d={`M${x - s} ${y + gap - s}l${2 * s} ${2 * s}m0 ${-2 * s}l${-2 * s} ${2 * s}`} {...pen('#6f93d8')} />
      {key(x - gap, y)}<rect x={x - gap - s} y={y - s} width={2 * s} height={2 * s} {...pen('#d98bbd')} />
    </g>
  )
}

/** Schultertasten schauen hinter dem Gehäuse hervor */
const Shoulders = ({ y, x = 56, w = 34, h = 16, hex }: { y: number; x?: number; w?: number; h?: number; hex: string }) => (
  <>{[x, 200 - x].map((cx) => <Lit key={cx}><rect x={cx - w / 2} y={y} width={w} height={h} rx="6" fill={hex} {...rim(hex)} /></Lit>)}</>
)
const Pill = ({ x, y, w = 9, h = 3.6, fill = KEY }: { x: number; y: number; w?: number; h?: number; fill?: string }) => <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill={fill} stroke={isDark(fill) ? '#fff' : '#000'} strokeOpacity=".28" strokeWidth=".7" />
const Dot = ({ x, y, r = 2.4, fill = KEY }: { x: number; y: number; r?: number; fill?: string }) => <circle cx={x} cy={y} r={r} fill={fill} stroke={isDark(fill) ? '#fff' : '#000'} strokeOpacity=".3" strokeWidth=".7" />

/** Buchsen, von vorne und vergrößert */
const PORTS: Record<string, () => ReactNode> = {
  usbc: () => <><rect x="-9" y="-3.8" width="18" height="7.6" rx="3.8" fill="#17181b" /><path d="M-5 0h10" stroke="#8a8e98" strokeWidth="1.7" /></>,
  micro: () => <><path d="M-8-3h16v3l-2.4 2.6H-5.6L-8 0z" fill="#17181b" stroke="#17181b" strokeLinejoin="round" /><path d="M-4.6-.6h9.2" stroke="#8a8e98" strokeWidth="1.1" /></>,
  mini: () => <><path d="M-6.4-5.4h12.8v5.6l-1.8 2v2.8H-4.6V2.2l-1.8-2z" fill="#17181b" stroke="#17181b" strokeLinejoin="round" /><path d="M-3.4-1h6.8" stroke="#8a8e98" strokeWidth="2.4" /></>,
  normal: () => <><circle r="6" fill="#d5d7dc" stroke="#000" strokeOpacity=".4" strokeWidth=".8" /><circle r="3.5" fill="#17181b" /></>,
  small: () => <><circle r="3.7" fill="#d5d7dc" stroke="#000" strokeOpacity=".4" strokeWidth=".8" /><circle r="1.9" fill="#17181b" /></>,
}
const Port = ({ kind, x, y }: { kind: string; x: number; y: number }) => <g transform={`translate(${x} ${y})`}><rect x="-13" y="-9" width="26" height="18" rx="6" fill="#a9adb6" stroke="#000" strokeOpacity=".3" />{PORTS[kind]()}</g>
/** Bekannte Buchsen in einer Reihe unter dem Gerät */
function Ports({ kinds, y = 149 }: { kinds: (string | undefined)[]; y?: number }) {
  const list = kinds.filter((k): k is string => !!k && k in PORTS)
  return <>{list.map((k, i) => <Port key={i} kind={k} x={100 + (i - (list.length - 1) / 2) * 32} y={y} />)}</>
}

/* ---------- PlayStation ---------- */

/** Beschriftung nur als Balken, Länge und Zahl je nach Schriftzug */
function Lettering({ mark, ink }: { mark: string | undefined; ink: string }) {
  if (mark === 'ds2') return <><rect x="84" y="55" width="24" height="3.4" rx="1" fill="#4d86e8" /><rect x="110" y="53" width="6" height="5.4" rx="1" fill="#4d86e8" /></>
  if (mark === 'ds3') return <><rect x="84" y="53.6" width="24" height="3.2" rx="1" fill={ink} fillOpacity=".85" /><rect x="110" y="52.4" width="5.6" height="4.6" rx="1" fill={ink} fillOpacity=".85" /><rect x="90" y="59" width="20" height="2.4" rx="1" fill={ink} fillOpacity=".55" /></>
  if (mark === 'six') return <rect x="89" y="55" width="22" height="2.6" rx="1" fill={ink} fillOpacity=".75" />
  if (mark === 'psone') return <><rect x="89" y="64" width="9" height="3.6" rx="1.4" fill="#7e74b8" /><rect x="100" y="64" width="11" height="3.6" rx="1.4" fill="#7e74b8" /></>
  if (mark === 'ps') return <rect x="86" y="64" width="28" height="3" rx="1" fill={ink} fillOpacity=".55" />
  return null
}

function PsPad({ trait, hex = PLAIN }: Props) {
  const middle = trait('middle')
  if (middle === 'touch') return <PsTouch trait={trait} hex={hex} />
  const ink = inkOn(hex)
  const sticks = middle !== 'two'
  const hollow = trait('tops') === 'hollow'
  const mark = trait('mark')
  const cable = middle === 'ps' ? undefined : trait('cable') ?? (middle ? 'gray' : undefined)
  const wire = cable === 'black' ? '#2b2c30' : '#a5a6a3'
  const lilac = mark === 'psone'
  const key = lilac ? '#8d88ab' : isDark(hex) ? '#3b3d43' : '#8b8d91'
  const button = lilac ? '#77719b' : KEY
  const shape = hollow ? SHAPES.long : SHAPES.sony
  const up = hollow ? -4 : 0
  return (
    <g>
      <Floor y={hollow ? 152 : 147} />
      {cable && <Cord d={`M100 ${50 + up}C100 34 104 26 100 6`} color={wire} />}
      {trait('bead') === 'yes' && <Lit round><rect x="94" y="12" width="13" height="20" rx="4" fill={wire} {...LINE} /></Lit>}
      <Shoulders y={30 + up} x={58} hex={isDark(hex) ? '#3b3d43' : key} />
      {hollow && [58, 142].map((x) => <path key={x} d={`M${x - 12} ${33}h24M${x - 12} ${30}h24`} stroke="#fff" strokeOpacity=".55" strokeWidth="1.2" />)}
      <Lit><path d={shape} fill={hex} {...rim(hex)} /></Lit>
      {[58, 142].map((x) => <circle key={x} cx={x} cy={68 + up} r="21" fill="#000" fillOpacity=".07" stroke="#000" strokeOpacity=".14" />)}
      <Cross x={58} y={68 + up} r={13} hex={button} kind="sony" />
      <Shapes x={142} y={68 + up} r={5.9} gap={11.5} hex={button} />
      <Pill x={90} y={75 + up} w={8} fill={button} /><path d={`M107 ${72.6 + up}l7 2.6-7 2.6z`} fill={button} />
      <Lettering mark={mark} ink={ink} />
      {sticks && <><Stick x={76} y={98 + up} hex={lilac ? '#6e6890' : KEY} hollow={trait('tops') ? hollow : undefined} /><Stick x={124} y={98 + up} hex={lilac ? '#6e6890' : KEY} hollow={trait('tops') ? hollow : undefined} /></>}
      {middle === 'analog' && <><Lit><rect x="93" y={hollow ? 86 : 91} width="14" height="6.6" rx="3" fill={button} stroke={hollow ? '#fff' : '#000'} strokeOpacity=".7" /></Lit><circle cx="100" cy={82 + up} r="1.7" fill="#b3242c" stroke="#fff" strokeOpacity=".3" strokeWidth=".6" /></>}
      {middle === 'ps' && <><Lit><circle cx="100" cy="93" r="6.6" fill="#4a4d55" stroke="#d5d7dc" strokeWidth="1.2" /></Lit><path d="M97.4 95.4l2.4-5.4 2.8 5.4z" fill="#d5d7dc" /></>}
      <Ports kinds={[trait('usb')]} />
    </g>
  )
}

function PsTouch({ trait, hex = PLAIN }: Props) {
  // Ohne eindeutige Antwort bleibt es beim DualShock 4
  const five = trait('lamp') === 'pad' || trait('usb') === 'usbc' || trait('rear') === 'yes'
  const slit = trait('slit') === 'yes'
  if (five) {
    const dark = isDark(hex)
    const face = dark ? '#1b1c1f' : '#2b2d32'
    const edge = trait('rear') === 'yes'
    return (
      <g>
        <Floor y={150} />
        <Shoulders y={26} x={53} w={36} hex="#3b3d43" />
        <Lit><path d={SHAPES.ds5} fill={hex} {...rim(hex)} /></Lit>
        {/* Schwarzes Mittelteil bis zwischen die Sticks */}
        <path d="M58 80Q66 84 70 78L76 70H124L130 78Q134 84 142 80Q148 92 139 108Q134 116 126 109H74Q66 116 61 108Q52 92 58 80z" fill={face} stroke={dark ? EDGE : '#000'} strokeOpacity=".4" />
        <path d="M69 39H131L126 72Q125 77 120 77H80Q75 77 74 72z" fill={edge ? '#18191c' : hex} stroke="#000" strokeOpacity=".35" />
        {edge && <path d="M76 46h48M78 54h44M79 62h42M80 70h40" stroke="#fff" strokeOpacity=".3" strokeWidth="2.4" strokeDasharray="2 3.6" />}
        {/* Leuchtstreifen links und rechts am Tastfeld */}
        <path d="M67 40l5 33M133 40l-5 33" fill="none" stroke="#4fa8ff" strokeWidth="2.6" strokeLinecap="round" />
        <Pill x={62} y={47} w={3.4} h={8} fill={dark ? '#6a6d75' : '#8a8e98'} /><Pill x={138} y={47} w={3.4} h={8} fill={dark ? '#6a6d75' : '#8a8e98'} />
        <Cross x={43} y={66} r={12} hex={dark ? '#3b3d43' : '#d5d7dc'} kind="sony" />
        <Shapes x={157} y={66} r={5.6} gap={10.5} hex={dark ? '#3b3d43' : '#e6e7ea'} bright={dark ? '#c9ccd3' : '#7d818b'} />
        <Stick x={74} y={95} r={11.5} /><Stick x={126} y={95} r={11.5} />
        <path d="M95 89h10M97 92.5h6" stroke="#d5d7dc" strokeWidth="1.8" strokeLinecap="round" /><Pill x={100} y={100} w={9} h={2.6} fill="#6a6d75" />
        {edge && [74, 126].map((x) => <g key={x}><rect x={x - 6} y="111.5" width="12" height="5" rx="2.5" fill="#4a4d55" stroke="#fff" strokeOpacity=".7" /></g>)}
        <Ports kinds={[trait('usb')]} y={150} />
      </g>
    )
  }
  return (
    <g>
      <Floor y={146} />
      <Shoulders y={29} x={54} w={32} hex="#3b3d43" />
      {trait('lamp') === 'back' && <path d="M78 38h44" stroke="#4fa8ff" strokeWidth="6" strokeLinecap="round" />}
      <Lit><path d={SHAPES.ds4} fill={hex} {...rim(hex)} /></Lit>
      <path d="M72 42H128V68Q128 74 122 74H78Q72 74 72 68z" fill={isDark(hex) ? '#1d1e21' : '#3a3c42'} stroke={isDark(hex) ? EDGE : '#000'} strokeOpacity=".6" />
      {slit && <><rect x="74" y="45" width="52" height="4" rx="1.6" fill="#8fd0ff" /><rect x="74" y="45" width="52" height="4" rx="1.6" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth=".7" /></>}
      <Pill x={67} y={51} w={3} h={8} /><Pill x={133} y={51} w={3} h={8} />
      <Cross x={46} y={68} r={12} kind="sony" />
      <Shapes x={154} y={68} r={5.6} gap={10.5} hex={KEY} />
      {range(3).map((i) => <path key={i} d={`M92 ${79 + i * 3}h16`} stroke={inkOn(hex)} strokeOpacity=".5" strokeWidth="1.4" strokeDasharray="1.4 2.2" />)}
      <Stick x={74} y={95} r={11.5} hollow={undefined} /><Stick x={126} y={95} r={11.5} hollow={undefined} />
      <Dot x={100} y={96} r={4.4} fill="#4a4d55" />
      <Ports kinds={[trait('usb')]} />
    </g>
  )
}

function Ps({ trait, hex = PLAIN }: Props) {
  const form = trait('form')
  const usb = trait('usb')
  if (form === 'wand')
    return (
      <g>
        <Floor y={148} rx={34} />
        <Lit><rect x="82" y="42" width="36" height="100" rx="17" fill={hex} {...rim(hex)} /></Lit>
        <Lit><circle cx="100" cy="29" r="23" fill="#eceae4" {...LINE} /></Lit><ellipse cx="92" cy="21" rx="7" ry="5" fill="#fff" fillOpacity=".8" />
        <rect x="86" y="47" width="28" height="7" rx="3.5" fill="#17181b" />
        <Shapes x={100} y={76} gap={10} r={3.6} hex={KEY} />
        <Lit><rect x="93.5" y="64" width="13" height="24" rx="6.5" fill="#55585f" stroke="#fff" strokeOpacity=".45" /></Lit>
        <Dot x={100} y={102} r={3.8} fill="#6a6d75" />
        <Ports kinds={[usb]} y={129} />
      </g>
    )
  if (form === 'nav')
    return (
      <g>
        <Floor y={148} rx={38} />
        <Shoulders y={14} x={100} w={36} hex="#4a4d55" />
        <Lit><path d="M100 22C124 22 132 38 128 60C125 76 122 88 121 112C120 136 114 144 100 144S80 136 79 112C78 88 75 76 72 60C68 38 76 22 100 22z" fill={hex} {...rim(hex)} /></Lit>
        <Stick x={100} y={46} r={13} /><Cross x={100} y={82} r={11} kind="sony" />
        {[[82, 66], [118, 66]].map(([x, y]) => <Dot key={x} x={x} y={y} r={4.2} />)}
        <Dot x={100} y={104} r={3.6} fill="#6a6d75" />
        <Ports kinds={[usb]} y={128} />
      </g>
    )
  if (form === 'orb')
    return (
      <g>
        <Floor y={150} rx={74} />
        {[0, 1].map((i) => (
          <g key={i} transform={i ? 'matrix(-1 0 0 1 200 0)' : undefined}>
            <ellipse cx="52" cy="78" rx="38" ry="52" fill="none" stroke={EDGE} strokeWidth="13.6" transform="rotate(14 52 78)" /><ellipse cx="52" cy="78" rx="38" ry="52" fill="none" stroke="#3f424a" strokeWidth="10.6" transform="rotate(14 52 78)" />
            <Lit><path d="M36 42C44 32 66 32 72 44C76 54 72 66 67 74C62 88 62 110 56 122C50 132 38 128 38 116C38 98 40 84 36 72C32 60 30 50 36 42z" fill={hex} {...rim(hex)} /></Lit>
            <Stick x={48} y={52} r={8} /><Dot x={63} y={48} r={3.4} /><Dot x={61} y={59} r={3.4} /><Dot x={52} y={72} r={2.6} fill="#8a8e98" />
          </g>
        ))}
      </g>
    )
  if (form === 'disc')
    return (
      <g>
        <Floor y={146} rx={66} />
        <Lit><path d="M136 88h30a12 12 0 0 1 0 24h-30z" fill={hex} {...rim(hex)} /></Lit>
        <Lit><circle cx="88" cy="80" r="62" fill={hex} {...rim(hex)} /></Lit>
        {range(8).map((i) => <Lit key={i}><path transform={`rotate(${i * 45} 88 80)`} d="M70 24a59 59 0 0 1 36 0l-9 24a34 34 0 0 0-18 0z" fill="#e3e5e9" stroke="#000" strokeOpacity=".38" /></Lit>)}
        <Lit><circle cx="88" cy="80" r="26" fill="#d3d5da" stroke="#000" strokeOpacity=".35" /></Lit>
        <Stick x={168} y={100} r={15} />
      </g>
    )
  return <PsPad trait={trait} hex={hex} />
}

/* ---------- Xbox ---------- */

/** Rundes Zeichen in der Mitte, nur angedeutet */
const Guide = ({ x, y, r, fill = '#e6e8ec' }: { x: number; y: number; r: number; fill?: string }) => <><Lit><circle cx={x} cy={y} r={r} fill={fill} stroke="#000" strokeOpacity=".45" /></Lit><path d={`M${x - r * 0.45} ${y + r * 0.5}Q${x - r * 0.1} ${y - r * 0.1} ${x} ${y - r * 0.2}Q${x + r * 0.1} ${y - r * 0.1} ${x + r * 0.45} ${y + r * 0.5}`} fill="none" stroke="#4a4d55" strokeWidth={r * 0.2} strokeLinecap="round" /></>

const ABXY = ['#e2b62f', '#3f78d8', '#d63a3a', '#58ab46']

function Xb({ trait, hex = PLAIN }: Props) {
  const middle = trait('middle')
  const wire = trait('wire') === 'yes'
  const ink = inkOn(hex)
  if (middle === 'domes')
    return (
      <g>
        <Floor y={132} rx={92} />
        <Lit><rect x="4" y="38" width="192" height="92" rx="13" fill={hex} {...rim(hex)} /></Lit>
        {[90, 152].map((x) => <g key={x}><circle cx={x} cy="84" r="30.5" fill="#000" fillOpacity=".3" /><Lit><circle cx={x} cy="84" r="28.5" fill="#2a2b2f" stroke="#fff" strokeOpacity=".3" /></Lit><ellipse cx={x - 9} cy="73" rx="10" ry="7" fill="#fff" fillOpacity=".16" /></g>)}
        <Cross x={32} y={100} r={14} /><Dot x={22} y={56} r={5.4} /><Pill x={40} y={54} w={9} /><Pill x={40} y={63} w={9} />
        {range(12).map((i) => <circle key={i} cx={28 + i * 13} cy="42.5" r="2.1" fill="#17181b" stroke="#8a8e98" strokeWidth=".7" />)}
      </g>
    )
  if (middle === 'emblem' || trait('bw')) {
    const big = trait('bw') === 'above'
    const y = big ? 0 : 4
    const [bx, by] = big ? [146, 74] : [144, 66]
    return (
      <g>
        <Floor y={big ? 150 : 146} />
        {wire && <Cord d="M100 40C98 26 104 20 100 4" color="#33473a" />}
        <Shoulders y={big ? 18 : 28} x={52} w={30} h={20} hex="#3b3d43" />
        <Lit><path d={big ? SHAPES.duke : SHAPES.small} fill={hex} {...rim(hex)} /></Lit>
        <Lit><circle cx="100" cy={big ? 64 : 62} r={big ? 24 : 14} fill="#2f3b33" stroke="#8a8e98" strokeWidth="2" /></Lit>
        <path d={big ? 'M88 76Q97 62 100 60Q103 62 112 76' : 'M93 69Q98 61 100 60Q102 61 107 69'} fill="none" stroke="#8fd060" strokeWidth={big ? 5 : 3.2} strokeLinecap="round" />
        <Stick x={48} y={60 + y} r={11} /><Stick x={big ? 126 : 122} y={big ? 100 : 98} r={11} />
        <Cross x={big ? 70 : 76} y={big ? 97 : 96} r={10} kind="disc" hex="#3b3d43" />
        <Four x={bx} y={by} gap={9.6} r={5} colors={ABXY} />
        {(big ? [[138, 51], [150, 46]] : [[150, 88], [162, 84]]).map(([a, b], i) => <circle key={i} cx={a} cy={b} r="4.6" fill={i ? '#f1f1f0' : '#0c0c0e'} stroke="#8a8e98" strokeWidth="1.3" />)}
        <Pill x={big ? 42 : 46} y={big ? 84 : 88} w={7} /><Pill x={big ? 52 : 56} y={big ? 90 : 93} w={7} />
      </g>
    )
  }
  const old = middle === 'ring'
  const extra = trait('extra')
  const elite = trait('rear') === 'yes'
  const cross = trait('cross') ?? (old ? 'disc' : 'plus')
  const accent = trait('accent')
  const tone = old ? (accent === 'same' ? hex : '#83878f') : KEY
  const jack = trait('jack')
  return (
    <g>
      <Floor y={146} />
      {wire && <Cord d="M100 40C98 26 104 20 100 4" color={isDark(hex) ? '#2b2c30' : '#b9bcc2'} />}
      {/* Hebel auf der Rückseite schauen unten heraus */}
      {elite && [[62, 118, 24], [74, 112, 14], [126, 112, -14], [138, 118, -24]].map(([x, y, a]) => <Lit key={x}><rect x={x - 3.6} y={y - 12} width="7.2" height="31" rx="3.6" fill="#c3c6cc" stroke="#000" strokeOpacity=".5" transform={`rotate(${a} ${x} ${y})`} /></Lit>)}
      <Shoulders y={26} x={56} w={38} h={18} hex={old ? '#8b8e95' : isDark(hex) ? '#3b3d43' : hex} />
      <Lit><path d={SHAPES.xbox} fill={hex} {...rim(hex)} /></Lit>
      {elite && <path d="M27 78C19 104 12 126 21 136C32 145 47 126 57 113C52 104 40 92 27 78zM173 78C181 104 188 126 179 136C168 145 153 126 143 113C148 104 160 92 173 78z" fill="#000" fillOpacity=".34" />}
      {middle === 'gloss' && <><path d="M76 36.6Q100 39.6 124 36.6L117 64Q100 73 83 64z" fill="#121315" stroke="#9a9ea8" strokeWidth="1.2" /><path d="M80 39.6Q100 42 112 39.6L98 65Q90 66 85 62z" fill="#fff" fillOpacity=".24" /></>}
      {old ? (
        <>
          <Lit><circle cx="100" cy="66" r="12.4" fill="#d3d6db" stroke="#000" strokeOpacity=".35" /></Lit>
          {[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a} 100 66)`} d="M102 56a10 10 0 0 1 8 8" fill="none" stroke={a === 270 ? '#7ed957' : '#8f959e'} strokeWidth="2.6" />)}
          <Guide x={100} y={66} r={7.2} fill={accent === 'same' ? '#f7f8fa' : '#c3c6cc'} />
        </>
      ) : (
        <Guide x={100} y={53} r={7.4} fill={middle === 'flush' && isDark(hex) ? '#d5d7dc' : '#eceef2'} />
      )}
      <Pill x={old ? 82 : 90} y={old ? 66 : 70} w={old ? 7 : 5.4} h={old ? 4.4 : 5.4} fill={old ? '#a9adb6' : KEY} /><Pill x={old ? 118 : 110} y={old ? 66 : 70} w={old ? 7 : 5.4} h={old ? 4.4 : 5.4} fill={old ? '#a9adb6' : KEY} />
      {extra === 'share' && <><rect x="94" y="77" width="12" height="7.4" rx="2.6" fill={KEY} stroke="#fff" strokeOpacity=".5" strokeWidth=".7" /><path d="M100 82.6v-3.8m-1.9 1.7l1.9-1.9 1.9 1.9" fill="none" stroke="#fff" strokeWidth="1.1" strokeLinecap="round" /></>}
      {extra === 'profile' && <><rect x="94.5" y="76" width="11" height="5" rx="2.5" fill="#8a8e98" stroke="#000" strokeOpacity=".5" strokeWidth=".7" />{[96, 100, 104].map((x) => <circle key={x} cx={x} cy="85.6" r="1.2" fill={ink} />)}</>}
      {extra === 'switch' && <><rect x="92" y="76" width="16" height="6.6" rx="3.3" fill="#0f1012" stroke="#c3c6cc" strokeWidth="1" /><circle cx="96" cy="79.3" r="2.4" fill="#dfe1e5" /></>}
      <Stick x={53} y={66} r={11.5} hex={tone} /><Stick x={122} y={92} r={11.5} hex={tone} />
      <Cross x={78} y={92} r={10} kind={cross} hex={cross === 'dish' && elite ? '#8f949d' : tone} />
      {old
        ? <Four x={147} y={66} gap={10} r={5.4} colors={cross === 'lift' ? ['#8f949d', '#7d828b', '#9ea3ab', '#868b94'] : ABXY} />
        : <Four x={147} y={66} gap={10} r={5.4} colors={['#26272b']} signs={ABXY} />}
      <Ports kinds={[trait('usb') === 'none' ? undefined : trait('usb'), jack === 'none' ? undefined : jack]} />
    </g>
  )
}

/* ---------- Nintendo ---------- */

/** Tasten rechts, je nach Baureihe */
function Keys({ kind, x, y, hex, scale = 1 }: { kind: string | undefined; x: number; y: number; hex: string; scale?: number }) {
  const s = scale
  const dot = (dx: number, dy: number, r: number, fill: string) => <Lit key={`${dx} ${dy}`}><circle cx={x + dx * s} cy={y + dy * s} r={r * s} fill={fill} stroke={isDark(fill) ? '#fff' : '#000'} strokeOpacity=".35" /></Lit>
  switch (kind) {
    case 'two': return <>{dot(-9, 3, 7, '#c4282f')}{dot(10, 3, 7, '#c4282f')}</>
    case 'color': return <><ellipse cx={x} cy={y} rx={24 * s} ry={24 * s} fill="#000" fillOpacity=".16" /><Four x={x} y={y} gap={12 * s} r={6.4 * s} colors={[RAINBOW.top, RAINBOW.left, RAINBOW.right, RAINBOW.bottom]} /></>
    case 'lilac': return <><ellipse cx={x} cy={y} rx={24 * s} ry={24 * s} fill="#000" fillOpacity=".16" /><Four x={x} y={y} gap={12 * s} r={6.4 * s} colors={['#b3a4dc', '#b3a4dc', '#5b3f9b', '#5b3f9b']} />{[[0, -12], [-12, 0]].map(([dx, dy]) => <circle key={dx} cx={x + dx * s} cy={y + dy * s} r={3.8 * s} fill="#000" fillOpacity=".2" />)}</>
    case 'c': return <>{[[0, -9], [-9, 0], [9, 0], [0, 9]].map(([dx, dy], i) => <g key={i}>{dot(dx + 7, dy - 8, 4.6, GOLD)}<path transform={`translate(${x + (dx + 7) * s} ${y + (dy - 8) * s}) rotate(${[0, 270, 90, 180][i]}) scale(${s})`} d="M0-2.3l2 3.4h-4z" fill="#6b5410" /></g>)}{dot(-13, 1, 5.8, '#3f9b52')}{dot(-4, 12, 5.8, '#3560c4')}</>
    case 'big': return <>{dot(0, 0, 9.4, '#2fa89a')}{dot(-13, 10, 5, '#cf2f38')}<path d={`M${x - 8 * s} ${y - 15 * s}q${11 * s} ${-7 * s} ${19 * s} ${2 * s}M${x + 15 * s} ${y - 6 * s}q${5 * s} ${9 * s} ${-3 * s} ${17 * s}`} fill="none" stroke="#000" strokeOpacity=".4" strokeWidth={7.6 * s} strokeLinecap="round" /><path d={`M${x - 8 * s} ${y - 15 * s}q${11 * s} ${-7 * s} ${19 * s} ${2 * s}M${x + 15 * s} ${y - 6 * s}q${5 * s} ${9 * s} ${-3 * s} ${17 * s}`} fill="none" stroke="#c9ccd1" strokeWidth={5.8 * s} strokeLinecap="round" /></>
    case 'row': return <>{dot(-17, 7, 6.6, '#5b5e66')}{dot(0, 1, 6.6, '#5b5e66')}{dot(17, -5, 6.6, '#5b5e66')}</>
    default: return <Four x={x} y={y} gap={10 * s} r={5.4 * s} colors={[isDark(hex) ? '#4a4d55' : '#e9eaed']} />
  }
}

/** Seite mit Stecker, vergrößert neben dem Kabel */
function Plug({ kind, x = 100, y = 14 }: { kind: string; x?: number; y?: number }) {
  if (kind === 'wii') return <g><Lit><rect x={x - 11} y={y - 13} width="22" height="15" rx="3" fill="#e3e5e9" stroke="#000" strokeOpacity=".5" /></Lit><rect x={x - 7} y={y - 9} width="14" height="6" rx="1" fill="#55585f" /><path d={`M${x - 14} ${y - 6}v8M${x + 14} ${y - 6}v8`} stroke="#8a8e98" strokeWidth="3" strokeLinecap="round" /></g>
  return <g><Lit><path d={`M${x - 27} ${y - 12}h48a7 7 0 0 1 0 14h-48z`} fill="#55585f" stroke="#c9ccd3" strokeWidth="1" /></Lit>{range(7).map((i) => <circle key={i} cx={x - 21 + i * 6.8} cy={y - 5} r="2" fill="#0c0c0e" stroke="#c9ccd3" strokeWidth=".7" />)}</g>
}

function NinPad({ trait, hex = PLAIN }: Props) {
  const keys = trait('keys')
  const layout = trait('layout')
  const wire = trait('wire') === 'yes'
  const cord = isDark(hex) ? '#2b2c30' : '#6b6e76'
  const power = trait('power')
  const port = <Ports kinds={[power]} />
  if (keys === 'big')
    return (
      <g>
        <Floor y={148} />
        {wire && <Cord d="M100 48C98 32 104 24 100 4" color="#3a3c42" />}
        <Shoulders y={24} x={58} w={32} h={20} hex={isDark(hex) ? '#6a6d75' : '#b9bcc2'} />
        <Lit><path d={SHAPES.cube} fill={hex} {...rim(hex)} /></Lit>
        <circle cx="54" cy="65" r="19" fill="#000" fillOpacity=".13" /><circle cx="146" cy="66" r="23" fill="#000" fillOpacity=".1" />
        <Stick x={54} y={65} r={11} hex="#b9bcc2" /><Stick x={122} y={95} r={9.6} hex={GOLD} />
        <Cross x={78} y={95} r={9.6} hex="#b9bcc2" /><Keys kind="big" x={146} y={66} hex={hex} />
        <Dot x={100} y={68} r={3.4} fill="#c9ccd1" />
        {power === 'aa' && <><Lit><rect x="88" y="82" width="24" height="13" rx="3" fill="#8a8e98" stroke="#000" strokeOpacity=".4" /></Lit><circle cx="96" cy="88.5" r="4" fill="#3a3c42" /><rect x="103" y="85.5" width="6" height="6" rx="1.5" fill="#ee8a2c" /></>}
        {power === 'usbc' && <><Dot x={86} y={57} r={2.6} fill="#e9eaed" /><rect x="111.4" y="54.6" width="5" height="5" rx="1.2" fill="#e9eaed" /></>}
        {power === 'usbc' && port}
      </g>
    )
  if (layout === undefined && keys === 'two')
    return (
      <g>
        <Floor y={142} />
        {wire && <Cord d="M100 58C98 40 104 28 100 6" />}
        <Lit><path d={SHAPES.max} fill={hex} {...rim(hex)} /></Lit>
        <path d="M76 62h48l-6 28H82z" fill={DARK} fillOpacity=".85" />
        <circle cx="52" cy="76" r="18" fill={DARK} /><Lit><circle cx="55" cy="74" r="9" fill="#c4282f" stroke="#fff" strokeOpacity=".4" /></Lit>
        <circle cx="148" cy="76" r="20" fill={DARK} /><Keys kind="two" x={148} y={78} hex={hex} scale={0.9} /><Dot x={139} y={67} r={4} fill="#8a8e98" /><Dot x={157} y={67} r={4} fill="#8a8e98" />
        <Pill x={93} y={76} w={9} fill="#c4282f" /><Pill x={107} y={76} w={9} fill="#c4282f" />
      </g>
    )
  const down = layout === 'down'
  const up = layout === 'up'
  const shape = down ? SHAPES.sony : up ? SHAPES.wiiu : SHAPES.pro
  const tone = isDark(hex) ? '#4a4d55' : '#5b5e66'
  const newer = trait('ckey') === 'yes'
  return (
    <g>
      <Floor y={146} />
      {wire && <Cord d="M100 48C98 32 104 24 100 4" color={cord} />}
      <Shoulders y={down ? 31 : 27} x={56} w={34} hex={isDark(hex) ? '#4a4d55' : '#d5d7dc'} />
      <Lit><path d={shape} fill={hex} {...rim(hex)} /></Lit>
      {down
        ? <><Cross x={57} y={68} r={12} hex={tone} /><Keys kind="plain" x={143} y={68} hex={hex} scale={1.1} /><Stick x={77} y={94} hex={tone} /><Stick x={123} y={94} hex={tone} /></>
        : up
          ? <><Stick x={50} y={60} r={10.5} hex={tone} /><Stick x={150} y={60} r={10.5} hex={tone} /><Cross x={58} y={90} r={11} hex={tone} /><Keys kind="plain" x={142} y={90} hex={hex} /></>
          : <><Stick x={54} y={64} hex={tone} />{newer && <circle cx="54" cy="64" r="13.4" fill="none" stroke="#c9ccd1" strokeWidth="1.6" />}<Stick x={122} y={92} hex={tone} />{newer && <circle cx="122" cy="92" r="13.4" fill="none" stroke="#c9ccd1" strokeWidth="1.6" />}<Cross x={78} y={92} r={10} hex={tone} /><Keys kind="plain" x={146} y={64} hex={hex} /></>}
      <path d={`M84 ${down ? 68 : 54}h7`} stroke={inkOn(hex)} strokeOpacity=".75" strokeWidth="2.2" /><path d={`M109 ${down ? 68 : 54}h7m-3.5-3.5v7`} stroke={inkOn(hex)} strokeOpacity=".75" strokeWidth="2.2" />
      {!down && !up && <><Dot x={110} y={66} r={3.4} fill="#8a8e98" /><rect x="86.6" y="62.6" width="6.4" height="6.4" rx="1.6" fill="#8a8e98" /></>}
      {up && <Dot x={100} y={76} r={3.6} fill="#8a8e98" />}
      {newer && <CKey x={110} y={78} />}
      {port}
    </g>
  )
}
/** Taste mit dem Buchstaben C */
const CKey = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-4.6" y="-4.6" width="9.2" height="9.2" rx="2.4" fill="#d5d7dc" stroke="#000" strokeOpacity=".5" strokeWidth=".7" /><path d="M2-1.7a2.5 2.5 0 1 0 0 3.4" fill="none" stroke="#1b1c1f" strokeWidth="1.4" strokeLinecap="round" /></g>

function JoyCon({ trait, hex = PLAIN }: Props) {
  const right = trait('side') === 'plus'
  const magnet = trait('rail') === 'magnet'
  const body = magnet ? '#2b2d32' : hex
  const known = trait('side') !== undefined
  const h = magnet ? 128 : 116
  const y = 74 - h / 2
  // Immer als linker gezeichnet, der rechte ist gespiegelt
  const path = `M122 ${y}H104a26 26 0 0 0-26 26v${h - 52}a26 26 0 0 0 26 26h18z`
  const tone = magnet ? '#4a4d55' : KEY
  return (
    <g>
      <Floor y={y + h + 6} rx={32} />
      <g transform={right ? 'matrix(-1 0 0 1 200 0)' : undefined}>
        <path d={`M100 ${y - 3}q-22 2-24 24l6 4q2-20 18-23z`} fill="#3b3d43" stroke={EDGE} strokeWidth=".8" />
        <Lit><path d={path} fill={body} {...rim(body)} /></Lit>
        {magnet
          ? <><rect x="122" y={y + 4} width="7" height={h - 8} rx="2" fill={hex} {...LINE} />{[y + 26, y + h - 48].map((a) => <rect key={a} x="123.6" y={a} width="3.8" height="22" rx="1.9" fill="#17181b" />)}</>
          : trait('rail') !== undefined && <><rect x="122" y={y + 3} width="8" height={h - 3} rx="1.5" fill="#17181b" stroke={EDGE} strokeWidth=".9" /><path d={`M126 ${y + 10}v${h - 20}`} stroke="#8a8e98" strokeWidth="2" /></>}
      </g>
      {right
        ? <><Keys kind="plain" x={100} y={y + 34} hex="#000000" scale={0.95} /><g><Stick x={100} y={y + 72} r={9.6} hex={tone} />{magnet && <circle cx="100" cy={y + 72} r="12.4" fill="none" stroke={hex} strokeWidth="3.4" />}</g><Dot x={90} y={y + 95} r={3.6} fill="#8a8e98" />{magnet && <CKey x={90} y={y + 107} s={0.9} />}</>
        : <><Stick x={100} y={y + 34} r={9.6} hex={tone} />{magnet && <circle cx="100" cy={y + 34} r="12.4" fill="none" stroke={hex} strokeWidth="3.4" />}<Keys kind="plain" x={100} y={y + 72} hex="#000000" scale={0.95} /><rect x="107" y={y + 92} width="7" height="7" rx="1.6" fill="#8a8e98" stroke="#000" strokeOpacity=".4" /></>}
      {known && <path d={right ? `M82 ${y + 9}h9m-4.5-4.5v9` : `M109 ${y + 9}h9`} stroke={magnet ? '#fff' : '#17181b'} strokeWidth="3" strokeLinecap="round" />}
    </g>
  )
}

function Nin({ trait, hex = PLAIN }: Props) {
  const form = trait('form')
  const keys = trait('keys')
  const wire = trait('wire') === 'yes'
  const plug = trait('plug')
  const power = trait('power')
  const cord = (d: string, x?: number) => <>{wire && <Cord d={d} color="#3a3c42" />}{wire && plug && <Plug kind={plug} x={x} />}</>
  switch (form) {
    case 'strip':
      return <JoyCon trait={trait} hex={hex} />
    case 'brick':
      return (
        <g>
          <Floor y={126} rx={86} />
          {cord('M100 50C96 36 104 28 100 14')}
          {power === 'console' && <><rect x="60" y="40" width="80" height="9" rx="2" fill="#17181b" stroke={EDGE} /><path d="M68 44.5h64" stroke="#8a8e98" strokeWidth="2" /></>}
          <Lit><rect x="12" y="48" width="176" height="74" rx="5" fill={hex} {...rim(hex)} /></Lit>
          <rect x="20" y="60" width="160" height="54" rx="3" fill={DARK} />
          <Cross x={46} y={88} r={15} hex="#4a4d55" />
          {range(3).map((i) => <rect key={i} x="72" y={64 + i * 8} width="46" height="4.6" rx="1.5" fill="#8f9198" />)}
          <rect x="72" y="88" width="46" height="20" rx="3" fill="#c9c6bf" /><Pill x={84} y={98} w={14} h={5} /><Pill x={106} y={98} w={14} h={5} />
          {[135, 160].map((x) => <g key={x}><rect x={x - 11} y="78" width="22" height="22" rx="3" fill="#c9c6bf" /><Lit><circle cx={x} cy="89" r="8" fill="#c4282f" stroke="#000" strokeOpacity=".4" /></Lit></g>)}
        </g>
      )
    case 'bone': {
      const two = trait('layout') === 'down'
      return (
        <g>
          <Floor y={128} rx={82} />
          {two && wire ? <><Cord d="M100 104C104 124 90 132 100 142" color="#6b6e76" />{plug && <Plug kind={plug} y={154} />}</> : cord('M100 54C96 38 104 30 100 14')}
          {power === 'usbc' && <Port kind="usbc" x={100} y={42} />}
          {keys !== 'two' && <Shoulders y={44} x={50} w={42} h={14} hex="#9a9ca3" />}
          <Lit><path d={SHAPES.bone} fill={hex} {...rim(hex)} /></Lit>
          <circle cx="50" cy="81" r="25" fill="#000" fillOpacity=".09" />
          <Cross x={50} y={two ? 74 : 82} r={two ? 11 : 14} />
          {keys === 'two' ? <><circle cx="151" cy="82" r="26" fill="#000" fillOpacity=".16" /><Keys kind="two" x={151} y={80} hex={hex} scale={1.05} /></> : <Keys kind={keys ?? 'plain'} x={150} y={two ? 74 : 82} hex={hex} scale={two ? 0.95 : 1} />}
          {two
            ? <><Stick x={80} y={92} r={9.4} hex="#b9bcc2" /><Stick x={120} y={92} r={9.4} hex="#b9bcc2" /><Dot x={90} y={68} fill="#8a8e98" /><Dot x={100} y={68} fill="#8a8e98" /><Dot x={110} y={68} fill="#8a8e98" /></>
            : [88, 106].map((x) => <rect key={x} x={x - 3} y="82" width="7" height="13" rx="3" fill={KEY} transform={`rotate(30 ${x} 88)`} />)}
        </g>
      )
    }
    case 'bow':
      return (
        <g>
          <Floor y={134} rx={78} />
          {wire && <Cord d="M100 56C96 40 104 30 100 8" color="#3a3c42" />}
          <Lit><path d={SHAPES.bow} fill={hex} {...rim(hex)} /></Lit>
          <circle cx="46" cy="86" r="22" fill="#000" fillOpacity=".3" stroke="#fff" strokeOpacity=".16" /><Cross x={46} y={86} r={14} hex="#4a4d55" kind="disc" />
          <Keys kind="row" x={148} y={88} hex={hex} /><Pill x={100} y={72} w={14} h={5} fill="#8a8e98" />
          {power === 'usbc' && <Port kind="usbc" x={100} y={44} />}
        </g>
      )
    case 'three':
      return (
        <g>
          <Floor y={150} />
          {wire && <Cord d="M100 38C96 26 104 18 100 2" color="#3a3c42" />}
          {power === 'usbc' && <Port kind="usbc" x={100} y={22} />}
          <Shoulders y={29} x={56} w={38} h={14} hex={isDark(hex) ? '#6a6d75' : hex} />
          <Lit><path d={SHAPES.n64} fill={hex} {...rim(hex)} /></Lit>
          <Cross x={46} y={68} r={13} hex="#5b5e66" /><Keys kind={keys ?? 'c'} x={148} y={72} hex={hex} scale={1.05} />
          <Lit><circle cx="100" cy="62" r="5.4" fill="#cf2f38" stroke="#000" strokeOpacity=".4" /></Lit>
          <path d="M91 88l9-4 9 4 4 9-4 9-9 4-9-4-4-9z" fill="#000" fillOpacity=".3" /><Stick x={100} y={97} r={8.6} hex="#d5d7dc" well={false} />
          {power === 'usbc' && <><Dot x={88} y={48} r={2.6} fill="#8a8e98" /><rect x="109.5" y="45.5" width="5" height="5" rx="1.2" fill="#8a8e98" /></>}
        </g>
      )
    case 'wand': {
      const inside = trait('inside')
      return (
        <g>
          <Floor y={154} rx={30} />
          <Lit><rect x="82" y="6" width="36" height="146" rx="6" fill={hex} {...rim(hex)} /></Lit>
          <Cross x={100} y={30} r={9} hex={isDark(hex) ? '#4a4d55' : '#e3e5e9'} /><Dot x={88.5} y={13} r={2.6} fill="#c4282f" />
          <Lit><circle cx="100" cy="56" r="7.4" fill={isDark(hex) ? '#4a4d55' : '#e3e5e9'} stroke="#000" strokeOpacity=".4" /></Lit>
          {[90, 100, 110].map((x) => <Dot key={x} x={x} y={73} r={2.9} fill={isDark(hex) ? '#6a6d75' : '#dfe1e5'} />)}
          {range(3).map((i) => <path key={i} d={`M95 ${82 + i * 4}h10`} stroke={inkOn(hex)} strokeOpacity=".55" strokeWidth="1.6" strokeDasharray="1.6 2.4" />)}
          {[101, 115].map((y) => <Lit key={y}><circle cx="100" cy={y} r="4.8" fill={isDark(hex) ? '#4a4d55' : '#e3e5e9'} stroke="#000" strokeOpacity=".4" /></Lit>)}
          {range(4).map((i) => <rect key={i} x={89 + i * 6.2} y="125" width="3.4" height="3" fill="#4f8fe0" />)}
          {inside && <rect x="91" y="133" width="18" height="6" rx="2" fill={isDark(hex) ? '#d5d7dc' : '#8a8e98'} />}
          {inside === 'plus' && <path d="M88 144q12 3.6 24 0" fill="none" stroke={isDark(hex) ? '#d5d7dc' : '#4a4d55'} strokeWidth="2.6" strokeDasharray="5 1.4 7 1.4" />}
        </g>
      )
    }
    case 'chuk':
      return (
        <g>
          <Cord d="M100 126C102 140 132 134 128 152" color={isDark(hex) ? '#2b2c30' : '#d5d7dc'} />
          <Lit><rect x="86" y="9" width="28" height="22" rx="7" fill="#c9ccd1" stroke="#000" strokeOpacity=".4" /></Lit>
          <Lit><path d="M100 18C124 18 132 36 129 58C126 80 116 92 112 112Q109 130 100 130T88 112C84 92 74 80 71 58C68 36 76 18 100 18z" fill={hex} {...rim(hex)} /></Lit>
          <circle cx="100" cy="50" r="18" fill="#000" fillOpacity=".1" /><Stick x={100} y={50} r={12} hex={isDark(hex) ? '#5b5e66' : '#d5d7dc'} />
        </g>
      )
    case 'screen':
      return (
        <g>
          <Floor y={132} rx={92} />
          <Shoulders y={32} x={34} w={34} h={14} hex={isDark(hex) ? '#4a4d55' : '#d5d7dc'} />
          <Lit><path d="M26 38H174Q194 38 196 62L198 104Q198 128 178 128H22Q2 128 2 104L4 62Q6 38 26 38z" fill={hex} {...rim(hex)} /></Lit>
          <rect x="45" y="46" width="110" height="68" rx="4" fill="#0c0d10" stroke={EDGE} strokeWidth=".8" /><rect x="50" y="51" width="100" height="58" rx="1.5" fill="url(#k-sky)" />
          <Stick x={24} y={62} r={8.4} hex={KEY} /><Stick x={176} y={62} r={8.4} hex={KEY} />
          <Cross x={24} y={91} r={10} /><Keys kind="plain" x={176} y={91} hex={hex} scale={0.86} /><Dot x={100} y={121} r={3} fill="#8a8e98" /><circle cx="100" cy="42" r="1.4" fill="#17181b" />
        </g>
      )
    case 'desk':
      return (
        <g>
          <Floor y={142} rx={90} />
          {wire && <Cord d="M100 48C96 36 104 28 100 6" color="#3a3c42" />}
          <Lit><path d="M20 46H180L194 136H6z" fill={hex} {...rim(hex)} /></Lit><path d="M27 54H173L184 128H16z" fill={DARK} />
          <circle cx="54" cy="92" r="22" fill="#5b5e66" /><path d="M54 92V58" stroke="#c9ccd1" strokeWidth="6" strokeLinecap="round" /><Lit><circle cx="54" cy="50" r="13" fill="#c4282f" {...LINE} /></Lit>
          {[126, 156].map((x) => <g key={x}><Lit><circle cx={x} cy="104" r="11" fill="#c4282f" stroke="#fff" strokeOpacity=".3" /></Lit><Lit><circle cx={x} cy="74" r="7" fill="#8a8e98" stroke="#fff" strokeOpacity=".4" /></Lit><path d={`M${x} 74v-5`} stroke="#fff" strokeWidth="1.6" /></g>)}
          <Pill x={93} y={112} w={14} h={6} fill="#8a8e98" /><Pill x={93} y={98} w={14} h={6} fill="#8a8e98" />
        </g>
      )
    case 'gun':
      return (
        <g>
          <Floor y={150} rx={62} />
          {wire && <Cord d="M154 140C158 152 170 148 184 156" color="#3a3c42" />}
          <Lit><path d="M8 52h26v18H8z" fill="#5b5e66" {...LINE} /></Lit>
          <Lit><path d="M30 42H140Q158 42 162 58L180 128Q182 138 172 140L150 144Q142 144 140 136L126 90H98L90 80H30z" fill={hex} {...rim(hex)} /></Lit>
          <path d="M98 90q-2 20 14 20 14 0 18-6" fill="none" stroke={EDGE} strokeWidth="4.6" /><path d="M112 92q-6 6-2 14" fill="none" stroke="#c4282f" strokeWidth="5" strokeLinecap="round" />
          <path d="M40 52h72M40 60h72M40 68h54" stroke="#000" strokeOpacity=".28" strokeWidth="2.6" /><path d="M136 96l20 38M146 92l18 36" stroke="#000" strokeOpacity=".22" strokeWidth="2.4" />
        </g>
      )
    default:
      return <NinPad trait={trait} hex={hex} />
  }
}

/* ---------- Antwortbilder ---------- */

type Look = [rest: Record<string, string | undefined>, box?: string, hex?: string]
const FULL = '0 0 200 160'
const PAD = '2 18 196 136'
const DRAW = { nintendo: Nin, playstation: Ps, xbox: Xb }
type House = keyof typeof DRAW

const only = (question: string, value: string, rest: Record<string, string | undefined>): Trait => (id) => (id === question ? value : rest[id])

/** Zu jeder Frage: was außer der Antwort noch gezeichnet wird, dazu Ausschnitt und Farbe */
const OPTIONS: Record<House, Record<string, Look | ((value: string) => Look)>> = {
  nintendo: {
    form: (v) => [({ brick: { keys: 'two' }, bone: { keys: 'color' }, three: { keys: 'c' }, bow: { keys: 'row' }, two: { layout: 'offset' }, strip: { side: 'minus', rail: 'slide' }, chuk: { wire: 'yes' }, desk: {}, gun: {}, screen: {}, wand: {} } as Record<string, Record<string, string>>)[v] ?? {}, FULL],
    wire: [{ form: 'two', layout: 'offset' }, FULL],
    layout: [{ form: 'two' }, PAD],
    side: [{ form: 'strip', rail: 'slide' }, FULL, '#4fb4de'],
    rail: [{ form: 'strip', side: 'minus' }, FULL, '#4fb4de'],
    inside: [{ form: 'wand' }, '74 94 52 60', '#eeeeec'],
    ckey: [{ form: 'two', layout: 'offset' }, '66 40 68 58', '#8fa3bd'],
  },
  playstation: {
    form: (v) => [v === 'pad' ? { middle: 'ps' } : {}, FULL, ['orb', 'disc'].includes(v) ? '#eceae5' : '#8b919c'],
    middle: [{ form: 'pad' }, PAD],
    bead: [{ form: 'pad', middle: 'two' }, '52 0 96 82'],
    tops: [{ form: 'pad', middle: 'analog' }, '60 74 80 46'],
    cable: [{ form: 'pad', middle: 'analog' }, FULL],
    mark: (v) => [{ form: 'pad', middle: v === 'six' || v === 'ds3' ? 'ps' : 'analog' }, '72 44 56 36', v === 'ps' || v === 'psone' ? PLAIN : '#3a3c42'],
    lamp: [{ form: 'pad', middle: 'touch' }, PAD],
    slit: [{ form: 'pad', middle: 'touch' }, '62 34 76 52', '#8fa3bd'],
    rear: [{ form: 'pad', middle: 'touch', lamp: 'pad' }, '52 70 96 52'],
  },
  xbox: {
    middle: (v) => [v === 'ring' ? { accent: 'gray' } : v === 'emblem' ? { bw: 'below' } : {}, PAD],
    extra: [{ middle: 'flush' }, '74 40 52 52'],
    cross: (v) => [{ middle: v === 'disc' || v === 'lift' ? 'ring' : 'flush' }, '52 74 52 42'],
    wire: [{ middle: 'ring' }, FULL],
    bw: [{ middle: 'emblem' }, PAD, '#8b919c'],
    accent: [{ middle: 'ring' }, PAD, '#eceae5'],
    rear: [{ middle: 'flush' }, PAD],
  },
}

const portArt = (kind: string | undefined) => (
  <svg viewBox="0 0 60 40" aria-hidden="true">
    <Lit><rect x="1" y="2" width="58" height="36" rx="10" fill={PLAIN} {...LINE} /></Lit>
    {kind ? <g transform="translate(30 20) scale(2)">{PORTS[kind]()}</g> : <path d="M23 13l14 14M37 13L23 27" stroke="#6b6e78" strokeWidth="3" strokeLinecap="round" />}
  </svg>
)

/** Kleine Zeichnungen zu den Antworten einer Marke */
const optionArt = (house: House) => function ControllerOptionArt({ question, value }: { question: string; value: string }) {
  if (question === 'usb' || question === 'jack') return portArt(value === 'none' ? undefined : value)
  if (question === 'power')
    return value === 'aa'
      ? <svg viewBox="0 0 60 40" aria-hidden="true">{[4, 21].map((y) => <g key={y}><Lit><rect x="5" y={y} width="46" height="14" rx="3" fill="#ee8a2c" {...LINE} /></Lit><rect x="5" y={y} width="28" height="14" rx="3" fill="#3a3c42" stroke={EDGE} strokeWidth=".8" /><rect x="51" y={y + 4} width="4" height="6" rx="1" fill="#c9ccd1" {...LINE} /></g>)}</svg>
      : portArt(value === 'console' ? undefined : value)
  if (question === 'plug') return <svg viewBox="66 -4 62 32" aria-hidden="true"><Cord d="M98 14V40" color="#3a3c42" /><Plug kind={value} x={98} y={15} /></svg>
  if (question === 'keys')
    return <svg viewBox="-34 -30 68 60" aria-hidden="true"><Lit><circle r="29" fill={PLAIN} {...LINE} /></Lit><Keys kind={value} x={0} y={0} hex="#5b5e66" scale={value === 'row' ? 0.95 : value === 'two' ? 1.15 : 1} /></svg>
  const found = OPTIONS[house][question]
  if (!found) return null
  const [rest, box = FULL, hex = PLAIN] = typeof found === 'function' ? found(value) : found
  const Draw = DRAW[house]
  return <svg viewBox={box} aria-hidden="true"><Draw trait={only(question, value, rest)} hex={hex} /></svg>
}

const whole = (house: House) => function ControllerDrawing({ trait, hex }: Props) {
  const Draw = DRAW[house]
  return <svg viewBox={FULL} aria-hidden="true"><Draw trait={trait} hex={hex} /></svg>
}

export const NintendoPad = whole('nintendo')
export const PlaystationPad = whole('playstation')
export const XboxPad = whole('xbox')
export const NintendoPadOptionArt = optionArt('nintendo')
export const PlaystationPadOptionArt = optionArt('playstation')
export const XboxPadOptionArt = optionArt('xbox')
