import type { ReactNode } from 'react'
import { Lit } from './kit'

type Trait = (id: string) => string | undefined
type Props = { trait: Trait; hex?: string }

const LINE = { stroke: '#000', strokeOpacity: 0.3, strokeWidth: 1.5 }
const DARK = '#17181b'
const RUBBER = '#2c2e33'
/** Schlaufen und Haken stehen frei vor dem Hintergrund, deshalb heller als das Gummi am Gehäuse */
const CORD = '#6a6e78'
const PLAIN = '#c3c9d3'
const MARK = '#e0342f'
const ORANGE = '#ee6b28'
const GLOW = ['#ff4f8b', '#a45cf5', '#3f8cff', '#2fd6c3', '#ffd23f']
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const isDark = (hex: string) => parseInt(hex.slice(1, 3), 16) * 0.3 + parseInt(hex.slice(3, 5), 16) * 0.6 + parseInt(hex.slice(5, 7), 16) * 0.1 < 120
/** Gut sichtbar auf der Hülle */
const inkOn = (hex: string) => (isDark(hex) ? '#fff' : '#1b1c1f')
const one = (question: string, value: string, rest: Record<string, string> = {}): Trait => (id) => (id === question ? value : rest[id])

/** Zeichen auf der Taste, die mehrere Lautsprecher verbindet */
function Sign({ kind, x, y, r = 5, ink }: { kind: string; x: number; y: number; r?: number; ink: string }) {
  const pen = { fill: 'none', stroke: ink, strokeWidth: r * 0.34, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }
  const at = (points: number[][]) => points.map(([a, b]) => `${x + a * r} ${y + b * r}`)
  if (kind === 'infinity') {
    const [s, a, b, m, e, f] = at([[0, 0], [0.55, -0.95], [1.35, -0.75], [1.35, 0], [1.35, 0.75], [0.55, 0.95]])
    const [a2, b2, m2, e2, f2] = at([[-0.55, -0.95], [-1.35, -0.75], [-1.35, 0], [-1.35, 0.75], [-0.55, 0.95]])
    return <path d={`M${s}C${a} ${b} ${m}C${e} ${f} ${s}C${a2} ${b2} ${m2}C${e2} ${f2} ${s}`} {...pen} />
  }
  if (kind === 'triangle') return <path d={`M${at([[0, -0.95], [1.05, 0.85], [-1.05, 0.85]]).join('L')}z`} {...pen} />
  if (kind === 'hourglass' || kind === 'plus')
    return (
      <g>
        <path d={`M${at([[-1.15, -0.75], [1.15, 0.75], [1.15, -0.75], [-1.15, 0.75]]).join('L')}z`} {...pen} />
        {kind === 'plus' && <path d={`M${at([[1.25, -1.15]])[0]}h${r * 0.8}M${at([[1.65, -1.55]])[0]}v${r * 0.8}`} {...pen} />}
      </g>
    )
  return null
}

/** Lauter, leiser und Wiedergabe, dahinter die Taste zum Verbinden */
function Keys({ x, y, step = 13, ink, sign }: { x: number; y: number; step?: number; ink: string; sign?: string }) {
  const extra = sign && sign !== 'none'
  const from = x - (step * (extra ? 3 : 2)) / 2
  const pen = { stroke: ink, strokeWidth: 1.8, strokeLinecap: 'round' as const }
  return (
    <g opacity=".85">
      <path d={`M${from - 3} ${y}h6`} {...pen} />
      <path d={`M${from + step - 2.4} ${y - 3}l5.6 3-5.6 3z`} fill={ink} />
      <path d={`M${from + 2 * step - 3} ${y}h6m-3-3v6`} {...pen} />
      {extra && <Sign kind={sign} x={from + 3 * step + 1} y={y} r={3.6} ink={ink} />}
    </g>
  )
}

/** Angedeutetes Logo: drei Blöcke statt echter Buchstaben */
function Badge({ x, y, size, ink }: { x: number; y: number; size: string | undefined; ink: string }) {
  const small = size === 'small'
  // Ohne Angabe eine mittlere Größe
  const [w, h] = small ? [23, 13] : size === 'large' ? [56, 31] : [36, 20]
  const letters = [0, 1, 2].map((i) => <rect key={i} x={x - w * 0.34 + i * w * 0.24} y={y - h * 0.27} width={w * 0.2} height={h * 0.54} rx={h * 0.1} />)
  if (!small) return <g><g fill={ink} fillOpacity=".92">{letters}</g><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 8} fill="none" stroke={ink} strokeOpacity=".92" strokeWidth={h / 12} /></g>
  return <g><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="2.4" fill={ORANGE} stroke="#000" strokeOpacity=".35" strokeWidth=".8" /><g fill="#fff">{letters}</g></g>
}

