import type { ReactNode } from 'react'
import { Lit } from './kit'

type Trait = (id: string) => string | undefined
type Props = { trait: Trait; hex?: string }

const LINE = { stroke: '#000', strokeOpacity: 0.32, strokeWidth: 1.3 }
const PLAIN = '#d5dae3'
const DARK = '#17181b'
const RUBBER = '#2b2c31'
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
/** Zeichnet die linke Hälfte und gespiegelt die rechte */
const Both = ({ children, w = 130, single }: { children: (side: number) => ReactNode; w?: number; single?: number }) => (
  <>{range(2).filter((side) => side === (single ?? side)).map((side) => <g key={side} transform={side ? `translate(${w} 0) scale(-1 1)` : undefined}>{children(side)}</g>)}</>
)

/** Platzhalter für den Schriftzug: vier Striche, bewusst kein Logo */
const Word = ({ x, y, w, fill, opacity = 0.9 }: { x: number; y: number; w: number; fill: string; opacity?: number }) => (
  <g fill={fill} fillOpacity={opacity}>{range(4).map((i) => <rect key={i} x={x - w / 2 + (i * w) / 4} y={y - w * 0.1} width={w * 0.19} height={w * 0.2} rx={w * 0.03} />)}</g>
)

/** Kabel stehen frei vor dem Hintergrund, deshalb mit hellem Rand: sichtbar auf Hell und Dunkel */
const Wire = ({ d, color = '#26272b', width = 3.2 }: { d: string; color?: string; width?: number }) => (
  <g fill="none" strokeLinecap="round"><path d={d} stroke={isDark(color) ? '#9a9ea8' : '#5c5f67'} strokeWidth={width + 1.4} /><path d={d} stroke={color} strokeWidth={width} /></g>
)

/** Buchsen, von vorn gesehen, um den Nullpunkt */
const PORTS: Record<string, () => ReactNode> = {
  usbc: () => <><rect x="-8" y="-3.4" width="16" height="6.8" rx="3.4" fill={DARK} stroke="#8b8e96" strokeWidth="1" /><path d="M-4.4 0h8.8" stroke="#8a8e98" strokeWidth="1.5" /></>,
  micro: () => <><path d="M-7-3.6h14v3.6l-2.6 3.4h-8.8L-7 0z" fill={DARK} stroke="#8b8e96" strokeWidth="1" strokeLinejoin="round" /><path d="M-3.6-.9h7.2" stroke="#8a8e98" strokeWidth="1.3" /></>,
  pins: () => <><rect x="-10" y="-3.6" width="20" height="7.2" rx="3.6" fill={DARK} stroke="#8b8e96" strokeWidth="1" />{range(4).map((i) => <circle key={i} cx={-6 + i * 4} r="1.5" fill="#e0c27a" />)}</>,
  jack: () => <><circle r="4.6" fill="#d5d7dc" stroke="#000" strokeOpacity=".5" strokeWidth=".8" /><circle r="2.5" fill={DARK} /></>,
}
const Port = ({ kind, x, y, scale = 1 }: { kind: string; x: number; y: number; scale?: number }) => (PORTS[kind] ? <g transform={`translate(${x} ${y}) scale(${scale})`}>{PORTS[kind]()}</g> : null)
/** Anschluss wie unter der Lupe auf einem hellen Feld */
const Plate = ({ kinds, x, y }: { kinds: string[]; x: number; y: number }) => (
  kinds.length === 0 ? null : <><Lit><rect x={x - kinds.length * 13} y={y - 8} width={kinds.length * 26} height="16" rx="8" fill="#a9adb6" {...LINE} /></Lit>{kinds.map((k, i) => <Port key={k} kind={k} x={x + (i - (kinds.length - 1) / 2) * 23} y={y} />)}</>
)

