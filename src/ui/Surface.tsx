import type { ReactNode } from 'react'
import { Lens, Lit, Wallpaper } from './kit'

type Trait = (id: string) => string | undefined
type Props = { trait: Trait; hex?: string }

const LINE = { stroke: '#000', strokeOpacity: 0.32, strokeWidth: 1.2 }
const PLAIN = '#d0d4dc'
const DARK = '#17181b'
const GLASS = '#0b0b0d'
const METAL = '#a9adb6'
const MARK = '#e0342f'
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const one = (question: string, value: string, rest: Record<string, string> = {}): Trait => (id) => (id === question ? value : rest[id])
const isDark = (hex: string) => [1, 3, 5].reduce((sum, i, k) => sum + parseInt(hex.slice(i, i + 2), 16) * [0.3, 0.59, 0.11][k], 0) < 128
/** Umriss, der auch dunkle Teile vor dunklem Hintergrund zeigt */
const rim = (hex: string) => (isDark(hex) ? { stroke: '#8b8e96', strokeOpacity: 0.85 } : { stroke: '#000', strokeOpacity: 0.4 })
const ink = (hex: string) => (isDark(hex) ? '#f4f4f2' : '#2a2b2f')
const Unknown = ({ x, y, size = 34 }: { x: number; y: number; size?: number }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight="600" fill="#fff" stroke="#0c0c0e" strokeOpacity=".7" strokeWidth={size / 9} paintOrder="stroke">?</text>
)
/** Platzhalter für das Zeichen auf Rückseite und Taste: ein schlichtes Quadrat, bewusst kein Logo */
const Square = ({ x, y, size, color, opacity = 0.85 }: { x: number; y: number; size: number; color: string; opacity?: number }) => (
  <rect x={x - size / 2} y={y - size / 2} width={size} height={size} rx={size * 0.14} fill={color} fillOpacity={opacity} />
)

/* Anschlüsse */

/** Buchsen, von vorn gesehen, um den Nullpunkt, mit ihrer Breite */
const PORTS: Record<string, [width: number, () => ReactNode]> = {
  connect: [34, () => <><rect x="-15" y="-3" width="30" height="6" rx="2.6" fill={DARK} stroke="#8b8e96" strokeWidth=".8" /><path d="M-11.5 0h23" stroke="#d9b45c" strokeWidth="2" strokeDasharray="1.1 1" /></>],
  dots: [38, () => <><path d="M-17-4.5h34l-4 9h-26z" fill={DARK} stroke="#8b8e96" strokeWidth=".8" strokeLinejoin="round" />{range(5).map((i) => <circle key={i} cx={-10 + i * 5} cy="0" r="1.7" fill="#d9b45c" />)}</>],
  usbc: [20, () => <><rect x="-8" y="-3.2" width="16" height="6.4" rx="3.2" fill={DARK} stroke="#8b8e96" strokeWidth=".9" /><path d="M-4.4 0h8.8" stroke="#8a8e98" strokeWidth="1.4" /></>],
  micro: [20, () => <><path d="M-7-3.4h14V0L4.4 3.3h-8.8L-7 0z" fill={DARK} stroke="#8b8e96" strokeWidth=".9" strokeLinejoin="round" /><path d="M-3.6-.9h7.2" stroke="#8a8e98" strokeWidth="1.2" /></>],
  pin: [16, () => <><circle r="5.4" fill="#d5d7dc" stroke="#000" strokeOpacity=".5" strokeWidth=".8" /><circle r="4" fill={DARK} /><circle r="1.3" fill="#d9b45c" /></>],
  jack: [15, () => <><circle r="4.6" fill="#d5d7dc" stroke="#000" strokeOpacity=".5" strokeWidth=".8" /><circle r="2.6" fill={DARK} /></>],
  usb: [25, () => <><rect x="-10.5" y="-4.6" width="21" height="9.2" rx="1" fill={DARK} stroke="#8b8e96" strokeWidth=".8" /><rect x="-8.4" y="-3" width="16.8" height="3" fill="#8a8e98" /></>],
  micro_sd: [22, () => <><rect x="-9" y="-1.5" width="18" height="3" rx="1.2" fill={DARK} stroke="#8b8e96" strokeWidth=".7" /><path d="M-5.5.2h11" stroke="#5b8def" strokeWidth="1.2" /></>],
  sd: [36, () => <><rect x="-16" y="-2" width="32" height="4" rx="1.4" fill={DARK} stroke="#8b8e96" strokeWidth=".7" /><path d="M-12 .3h24" stroke="#5b8def" strokeWidth="1.5" /></>],
  hdmi: [26, () => <path d="M-10.5-3.8h21V.8L8 3.8H-8L-10.5.8z" fill={DARK} stroke="#8b8e96" strokeWidth=".9" strokeLinejoin="round" />],
}
const USB: Record<string, string[]> = {
  a: ['usb'], c1: ['usbc'], c2: ['usbc', 'usbc'], ac: ['usb', 'usbc'], acc: ['usb', 'usbc', 'usbc'], accc: ['usb', 'usbc', 'usbc', 'usbc'],
  a4: ['usb', 'usb', 'usb', 'usb'], a4c1: ['usb', 'usb', 'usb', 'usb', 'usbc'], a2c3: ['usb', 'usb', 'usbc', 'usbc', 'usbc'],
}