/** Buchsen, vergrößert in einer Reihe unter dem Gerät */
const PORTS: Record<string, () => ReactNode> = {
  usbc: () => <><rect x="-8" y="-3.4" width="16" height="6.8" rx="3.4" fill={DARK} /><path d="M-4.4 0h8.8" stroke="#8a8e98" strokeWidth="1.5" /></>,
  micro: () => <path d="M-7-3.4h14v3.6l-2.6 3.2h-8.8L-7 .2z" fill={DARK} stroke={DARK} strokeLinejoin="round" />,
  adapter: () => <><circle r="5" fill={DARK} /><circle r="1.6" fill="#d5d7dc" /></>,
  jack: () => <><circle r="5" fill="#d5d7dc" stroke="#000" strokeOpacity=".4" strokeWidth=".8" /><circle r="2.8" fill={DARK} /></>,
  usb: () => <><rect x="-8" y="-4" width="16" height="8" rx="1" fill={DARK} /><rect x="-6" y="-2.6" width="12" height="2.6" fill="#8a8e98" /></>,
}
function Ports({ trait, y = 147 }: { trait: Trait; y?: number }) {
  const list = [trait('socket'), trait('jack') === 'yes' && 'jack', ...range(Number(trait('usb') ?? 0)).map(() => 'usb')].filter((p): p is string => !!p)
  if (!list.length) return null
  const from = 100 - (list.length - 1) * 11.5
  return (
    <g>
      <Lit><rect x={from - 14} y={y - 8.5} width={list.length * 23 + 5} height="17" rx="6" fill="#a9adb6" {...LINE} /></Lit>
      {list.map((p, i) => <g key={i} transform={`translate(${from + i * 23} ${y})`}>{PORTS[p]()}</g>)}
    </g>
  )
}

/** Grundfläche mit weichem Schatten */
const Floor = ({ y, rx }: { y: number; rx: number }) => <><ellipse cx="100" cy={y} rx={rx} ry="5" fill="#000" fillOpacity=".1" /><ellipse cx="100" cy={y} rx={rx * 0.86} ry="3.2" fill="#000" fillOpacity=".16" /></>

/** Stoff oder Lochgitter auf einer liegenden Walze. Zum Rand hin rücken die Reihen zusammen. */
function Skin({ x, w, cy, r, hard, ink }: { x: number; w: number; cy: number; r: number; hard: boolean; ink: string }) {
  const n = Math.round(r / (hard ? 3 : 2.3))
  return (
    <>
      {hard && <rect x={x + r * 0.36} y={cy - r * 0.56} width={w - r * 0.72} height={r * 1.2} rx={r * 0.3} fill="#000" fillOpacity=".16" stroke="#fff" strokeOpacity=".3" strokeWidth="1.2" />}
      {range(n).map((i) => {
        const angle = ((i + 0.7) / (n + 0.4)) * Math.PI
        const y = cy - Math.cos(angle) * r
        if (hard && Math.abs(y - cy - r * 0.04) > r * 0.5) return null
        const thin = 0.5 + 0.5 * Math.sin(angle)
        return <path key={i} d={`M${hard ? x + r * 0.54 : x} ${y.toFixed(1)}h${hard ? w - r * 1.08 : w}`} stroke={ink} strokeOpacity={hard ? 0.5 : 0.17} strokeWidth={(hard ? 2.2 : 1.9) * thin} strokeDasharray={hard ? '0 4.8' : '2.6 2.2'} strokeLinecap={hard ? 'round' : 'butt'} strokeDashoffset={i % 2 ? 2.4 : 0} />
      })}
    </>
  )
}

/** Runde Stirnseite mit der Membran für den Bass */
const Cap = ({ x, cy, r, hex, glow }: { x: number; cy: number; r: number; hex: string; glow: boolean }) => (
  <g>
    <ellipse cx={x} cy={cy} rx={r * 0.3} ry={r} fill={hex} {...LINE} />
    <ellipse cx={x} cy={cy} rx={r * 0.3} ry={r} fill="#000" fillOpacity=".3" />
    {glow && <ellipse cx={x} cy={cy} rx={r * 0.27} ry={r * 0.92} fill="none" stroke="#38c9f0" strokeWidth="3.4" />}
    <ellipse cx={x + 0.8} cy={cy} rx={r * 0.22} ry={r * 0.76} fill="#3a3d44" />
    <ellipse cx={x + 1.6} cy={cy} rx={r * 0.165} ry={r * 0.58} fill="#8d929c" />
    <ellipse cx={x + 1.6} cy={cy} rx={r * 0.165} ry={r * 0.58} fill="url(#k-ring)" />
    <ellipse cx={x + 2} cy={cy} rx={r * 0.09} ry={r * 0.32} fill="#55585f" />
  </g>
)