/** Eine AAA-Batterie, liegend */
const Cell = ({ x, y, w = 26, h = 9 }: { x: number; y: number; w?: number; h?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={w - 0.5} y={h * 0.3} width="2.6" height={h * 0.4} fill="#c9cdd5" stroke="#000" strokeOpacity=".4" strokeWidth=".6" />
    <rect width={w} height={h} rx="1.6" fill="#3a3d44" stroke="#c9cdd5" strokeWidth=".7" />
    <rect x={w * 0.68} width={w * 0.32} height={h} rx="1.2" fill="#d9a441" />
    <path d={`M2 ${h * 0.24}h${w - 5}`} stroke="#fff" strokeOpacity=".5" strokeWidth="1" />
  </g>
)
/** Flacher Akku zum Herausnehmen */
const Pack = ({ x, y, w = 24, h = 15 }: { x: number; y: number; w?: number; h?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <Lit><rect width={w} height={h} rx="3" fill="#5a5e68" stroke="#c9cdd5" strokeWidth=".8" /></Lit>
    {range(3).map((i) => <rect key={i} x={w * 0.24 + i * w * 0.2} y={h * 0.68} width={w * 0.12} height={h * 0.2} fill="#e0c27a" />)}
    <path d={`M${w * 0.55} ${h * 0.12}l${-w * 0.12} ${h * 0.26}h${w * 0.14}l${-w * 0.1} ${h * 0.24}`} fill="none" stroke="#fff" strokeWidth="1.1" />
  </g>
)

/* Kopfhörer mit Bügel, von vorn: Die Muscheln hängen in einer Gabel. */

const SHINE = '#d3d6dc'

/** Bei den frühen Modellen in Silber (QuietComfort bis 15, TriPort) ist nur die Muschel farbig, Bügel und Gabel sind schwarz. */
const bandOf = (trait: Trait, hex: string) =>
  trait('jack') === 'fixed' || trait('box') === 'yes' || trait('power') === 'pack' || (trait('power') === 'cells' && trait('fold') === 'flat') ? '#2b2c30' : hex

function Headphones({ trait, hex = '#ffffff' }: Props) {
  const small = trait('kind') === 'on'
  // Beim Headphones 700 läuft ein schmaler Stahlbügel durch, die Muscheln gleiten darauf.
  const steel = trait('controls') === 'swipe'
  const shiny = trait('yoke') === 'shiny'
  const [cy, rx, ry, thick] = small ? [103, 12, 20, 7.5] : [98, 16, 28, 10]
  const band = bandOf(trait, hex)
  const fork = shiny ? SHINE : band
  const jack = trait('jack')
  const box = trait('box') === 'yes'
  return (
    <g>
      {(jack === 'fixed' || box) && <Wire d={box ? `M27 ${cy + ry - 2}c0 12 4 16 16 16h6` : `M27 ${cy + ry - 2}c0 14 8 14 14 8s18 -2 22 12`} />}
      {box && <><Lit><rect x="50" y={cy + ry + 4} width="34" height="18" rx="4" fill={hex} {...rim(hex)} strokeWidth="1" /></Lit><Cell x={55} y={cy + ry + 8} w={20} h={7} /></>}
      {steel ? (
        <><path d="M22 90C10 -8 120 -8 108 90" fill="none" {...rim(hex)} strokeWidth="6" /><path d="M22 90C10 -8 120 -8 108 90" fill="none" stroke={hex} strokeWidth="4.2" /><path d="M24 46C34 8 96 8 106 46" fill="none" stroke={RUBBER} strokeWidth="6" transform="translate(0 2)" /><path d="M21 52C26 8 104 8 109 52" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.4" strokeLinecap="round" /></>
      ) : (
        <><path d="M23 66C16 0 114 0 107 66" fill="none" {...rim(band)} strokeWidth={thick + 2} /><path d="M23 66C16 0 114 0 107 66" fill="none" stroke={band} strokeWidth={thick} /><path d="M28 52C34 12 96 12 102 52" fill="none" stroke={RUBBER} strokeWidth={thick * 0.55} transform="translate(0 4)" /><path d="M22 46C28 8 102 8 108 46" fill="none" stroke="#fff" strokeOpacity=".42" strokeWidth="1.8" strokeLinecap="round" /></>
      )}
      <Both>
        {() => (
          <>
            <ellipse cx="37" cy={cy} rx={rx - 2} ry={ry - 1} fill={RUBBER} {...rim(RUBBER)} strokeWidth="1" />
            <ellipse cx="37" cy={cy} rx={rx - 2} ry={ry - 1} fill="url(#k-round)" />
            {!steel && <Lit><path d={`M18.5 60h9l3 ${cy - ry * 0.86 - 60}h-15z`} fill={fork} {...rim(fork)} strokeWidth="1" /></Lit>}
            <ellipse cx="26.5" cy={cy} rx={rx - 2} ry={ry} fill="#000" fillOpacity=".3" />
            <Lit><ellipse cx="24" cy={cy} rx={rx - 4} ry={ry} fill={hex} {...rim(hex)} strokeWidth="1" /></Lit>
            {!steel && <path d={`M15 ${cy - 2}C12 ${cy - ry * 1.06} 31 ${cy - ry * 1.06} 30 ${cy - ry * 0.7}`} fill="none" stroke="#000" strokeOpacity=".4" strokeWidth="3.6" strokeLinecap="round" />}
            {!steel && <path d={`M15 ${cy - 2}C12 ${cy - ry * 1.06} 31 ${cy - ry * 1.06} 30 ${cy - ry * 0.7}`} fill="none" stroke={fork} strokeWidth="2.4" strokeLinecap="round" />}
            <ellipse cx="22.5" cy={cy} rx={(rx - 4) * 0.62} ry={ry * 0.7} fill="url(#k-gloss)" fillOpacity=".5" />
          </>
        )}
      </Both>
      {jack === 'yes' && <g transform={`translate(104 ${cy + ry - 1}) scale(.66 .56)`}>{PORTS.jack()}</g>}
    </g>
  )
}

/* Beide Muscheln von außen, links die linke. Gedreht so, dass der hintere Rand innen liegt. */

const Key = ({ x, y, w, h, hex, turn = 0, fill }: { x: number; y: number; w: number; h: number; hex: string; turn?: number; fill?: string }) => (
  <g transform={`rotate(${turn} ${x} ${y})`}>
    <rect x={x - w / 2 + 0.4} y={y - h / 2 + 0.9} width={w} height={h} rx={Math.min(w, h) / 2} fill="#000" fillOpacity=".5" />
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={Math.min(w, h) / 2} fill={fill ?? hex} stroke={isDark(hex) ? '#c5c8d0' : '#000'} strokeOpacity={isDark(hex) ? 0.9 : 0.6} strokeWidth=".8" />
  </g>
)

function Cups({ trait, hex = '#ffffff', single }: Props & { single?: number }) {
  const small = trait('kind') === 'on'
  const [rx, ry, cy] = small ? [23, 29, 74] : [27, 38, 68]
  const shiny = trait('yoke') === 'shiny'
  const controls = trait('controls')
  const steel = controls === 'swipe'
  const fork = shiny ? SHINE : bandOf(trait, hex)
  const power = trait('power')
  const kinds = [power && PORTS[power] ? power : undefined, trait('jack') === 'yes' ? 'jack' : undefined].filter((p): p is string => !!p)
  const logo = trait('logo')
  const word = logo === 'light' ? '#dfe1e6' : logo === 'dark' ? (isDark(hex) ? '#050506' : '#2a2b2f') : ink(hex)
  /** Punkt auf dem hinteren Rand der rechten Muschel (linker Rand im Bild) */
  const edge = (angle: number, inset = 4) => [95 - (rx - inset) * Math.cos(angle), cy + (ry - inset) * Math.sin(angle)] as const
  return (
    <g>
      {trait('jack') === 'fixed' && <Wire d={`M35 ${cy + ry - 2}v12q0 6 8 6h14`} />}
      <Both single={single}>
        {(side) => {
          const cx = 35
          return (
            <g>
              {steel
                ? <><path d={`M${cx} 0V${cy - 6}`} {...rim(hex)} strokeWidth="6.6" /><path d={`M${cx} 0V${cy - 6}`} stroke={hex} strokeWidth="5" /></>
                : <Lit round><path d={`M${cx - 8} 0h16l3 ${cy - ry - 4}h-22z`} fill={fork} {...rim(fork)} strokeWidth="1" /></Lit>}
              <ellipse cx={cx} cy={cy + 1.4} rx={rx + 3} ry={ry + 2.6} fill={RUBBER} {...rim(RUBBER)} strokeWidth="1" />
              <Lit><ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={hex} {...LINE} /></Lit>
              <ellipse cx={cx} cy={cy - 1} rx={rx - 5} ry={ry - 6} fill="url(#k-gloss)" fillOpacity=".4" stroke="#000" strokeOpacity=".14" />
              {!steel && <><path d={`M${cx - rx - 0.5} ${cy + 2}C${cx - rx - 1} ${cy - ry * 1.42} ${cx + rx + 1} ${cy - ry * 1.42} ${cx + rx + 0.5} ${cy + 2}`} fill="none" {...rim(fork)} strokeWidth="5.6" strokeLinecap="round" /><path d={`M${cx - rx - 0.5} ${cy + 2}C${cx - rx - 1} ${cy - ry * 1.42} ${cx + rx + 1} ${cy - ry * 1.42} ${cx + rx + 0.5} ${cy + 2}`} fill="none" stroke={fork} strokeWidth="4.2" strokeLinecap="round" />{shiny && <path d={`M${cx - rx + 0.4} ${cy - 10}C${cx - rx + 4} ${cy - ry * 1.22} ${cx} ${cy - ry * 1.15} ${cx + 8} ${cy - ry * 1.06}`} fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />}</>}
              {trait('holes') === 'yes' && range(3).map((i) => <rect key={i} x={cx - 5 + i * 4} y={cy - ry + 12} width="2.2" height="4.6" rx="1.1" fill={isDark(hex) ? '#000' : '#33353a'} stroke={isDark(hex) ? '#c5c8d0' : 'none'} strokeWidth=".5" />)}
              <g transform={side ? `translate(${2 * cx} 0) scale(-1 1)` : undefined}>
                <Word x={cx} y={cy + 1} w={small ? 24 : 28} fill={word} opacity={logo === 'dark' && isDark(hex) ? 1 : 0.9} />
              </g>
            </g>
          )
        }}
      </Both>
      {trait('leftkey') === 'yes' && <Key x={35 + rx - 3.4} y={cy - 2} w={5.6} h={14} hex={hex} fill={isDark(hex) ? '#6f737e' : '#f4f5f7'} />}
      {controls === 'keys' && [-0.42, 0, 0.42].map((a, i) => { const [x, y] = edge(a, 3.6); return <g key={i}><Key x={x} y={y} w={5.6} h={i === 1 ? 12 : 9.5} hex={hex} turn={-a * 42} fill={isDark(hex) ? '#6f737e' : '#f4f5f7'} />{i !== 1 && <path d={i ? `M${x - 1.5} ${y}h3` : `M${x - 1.5} ${y}h3M${x} ${y - 1.5}v3`} stroke={isDark(hex) ? '#fff' : '#17181b'} strokeWidth=".9" />}</g> })}
      {controls === 'strip' && <>
        {(() => { const [x1, y1] = edge(-0.5, 3.6); const [x2, y2] = edge(0.28, 3.6); const d = `M${x1} ${y1}Q${95 - rx + 1.6} ${(y1 + y2) / 2} ${x2} ${y2}`; return <><path d={d} fill="none" stroke={isDark(hex) ? '#d5d8df' : '#3a3d44'} strokeWidth="4" strokeLinecap="round" /><path d={d} fill="none" stroke={isDark(hex) ? '#4b4f59' : '#aeb3bd'} strokeWidth="2.4" strokeLinecap="round" /></> })()}
        {(() => { const [x, y] = edge(0.62, 3.8); return <Key x={x} y={y} w={5.6} h={9} hex={hex} turn={-24} fill={isDark(hex) ? '#6f737e' : '#f4f5f7'} /> })()}
      </>}
      {controls === 'swipe' && <g fill="none" stroke={isDark(hex) ? '#fff' : '#3a3d44'} strokeOpacity=".8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={`M114 ${cy + 12}v-24M111 ${cy - 8.5}l3 -3.5l3 3.5M111 ${cy + 8.5}l3 3.5l3 -3.5`} /></g>}
      {controls === 'module' && <><Lit><path d={`M80 ${cy + ry - 9}h30l-4 15q-1 3-4 3h-14q-3 0-4-3z`} fill={isDark(hex) ? '#4a4d56' : '#8d929c'} stroke="#c5c8d0" strokeWidth=".9" /></Lit>{range(3).map((i) => <rect key={i} x={86 + i * 7} y={cy + ry - 3} width="4.6" height="4.6" rx="1.4" fill="#d5d8df" />)}<path d={`M118 ${cy + ry - 6}v14M114.4 ${cy + ry + 4.4}l3.6 4l3.6 -4`} fill="none" stroke={MARK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></>}
      <Plate kinds={kinds} x={65} y={128} />
      {power === 'cells' && <Cell x={trait('jack') === 'yes' ? 86 : 50} y={123} w={30} h={11} />}
      {power === 'pack' && <Pack x={trait('jack') === 'yes' ? 90 : 52} y={119} w={27} h={18} />}
    </g>
  )
}

/* Einzelne Ohrhörer. Gezeichnet wird der linke, der rechte ist gespiegelt. */

/** Stöpsel aus Silikon */
const Tip = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y}) rotate(28)`}>
    <Lit><rect x="-9" y="-6" width="13" height="12" rx="2" fill="#7e828b" {...LINE} /></Lit>
    <Lit><path d="M-1-10q12-1 13.5 10q-1.5 11-13.5 10q-3-10 0-20z" fill="#5a5d65" {...LINE} /></Lit>
    <ellipse cx="10.5" cy="0" rx="1.9" ry="4" fill={DARK} />
  </g>
)
const soft = (hex: string) => (isDark(hex) ? '#6d7078' : hex)
const Glint = ({ d }: { d: string }) => <path d={d} fill="none" stroke="#fff" strokeOpacity=".9" strokeWidth="2.6" strokeLinecap="round" />

function Bud({ trait, hex = '#ffffff' }: Props) {
  const hold = trait('hold')
  const metal = trait('finish') === 'metal'
  const tall = trait('case') === 'tall'
  if (hold === 'hook')
    return (
      <g>
        <path d="M20 58C0 42 6 4 32 6c13 1 19 9 18 20" fill="none" {...rim(hex)} strokeWidth="7.6" strokeLinecap="round" />
        <path d="M20 58C0 42 6 4 32 6c13 1 19 9 18 20" fill="none" stroke={hex} strokeWidth="5.8" strokeLinecap="round" />
        <path d="M10 33C10 18 20 8 32 8" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="1.5" strokeLinecap="round" />
        <Lit><path d="M18 40q2-9 14-9h12q10 0 11 10q1 20-16 27q-9 3-14-5z" fill={hex} {...rim(hex)} strokeWidth="1" /></Lit>
        <path d="M44 62q6-4 7-12" fill="none" stroke={ink(hex)} strokeOpacity=".8" strokeWidth="2.6" strokeDasharray="1.2 2" />
        <Word x={36} y={47} w={19} fill={ink(hex)} />
      </g>
    )
  if (hold === 'cuff')
    return (
      <g>
        {/* Außen die Walze, innen die Kugel, dazwischen ein biegsamer Steg */}
        <Lit><circle cx="54" cy="46" r="12.5" fill={hex} {...rim(hex)} strokeWidth="1" /></Lit>
        <path d="M47 52q5 5 12 2" fill="none" stroke={ink(hex)} strokeOpacity=".7" strokeWidth="2.2" strokeDasharray="1.2 1.8" />
        <path d="M22 34C24 8 52 8 55 35" fill="none" {...rim(soft(hex))} strokeWidth="8" strokeLinecap="round" />
        <path d="M22 34C24 8 52 8 55 35" fill="none" stroke={soft(hex)} strokeWidth="6.2" strokeLinecap="round" />
        <Lit round><rect x="11" y="28" width="22" height="42" rx={metal ? 7 : 11} fill={hex} {...rim(hex)} strokeWidth="1" /></Lit>
        {metal ? <><rect x="12" y="28" width="20" height="9" rx="4" fill="#fff" fillOpacity=".42" stroke="#000" strokeOpacity=".4" strokeWidth=".8" /><Glint d="M15.5 42v20" /></> : trait('finish') === 'matte' && range(3).map((i) => <path key={i} d={`M15 ${31.5 + i * 2.6}h14`} stroke={ink(hex)} strokeOpacity=".65" strokeWidth="1.1" />)}
        <g transform="translate(22 54) rotate(-90)"><Word x={0} y={0} w={17} fill={ink(hex)} /></g>
      </g>
    )
  if (hold === 'band' && tall)
    return (
      <g>
        {/* Flacher, kurzer Stiel vor einem runden Gehäuse */}
        <Tip x={54} y={38} />
        <Lit><circle cx="39" cy="36" r="17" fill={soft(hex)} {...rim(hex)} strokeWidth="1" /></Lit>
        <path d="M27 24a17 17 0 0 1 20-3" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="2" />
        <Lit round><rect x="18" y="20" width="21" height="50" rx="9" fill={hex} {...rim(hex)} strokeWidth="1" /></Lit>
        {metal ? <><rect x="18" y="20" width="21" height="50" rx="9" fill="url(#k-gloss)" /><Glint d="M22.5 28v32" /></> : <path d="M22 30v16" stroke="#fff" strokeOpacity=".28" strokeWidth="1.6" strokeLinecap="round" />}
        <g transform="translate(29.5 47) rotate(-90)"><Word x={0} y={0} w={20} fill={ink(hex)} /></g>
      </g>
    )
  return (
    <g>
      {hold === 'wing' && <><path d="M17 44C4 20 26 2 46 14c-10 0-15 6-14 16z" fill={soft(hex)} {...rim(soft(hex))} strokeWidth="1" /><path d="M17 33C15 20 26 12 36 13.5" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.5" strokeLinecap="round" /></>}
      <Tip x={53} y={60} />
      {hold === 'band' && <><Lit><ellipse cx="38" cy="49" rx="20" ry="22" fill={isDark(hex) ? '#6d7078' : '#8d929c'} {...LINE} /></Lit><path d="M30 27.5q-3-7 5-7q7 0 6 7z" fill={isDark(hex) ? '#6d7078' : '#8d929c'} {...LINE} /></>}
      <Lit><path d="M31 26c17-2 26 8 26 22s-9 23-25 23s-22-10-22-23s7-20 21-22z" fill={hex} {...rim(hex)} strokeWidth="1" /></Lit>
      <path d="M16 42q4-9 15-10" fill="none" stroke="#fff" strokeOpacity={metal ? 0.9 : 0.5} strokeWidth={metal ? 2.6 : 1.8} strokeLinecap="round" />
      <Word x={33} y={50} w={27} fill={ink(hex)} />
    </g>
  )
}

const Buds = (p: Props) => <g transform="translate(0 32)"><Both>{() => <Bud {...p} />}</Both></g>

/* Ladecase von vorn: Breite, Höhe und Rundung */

const CASES: Record<string, [w: number, h: number, r: number]> = { tall: [68, 78, 24], wide: [98, 54, 24], pouch: [104, 66, 30] }

function Case({ trait, hex = '#ffffff' }: Props) {
  const shape = trait('case')
  const [w, h, r] = CASES[shape ?? 'wide']
  const [x, y] = [65 - w / 2, 70 - h / 2]
  const seam = y + h * 0.42
  const clear = trait('lid') === 'yes'
  const power = trait('power')
  const line = isDark(hex) ? '#8b8e96' : '#000'
  const lid = `M${x} ${seam}V${y + r}a${r} ${r} 0 0 1 ${r} ${-r}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}V${seam}z`
  return (
    <g>
      <ellipse cx="65" cy={y + h + 1} rx={w * 0.4} ry="3" fill="#000" fillOpacity=".18" />
      <Lit><rect x={x} y={y} width={w} height={h} rx={r} fill={hex} stroke={line} strokeOpacity={isDark(hex) ? 0.8 : 0.34} strokeWidth="1.3" /></Lit>
      {/* Durch den Deckel sieht man die Ohrhörer */}
      {clear && <><path d={lid} fill="#aab0bb" stroke={line} strokeOpacity=".5" /><Both>{() => <><circle cx="44" cy={seam - 7} r="6.5" fill={hex} stroke="#000" strokeOpacity=".5" /><rect x="50" y={seam - 15} width="8" height="15" rx="4" fill={hex} stroke="#000" strokeOpacity=".5" /></>}</Both><path d={lid} fill="#fff" fillOpacity=".34" />{range(4).map((i) => <path key={i} d={`M${x + 20 + i * 18} ${y + 3}l-5 ${h * 0.3}`} stroke="#fff" strokeOpacity=".6" strokeWidth="1.2" />)}</>}
      <path d={`M${x + 1} ${seam}h${w - 2}`} stroke={isDark(hex) ? '#8b8e96' : '#000'} strokeOpacity=".7" strokeWidth="1.5" />
      <path d={`M${x + r * 0.6} ${y + h * 0.17}q${r * 0.3}-${h * 0.09} ${r * 0.8}-${h * 0.09}h${w * 0.2}`} fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" />
      {shape === 'pouch' ? <><path d={`M${x + 4} ${seam}h${w - 14}`} stroke="#d5d8df" strokeWidth="2.6" strokeDasharray="2.4 1.6" /><rect x={x + w - 14} y={seam - 3} width="11" height="6" rx="2" fill="#d5d8df" stroke="#000" strokeOpacity=".4" /></> : trait('opener') === 'yes' && <><rect x="54" y={seam - 4.5} width="22" height="9" rx="4.5" fill={isDark(hex) ? '#8b8f99' : '#f7f8fa'} stroke="#000" strokeOpacity=".6" /><circle cx="65" cy={seam} r="1.6" fill={DARK} /></>}
      <Word x={65} y={seam + (y + h - seam) * 0.52} w={26} fill={ink(hex)} />
      {trait('qi') === 'yes' && <g fill="none" stroke="#7f95c9" strokeWidth="2.4" strokeLinecap="round">{range(3).map((i) => <path key={i} d={`M${65 - 9 - i * 8} ${y + h + 6 + i * 4}q${9 + i * 8} ${5 + i * 2} ${18 + i * 16} 0`} />)}</g>}
      {power && PORTS[power] && <Plate kinds={[power]} x={65} y={trait('qi') === 'yes' ? y + h + 30 : y + h + 16} />}
      {shape === undefined && <Unknown x={65} y={y + 20} size={20} />}
    </g>
  )
}

/* Ohrhörer am Kabel */

function WiredBud({ trait, hex = '#ffffff' }: Props) {
  const hold = trait('hold')
  return (
    <g>
      {hold === 'wing' && <><path d="M16 46C4 22 26 8 44 18c-9 0-13 6-12 14z" fill={soft(hex)} {...rim(soft(hex))} strokeWidth="1" /><path d="M15 36C14 24 24 17 34 18" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.4" strokeLinecap="round" /></>}
      <Tip x={47} y={54} />
      <Lit round><rect x="24" y="48" width="9" height="24" rx="4" fill={hex} {...rim(hex)} strokeWidth="1" /></Lit>
      {hold === 'band' && <><Lit><circle cx="36" cy="44" r="17.5" fill={isDark(hex) ? '#6d7078' : '#8d929c'} {...LINE} /></Lit><path d="M29 28q-2-7 5-7q7 0 5 7z" fill={isDark(hex) ? '#6d7078' : '#8d929c'} {...LINE} /></>}
      <Lit><ellipse cx="30" cy="44" rx="15.5" ry="17" fill={hex} {...rim(hex)} strokeWidth="1" /></Lit>
      <path d="M19 38q4-7 12-7" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.6" strokeLinecap="round" />
      <Word x={30} y={45} w={19} fill={ink(hex)} />
    </g>
  )
}

/** Stecker am Ende des Kabels, Spitze nach unten */
const Plug = ({ x, y, usbc }: { x: number; y: number; usbc: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    {usbc
      ? <><rect x="-4.6" y="13" width="9.2" height="9" rx="2.6" fill="#d5d7dc" {...LINE} /><path d="M-2 21.4h4" stroke="#17181b" strokeWidth="1.2" /><Lit round><rect x="-7" width="14" height="14" rx="3" fill={RUBBER} stroke="#a3a7b1" strokeWidth=".8" /></Lit></>
      : <><path d="M-2.2 13v9.5l2.2 2.5 2.2-2.5V13z" fill="#e0c27a" {...LINE} /><path d="M-2.2 16.5h4.4M-2.2 19.5h4.4" stroke="#17181b" strokeWidth=".9" /><Lit round><rect x="-4.4" width="8.8" height="14" rx="2" fill={RUBBER} stroke="#a3a7b1" strokeWidth=".8" /></Lit></>}
  </g>
)

function Cord({ trait, hex = '#ffffff' }: Props) {
  const plug = trait('plug')
  const cable = plug === 'round' || plug === 'usbc' || (plug === undefined && trait('power') === 'none')
  const box = trait('box') === 'yes'
  const pulse = trait('pulse')
  const line = isDark(hex) ? '#26272b' : hex
  const end = box ? 126 : 122
  return (
    <g>
      {cable ? (
        <>
          <Wire d={`M28 74C28 102 65 84 65 108V${end}`} color={line} width={2.8} />
          <Wire d="M102 74C102 102 65 84 65 108" color={line} width={2.8} />
          {trait('wire') === 'yes' && <path d={`M28 74C28 102 65 84 65 108V${end}M102 74C102 102 65 84 65 108`} fill="none" stroke="#f4f4f2" strokeWidth="2.8" strokeDasharray="4 4" />}
          {box && <><Lit><rect x="45" y="96" width="40" height="24" rx="5" fill={RUBBER} stroke="#a3a7b1" strokeWidth="1" /></Lit><circle cx="78" cy="102" r="1.8" fill="#63c46b" /><Word x={62} y={109} w={20} fill="#f4f4f2" /></>}
          {plug ? <Plug x={65} y={end - 2} usbc={plug === 'usbc'} /> : <Unknown x={65} y={146} size={26} />}
        </>
      ) : <Wire d="M28 74C28 116 46 132 65 132S102 116 102 74" color={line} width={3.2} />}
      {!cable && <><Lit><g transform="translate(97 104) rotate(20)"><rect x="-4.6" y="-13" width="9.2" height="26" rx="4.6" fill={hex} {...rim(hex)} strokeWidth="1" /></g></Lit><g transform="translate(97 104) rotate(20)"><path d="M-1.8-8h3.6M0-9.8v3.6M-1.8 8h3.6" stroke={ink(hex)} strokeWidth="1.2" /><circle r="1.6" fill={ink(hex)} /></g></>}
      <Both>{() => <WiredBud trait={trait} hex={hex} />}</Both>
      {/* Der Pulsmesser sitzt innen am linken Ohrhörer neben dem Stöpsel */}
      {pulse === 'yes' && <><circle cx="45" cy="38" r="5" fill="#2c3b36" stroke="#9fe3b4" strokeWidth="1.4" /><circle cx="45" cy="38" r="1.8" fill="#57d37d" /></>}
      {!cable && <Plate kinds={trait('power') && PORTS[trait('power')!] ? [trait('power')!] : []} x={65} y={108} />}
      {!cable && plug === undefined && trait('power') === undefined && <Unknown x={65} y={112} size={26} />}
    </g>
  )
}

/* Reif um den Hals, von vorn oben */

function Neck({ trait, hex = '#ffffff' }: Props) {
  const buds = trait('buds')
  const d = 'M27 118C2 62 22 16 65 16S128 62 103 118'
  const wide = buds === 'no' ? 19 : 9.5
  return (
    <g>
      <path d={d} fill="none" {...rim(hex)} strokeWidth={wide + 2} strokeLinecap="round" />
      <path d={d} fill="none" stroke={hex} strokeWidth={wide} strokeLinecap="round" />
      <path d="M19 84C10 48 30 20 64 19" fill="none" stroke="#fff" strokeOpacity=".38" strokeWidth="2" strokeLinecap="round" />
      {buds === 'no' && <Both>{() => <g>{range(4).map((i) => <path key={i} d={`M${13 + i * 2.6} ${80 + i * 9}l14 -4`} stroke={ink(hex)} strokeOpacity=".55" strokeWidth="1.5" strokeDasharray="1.5 2" />)}</g>}</Both>}
      {buds === 'no' && range(3).map((i) => <circle key={i} cx={113 - i * 3.6} cy={92 + i * 9} r="2.8" fill={isDark(hex) ? '#6f737e' : '#f4f5f7'} stroke={ink(hex)} strokeWidth=".8" />)}
      {buds === 'yes' && (
        <Both>
          {() => (
            <g>
              <Wire d="M28 120C34 146 56 136 48 100" width={2} />
              <g transform="translate(28 58) scale(.62)"><Tip x={42} y={54} /><Lit><ellipse cx="30" cy="48" rx="15" ry="17" fill={hex} {...rim(hex)} strokeWidth="1.4" /></Lit><path d="M20 42q4-7 11-7" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.8" strokeLinecap="round" /></g>
            </g>
          )}
        </Both>
      )}
      {buds === undefined && <Unknown x={65} y={80} />}
      <Plate kinds={trait('power') && PORTS[trait('power')!] ? [trait('power')!] : []} x={65} y={42} />
    </g>
  )
}

/* Brille mit Lautsprechern in den Bügeln */

const LENSES: Record<string, string> = {
  square: 'M9 52q0-7 7-7h34q8 0 8 8l-3 20q-2 12-14 12H27q-12 0-14-10z',
  round: 'M34 45a20.5 20.5 0 1 1-.01 0z',
  sport: 'M5 54q2-9 12-9h36q7 0 9 6q-2 20-14 27q-10 4-24 1Q7 73 5 54z',
  cat: 'M4 44q9-2 18 2h28q9 1 8 10q-2 27-24 27Q13 83 10 62z',
}

function Glasses({ trait, hex = '#ffffff' }: Props) {
  const lens = trait('lens')
  const shiny = trait('gloss') === 'yes'
  const sport = lens === 'sport'
  const d = LENSES[lens ?? 'square']
  return (
    <g>
      {/* Die Bügel laufen nach hinten */}
      <Both>{() => <><path d="M8 52L2 26" fill="none" {...rim(hex)} strokeWidth="9.4" strokeLinecap="round" /><path d="M8 52L2 26" fill="none" stroke={hex} strokeWidth="7.4" strokeLinecap="round" /></>}</Both>
      <path d={sport ? 'M56 50q9-4 18 0' : 'M54 58q11-9 22 0'} fill="none" {...rim(hex)} strokeWidth="7" />
      <path d={sport ? 'M56 50q9-4 18 0' : 'M54 58q11-9 22 0'} fill="none" stroke={hex} strokeWidth="5" />
      <Both>
        {() => (
          <>
            <Lit><path d={d} fill={lens === 'sport' ? '#4f7fb0' : '#5d626e'} stroke={isDark(hex) ? '#9a9ea8' : '#000'} strokeWidth={sport ? 2 : 8} strokeLinejoin="round" /></Lit>
            <path d={sport ? 'M5 54q2-9 12-9h36q7 0 9 6' : d} fill="none" stroke={hex} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
            <path d="M22 62l12-11M24 70l18-17" stroke="#fff" strokeOpacity=".35" strokeWidth="2.4" strokeLinecap="round" />
          </>
        )}
      </Both>
      {shiny && <><Glint d={lens === 'cat' ? 'M10 45q8 0 14 3h20' : 'M14 45.5h34'} /><Glint d={lens === 'cat' ? 'M84 48h18' : 'M84 45.5h26'} /></>}
      {/* Der rechte Bügel von innen, mit Ladekontakten */}
      <path d="M12 112h92q14 0 15 14" fill="none" {...rim(hex)} strokeWidth="11" strokeLinecap="round" />
      <path d="M12 112h92q14 0 15 14" fill="none" stroke={hex} strokeWidth="9" strokeLinecap="round" />
      {range(7).map((i) => <circle key={i} cx={16 + i * 3.4} cy="112" r="1" fill={ink(hex)} fillOpacity=".8" />)}
      <Plate kinds={trait('power') && PORTS[trait('power')!] ? [trait('power')!] : []} x={70} y={112} />
      {lens === undefined && <Unknown x={65} y={76} size={26} />}
    </g>
  )
}

const TALL = '0 0 130 150'

/** `side="main"` zeigt das ganze Gerät, `side="detail"` beide Muscheln von außen oder das Case. */
export function BoseAudio({ trait, hex = '#ffffff', side = 'main' }: Props & { side?: 'main' | 'detail' }) {
  const kind = trait('kind')
  const p = { trait, hex }
  const inside = () => {
    if (kind === 'cord') return <Cord {...p} />
    if (kind === 'neck') return <Neck {...p} />
    if (kind === 'glasses') return <Glasses {...p} />
    if (kind === 'true') return side === 'main' ? <Buds {...p} /> : <Case {...p} />
    if (kind === undefined) return side === 'main' ? <><Headphones {...p} /><Unknown x={65} y={112} /></> : <Buds trait={one('hold', 'wing')} hex={hex} />
    return side === 'main' ? <Headphones {...p} /> : <Cups {...p} />
  }
  return <svg viewBox={TALL} aria-hidden="true">{inside()}</svg>
}

/** Ohrhörer am Kabel, Halsreif und Brillen zeigen alles in einem Bild. */
export const BoseAudioPair = (p: Props) => <><BoseAudio {...p} side="main" />{!['cord', 'neck', 'glasses'].includes(p.trait('kind') ?? '') && <BoseAudio {...p} side="detail" />}</>

/** Kleine Zeichnungen zu Antwortmöglichkeiten, falls es welche gibt. */
export function BoseAudioOptionArt({ question, value }: { question: string; value: string }) {
  const at = (rest: Record<string, string> = {}) => one(question, value, rest)
  const svg = (box: string, inside: ReactNode) => <svg viewBox={box} aria-hidden="true">{inside}</svg>
  const cup = (single: number, top = 22, hex = PLAIN) => svg(`${single ? 62 : 2} ${top} 66 90`, <Cups trait={at({ kind: 'over' })} hex={hex} single={single} />)
  const bud = (rest: Record<string, string> = {}) => svg('-2 0 78 78', <Bud trait={at({ kind: 'true', ...rest })} hex={PLAIN} />)
  const box = (rest: Record<string, string> = {}, view = '8 26 114 100') => svg(view, <Case trait={at(rest)} hex={PLAIN} />)
  const cord = (rest: Record<string, string> = {}, view = '0 10 130 140') => svg(view, <Cord trait={at(rest)} hex={PLAIN} />)
  const shell = (inside: ReactNode) => svg('0 0 104 46', <><Lit><rect x="3" y="4" width="98" height="38" rx="19" fill={PLAIN} {...LINE} /></Lit>{inside}</>)
  switch (question) {
    case 'kind':
      if (value === 'over' || value === 'on') return svg('2 6 126 126', <Headphones trait={at()} hex={PLAIN} />)
      if (value === 'true') return svg('0 26 130 84', <Buds trait={at({ hold: 'wing' })} hex={PLAIN} />)
      if (value === 'cord') return cord({ plug: 'round', hold: 'wing' }, '0 10 130 138')
      if (value === 'neck') return svg('0 4 130 144', <Neck trait={at({ buds: 'yes' })} hex={PLAIN} />)
      return svg('-4 14 138 82', <Glasses trait={at({ lens: 'square' })} hex="#3a3c42" />)
    case 'power':
      if (value === 'none') return shell(<path d="M42 13l20 20M62 13l-20 20" stroke="#6b6e78" strokeWidth="4" strokeLinecap="round" />)
      if (value === 'cells') return shell(<Cell x={20} y={15} w={60} h={17} />)
      if (value === 'pack') return shell(<Pack x={31} y={9} w={42} h={28} />)
      return shell(<Port kind={value} x={52} y={23} scale={2.2} />)
    case 'jack':
      return svg('0 0 76 92', (
        <>
          {value === 'fixed' && <Wire d="M38 72v8q0 8 14 8h20" width={4.6} />}
          <ellipse cx="38" cy="43" rx="32" ry="38" fill={RUBBER} {...rim(RUBBER)} strokeWidth="1" />
          <Lit><ellipse cx="38" cy="41" rx="29" ry="35" fill={PLAIN} {...LINE} /></Lit>
          <Word x={38} y={34} w={28} fill="#2a2b2f" />
          {value === 'yes' && <Port kind="jack" x={38} y={58} scale={1.7} />}
          {value === 'fixed' && <rect x="33" y="64" width="10" height="13" rx="3" fill={RUBBER} stroke="#a3a7b1" />}
        </>
      ))
    case 'controls':
      return cup(1, value === 'module' ? 32 : 22)
    case 'leftkey':
      return cup(0)
    case 'yoke':
      return svg('2 14 66 62', <Cups trait={at({ kind: 'over' })} hex="#55585f" single={0} />)
    case 'logo':
      return cup(0, 22, '#3a3b40')
    case 'holes':
      return cup(0)
    case 'box':
      return svg('0 0 130 96', (
        <>
          <Wire d={value === 'yes' ? 'M8 20C30 20 28 48 46 48M92 48C112 48 104 78 124 78' : 'M8 20C42 20 30 50 64 50S92 78 124 78'} width={4.4} />
          {value === 'yes' && <><Lit><rect x="38" y="30" width="58" height="36" rx="7" fill={PLAIN} {...LINE} /></Lit><circle cx="86" cy="38" r="2.6" fill="#3fa95a" /><Word x={64} y={50} w={28} fill="#2a2b2f" /></>}
        </>
      ))
    case 'fold':
      if (value === 'no') return svg('2 6 126 126', <Headphones trait={one('kind', 'over')} hex={PLAIN} />)
      if (value === 'flat')
        // Die Muscheln liegen flach in einer Ebene mit dem Bügel
        return svg('0 0 130 130', (
          <>
            <path d="M32 62C26 2 104 2 98 62" fill="none" {...rim(PLAIN)} strokeWidth="12" /><path d="M32 62C26 2 104 2 98 62" fill="none" stroke={PLAIN} strokeWidth="10" />
            <Both>{() => <><ellipse cx="33" cy="90" rx="28" ry="36" fill={RUBBER} {...rim(RUBBER)} /><Lit><ellipse cx="33" cy="89" rx="25" ry="33" fill={PLAIN} {...LINE} /></Lit><Word x={33} y={90} w={26} fill="#2a2b2f" /></>}</Both>
          </>
        ))
      return svg('0 0 130 118', (
        <>
          <path d="M20 66C14 4 116 4 110 66" fill="none" {...rim(PLAIN)} strokeWidth="12" /><path d="M20 66C14 4 116 4 110 66" fill="none" stroke={PLAIN} strokeWidth="10" />
          <Both>{(side) => <g transform={`translate(0 ${side ? 6 : 0})`}><circle cx="22" cy="68" r="6" fill="#9da1aa" stroke="#000" strokeOpacity=".4" /><g transform="rotate(-62 48 66)"><ellipse cx="48" cy="72" rx="21" ry="29" fill={RUBBER} {...rim(RUBBER)} /><Lit><ellipse cx="48" cy="70" rx="18" ry="26" fill={PLAIN} {...LINE} /></Lit></g></g>}</Both>
          <path d="M14 92q-4 14 12 18M26 110l-7 2M26 110l-3-6.5" fill="none" stroke={MARK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ))
    case 'hold':
      return bud(value === 'band' ? { case: 'tall' } : {})
    case 'finish':
      return svg('8 8 62 70', <Bud trait={at({ hold: 'band', case: 'tall' })} hex="#7f8694" />)
    case 'case':
      return box({}, '8 22 114 96')
    case 'opener':
      return box({ case: 'wide' }, '8 34 114 72')
    case 'qi':
      return box({ case: 'wide' }, '8 34 114 84')
    case 'lid':
      return box({ case: 'wide' }, '8 34 114 72')
    case 'stand':
      return svg('0 0 130 84', (
        <>
          <ellipse cx="65" cy="74" rx="50" ry="4" fill="#000" fillOpacity=".2" />
          <g transform={value === 'yes' ? undefined : 'translate(0 30) scale(1 .6)'}>
            <Lit><rect x="18" y={value === 'yes' ? 14 : 18} width="94" height={value === 'yes' ? 60 : 56} rx="24" fill={PLAIN} {...LINE} /></Lit>
            <path d={value === 'yes' ? 'M19 38h92' : 'M22 62q43 10 86 0'} fill="none" stroke="#000" strokeOpacity=".5" strokeWidth="1.8" />
            <Word x={65} y={value === 'yes' ? 56 : 40} w={28} fill="#2a2b2f" />
          </g>
        </>
      ))
    case 'plug':
      return cord({ hold: 'wing' })
    case 'wire':
      return svg('0 0 130 50', (
        <>
          <Wire d="M6 34C36 4 60 50 90 24S120 20 126 14" width={11} color={value === 'yes' ? '#26272b' : '#4c5058'} />
          {value === 'yes' && <path d="M6 34C36 4 60 50 90 24S120 20 126 14" fill="none" stroke="#f4f4f2" strokeWidth="11" strokeDasharray="9 9" />}
        </>
      ))
    case 'press':
      return svg('0 0 100 84', (
        <>
          {value === 'yes' && <Lit round><rect x="30" y={18} width="36" height="14" rx="5" fill="#f4f5f7" stroke="#000" strokeOpacity=".6" /></Lit>}
          <Lit><rect x="14" y="26" width="68" height="50" rx="24" fill={PLAIN} {...LINE} /></Lit>
          <Word x={48} y={54} w={32} fill="#2a2b2f" />
          {value === 'yes'
            ? <path d="M48 2v10M43.5 8l4.5 5l4.5 -5" fill="none" stroke={MARK} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            : <g fill="none" stroke="#7f95c9" strokeWidth="2.4"><circle cx="48" cy="53" r="21" strokeDasharray="5 4" /><circle cx="48" cy="53" r="28" strokeOpacity=".6" strokeDasharray="5 4" /></g>}
        </>
      ))
    case 'pulse':
      return svg('0 8 76 70', <><WiredBud trait={one('hold', 'wing')} hex={PLAIN} />{value === 'yes' && <><circle cx="45" cy="38" r="6" fill="#2c3b36" stroke="#9fe3b4" strokeWidth="1.6" /><circle cx="45" cy="38" r="2.2" fill="#57d37d" /></>}</>)
    case 'buds':
      return svg('0 4 130 144', <Neck trait={at()} hex={PLAIN} />)
    case 'lens':
      return svg('-4 14 138 82', <Glasses trait={at()} hex="#3a3c42" />)
    case 'gloss':
      return svg('-4 30 70 62', <Glasses trait={at({ lens: 'square' })} hex="#3a3c42" />)
    default:
      return null
  }
}