/** Ein Stück Rand mit den Buchsen, vergrößert. Wird es zu breit, rückt es zusammen. */
function Strip({ ports, x, y, max, hex, big = 1 }: { ports: string[]; x: number; y: number; max: number; hex: string; big?: number }) {
  if (!ports.length) return null
  const gap = 5
  const total = ports.reduce((sum, p) => sum + PORTS[p][0], 0) + gap * (ports.length + 1)
  const scale = Math.min(big, max / total)
  let at = -total / 2 + gap
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <Lit><rect x={-total / 2} y="-10" width={total} height="20" rx="6" fill={hex} {...rim(hex)} strokeWidth="1.2" /></Lit>
      {ports.map((p, i) => {
        const [width, Draw] = PORTS[p]
        const center = at + width / 2
        at += width + gap
        return <g key={i} transform={`translate(${center} 0)`}>{Draw()}</g>
      })}
    </g>
  )
}

/** Alle Buchsen, die nach den Merkmalen feststehen */
function portsOf(trait: Trait): string[] {
  const plug = trait('plug')
  const usb = USB[trait('usb') ?? ''] ?? []
  const card = trait('card')
  return [
    ...(plug && !(plug === 'usbc' && usb.length) ? [plug] : []),
    ...(trait('kind') === 'book' && trait('usb') ? ['usb', ...usb] : usb),
    ...(trait('usb') === 'accc' ? ['hdmi'] : []),
    ...(trait('jack') === 'yes' ? ['jack'] : []),
    ...(card === 'micro' ? ['micro_sd'] : card === 'sd' ? ['sd'] : []),
  ]
}

/* Tablet */

/** Breite, Höhe und Rand in Millimetern */
function tabletSize(trait: Trait): [w: number, h: number, bezel: number, r: number] {
  if (trait('plug') === 'dots') return [274, 172, 19, 5]
  const breadth = trait('breadth')
  if (breadth === 's') return [245, 175, 15, 8]
  if (breadth === 'm') return trait('usb') === 'c2' ? [274, 190, 10, 15] : [267, 187, 18, 6]
  return trait('usb') === 'c2' ? [287, 208, 8, 9] : [292, 201, 15, 6]
}
const MM = 0.42

function TabletFront({ trait, hex = '#ffffff' }: Props) {
  const [w, h, b, r] = tabletSize(trait).map((v) => v * MM)
  const win = trait('win')
  return (
    <g transform={`translate(${65 - w / 2} ${92 - h})`}>
      <Lit><rect width={w} height={h} rx={r} fill={hex} {...rim(hex)} strokeWidth="1.1" /></Lit>
      <rect x="1.7" y="1.7" width={w - 3.4} height={h - 3.4} rx={Math.max(r - 1.4, 1)} fill={GLASS} />
      <Wallpaper x={b} y={b} w={w - 2 * b} h={h - 2 * b} r={trait('usb') === 'c2' ? 2 : 0} clock={false} />
      <circle cx={w / 2} cy={b / 2 + 0.6} r="1.1" fill="#5d6a90" />
      {win === 'bottom' && <Square x={w / 2} y={h - b / 2 - 0.4} size={4.4} color="#fff" />}
      {win === 'side' && <Square x={w - b / 2 - 0.4} y={h / 2} size={4.4} color="#fff" />}
      {!trait('kind') && <Unknown x={w / 2} y={h / 2 + 12} />}
    </g>
  )
}