/** Liegende Walze. Der Verlauf aus dem Baukasten läuft quer, deshalb liegt die Fläche in einer gedrehten Gruppe. */
const Barrel = ({ x, w, cy, r, hex }: { x: number; w: number; cy: number; r: number; hex: string }) => (
  <g transform={`translate(${x + w} ${cy}) rotate(90)`}>
    <Lit round><path d={`M${-r} 0V${w}a${r} ${r * 0.3} 0 0 0 ${2 * r} 0V0a${r} ${r * 0.3} 0 0 0 ${-2 * r} 0z`} fill={hex} {...LINE} /></Lit>
  </g>
)

/** Ring um die Walze, folgt der Rundung */
const Band = ({ x, cy, r, width, color }: { x: number; cy: number; r: number; width: number; color: string }) => (
  <>
    <path d={`M${x} ${cy - r}a${r * 0.3} ${r} 0 0 0 0 ${2 * r}`} fill="none" stroke={color} strokeWidth={width} />
    <path d={`M${x - r * 0.17} ${cy - r * 0.82}q${-r * 0.06} ${r * 0.12} ${-r * 0.09} ${r * 0.3}`} fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth={width * 0.7} strokeLinecap="round" />
  </>
)

const LENGTH: Record<string, [w: number, r: number]> = { xs: [92, 21], s: [102, 23], m: [126, 30], l: [146, 37], xl: [160, 42] }

function Roll({ trait, hex = '#c3c9d3' }: Props) {
  const length = trait('length') ?? 's'
  const [w, base] = LENGTH[length]
  // Der kurze Charge ist dicker als ein Flip
  const r = base + (length === 's' && trait('usb') === '1' ? 3 : 0)
  const big = length === 'l' || length === 'xl'
  const x = 100 - w / 2 - r * 0.1
  const cy = 128 - r
  const ink = inkOn(hex)
  const hard = trait('cover') === 'hard'
  const loop = trait('loop')
  const glow = trait('lights') === 'yes'
  return (
    <g>
      <Floor y={129} rx={w * 0.52} />
      {/* Ösen für den Schultergurt */}
      {big && [x + 5, x + w - 5].map((cx) => <path key={cx} d={`M${cx - 7} ${cy - r + 6}v-9q0-6 7-6t7 6v9`} fill="none" stroke="#8a8e98" strokeWidth="4" strokeLinejoin="round" />)}
      {loop === 'push' && length === 'm' && <path d={`M${x + 8} ${cy - r + 5}q${w / 2 - 8} -34 ${w - 16} 0`} fill="none" stroke={CORD} strokeWidth="7" strokeLinecap="round" />}
      {loop && loop !== 'none' && length !== 'm' && <path d={`M${x + 4} ${cy - r * 0.5}c-26 -14 -38 22 -20 34 10 6 18 -4 22 -12`} fill="none" stroke={loop === 'push' ? ORANGE : CORD} strokeWidth={loop === 'push' ? 5 : 3.6} strokeLinecap="round" />}
      <Barrel x={x} w={w} cy={cy} r={r} hex={hex} />
      <Skin x={x - r * 0.12} w={w + r * 0.12} cy={cy} r={r} hard={hard} ink={ink} />
      {/* Gummiringe an den Enden */}
      {!hard && [x + 3, x + w - 3].map((at) => <Band key={at} x={at} cy={cy} r={r} width={7} color={isDark(hex) ? '#17181b' : RUBBER} />)}
      {glow && <Band x={x + 9} cy={cy} r={r} width={3.4} color="#ff5fa2" />}
      <Cap x={x + w} cy={cy} r={r} hex={hard ? hex : RUBBER} glow={glow} />
      {loop === 'push' && [length === 'm' ? x + 9 : x + 6, ...(length === 'm' ? [x + w - 10] : [])].map((cx) => <g key={cx}><circle cx={cx} cy={cy - r * 0.62} r="4.6" fill={RUBBER} stroke="#fff" strokeOpacity=".5" /><circle cx={cx} cy={cy - r * 0.62} r="1.8" fill={ORANGE} /></g>)}
      <Keys x={100} y={cy - r * 0.8} step={big ? 16 : 13} ink={ink} sign={trait('connect')} />
      {trait('form') === undefined && trait('length') === undefined
        ? <text x="96" y={cy + 15} textAnchor="middle" fontSize="34" fontWeight="600" fill={ink} fillOpacity=".7">?</text>
        : <Badge x={96} y={cy + r * 0.14} size={trait('logo')} ink={ink} />}
      <Ports trait={trait} />
    </g>
  )
}

function Boombox({ trait, hex = '#c3c9d3' }: Props) {
  const metal = trait('grip') === 'metal'
  const ink = inkOn(hex)
  const bar = 'M30 92C30 44 44 26 68 26h62c24 0 38 18 38 66'
  const inner = 'M66 34h66'
  return (
    <g>
      <Floor y={131} rx={84} />
      <path d={bar} fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="16.5" />
      <path d={bar} fill="none" stroke={metal ? '#9ba0a9' : isDark(hex) ? RUBBER : hex} strokeWidth="14" />
      <path d={bar} fill="none" stroke="#fff" strokeOpacity={metal ? 0.55 : 0.2} strokeWidth="3" transform="translate(0 -3)" />
      {metal && <path d={inner} stroke={ORANGE} strokeWidth="5.5" strokeLinecap="round" />}
      {trait('grip') === 'plastic' && range(9).map((i) => <path key={i} d={`M${70 + i * 7} 29v7`} stroke="#000" strokeOpacity=".35" strokeWidth="2" />)}
      <Barrel x={18} w={156} cy={94} r={36} hex={hex} />
      <Skin x={14} w={160} cy={94} r={36} hard={false} ink={ink} />
      {[22, 170].map((at) => <Band key={at} x={at} cy={94} r={36} width={9} color={isDark(hex) ? '#17181b' : RUBBER} />)}
      <Cap x={174} cy={94} r={36} hex={RUBBER} glow={false} />
      <Keys x={98} y={66} step={16} ink={ink} sign={trait('connect')} />
      <Badge x={95} y={99} size="large" ink={ink} />
      <Ports trait={trait} />
    </g>
  )
}

/** Buntes Licht als schmaler Streifen */
const Strip = ({ x, y, w }: { x: number; y: number; w: number }) => <>{GLOW.map((g, i) => <rect key={g} x={x + (i * w) / 5} y={y} width={w / 5 + 0.4} height="4.6" fill={g} />)}</>

function Block({ trait, hex = '#c3c9d3' }: Props) {
  const w = { s: 96, m: 106, l: 116 }[trait('width') ?? 's'] ?? 96
  const h = w * 0.82
  const thick = trait('thick') === 'l'
  const deep = thick ? 20 : 12
  const x = 100 - (w + deep) / 2
  const y = 128 - h
  const ink = inkOn(hex)
  const lights = trait('lights') === 'yes'
  // Oberseite und rechte Seite, von der Rückwand bis zur Vorderseite
  const [up, q] = [deep * 0.45, 13]
  const [nx, ny] = [(up / Math.hypot(deep, up)) * q, (deep / Math.hypot(deep, up)) * q]
  const side = `M${x + q - nx} ${y + q - ny}l${deep} ${-up}A${q} ${q} 0 0 1 ${x + deep + q} ${y - up}h${w - 2 * q}a${q} ${q} 0 0 1 ${q} ${q}v${h - 2 * q}A${q} ${q} 0 0 1 ${x + deep + w - q + nx} ${y - up + h - q + ny}l${-deep} ${up}z`
  return (
    <g>
      <Floor y={129} rx={w * 0.62} />
      {/* Schlaufe */}
      {thick && <path d={`M${x + w - 2} ${y}c4 -24 34 -24 32 0 -1 12 -8 14 -14 18`} fill="none" stroke={CORD} strokeWidth="4" strokeLinecap="round" />}
      <Lit><path d={side} fill={thick ? RUBBER : hex} {...LINE} /></Lit>
      <path d={side} fill="#000" fillOpacity=".2" />
      <Lit><rect x={x} y={y} width={w} height={h} rx="13" fill={hex} {...LINE} /></Lit>
      {range(Math.floor((h - 12) / 4.4)).map((i) => <path key={i} d={`M${x + 8} ${y + 8 + i * 4.4}h${w - 16}`} stroke={ink} strokeOpacity={thick ? 0.17 : 0.34} strokeWidth={thick ? 2 : 1.7} strokeDasharray={thick ? '2.6 2.2' : '0 4.4'} strokeLinecap={thick ? 'butt' : 'round'} strokeDashoffset={i % 2 ? 2.2 : 0} />)}
      {lights && <><Strip x={x + 12} y={y + 2} w={w - 24} /><Strip x={x + 12} y={y + h - 6.6} w={w - 24} /></>}
      <Badge x={x + w / 2} y={y + h * 0.56} size="large" ink={ink} />
      <Keys x={x + w / 2} y={y + (lights ? 14 : 12)} step={17} ink={ink} sign={trait('connect')} />
      <Ports trait={trait} />
    </g>
  )
}