/** Tablet von der Seite: links das Glas, rechts der Ständer in seinen Stellungen */
function StandSide({ kind, hex, x, y, scale = 1 }: { kind: string; hex: string; x: number; y: number; scale?: number }) {
  // Winkel des Tablets zur Senkrechten, je Stellung eines
  const angles = { one: [22], two: [22, 50], three: [20, 42, 62] }[kind] ?? [16]
  const color = (i: number) => (i ? 0.38 : 1)
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} strokeLinecap="round" fill="none">
      <path d="M-34 1H44" stroke="#8b8e96" strokeWidth="1.4" />
      {kind === 'free' && <><path d="M8-17A19 19 0 0 1 21-3" stroke={MARK} strokeWidth="2" /><path d="M16.5-6.5l4.6 4 2.6-5.4" stroke={MARK} strokeWidth="2" strokeLinejoin="round" /></>}
      {[...angles].reverse().map((a, k) => {
        const i = angles.length - 1 - k
        const [sin, cos] = [Math.sin((a * Math.PI) / 180), Math.cos((a * Math.PI) / 180)]
        const [tx, ty] = [-14 + 44 * sin, -44 * cos]
        const [mx, my] = [-14 + 22 * sin, -22 * cos]
        const foot = mx + Math.sqrt(Math.max(23 * 23 - my * my, 0))
        return (
          <g key={a} opacity={color(i)}>
            <path d={`M${mx} ${my}L${foot} -1`} stroke="#6d7078" strokeWidth="4.6" /><path d={`M${mx} ${my}L${foot} -1`} stroke={METAL} strokeWidth="2.8" />
            <path d={`M-14 -1L${tx} ${ty}`} stroke={isDark(hex) ? '#8b8e96' : '#55585f'} strokeWidth="6.4" /><path d={`M-14 -1L${tx} ${ty}`} stroke={hex} strokeWidth="4.4" />
          </g>
        )
      })}
    </g>
  )
}

function TabletBack({ trait, hex = '#ffffff' }: Props) {
  const [w, h, , r] = tabletSize(trait).map((v) => v * MM)
  const print = trait('print')
  const stand = trait('stand')
  const corner = trait('plug') === 'usbc'
  const hinge = h * 0.46
  const flap = h * 0.29
  const [cx, cy] = corner ? [w - 9, 9] : [w / 2, h * 0.1]
  return (
    <g>
      <g transform={`translate(${65 - w / 2} ${92 - h})`}>
        <Lit><rect width={w} height={h} rx={r} fill={hex} {...rim(hex)} strokeWidth="1.1" /></Lit>
        {trait('vents') === 'yes' && <path d={`M3 ${h * 0.52}V${r + 2}q0-${r - 1} ${r - 1}-${r - 1}H${w - r - 2}q${r - 1} 0 ${r - 1} ${r - 1}V${h * 0.52}`} fill="none" stroke={isDark(hex) ? '#000' : '#3a3d44'} strokeWidth="1.8" strokeDasharray="3 .9" />}
        {trait('plug') === 'dots' && <path d={`M9 ${h * 0.17}h${w - 18}`} stroke="#000" strokeOpacity=".16" strokeWidth={h * 0.13} />}
        <Lens x={cx} y={cy} r={corner ? 4.6 : 3} />
        {/* Unter dem Ständer: Mulde, Ständer schräg nach hinten geklappt */}
        <path d={`M1.6 ${hinge}h${w - 3.2}V${h - r}q0 ${r - 1.6}-${r - 1.6} ${r - 1.6}H${r}q-${r - 1.6} 0-${r - 1.6}-${r - 1.6}z`} fill="#000" fillOpacity=".26" />
        {trait('door') === 'yes' && <><rect x={w * 0.13} y={h * 0.82} width={w * 0.24} height={h * 0.11} rx="1.4" fill={hex} stroke="#fff" strokeOpacity=".9" strokeWidth=".9" /><circle cx={w * 0.17} cy={h * 0.875} r="1.2" fill={ink(hex)} /></>}
        <path d={`M3 ${hinge + flap * 0.5}h${w - 6}v${flap * 0.62}H3z`} fill="#000" fillOpacity=".22" />
        <Lit><path d={`M1 ${hinge}h${w - 2}l3 ${flap - 2}q0 2-2 2H0q-2 0-2-2z`} fill={hex} {...rim(hex)} strokeWidth="1" /></Lit>
        <path d={`M1 ${hinge}h${w - 2}`} stroke="#000" strokeOpacity=".5" strokeWidth="1.2" />
        {print === 'surface' && <text x={w / 2} y={hinge + flap - 6} textAnchor="middle" fontSize="10" fontWeight="600" fill={ink(hex)} fillOpacity=".85">Surface</text>}
        {print === 'windows' && <Square x={w / 2} y={h * 0.29} size={9} color={ink(hex)} opacity={0.6} />}
        {!trait('kind') && <Unknown x={w / 2} y={h * 0.38} />}
      </g>
      {stand && <StandSide kind={stand} hex={hex} x={60} y={143} scale={0.92} />}
    </g>
  )
}