function Clip({ trait, hex = '#c3c9d3' }: Props) {
  const hook = trait('hook')
  const oval = trait('shape') === 'oval'
  const [rx, ry] = oval ? [33, 43] : [39, 39]
  const cy = 129 - ry - (hook === 'frame' ? 6 : 0)
  const ink = inkOn(hex)
  const edge = isDark(hex) ? '#1b1c1f' : RUBBER
  const top = cy - ry
  const out = rx + 8
  const frame = `M${100 - out} ${cy}a${out} ${ry + 8} 0 0 0 ${2 * out} 0V${top + 6}a${out} ${oval ? 34 : 38} 0 0 0 ${-2 * out} 0z`
  return (
    <g>
      <Floor y={131} rx={rx + 6} />
      {hook === 'frame' && (
        <g fill="none" strokeLinejoin="round">
          <path d={frame} stroke="#000" strokeOpacity=".35" strokeWidth="10.5" />
          <path d={frame} stroke={hex} strokeWidth="8" />
          <path d={frame} stroke="#fff" strokeOpacity=".28" strokeWidth="2" transform="translate(-1 -1)" />
          {/* Hier geht der Bügel auf */}
          <path d={`M${100 + out - 5} ${top - (oval ? 6 : 8)}l10 -5M${100 + out - 5} ${top + 18}h10`} stroke={inkOn(hex)} strokeWidth="2" />
        </g>
      )}
      {hook === 'fixed' && <><path d={`M84 ${top + 6}V${top - 8}q0 -18 16 -18t16 18v6`} fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="10.5" strokeLinecap="round" /><path d={`M84 ${top + 6}V${top - 8}q0 -18 16 -18t16 18v6`} fill="none" stroke={CORD} strokeWidth="8" strokeLinecap="round" /></>}
      {hook === 'loose' && (
        <g fill="none">
          <path d={`M90 ${top + 6}q0 -18 10 -18t10 18`} stroke={CORD} strokeWidth="6" />
          <rect x="84" y={top - 42} width="32" height="38" rx="15" stroke="#000" strokeOpacity=".35" strokeWidth="7.5" transform={`rotate(8 100 ${top - 23})`} />
          <rect x="84" y={top - 42} width="32" height="38" rx="15" stroke={ORANGE} strokeWidth="5.4" transform={`rotate(8 100 ${top - 23})`} />
          <path d={`M113 ${top - 30}l7 1M111 ${top - 13}l7 1`} stroke="#fff" strokeWidth="1.8" />
        </g>
      )}
      <ellipse cx="100" cy={cy} rx={rx + 2.5} ry={ry + 2.5} fill={edge} />
      <Lit><ellipse cx="100" cy={cy} rx={rx} ry={ry} fill={hex} {...LINE} /></Lit>
      {range(Math.floor((2 * ry - 6) / 4.4)).map((i) => { const dy = -ry + 5 + i * 4.4; const c = rx * Math.sqrt(1 - (dy / ry) ** 2) - 2; return <path key={i} d={`M${(100 - c).toFixed(1)} ${(cy + dy).toFixed(1)}h${(2 * c).toFixed(1)}`} stroke={ink} strokeOpacity=".18" strokeWidth="2" strokeDasharray="2.6 2.2" strokeDashoffset={i % 2 ? 2.4 : 0} /> })}
      <Badge x={100} y={cy + 9} size="large" ink={ink} />
      <Keys x={100} y={cy - ry * 0.56} step={12} ink={ink} sign={trait('connect')} />
      <Ports trait={trait} />
    </g>
  )
}

/** Leuchtende Säule: Lichtpunkte hinter einem Gitter oder fließende Farben */
function Light({ trait, hex = '#27282b' }: Props) {
  const kind = trait('pulse')
  const dots = kind === 'strip' || kind === 'lens'
  const [rx, h] = dots ? [31, 92] : [33, kind === 'strap' || kind === 'grip' ? 86 : 100]
  const ry = rx * 0.24
  const y = 129 - h - ry
  const tube = (from: number, to: number) => `M${100 - rx} ${from}V${to}a${rx} ${ry} 0 0 0 ${2 * rx} 0V${from}a${rx} ${ry} 0 0 1 ${-2 * rx} 0z`
  const cap = dots ? 10 : 7
  const base = kind === 'cloth' ? 24 : dots ? 10 : 9
  const [a, b] = [y + cap, y + h - base]
  const ink = inkOn(hex)
  return (
    <g>
      <ellipse cx="100" cy={y + h * 0.55} rx={rx + 17} ry={h * 0.56} fill={GLOW[1]} fillOpacity=".13" />
      <ellipse cx="100" cy={y + h * 0.55} rx={rx + 9} ry={h * 0.52} fill={GLOW[0]} fillOpacity=".14" />
      <Floor y={131} rx={rx + 8} />
      {kind === 'grip' && <><path d={`M${100 - rx + 6} ${y + 4}V${y - 6}q0 -13 13 -13h${2 * rx - 38}q13 0 13 13v10`} fill="none" stroke={CORD} strokeWidth="11" /><path d={`M${100 - rx + 6} ${y + 4}V${y - 6}q0 -13 13 -13h${2 * rx - 38}q13 0 13 13v10`} fill="none" stroke="#49d6ee" strokeWidth="5" /></>}
      {kind === 'strap' && <path d={`M${100 - rx + 5} ${y + 6}c-8 -34 22 -28 ${rx - 4} -24s36 2 27 26`} fill="none" stroke={CORD} strokeWidth="5" strokeLinecap="round" />}
      <path d={tube(y, y + h)} fill={hex} {...LINE} />
      {dots ? <path d={tube(a, b)} fill="#1b1c22" /> : range(20).map((i) => {
        const step = (b - a) / 20
        return <path key={i} d={tube(a + i * step, a + (i + 1) * step + (i < 19 ? 1 : 0))} fill={`hsl(${(320 - i * 13 + 360) % 360} 92% 62%)`} />
      })}
      {dots && range(9).flatMap((row) => range(7).map((col) => {
        const across = Math.sin(((col - 3) / 3.5) * 1.35)
        return <circle key={`${row}-${col}`} cx={100 + across * (rx - 2)} cy={a + 6 + row * ((b - a - 4) / 9) + ry * Math.sqrt(1 - across * across)} r={3 - Math.abs(across)} fill={GLOW[(row + (col > 3 ? 6 - col : col)) % 5]} />
      }))}
      {!dots && [[0.3, 13], [0.62, 10]].map(([at, r]) => <ellipse key={at} cx={at < 0.5 ? 88 : 112} cy={a + (b - a) * at + 8} rx={r} ry={r * 1.25} fill="#fff" fillOpacity=".26" />)}
      <path d={tube(y, y + h)} fill="url(#k-round)" />
      {kind === 'cloth' && range(5).map((i) => <path key={i} d={`M${101 - rx} ${b + 4 + i * 4.4}a${rx - 1} ${ry} 0 0 0 ${2 * rx - 2} 0`} fill="none" stroke={ink} strokeOpacity=".3" strokeWidth="2" strokeDasharray="2.6 2.2" strokeDashoffset={i % 2 ? 2.4 : 0} />)}
      {kind === 'strip' && <path d={`M${100 + rx * 0.42} ${y + ry * 0.9}h12v${h - 1.5}h-12z`} fill={RUBBER} {...LINE} />}
      {kind === 'lens' && <><circle cx="100" cy={b + ry + 1} r="6" fill="#0c0c0e" stroke="#c9cdd5" strokeWidth="1.8" /><circle cx="98.4" cy={b + ry - 0.6} r="1.8" fill="#7fb4ff" /></>}
      <Lit><ellipse cx="100" cy={y} rx={rx} ry={ry} fill={hex} {...LINE} /></Lit>
      <ellipse cx="100" cy={y} rx={rx * 0.62} ry={ry * 0.56} fill="#000" fillOpacity=".22" />
      {trait('connect') && trait('connect') !== 'none' && <Sign kind={trait('connect')!} x={100} y={y + h - (dots ? -3 : kind === 'cloth' ? 5 : -3)} r={kind === 'lens' ? 0 : 3.4} ink={ink} />}
      <Ports trait={trait} />
    </g>
  )
}