function TabletPorts({ trait, hex = '#ffffff' }: Props) {
  const thick = trait('thick')
  return (
    <g>
      {thick && <><Lit><rect x="14" y="101" width="102" height={thick === 'thick' ? 13 : 6} rx={thick === 'thick' ? 4 : 2.4} fill={hex} {...rim(hex)} strokeWidth="1" /></Lit><path d="M17 102.2h96" stroke={GLASS} strokeWidth="1.8" /></>}
      <Strip ports={portsOf(trait)} x={65} y={thick === 'thick' ? 134 : 128} max={128} hex={hex} />
    </g>
  )
}

/* Laptop */

const WIDE: Record<string, number> = { s: 0.84, m: 0.92, l: 1 }

function LaptopLid({ trait, hex, y = 4 }: { trait: Trait; hex: string; y?: number }) {
  const round = trait('corners') === 'round' || trait('usb') === 'accc' || trait('crease') === 'yes'
  const b = round ? 5.5 : 8.5
  return (
    <g transform={`translate(34 ${y})`}>
      <Lit><rect width="192" height="128" rx={round ? 9 : 6} fill={hex} {...rim(hex)} strokeWidth="1.3" /></Lit>
      <rect x="1.8" y="1.8" width="188.4" height="124.4" rx={round ? 7.4 : 4.4} fill={GLASS} />
      <Wallpaper x={b} y={b + 1} w={192 - 2 * b} h={128 - 2 * b - 2} r={round ? 6 : 0} clock={false} />
      <circle cx="96" cy={round ? 4.2 : 5.4} r="1.4" fill="#5d6a90" />
    </g>
  )
}

function LaptopBase({ trait, hex }: { trait: Trait; hex: string }) {
  const deck = trait('deck')
  const key = isDark(hex) ? '#3b3d43' : '#8f949e'
  const rows = [139, 144, 149, 154]
  return (
    <g>
      <Lit><path d="M34 133h192l20 41H14z" fill={hex} {...rim(hex)} strokeWidth="1.3" /></Lit>
      {deck === 'fabric' && <path d="M33 160h194M29 164.5h202M26 169h208" stroke={ink(hex)} strokeOpacity=".5" strokeWidth="1.5" strokeDasharray="1.5 2.1" />}
      <Lit><path d="M14 174h232v2.5q0 4-6 4H20q-6 0-6-4z" fill={hex} {...rim(hex)} strokeWidth="1.1" /></Lit>
      <path d="M14 174h232v2.5q0 4-6 4H20q-6 0-6-4z" fill="#000" fillOpacity=".16" />
      {rows.map((y, i) => {
        const half = 80 + i * 2.4
        return <g key={y} strokeDasharray={i === 3 ? undefined : `${10 + i * 0.3} 1.5`}>
          {i === 3 ? <><path d={`M${130 - half} ${y}h36M${130 + half - 50} ${y}h50`} stroke={key} strokeWidth="3.8" strokeDasharray="10.5 1.5" /><path d="M85 154h75" stroke={key} strokeWidth="3.8" /></> : <path d={`M${130 - half} ${y}h${2 * half}`} stroke={key} strokeWidth="3.8" />}
        </g>
      })}
      {trait('copilot') === 'yes' && <g><rect x="162" y="151.4" width="12" height="5.2" rx="1.2" fill="#fff" stroke="#17181b" strokeWidth=".7" /><path d="M168 154c-1.5-2-3.6-1.6-3.6 0s2.1 2 3.6 0s3.6-1.6 3.6 0s-2.1 2-3.6 0z" fill="none" stroke="#7a4fd8" strokeWidth="1.1" /></g>}
      <path d="M102 159.5h56l3 12.5H99z" fill={hex} />
      <path d="M102 159.5h56l3 12.5H99z" fill={isDark(hex) ? '#4a4d55' : '#fff'} fillOpacity={isDark(hex) ? 0.8 : 0.4} stroke="#000" strokeOpacity=".35" />
    </g>
  )
}