function Can({ trait, hex = '#c3c9d3' }: Props) {
  const ink = inkOn(hex)
  return (
    <g>
      {/* Das Licht sitzt hinten und strahlt an die Wand */}
      {GLOW.slice(0, 4).map((g, i) => <ellipse key={g} cx={136 - i * 3} cy={50 + i * 20} rx="20" ry="24" fill={g} fillOpacity=".3" />)}
      <Floor y={130} rx={31} />
      <path d="M78 34c-20 4 -22 30 -6 34" fill="none" stroke={CORD} strokeWidth="4" strokeLinecap="round" />
      <Lit round><rect x="74" y="14" width="52" height="115" rx="17" fill={hex} {...LINE} /></Lit>
      {range(23).map((i) => <path key={i} d={`M${i < 1 || i > 21 ? 82 : 76} ${22 + i * 4.5}h${i < 1 || i > 21 ? 36 : 48}`} stroke={ink} strokeOpacity=".17" strokeWidth="2" strokeDasharray="2.6 2.2" strokeDashoffset={i % 2 ? 2.4 : 0} />)}
      <path d="M80 20q20 -8 40 0" fill="none" stroke={RUBBER} strokeWidth="6" strokeLinecap="round" />
      <Keys x={100} y={38} step={13} ink={ink} />
      <g transform="translate(100 88) rotate(-90)"><Badge x={0} y={0} size="large" ink={ink} /></g>
      <Ports trait={trait} />
    </g>
  )
}

function Body(p: Props) {
  const form = p.trait('form')
  if (form === 'handle' || p.trait('grip')) return <Boombox {...p} />
  if (form === 'block' || p.trait('thick') || p.trait('width')) return <Block {...p} />
  if (form === 'clip' || p.trait('hook')) return <Clip {...p} />
  if (form === 'light' || p.trait('pulse')) return <Light {...p} />
  if (form === 'can') return <Can {...p} />
  return <Roll {...p} />
}

export const Jbl = ({ trait, hex = '#c3c9d3' }: Props) => <svg viewBox="0 0 200 160" aria-hidden="true"><Body trait={trait} hex={hex} /></svg>

/** Maßlinie mit Endstrichen */
const Ruler = ({ from, to, y }: { from: number; to: number; y: number }) => <path d={`M${from} ${y - 5}v10M${to} ${y - 5}v10M${from} ${y}H${to}`} fill="none" stroke={MARK} strokeWidth="3.4" strokeLinecap="round" />

/** Typische Merkmale zu jeder Form, damit die Antwortbilder nicht nackt aussehen */
const FORMS: Record<string, Record<string, string>> = {
  roll: { length: 'm' },
  handle: { grip: 'plastic' },
  block: { thick: 'l', width: 'm' },
  clip: { hook: 'frame', shape: 'oval' },
  light: { pulse: 'plain' },
}