function SurfaceLaptop({ trait, hex = '#ffffff' }: Props) {
  const studio = trait('crease') === 'yes'
  const s = WIDE[trait('wide') ?? 'm']
  return (
    <g>
      <g transform={`translate(${130 - 130 * s} ${181 - 181 * s}) scale(${s})`}>
        {studio ? (
          // Der Bildschirm ist nach vorn gezogen und verdeckt die Tasten. Dahinter steht die untere Hälfte vom Deckel.
          <><Lit><path d="M54 66h152l20 70H34z" fill={hex} {...rim(hex)} strokeWidth="1.3" /></Lit><path d="M54 66h152l20 70H34z" fill="#000" fillOpacity=".3" /><LaptopBase trait={trait} hex={hex} /><path d="M36 146h188l4 12H32z" fill="#000" fillOpacity=".3" /><LaptopLid trait={trait} hex={hex} y={20} /></>
        ) : (
          <><LaptopLid trait={trait} hex={hex} /><LaptopBase trait={trait} hex={hex} /></>
        )}
      </g>
      <Strip ports={portsOf(trait)} x={130} y={198} max={250} hex={hex} big={1.25} />
    </g>
  )
}

/** Der Bildschirm schwebt ein Stück über der dicken Scharnierrolle */
function SurfaceBook({ trait, hex = '#ffffff' }: Props) {
  const s = WIDE[trait('wide') ?? 'm'] * 0.94
  return (
    <g>
      <g transform={`translate(${130 - 130 * s} ${182 - 181 * s}) scale(${s})`}>
        <LaptopLid trait={trait} hex={hex} y={-9} />
        <path d="M78 119v9M182 119v9" stroke="#8b8e96" strokeWidth="6" />
        <path d="M119 124l11-6 11 6" fill="none" stroke={MARK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <LaptopBase trait={trait} hex={hex} />
        <Lit><rect x="35" y="127" width="190" height="9.5" rx="4.7" fill={hex} {...rim(hex)} strokeWidth="1.2" /></Lit>
        {range(4).map((i) => <path key={i} d={`M38 ${129.2 + i * 1.8}h184`} stroke="#000" strokeOpacity=".38" strokeWidth=".8" />)}
      </g>
      <Strip ports={portsOf(trait)} x={130} y={199} max={250} hex={hex} big={1.2} />
    </g>
  )
}

function Studio({ trait, hex = '#ffffff' }: Props) {
  return (
    <g>
      <ellipse cx="130" cy="177" rx="70" ry="4" fill="#000" fillOpacity=".18" />
      <path d="M88 120L98 164M172 120L162 164" stroke="#5f636c" strokeWidth="6" strokeLinecap="round" /><path d="M88 120L98 164M172 120L162 164" stroke="#dfe2e8" strokeWidth="3.4" strokeLinecap="round" />
      <Lit><rect x="78" y="160" width="104" height="15" rx="3" fill={hex} {...rim(hex)} strokeWidth="1.3" /></Lit>
      <Lit><rect x="30" y="4" width="200" height="138" rx="4" fill={hex} {...rim(hex)} strokeWidth="1.3" /></Lit>
      <rect x="31.6" y="5.6" width="196.8" height="134.8" rx="2.8" fill={GLASS} />
      <Wallpaper x={38} y={12} w={184} h={122} r={0} clock={false} />
      <circle cx="130" cy="8.8" r="1.4" fill="#5d6a90" />
      <Strip ports={USB[trait('rear') ?? ''] ?? []} x={130} y={195} max={250} hex={hex} big={1.2} />
    </g>
  )
}

/* Handy mit zwei Displays */

function DuoOpen({ hex = '#ffffff' }: Props) {
  return (
    <g>
      {range(2).map((i) => (
        <g key={i} transform={`translate(${2 + i * 64} 28)`}>
          <Lit><rect width="62" height="96" rx="5" fill={hex} {...rim(hex)} strokeWidth="1.1" /></Lit>
          <rect x="1.5" y="1.5" width="59" height="93" rx="3.8" fill={GLASS} />
          <Wallpaper x={3} y={12} w={56} h={72} r={1.5} clock={false} />
          {i === 1 && <circle cx="31" cy="7" r="1.8" fill="#5d6a90" />}
        </g>
      ))}
      {[40, 108].map((y) => <rect key={y} x="61" y={y} width="8" height="9" rx="2" fill="#c9cdd5" stroke="#000" strokeOpacity=".5" strokeWidth=".8" />)}
    </g>
  )
}

function DuoBack({ trait, hex = '#ffffff', bare = false }: Props & { bare?: boolean }) {
  const lens = trait('lens')
  return (
    <g transform="translate(28 8)">
      {[14, 88].map((y) => <rect key={y} x="-4" y={y} width="9" height="10" rx="2" fill="#c9cdd5" stroke="#000" strokeOpacity=".5" strokeWidth=".8" />)}
      <Lit><rect width="76" height="116" rx="6" fill={hex} {...rim(hex)} strokeWidth="1.2" /></Lit>
      <Square x={38} y={58} size={11} color={ink(hex)} opacity={0.5} />
      {lens === 'yes' && <><rect x="8.5" y="9" width="25" height="35" rx="7" fill="#000" fillOpacity=".3" /><rect x="8" y="7" width="25" height="35" rx="7" fill="#1b1c20" stroke="#8b8e96" strokeWidth=".9" />{range(3).map((i) => <Lens key={i} x={16.5} y={13.5 + i * 10.7} r={4.6} />)}<circle cx="27" cy="24" r="2.1" fill="#ffeeb8" /></>}
      {!bare && <g transform="translate(38 129)"><Strip ports={['usbc']} x={0} y={0} max={60} hex={hex} /></g>}
    </g>
  )
}

/* Kopfhörer und Ohrhörer */

function Headphones({ trait, hex = '#ffffff' }: Props) {
  const turned = trait('turn') === 'yes'
  const pad = isDark(hex) ? '#3b3d43' : '#8d929c'
  return (
    <g>
      <path d="M23 88C14-4 116-4 107 88" fill="none" {...rim(hex)} strokeWidth="13" />
      <path d="M23 88C14-4 116-4 107 88" fill="none" stroke={hex} strokeWidth="10.6" />
      <path d="M29 62C32 12 98 12 101 62" fill="none" stroke={pad} strokeWidth="5" />
      <path d="M22 54C29 6 101 6 108 54" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="2" strokeLinecap="round" />
      {range(2).map((side) => (
        <g key={side} transform={side ? 'translate(130 0) scale(-1 1)' : undefined}>
          <ellipse cx="37" cy="100" rx="15" ry="25" fill={pad} {...rim(pad)} strokeWidth="1" />
          <Lit><ellipse cx="25.5" cy="100" rx="18" ry="27" fill={hex} {...rim(hex)} strokeWidth="1.1" /></Lit>
          {/* Der Ring außen lässt sich drehen */}
          <ellipse cx="22.5" cy="100" rx="13" ry="21" fill={hex} stroke="#000" strokeOpacity=".4" strokeWidth="1.3" />
          <ellipse cx="22" cy="100" rx="10" ry="17" fill="url(#k-gloss)" fillOpacity=".6" stroke="#000" strokeOpacity=".2" />
        </g>
      ))}
      {turned && <path d="M44 135a22 7 0 0 1-40-1M4 134l-1.5 7M4 134l7 2.5" transform="translate(41 2)" fill="none" stroke={MARK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />}
    </g>
  )
}

const Bud = ({ hex }: { hex: string }) => (
  <g>
    <g transform="translate(50 62) rotate(24)"><Lit><rect x="-10" y="-7" width="15" height="14" rx="3" fill="#7e828b" {...LINE} /></Lit><Lit><path d="M2-10q11 0 12.5 10q-1.5 10-12.5 10q-3-10 0-20z" fill="#5a5d65" {...rim('#5a5d65')} /></Lit></g>
    <Lit><ellipse cx="38" cy="54" rx="17" ry="20" fill={hex} {...rim(hex)} strokeWidth="1.1" /></Lit>
    <Lit><ellipse cx="29" cy="50" rx="22" ry="27" fill={hex} {...rim(hex)} strokeWidth="1.3" /></Lit>
    <ellipse cx="28" cy="49" rx="17.5" ry="22" fill="url(#k-gloss)" stroke="#000" strokeOpacity=".22" />
    <Square x={28} y={49} size={8} color={ink(hex)} opacity={0.5} />
  </g>
)
const Buds = ({ hex = '#ffffff' }: Props) => <g transform="translate(0 22)"><Bud hex={hex} /><g transform="translate(130 0) scale(-1 1)"><Bud hex={hex} /></g></g>
const BudCase = ({ hex = '#ffffff' }: Props) => (
  <g>
    <ellipse cx="65" cy="103" rx="46" ry="3.5" fill="#000" fillOpacity=".18" />
    <Lit><rect x="13" y="56" width="104" height="46" rx="21" fill={hex} {...rim(hex)} strokeWidth="1.3" /></Lit>
    <path d="M14 74h102" stroke="#000" strokeOpacity=".5" strokeWidth="1.5" /><path d="M15 75.5h100" stroke="#fff" strokeOpacity=".35" />
    <Square x={65} y={87} size={8} color={ink(hex)} opacity={0.5} />
    <Strip ports={['usbc']} x={65} y={122} max={60} hex={hex} />
  </g>
)

/* Zusammengesetzt */

const Small = ({ children }: { children: ReactNode }) => <svg viewBox="0 0 130 150" aria-hidden="true">{children}</svg>
const Large = ({ children }: { children: ReactNode }) => <svg viewBox="0 0 260 212" aria-hidden="true">{children}</svg>

/** Ein Bild je Gerät, für Listen */
export function Surface(p: Props) {
  switch (p.trait('kind')) {
    case 'laptop': return <Large><SurfaceLaptop {...p} /></Large>
    case 'book': return <Large><SurfaceBook {...p} /></Large>
    case 'pc': return <Large><Studio {...p} /></Large>
    case 'duo': return <Small><DuoBack {...p} /></Small>
    case 'over': return <Small><Headphones {...p} /></Small>
    case 'buds': return <Small><Buds {...p} /></Small>
    default: return <Small><TabletBack {...p} /></Small>
  }
}

/** Alles, was man vom Gerät zeigen kann */
export function SurfaceViews(p: Props) {
  const kind = p.trait('kind')
  if (kind === 'duo') return <><Small><DuoOpen {...p} /></Small><Small><DuoBack {...p} /></Small></>
  if (kind === 'buds') return <><Small><Buds {...p} /></Small><Small><BudCase {...p} /></Small></>
  if (kind && kind !== 'tablet') return <Surface {...p} />
  return <><Small><TabletFront {...p} /><TabletPorts {...p} /></Small><Small><TabletBack {...p} /></Small></>
}

/* Bilder zu den Antworten */

const KINDS: Record<string, () => ReactNode> = {
  // Von vorn, mit angesteckter Tastatur und Ständer
  tablet: () => <g><path d="M136 40l34 74h-20L122 62z" fill="#8f949e" {...LINE} /><Lit><rect x="42" y="18" width="116" height="78" rx="4" fill={PLAIN} {...rim(PLAIN)} /></Lit><rect x="44" y="20" width="112" height="74" rx="2.5" fill={GLASS} /><Wallpaper x={50} y={26} w={100} h={62} r={1} clock={false} /><Lit><path d="M42 99h116l20 32H22z" fill="#4a4d55" stroke="#8b8e96" /></Lit><path d="M47 105h106M43 111h114M39 117h122" stroke="#c9cdd5" strokeWidth="3.4" strokeDasharray="8 1.6" /><path d="M84 121.5h32l2 7H82z" fill="#7e828b" /></g>,
  laptop: () => <g transform="translate(0 6) scale(.77)"><SurfaceLaptop trait={one('kind', 'laptop', { wide: 'l' })} hex={PLAIN} /></g>,
  book: () => <g transform="translate(0 6) scale(.77)"><SurfaceBook trait={one('kind', 'book', { wide: 'l' })} hex={PLAIN} /></g>,
  pc: () => <g transform="translate(0 8) scale(.77)"><Studio trait={() => undefined} hex={PLAIN} /></g>,
  duo: () => <g transform="translate(35 5)"><DuoOpen trait={() => undefined} hex="#eceef0" /></g>,
  over: () => <g transform="translate(35 8)"><Headphones trait={() => undefined} hex={PLAIN} /></g>,
  buds: () => <g transform="translate(35 8)"><Buds trait={() => undefined} hex="#eceef0" /></g>,
}

/** Kleine Zeichnung zu einer Antwortmöglichkeit, falls es eine gibt. */
export function SurfaceOptionArt({ question, value }: { question: string; value: string }) {
  if (question === 'kind') return KINDS[value] ? <svg viewBox="0 0 200 160" aria-hidden="true">{KINDS[value]()}</svg> : null
  if (question === 'plug' && PORTS[value]) return <svg viewBox="0 0 104 50" aria-hidden="true"><rect x="2" y="5" width="100" height="40" rx="9" fill={PLAIN} stroke="#55585f" strokeWidth="1.6" /><g transform="translate(52 25) scale(2.1)">{PORTS[value][1]()}</g></svg>
  if (question === 'rear' && USB[value]) {
    const small = USB[value].filter((p) => p === 'usbc')
    return <svg viewBox="0 0 150 66" aria-hidden="true"><Strip ports={USB[value].filter((p) => p === 'usb')} x={75} y={small.length ? 18 : 33} max={146} hex={PLAIN} big={1.15} /><Strip ports={small} x={75} y={49} max={146} hex={PLAIN} big={1.15} /></svg>
  }
  if (question === 'usb' && USB[value]) return <svg viewBox="0 0 150 44" aria-hidden="true"><Strip ports={USB[value]} x={75} y={22} max={146} hex={PLAIN} big={1.7} /></svg>
  if (question === 'card') return <svg viewBox="0 0 104 50" aria-hidden="true"><rect x="2" y="9" width="100" height="32" rx="8" fill={PLAIN} stroke="#55585f" strokeWidth="1.6" />{value !== 'none' && <g transform="translate(52 25) scale(2)">{PORTS[value === 'sd' ? 'sd' : 'micro_sd'][1]()}</g>}</svg>
  if (question === 'win') return <svg viewBox="0 2 130 94" aria-hidden="true"><TabletFront trait={one('win', value, { kind: 'tablet', plug: value === 'bottom' ? 'dots' : 'connect' })} hex={PLAIN} />{value === 'bottom' && <circle cx="65" cy="87.5" r="7" fill="none" stroke={MARK} strokeWidth="2.2" />}{value === 'side' && <circle cx="122.5" cy="50" r="7" fill="none" stroke={MARK} strokeWidth="2.2" />}</svg>
  if (question === 'stand') return <svg viewBox="-4 0 100 58" aria-hidden="true"><StandSide kind={value} hex={PLAIN} x={40} y={53} scale={1.05} /></svg>
  if (question === 'print') return <svg viewBox="0 2 130 94" aria-hidden="true"><TabletBack trait={one('print', value, { kind: 'tablet' })} hex={PLAIN} /></svg>
  if (question === 'lens') return <svg viewBox="16 2 98 124" aria-hidden="true"><DuoBack trait={one('lens', value)} bare hex="#eceef0" /></svg>
  if (question === 'corners') return (
    <svg viewBox="0 0 104 70" aria-hidden="true">
      <path d={value === 'round' ? 'M4 70V18Q4 4 18 4H104V70z' : 'M4 70V10Q4 4 10 4H104V70z'} fill={GLASS} stroke="#8b8e96" strokeWidth="2.4" />
      <path d={value === 'round' ? 'M15 70V31Q15 15 31 15H104V70z' : 'M15 70V15H104V70z'} fill="#5c8df0" />
    </svg>
  )
  return null
}