/** Kleine Zeichnungen zu Antwortmöglichkeiten, falls es welche gibt. */
export function JblOptionArt({ question, value }: { question: string; value: string }) {
  const draw = (rest: Record<string, string>, box = '0 0 200 160', hex = PLAIN) => <svg viewBox={box} aria-hidden="true"><Body trait={one(question, value, rest)} hex={hex} /></svg>
  const port = (kinds: string[]) => (
    <svg viewBox="0 0 120 60" aria-hidden="true">
      <Lit><rect x="2" y="4" width="116" height="52" rx="14" fill={PLAIN} {...LINE} /></Lit>
      {kinds.map((k, i) => <g key={i} transform={`translate(${60 + (i - (kinds.length - 1) / 2) * 50} 30) scale(2.5)`}>{PORTS[k]()}</g>)}
      {!kinds.length && <path d="M46 16l28 28M74 16l-28 28" stroke="#6b6e78" strokeWidth="4" strokeLinecap="round" />}
    </svg>
  )
  switch (question) {
    case 'form':
      return draw(FORMS[value] ?? {})
    case 'length': {
      const [w, r] = LENGTH[value]
      return <svg viewBox="0 24 200 130" aria-hidden="true"><Roll trait={one(question, value, { form: 'roll' })} hex={PLAIN} /><Ruler from={100 - w / 2 - r * 0.4} to={100 + w / 2 + r * 0.2} y={144} /></svg>
    }
    case 'socket':
      return value === 'adapter' ? (
        <svg viewBox="0 0 120 60" aria-hidden="true">
          <path d="M4 22h12M4 36h12" stroke="#8a8e98" strokeWidth="4" strokeLinecap="round" />
          <Lit><rect x="14" y="10" width="42" height="38" rx="7" fill="#3a3d44" stroke="#8a8e98" strokeOpacity=".8" strokeWidth="1.5" /></Lit>
          <path d="M56 38c18 0 12 12 24 6 6-3 2-15 10-15" fill="none" stroke="#6b6e78" strokeWidth="4" />
          <rect x="88" y="22" width="14" height="14" rx="3" fill="#3a3d44" stroke="#8a8e98" strokeOpacity=".8" /><rect x="102" y="25" width="13" height="8" rx="2" fill="#c9cdd5" {...LINE} />
        </svg>
      ) : port([value])
    case 'jack':
      return port(value === 'yes' ? ['jack'] : [])
    case 'usb':
      return port(range(Number(value)).map(() => 'usb'))
    case 'connect':
      return (
        <svg viewBox="0 0 80 60" aria-hidden="true">
          <Lit><circle cx="40" cy="30" r="27" fill={PLAIN} {...LINE} /></Lit>
          {value === 'none' ? <path d="M30 30h20" stroke="#1b1c1f" strokeOpacity=".45" strokeWidth="4" strokeLinecap="round" /> : <Sign kind={value} x={value === 'plus' ? 37 : 40} y={value === 'plus' ? 32 : 30} r={value === 'plus' ? 11 : 12} ink="#1b1c1f" />}
        </svg>
      )
    case 'cover':
      return draw({ length: 'm', usb: '0' }, '52 62 96 72')
    case 'logo':
      return draw({ length: 'm' }, '20 58 160 76')
    case 'flap':
      return (
        <svg viewBox="0 0 120 80" aria-hidden="true">
          <Lit><rect x="2" y="4" width="116" height="72" rx="16" fill={PLAIN} {...LINE} /></Lit>
          {value !== 'zip' && <rect x="20" y="28" width="80" height="30" rx="9" fill={RUBBER} />}
          {value !== 'zip' && ['usbc', 'jack', 'usb'].map((k, i) => <g key={k} transform={`translate(${37 + i * 23} 43) scale(1.1)`}><rect x="-10" y="-7" width="20" height="14" rx="4" fill="#a9adb6" />{PORTS[k]()}</g>)}
          {value === 'flap' && <Lit><path d="M20 30q0-12 10-14l64-10q10 0 10 9l-4 15z" fill="#4c4f57" {...LINE} /></Lit>}
          {value === 'zip' && <><path d="M12 40h96" stroke="#3a3d44" strokeWidth="13" strokeLinecap="round" /><path d="M14 40h92" stroke="#d5d7dc" strokeWidth="6" strokeDasharray="2.4 2.4" /><rect x="70" y="33" width="15" height="14" rx="3" fill="#8a8e98" {...LINE} /><rect x="74" y="45" width="7" height="20" rx="3" fill={ORANGE} {...LINE} /></>}
        </svg>
      )
    case 'loop':
      return draw({ length: 's' }, '10 66 112 68')
    case 'lights':
      return draw({ form: 'block', thick: 'l', width: 'm' }, '20 22 160 112')
    case 'thick':
      return (
        <svg viewBox="0 0 120 104" aria-hidden="true">
          {/* Von der Seite */}
          <Lit><rect x={value === 's' ? 47 : 41} y="6" width={value === 's' ? 26 : 38} height="76" rx="8" fill={PLAIN} {...LINE} /></Lit>
          <rect x={value === 's' ? 47 : 41} y="12" width="7" height="64" rx="3" fill={RUBBER} />
          <Ruler from={value === 's' ? 47 : 41} to={value === 's' ? 73 : 79} y={95} />
        </svg>
      )
    case 'width': {
      const w = { s: 96, m: 106, l: 116 }[value] ?? 96
      const from = 100 - (w + 20) / 2
      return <svg viewBox="16 14 168 140" aria-hidden="true"><Block trait={one(question, value, { thick: 'l' })} hex={PLAIN} /><Ruler from={from} to={from + w} y={143} /></svg>
    }
    case 'hook':
      return draw({ shape: 'round' }, '30 0 140 136', '#8fa3bd')
    case 'shape':
      return draw({ hook: 'frame' }, '30 0 140 136', '#8fa3bd')
    case 'pulse':
      return draw({}, '46 0 108 138', value === 'cloth' ? '#d9dbe0' : '#3a3c42')
    case 'grip':
      return draw({}, '14 10 172 124')
    default:
      return null
  }
}
