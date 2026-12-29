import type { ReactNode } from 'react'
import { Lit } from './kit'

type Trait = (id: string) => string | undefined
type Props = { trait: Trait; hex?: string }

const LINE = { stroke: '#000', strokeOpacity: 0.32, strokeWidth: 1.3 }
const PLAIN = '#d5dae3'
const DARK = '#17181b'
const RUBBER = '#2b2c31'
const MARK = '#e0342f'
const METAL = '#b9bdc5'
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const one = (question: string, value: string, rest: Record<string, string> = {}): Trait => (id) => (id === question ? value : rest[id])
const isDark = (hex: string) => [1, 3, 5].reduce((sum, i, k) => sum + parseInt(hex.slice(i, i + 2), 16) * [0.3, 0.59, 0.11][k], 0) < 128
/** Umriss, der auch dunkle Teile vor dunklem Hintergrund zeigt */
const rim = (hex: string) => (isDark(hex) ? { stroke: '#8b8e96', strokeOpacity: 0.85 } : { stroke: '#000', strokeOpacity: 0.4 })
const ink = (hex: string) => (isDark(hex) ? '#f4f4f2' : '#2a2b2f')
const Unknown = ({ x, y, size = 34 }: { x: number; y: number; size?: number }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight="600" fill="#fff" stroke="#0c0c0e" strokeOpacity=".7" strokeWidth={size / 9} paintOrder="stroke">?</text>
)

/** Platzhalter für das Zeichen auf Muscheln und Ohrhörern: Ring mit Punkt, bewusst kein Logo */
const Badge = ({ x, y, r, hex, raised = false }: { x: number; y: number; r: number; hex: string; raised?: boolean }) => (
  <g>
    {raised && <><circle cx={x + r * 0.06} cy={y + r * 0.12} r={r * 1.5} fill="#000" fillOpacity=".4" /><Lit><circle cx={x} cy={y} r={r * 1.45} fill={hex} stroke="#000" strokeOpacity=".5" strokeWidth={r * 0.1} /></Lit></>}
    <circle cx={x} cy={y} r={r} fill="none" stroke={ink(hex)} strokeOpacity=".9" strokeWidth={r * 0.26} />
    <circle cx={x} cy={y} r={r * 0.34} fill={ink(hex)} fillOpacity=".9" />
  </g>
)

/** Kabel stehen frei vor dem Hintergrund, deshalb mit hellem Rand: sichtbar auf Hell und Dunkel */
const Wire = ({ d, width = 2.6, color = RUBBER }: { d: string; width?: number; color?: string }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={isDark(color) ? '#a3a7b1' : '#4a4d55'} strokeWidth={width + 1.8} />
    <path d={d} stroke={color} strokeWidth={width} />
  </g>
)

/** Buchsen, von vorn gesehen, um den Nullpunkt */
const PORTS: Record<string, () => ReactNode> = {
  usbc: () => <><rect x="-8" y="-3.4" width="16" height="6.8" rx="3.4" fill={DARK} stroke="#8b8e96" strokeWidth="1" /><path d="M-4.4 0h8.8" stroke="#8a8e98" strokeWidth="1.5" /></>,
  micro: () => <><path d="M-7-3.6h14v3.6l-2.6 3.4h-8.8L-7 0z" fill={DARK} stroke="#8b8e96" strokeWidth="1" strokeLinejoin="round" /><path d="M-3.6-.9h7.2" stroke="#8a8e98" strokeWidth="1.3" /></>,
  lightning: () => <><rect x="-5.8" y="-2.5" width="11.6" height="5" rx="2.5" fill={DARK} stroke="#8b8e96" strokeWidth="1" />{range(4).map((i) => <rect key={i} x={-3.7 + i * 2.1} y="-.7" width="1" height="1.5" fill="#d9b76a" />)}</>,
  jack: () => <><circle r="5" fill="#d5d7dc" stroke="#000" strokeOpacity=".5" strokeWidth=".8" /><circle r="2.9" fill={DARK} /></>,
  usb: () => <><rect x="-8" y="-4" width="16" height="8" rx="1" fill={DARK} stroke="#8b8e96" strokeWidth=".8" /><rect x="-6" y="-2.6" width="12" height="2.6" fill="#8a8e98" /></>,
}
const Port = ({ kind, x, y, scale = 1 }: { kind: string; x: number; y: number; scale?: number }) => (PORTS[kind] ? <g transform={`translate(${x} ${y}) scale(${scale})`}>{PORTS[kind]()}</g> : null)

/** Eine Batterie, liegend */
const Cell = ({ x, y, w = 26, h = 9 }: { x: number; y: number; w?: number; h?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={w - 0.5} y={h * 0.3} width="2.6" height={h * 0.4} fill="#c9cdd5" stroke="#000" strokeOpacity=".4" strokeWidth=".6" />
    <rect width={w} height={h} rx="1.6" fill="#3a3d44" stroke="#c9cdd5" strokeWidth=".7" />
    <rect x={w * 0.68} width={w * 0.32} height={h} rx="1.2" fill="#d9a441" />
    <path d={`M2 ${h * 0.24}h${w - 5}`} stroke="#fff" strokeOpacity=".5" strokeWidth="1" />
  </g>
)

/* Kopfhörer mit Bügel, von vorn */

const BAND = 'M22 84C14 -6 116 -6 108 84'
/** Der Bügel läuft ohne Absatz in die Muscheln */
function Headphones({ trait, hex = '#ffffff' }: Props) {
  const small = trait('kind') === 'on'
  const knit = trait('knit') === 'yes'
  const metal = trait('metal') === 'yes'
  const [cy, rx, ry, thick] = small ? [105, 14, 19, 8.5] : [101, 18.5, 28, 11]
  const jack = trait('jack')
  const pad = knit ? hex : RUBBER
  return (
    <g>
      {jack === 'fixed' && <Wire d={`M27 ${cy + ry - 2}c0 14 8 14 14 8s18 -2 22 12`} />}
      <path d={BAND} fill="none" {...rim(hex)} strokeWidth={thick + 2} />
      <path d={BAND} fill="none" stroke={hex} strokeWidth={thick} />
      <path d="M24 60C27 7 103 7 106 60" fill="none" stroke={knit ? hex : '#26272b'} strokeWidth={thick * 0.5} transform="translate(0 7)" />
      <path d="M24 60C27 7 103 7 106 60" fill="none" stroke="#000" strokeOpacity=".22" strokeWidth={thick * 0.5} transform="translate(0 7)" />
      <path d="M21 52C28 4 102 4 109 52" fill="none" stroke="#fff" strokeOpacity={metal ? 0.75 : 0.42} strokeWidth={metal ? 2.6 : 1.8} strokeLinecap="round" />
      {range(2).map((side) => (
        <g key={side} transform={side ? 'translate(130 0) scale(-1 1)' : undefined}>
          <ellipse cx="40" cy={cy} rx={rx - 4} ry={ry - 1} fill={pad} {...rim(pad)} strokeWidth="1" />
          <ellipse cx="40" cy={cy} rx={rx - 4} ry={ry - 1} fill="url(#k-round)" />
          {knit && range(9).map((i) => { const y = -ry * 0.8 + i * ry * 0.2; return <path key={i} d={`M42 ${cy + y}h${(rx - 5) * Math.sqrt(1 - (y / ry) ** 2)}`} stroke={ink(hex)} strokeOpacity=".45" strokeWidth="1.4" strokeDasharray="1.4 1.7" strokeDashoffset={i % 2 ? 1.5 : 0} /> })}
          <Lit><path d={`M17 58h12l5 ${cy - ry * 0.7 - 58}h-20z`} fill={metal ? METAL : hex} {...LINE} /></Lit>
          <path d="M17 62h12" stroke="#000" strokeOpacity=".35" />
          {trait('screws') === 'yes' && range(2).map((i) => <g key={i}><circle cx="23" cy={67 + i * 8} r="2" fill="#c9cdd5" stroke="#000" strokeOpacity=".6" strokeWidth=".6" /><path d={`M21.8 ${67 + i * 8}h2.4`} stroke="#000" strokeWidth=".7" /></g>)}
          <ellipse cx="28.5" cy={cy} rx={rx - 1} ry={ry} fill="#000" fillOpacity=".3" />
          <Lit><ellipse cx="26" cy={cy} rx={rx - 2} ry={ry} fill={hex} {...rim(hex)} strokeWidth="1" /></Lit>
          <ellipse cx="24.5" cy={cy} rx={(rx - 2) * 0.7} ry={ry * 0.74} fill="url(#k-gloss)" fillOpacity=".5" stroke="#000" strokeOpacity=".16" />
          <g transform={`translate(24.5 ${cy}) scale(.72 1)`}><Badge x={0} y={0} r={small ? 6 : 7.6} hex={hex} raised={trait('bkey') === 'yes'} /></g>
          {(jack === 'two' || (jack === 'yes' && !side)) && <g transform={`translate(27 ${cy + ry - 1}) scale(.7 .6)`}>{PORTS.jack()}</g>}
        </g>
      ))}
    </g>
  )
}

/* Eine Muschel von außen, mit Aufdruck und Anschlüssen */

const WORDS: Record<string, string> = { studio3: 'studio³', wireless: 'wireless', hd: 'solo HD', solo: 'solo', mixr: 'mixr', beats: 'beats' }

function Cup({ trait, hex = '#ffffff' }: Props) {
  const small = trait('kind') === 'on'
  const [rx, ry, cy] = small ? [37, 41, 86] : [43, 50, 84]
  const metal = trait('metal') === 'yes'
  const word = trait('word')
  const knit = trait('knit') === 'yes'
  const port = trait('port')
  const jack = trait('jack')
  const arm = metal ? METAL : hex
  const foot = cy + ry
  const lights = trait('dots') === 'yes'
  // Unten am Rand, als Lupe vergrößert
  const holes = [port && PORTS[port] ? port : undefined, jack === 'yes' || jack === 'two' ? 'jack' : undefined].filter((p): p is string => !!p)
  return (
    <g>
      {jack === 'fixed' && <Wire d={`M65 ${foot - 4}v10c0 8 14 2 14 10`} width={3.4} />}
      <Lit round><path d={`M50 0h30l6 ${cy - ry + 16}H44z`} fill={arm} {...LINE} /></Lit>
      {word === 'inside' ? (
        <><rect x="50" y="3" width="30" height="16" rx="3" fill="#33353a" stroke="#fff" strokeOpacity=".3" strokeWidth=".7" /><text x="65" y="9.8" textAnchor="middle" fontSize="5.4" fontWeight="600" fill="#f4f4f2">Beats</text><text x="65" y="16" textAnchor="middle" fontSize="4.8" fontWeight="600" fill="#f4f4f2">{small ? 'Solo 4' : 'Studio Pro'}</text></>
      ) : word && <text x="65" y={cy - ry - 7 < 18 ? 20 : cy - ry - 7} textAnchor="middle" fontSize="8.4" fontWeight="600" fill={ink(arm)}>{WORDS[word]}</text>}
      {trait('screws') === 'yes' && range(2).map((i) => <g key={i}><circle cx={55 + i * 20} cy="7" r="2.8" fill="#c9cdd5" stroke="#000" strokeOpacity=".6" strokeWidth=".7" /><path d={`M${53.4 + i * 20} 7h3.2`} stroke="#000" strokeWidth=".9" /></g>)}
      <ellipse cx="65" cy={cy + 1.6} rx={rx + 4} ry={ry + 3} fill={knit ? hex : RUBBER} {...rim(knit ? hex : RUBBER)} strokeWidth="1" />
      {knit && <ellipse cx="65" cy={cy + 1.6} rx={rx + 2} ry={ry + 1.4} fill="none" stroke={ink(hex)} strokeOpacity=".5" strokeWidth="3" strokeDasharray="1.4 1.7" />}
      <Lit><ellipse cx="65" cy={cy} rx={rx} ry={ry} fill={hex} {...LINE} /></Lit>
      <ellipse cx="65" cy={cy - 2} rx={rx - 6} ry={ry - 8} fill="url(#k-gloss)" fillOpacity=".4" stroke="#000" strokeOpacity=".14" />
      <Badge x={65} y={cy - 4} r={small ? 11 : 13} hex={hex} raised={trait('bkey') === 'yes'} />
      {trait('bkey') === 'yes' && <path d={`M62 ${cy - 28}h6m-3-3v6M62 ${cy + 21}h6`} stroke={ink(hex)} strokeOpacity=".7" strokeWidth="1.4" strokeLinecap="round" />}
      {port === 'cells' && <><Cell x={41} y={foot - 21} w={22} /><Cell x={67} y={foot - 21} w={22} /></>}
      {lights && range(5).map((i) => <circle key={i} cx={53 + i * 6} cy={cy + ry - 13 + (2 - Math.abs(i - 2)) * 0.9} r="1.7" fill="#fff" stroke="#000" strokeOpacity=".7" strokeWidth=".8" />)}
      {holes.length > 0 && <Lit><rect x={65 - holes.length * 12} y={foot - 5} width={holes.length * 24} height="16" rx="8" fill="#a9adb6" {...LINE} /></Lit>}
      {holes.map((p, i) => <Port key={p} kind={p} x={65 + (i - (holes.length - 1) / 2) * 22} y={foot + 3} />)}
    </g>
  )
}

/* Ohrhörer. Gezeichnet wird der linke, der rechte ist gespiegelt. */

/** Stöpsel aus Silikon */
const Tip = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y}) rotate(28)`}>
    <Lit><rect x="-9" y="-6" width="13" height="12" rx="2" fill="#7e828b" {...LINE} /></Lit>
    <Lit><path d="M-1-10q12-1 13.5 10q-1.5 11-13.5 10q-3-10 0-20z" fill="#5a5d65" {...LINE} /></Lit>
    <ellipse cx="10.5" cy="0" rx="1.9" ry="4" fill={DARK} />
  </g>
)

function Bud({ trait, hex = '#ffffff' }: Props) {
  const hold = trait('hold')
  const button = trait('button')
  const wired = trait('kind') === 'cord'
  if (hold === 'hook')
    return (
      <g>
        <path d="M22 60C0 44 6 4 34 6c13 1 18 9 17 20" fill="none" {...rim(hex)} strokeWidth="8.2" strokeLinecap="round" />
        <path d="M22 60C0 44 6 4 34 6c13 1 18 9 17 20" fill="none" stroke={hex} strokeWidth="6.4" strokeLinecap="round" />
        <path d="M11 34C10 19 20 8 34 8" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="1.6" strokeLinecap="round" />
        <Tip x={56} y={64} />
        <Lit><rect x="14" y="36" width="42" height="34" rx="15" fill={hex} {...LINE} /></Lit>
        <path d="M21 45q5-5 14-5" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.8" strokeLinecap="round" />
        <Badge x={34} y={53} r={6.6} hex={hex} raised={button === 'on'} />
      </g>
    )
  return (
    <g>
      {hold === 'wing' && <><path d="M18 44C6 18 32 4 48 20c-8-2-14 2-15 12z" fill={isDark(hex) ? '#6d7078' : hex} {...LINE} /><path d="M20 34C18 20 30 13 40 17" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.6" strokeLinecap="round" /></>}
      {button === 'above' && <Lit><rect x="21" y="24" width="24" height="10" rx="5" fill={hex} stroke="#000" strokeOpacity=".5" /></Lit>}
      <Tip x={wired ? 47 : 52} y={wired ? 56 : 61} />
      {wired ? (
        <><Lit round><rect x="26" y="48" width="9" height="26" rx="4" fill={hex} {...LINE} /></Lit><Lit><circle cx="32" cy="46" r="17" fill={hex} {...LINE} /></Lit><Badge x={31} y={46} r={7.4} hex={hex} /></>
      ) : (
        <>
          <Lit><path d="M34 28c17 0 25 8 24 20c-1 13-10 21-25 21s-23-8-23-20s9-21 24-21z" fill={hex} {...LINE} /></Lit>
          <path d="M17 42q4-9 15-10" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.8" strokeLinecap="round" />
          <Badge x={32} y={50} r={7} hex={hex} raised={button === 'on'} />
          {button === 'above' && <path d="M27 28h12" stroke={ink(hex)} strokeOpacity=".7" strokeWidth="1.5" strokeLinecap="round" />}
        </>
      )}
    </g>
  )
}

/** Stecker am Ende des Kabels, Spitze nach unten */
const Plug = ({ x, y, flat }: { x: number; y: number; flat: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    {flat
      ? <><rect x="-3.4" y="13" width="6.8" height="9" rx="1.6" fill="#d5d7dc" {...LINE} />{range(3).map((i) => <rect key={i} x={-2.3 + i * 1.8} y="17" width="1" height="3" fill="#b88f3c" />)}<Lit round><rect x="-6" width="12" height="14" rx="2.4" fill="#f1f1ef" {...LINE} /></Lit></>
      : <><path d="M-2.2 13v9.5l2.2 2.5 2.2-2.5V13z" fill="#e0c27a" {...LINE} /><path d="M-2.2 16.5h4.4M-2.2 19.5h4.4" stroke="#17181b" strokeWidth=".9" /><Lit round><rect x="-4.4" width="8.8" height="14" rx="2" fill={RUBBER} stroke="#a3a7b1" strokeWidth=".8" /></Lit></>}
  </g>
)

function Cord({ trait, hex = '#ffffff' }: Props) {
  const plug = trait('plug')
  // Ohne Ladebuchse hat das Kabel sicher einen Stecker, nur welchen, ist dann noch offen
  const cable = plug === 'round' || plug === 'flat' || (plug === undefined && trait('port') === 'none')
  const blocks = trait('blocks') === 'yes'
  const near = trait('magnet') === 'yes' && !blocks
  const hook = trait('hold') === 'hook'
  // Der erste Tour ist der einzige mit Stecker, der meist keine Tasten hat. Sein Kabel ist rot.
  const line = cable && trait('magnet') === 'no' && trait('keys') === 'no' ? '#c4232f' : isDark(hex) ? '#26272b' : hex
  // Hier verlässt das Kabel den linken Ohrhörer
  const [x, y] = hook ? [26, 72] : [31, 76]
  return (
    <g>
      {cable ? (
        <>
          <Wire d={`M${x} ${y}C${x} 104 65 88 65 112V122`} color={line} width={3} />
          <Wire d={`M${130 - x} ${y}C${130 - x} 104 65 88 65 112`} color={line} width={3} />
          {plug ? <Plug x={65} y={122} flat={plug === 'flat'} /> : <Unknown x={65} y={146} size={26} />}
        </>
      ) : (
        <Wire d={blocks ? `M${x} ${y}C4 96 0 146 65 146S126 96 ${130 - x} ${y}` : `M${x} ${y}C${x} 108 40 128 65 128S${130 - x} 108 ${130 - x} ${y}`} color={line} width={3.4} />
      )}
      {trait('keys') === 'yes' && !blocks && <g transform={cable ? 'translate(45 99) rotate(-58)' : 'translate(33 108) rotate(-32)'}><Lit><rect x="-4" y="-11" width="8" height="22" rx="4" fill={hex} stroke="#000" strokeOpacity=".55" /></Lit><path d="M-1.5-6h3M0-7.5v3M-1.5 6h3" stroke={ink(hex)} strokeWidth="1.1" /><circle r="1.5" fill={ink(hex)} /></g>}
      {blocks && range(2).map((side) => (
        <g key={side} transform={side ? 'translate(130 0) scale(-1 1)' : undefined}>
          <g transform="translate(15 116) rotate(-22)"><Lit round><rect x="-5.5" y="-19" width="11" height="38" rx="5.5" fill={hex} {...LINE} /></Lit>{!side && <path d="M-1.8-9h3.6M0-10.8v3.6M-1.8 4h3.6" stroke={ink(hex)} strokeWidth="1.2" />}</g>
        </g>
      ))}
      {!cable && PORTS[trait('port') ?? ''] && <g transform="translate(65 112)"><Lit><rect x="-15" y="-9" width="30" height="18" rx="9" fill="#a9adb6" {...LINE} /></Lit><Port kind={trait('port')!} x={0} y={0} /></g>}
      <g transform={near ? 'translate(4 0)' : undefined}><Bud trait={(id) => (id === 'kind' ? 'cord' : trait(id))} hex={hex} /></g>
      <g transform={`translate(${near ? 126 : 130} 0) scale(-1 1)`}><Bud trait={(id) => (id === 'kind' ? 'cord' : trait(id))} hex={hex} /></g>
      {!cable && plug === undefined && trait('port') === undefined && <Unknown x={65} y={112} size={26} />}
    </g>
  )
}

const Buds = (p: Props) => (
  <g transform="translate(0 30)">
    <Bud {...p} />
    <g transform="translate(130 0) scale(-1 1)"><Bud {...p} /></g>
  </g>
)

/* Ladecase von vorn: Breite, Höhe und Rundung */

const CASES: Record<string, [w: number, h: number, r: number]> = { s: [70, 36, 17], m: [94, 56, 26], l: [118, 82, 30] }

function Case({ trait, hex = '#ffffff' }: Props) {
  const size = trait('casesize')
  const [w, h, r] = CASES[size ?? 'm']
  const port = trait('port')
  const [x, y] = [65 - w / 2, 76 - h / 2]
  // Beim ersten Powerbeats Pro ist das Case immer schwarz.
  const color = size === 'l' && port === 'lightning' ? '#1f2023' : hex
  const seam = y + h * 0.42
  return (
    <g>
      <ellipse cx="65" cy={y + h + 1} rx={w * 0.4} ry="3" fill="#000" fillOpacity=".18" />
      <Lit><rect x={x} y={y} width={w} height={h} rx={r} fill={color} stroke={isDark(color) ? '#8b8e96' : '#000'} strokeOpacity={isDark(color) ? 0.7 : 0.32} strokeWidth="1.3" /></Lit>
      <path d={`M${x + 1} ${seam}h${w - 2}`} stroke="#000" strokeOpacity=".5" strokeWidth="1.6" />
      <path d={`M${x + 2} ${seam + 1.5}h${w - 4}`} stroke="#fff" strokeOpacity=".35" />
      <path d={`M${x + r * 0.6} ${y + h * 0.17}q${r * 0.3}-${h * 0.09} ${r * 0.8}-${h * 0.09}h${w * 0.2}`} fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" />
      <Badge x={65} y={seam + (y + h - seam) * 0.5} r={size === 's' ? 4.6 : 7} hex={color} />
      {port && PORTS[port] && <><Lit><rect x="50" y={y + h + 7} width="30" height="17" rx="8.5" fill="#a9adb6" {...LINE} /></Lit><Port kind={port} x={65} y={y + h + 15.5} /></>}
      {size === undefined && port === undefined && <Unknown x={65} y={y + 22} size={20} />}
    </g>
  )
}

/* Lautsprecher */

const Floor = ({ y, rx }: { y: number; rx: number }) => <><ellipse cx="100" cy={y} rx={rx} ry="5" fill="#000" fillOpacity=".1" /><ellipse cx="100" cy={y} rx={rx * 0.86} ry="3.2" fill="#000" fillOpacity=".16" /></>

/** Lochgitter in einem Rechteck, die Reihen sind versetzt */
const Grille = ({ x, y, w, h, color, step = 5 }: { x: number; y: number; w: number; h: number; color: string; step?: number }) => (
  <>{range(Math.floor(h / step) + 1).map((i) => <path key={i} d={`M${x + (i % 2 ? step / 2 : 0)} ${y + i * step}h${w - step / 2}`} stroke={color} strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" strokeDasharray={`0 ${step}`} />)}</>
)

function Pill({ trait, hex = '#ffffff' }: Props) {
  const form = trait('form')
  const big = form === 'handle'
  const top = trait('top')
  const strap = trait('strap') === 'yes'
  const [w, h] = big ? [172, 74] : [156, 54]
  const [x, y] = [100 - w / 2, 126 - h]
  const r = h / 2
  const mid = y + r
  const port = trait('port')
  const slide = trait('slide')
  const holes = [port && PORTS[port] ? port : undefined, slide === 'yes' ? 'usb' : undefined].filter((p): p is string => !!p)
  const text = ink(hex)
  return (
    <g>
      <Floor y={127} rx={w * 0.46} />
      {/* Der Griff ist ein Ausschnitt oben in der Hülle */}
      {big && <><path d={`M44 ${y + 20}C50 ${y - 26} 150 ${y - 26} 156 ${y + 20}`} fill="none" {...rim(hex)} strokeWidth="14.6" /><path d={`M44 ${y + 20}C50 ${y - 26} 150 ${y - 26} 156 ${y + 20}`} fill="none" stroke={hex} strokeWidth="12.6" /><path d={`M50 ${y}C62 ${y - 20} 138 ${y - 20} 150 ${y}`} fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="2" strokeLinecap="round" /></>}
      {strap && <Wire d={`M${x + w - 8} ${mid - 6}c20 -26 34 0 22 20c-6 12 -16 16 -20 10`} width={3.6} color={isDark(hex) ? RUBBER : hex} />}
      <Lit><rect x={x} y={y} width={w} height={h} rx={r} fill={hex} {...LINE} /></Lit>
      {strap ? (
        // 2024: vorne halb Gitter, halb Kunststoff
        <><path d={`M${x + 8} ${mid + 5}V${mid}a${r - 8} ${r - 8} 0 0 1 ${r - 8} ${8 - r}h${w - 2 * r}a${r - 8} ${r - 8} 0 0 1 ${r - 8} ${r - 8}v5z`} fill="#000" fillOpacity=".3" /><Grille x={x + 20} y={y + 14} w={w - 38} h={14} color={text} /><Badge x={100} y={mid + 14} r={5.6} hex={hex} /></>
      ) : (
        <>
          <Grille x={x + r * 0.62} y={y + 11} w={w - r * 1.24} h={h - 20} color={text} />
          {top === 'yes'
            ? <><rect x="86" y={y + 0.7} width="28" height={h - 1.4} fill={hex} stroke="#000" strokeOpacity=".3" /><Badge x={100} y={mid} r={8} hex={hex} /></>
            : <><rect x="88" y={y - 1} width="24" height={h + 2} rx="3" fill={hex} stroke="#000" strokeOpacity=".4" /><rect x="88" y={y - 1} width="24" height={h + 2} rx="3" fill="url(#k-gloss)" /><Badge x={100} y={mid} r={6.8} hex={hex} raised={form !== undefined} /></>}
        </>
      )}
      <path d={`M${x + r * 0.6} ${y + 6}h${w * 0.24}`} stroke="#fff" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" />
      {top === 'yes' && range(strap ? 4 : 3).map((i) => <Lit key={i}><rect x={100 - (strap ? 40 : 30) + i * 21} y={y - 4} width="16" height="6" rx="3" fill={hex} stroke="#000" strokeOpacity=".55" /></Lit>)}
      {form === undefined && <Unknown x={100} y={mid - 34} size={30} />}
      {holes.length > 0 && <Lit><rect x={100 - holes.length * 12} y="134" width={holes.length * 24} height="18" rx="7" fill="#a9adb6" {...LINE} /></Lit>}
      {holes.map((p, i) => <Port key={p} kind={p} x={100 + (i - (holes.length - 1) / 2) * 22} y={143} />)}
    </g>
  )
}

function Box({ trait, hex = '#ffffff' }: Props) {
  const grips = trait('form') === 'grips'
  const [x, w, y, h] = grips ? [28, 144, 44, 82] : [12, 176, 58, 68]
  const text = ink(hex)
  return (
    <g>
      <Floor y={127} rx={w * 0.5} />
      {!grips && <><Lit><rect x="86" y="16" width="28" height="46" rx="5" fill="#d5d7dc" {...LINE} /></Lit><rect x="90" y="21" width="20" height="15" rx="1.5" fill="#1a2036" /><circle cx="100" cy="47" r="7" fill="#aeb2bb" stroke="#000" strokeOpacity=".25" /><rect x="80" y="56" width="40" height="7" rx="3" fill={RUBBER} stroke="#8b8e96" strokeWidth=".8" /></>}
      {grips && range(2).map((side) => (
        <g key={side} transform={side ? 'translate(200 0) scale(-1 1)' : undefined} fill="none">
          <path d={`M36 ${y + 8}C6 ${y + 4} 6 ${y + h - 4} 36 ${y + h - 8}`} stroke={isDark(hex) ? '#8b8e96' : '#000'} strokeOpacity={isDark(hex) ? 0.9 : 0.4} strokeWidth="13" />
          <path d={`M36 ${y + 8}C6 ${y + 4} 6 ${y + h - 4} 36 ${y + h - 8}`} stroke={hex} strokeWidth="10.6" />
        </g>
      ))}
      <Lit><rect x={x} y={y} width={w} height={h} rx={grips ? 16 : 20} fill={hex} {...LINE} /></Lit>
      <Grille x={x + 12} y={y + 12} w={w - 22} h={h - 24} color={text} step={6} />
      {[x + w * 0.24, x + w * 0.76].map((cx) => <g key={cx}><circle cx={cx} cy={y + h / 2} r={h * 0.31} fill="#26272b" stroke="#8b8e96" strokeWidth="1.4" /><circle cx={cx} cy={y + h / 2} r={h * 0.21} fill="#4a4d55" /><circle cx={cx} cy={y + h / 2} r={h * 0.21} fill="url(#k-ring)" fillOpacity=".5" /><circle cx={cx} cy={y + h / 2} r={h * 0.09} fill="#8d929c" /></g>)}
      <Badge x={100} y={y + h / 2} r={8} hex={hex} />
      {trait('port') === 'cells' && <><Cell x={66} y={136} w={30} h={12} /><Cell x={104} y={136} w={30} h={12} /></>}
      {trait('port') === 'mains' && <MainsPlug x={100} y={143} />}
    </g>
  )
}

/** Netzstecker mit Kabel */
const MainsPlug = ({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <Wire d="M-10 0h-20" width={3} />
    <path d="M8-4h9M8 4h9" stroke="#8a8e98" strokeWidth="3" strokeLinecap="round" />
    <Lit><rect x="-11" y="-8.5" width="21" height="17" rx="4" fill="#3a3d44" stroke="#c9cdd5" strokeWidth=".9" /></Lit>
  </g>
)

const Speaker = (p: Props) => (p.trait('form') === 'dock' || p.trait('form') === 'grips' ? <Box {...p} /> : <Pill {...p} />)

const TALL = '0 0 130 150'
const WIDE = '0 0 200 160'

/** `side="main"` zeigt das ganze Gerät, `side="detail"` eine Muschel von außen oder das Case. */
export function Beats({ trait, hex = '#ffffff', side = 'main' }: Props & { side?: 'main' | 'detail' }) {
  const kind = trait('kind')
  if (kind === 'speaker') return <svg viewBox={WIDE} aria-hidden="true"><Speaker trait={trait} hex={hex} /></svg>
  if (kind === 'cord') return <svg viewBox={TALL} aria-hidden="true"><Cord trait={trait} hex={hex} /></svg>
  if (kind === 'true') return <svg viewBox={TALL} aria-hidden="true">{side === 'main' ? <Buds trait={trait} hex={hex} /> : <Case trait={trait} hex={hex} />}</svg>
  if (kind === undefined) return <svg viewBox={TALL} aria-hidden="true">{side === 'main' ? <><Headphones trait={trait} hex={hex} /><Unknown x={65} y={112} /></> : <g transform="translate(-5 32) scale(.7)"><Pill trait={trait} hex={hex} /></g>}</svg>
  return <svg viewBox={TALL} aria-hidden="true">{side === 'main' ? <Headphones trait={trait} hex={hex} /> : <Cup trait={trait} hex={hex} />}</svg>
}

/** Kabelgebundene Ohrhörer und Lautsprecher zeigen alles in einem Bild. */
export const BeatsPair = (p: Props) => <><Beats {...p} side="main" />{p.trait('kind') !== 'cord' && p.trait('kind') !== 'speaker' && <Beats {...p} side="detail" />}</>

/** Kleine Zeichnungen zu Antwortmöglichkeiten, falls es welche gibt. */
export function BeatsOptionArt({ question, value }: { question: string; value: string }) {
  const at = (rest: Record<string, string> = {}) => one(question, value, rest)
  const cup = (rest: Record<string, string> = {}, box = '14 26 102 122') => <svg viewBox={box} aria-hidden="true"><Cup trait={at({ kind: 'over', ...rest })} hex={PLAIN} /></svg>
  const band = (rest: Record<string, string> = {}) => <svg viewBox="2 6 126 128" aria-hidden="true"><Headphones trait={at({ kind: 'over', ...rest })} hex={PLAIN} /></svg>
  const bud = (rest: Record<string, string> = {}) => <svg viewBox="0 0 76 80" aria-hidden="true"><Bud trait={at({ kind: 'true', ...rest })} hex={PLAIN} /></svg>
  const cord = (rest: Record<string, string> = {}, box = '0 0 130 150') => <svg viewBox={box} aria-hidden="true"><Cord trait={at(rest)} hex={PLAIN} /></svg>
  const speaker = (rest: Record<string, string> = {}, box = '0 24 200 130') => <svg viewBox={box} aria-hidden="true"><Speaker trait={at(rest)} hex={PLAIN} /></svg>
  const shell = (inside: ReactNode) => <svg viewBox="0 0 104 46" aria-hidden="true"><Lit><rect x="3" y="4" width="98" height="38" rx="19" fill={PLAIN} {...LINE} /></Lit>{inside}</svg>
  const Cross = <path d="M42 13l20 20M62 13l-20 20" stroke="#6b6e78" strokeWidth="4" strokeLinecap="round" />
  switch (question) {
    case 'kind':
      if (value === 'over' || value === 'on') return band({ jack: 'no' })
      if (value === 'true') return <svg viewBox="0 20 130 110" aria-hidden="true"><Buds trait={at({ hold: 'none' })} hex={PLAIN} /></svg>
      if (value === 'cord') return cord({ plug: 'none', hold: 'none' }, '0 16 130 118')
      return speaker({ form: 'pill' }, '10 50 180 88')
    case 'port':
      if (value === 'none') return shell(Cross)
      if (value === 'cells') return shell(<><Cell x={19} y={9} w={62} h={12} /><Cell x={19} y={25} w={62} h={12} /></>)
      if (value === 'mains') return shell(<MainsPlug x={60} y={23} scale={1.5} />)
      return shell(<Port kind={value} x={52} y={23} scale={2.3} />)
    case 'jack':
      // Beide Muscheln von unten schräg, damit man die Löcher gut sieht
      return (
        <svg viewBox="0 0 130 96" aria-hidden="true">
          {range(2).map((side) => (
            <g key={side} transform={side ? 'translate(130 0) scale(-1 1)' : undefined}>
              {value === 'fixed' && !side && <Wire d="M33 74v10q0 8 12 8h26" width={4.6} />}
              <Lit round><path d="M24 0h18l4 20H20z" fill={PLAIN} {...LINE} /></Lit>
              <ellipse cx="33" cy="47" rx="29" ry="32" fill={RUBBER} {...rim(RUBBER)} strokeWidth="1" />
              <Lit><ellipse cx="33" cy="45" rx="26" ry="29" fill={PLAIN} {...LINE} /></Lit>
              <Badge x={33} y={36} r={7} hex={PLAIN} />
              {(value === 'two' || (value === 'yes' && !side)) && <Port kind="jack" x={33} y={60} scale={1.5} />}
              {value === 'fixed' && !side && <rect x="28" y="66" width="10" height="13" rx="3" fill={RUBBER} stroke="#a3a7b1" />}
            </g>
          ))}
        </svg>
      )
    case 'word':
      return cup({}, value === 'inside' ? '32 -2 66 40' : '26 -2 78 47')
    case 'bkey':
      return value === 'yes' ? <svg viewBox="14 26 102 116" aria-hidden="true"><Cup trait={at({ kind: 'over' })} hex={PLAIN} /><path d="M100 118L78 92" stroke={MARK} strokeWidth="4" strokeLinecap="round" /><path d="M76 89.5l12 2.5l-7 7z" fill={MARK} /></svg> : cup({}, '14 26 102 116')
    case 'dots':
      return cup({}, '30 92 70 48')
    case 'metal':
      return (
        <svg viewBox="0 0 120 60" aria-hidden="true">
          <Lit><path d="M4 54Q14 8 60 8t56 46H94Q88 30 60 30T26 54z" fill={value === 'yes' ? '#aeb3bc' : PLAIN} {...LINE} /></Lit>
          {value === 'yes' ? range(5).map((i) => <path key={i} d={`M${9 + i * 3} 52Q${18 + i * 2.6} ${11 + i * 3.6} 60 ${11 + i * 3.6}t${51 - i * 3} ${41 - i * 3.6}`} fill="none" stroke={i % 2 ? '#6f747f' : '#fff'} strokeOpacity=".6" strokeWidth="1" />) : <path d="M14 40Q24 15 58 14" fill="none" stroke="#fff" strokeOpacity=".9" strokeWidth="4" strokeLinecap="round" />}
        </svg>
      )
    case 'knit':
      return (
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <Lit><path fillRule="evenodd" d="M50 4a40 46 0 1 0 .01 0zM50 28a18 22 0 1 1-.01 0z" fill={value === 'yes' ? '#8fa3bd' : '#3a3c42'} {...LINE} /></Lit>
          {value === 'yes' ? range(4).map((i) => <ellipse key={i} cx="50" cy="50" rx={22 + i * 5} ry={27 + i * 5} fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="2.4" strokeDasharray="2 2.6" strokeDashoffset={i * 1.2} />) : <path d="M20 40Q26 15 48 12" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="4" strokeLinecap="round" />}
          <ellipse cx="50" cy="50" rx="18" ry="22" fill="none" stroke="#000" strokeOpacity=".4" />
        </svg>
      )
    case 'turn':
      return (
        <svg viewBox="2 6 126 128" aria-hidden="true">
          <Headphones trait={one('kind', 'on')} hex={PLAIN} />
          {/* Die rechte Muschel zeigt nach hinten: Das Polster liegt vorne. */}
          {value === 'yes' && <><Lit><ellipse cx="102" cy="104" rx="19" ry="23" fill={PLAIN} {...LINE} /></Lit><ellipse cx="102" cy="104" rx="15.5" ry="19" fill={RUBBER} /><ellipse cx="102" cy="104" rx="8" ry="11" fill="#6d7078" /><path d="M84 70c4-9 26-10 32 0" fill="none" stroke={MARK} strokeWidth="3.4" strokeLinecap="round" /><path d="M120 74l-9-2l6-7z" fill={MARK} /></>}
        </svg>
      )
    case 'screws':
      return cup({ kind: 'on' }, '30 -2 70 48')
    case 'hold':
      return bud()
    case 'button':
      return bud({ hold: 'none' })
    case 'plug':
      return cord({ hold: 'none' })
    case 'blocks':
      return cord({ hold: 'none', plug: 'none' })
    case 'keys':
      return cord({ hold: 'none', plug: 'round' }, '0 20 130 120')
    case 'magnet':
      return (
        <svg viewBox="0 6 130 96" aria-hidden="true">
          {range(2).map((side) => (
            <g key={side} transform={side ? 'translate(130 0) scale(-1 1)' : undefined}>
              <g transform={value === 'yes' ? 'translate(15 0)' : 'translate(-3 0)'}>
                <Wire d="M35 66v34" color="#26272b" width={3.4} />
                <Lit><path d="M50 30v40H36q-10 0-10-20t10-20z" fill={PLAIN} {...LINE} /></Lit>
                <Lit><path d="M27 38v24q-14 2-14-12t14-12z" fill="#5a5d65" {...LINE} /></Lit>
              </g>
            </g>
          ))}
          {value === 'yes' && <path d="M57 22l-4-9M65 20v-10M73 22l4-9" stroke={MARK} strokeWidth="3" strokeLinecap="round" />}
          {value === 'no' && <path d="M55 50h20M59 45l-5 5l5 5M71 45l5 5l-5 5" fill="none" stroke="#6b6e78" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />}
        </svg>
      )
    case 'casesize':
      return <svg viewBox="2 30 126 92" aria-hidden="true"><Case trait={at()} hex={PLAIN} /></svg>
    case 'form':
      return speaker({}, value === 'dock' ? '0 10 200 126' : '0 24 200 112')
    case 'top':
      return speaker({ form: 'pill' }, '10 56 180 78')
    case 'slide':
      return (
        <svg viewBox="0 0 140 76" aria-hidden="true">
          <Lit><rect x="3" y="8" width="134" height="60" rx="30" fill={PLAIN} {...LINE} /></Lit>
          <rect x="42" y="24" width="56" height="28" rx="6" fill={value === 'yes' ? '#4c4f57' : '#eef0f4'} stroke="#000" strokeOpacity=".4" />
          {value === 'yes' ? <><Port kind="usb" x={57} y={38} scale={1.3} /><Lit><rect x="74" y="24" width="50" height="28" rx="6" fill="#eef0f4" stroke="#000" strokeOpacity=".45" /></Lit><text x="99" y="41.5" textAnchor="middle" fontSize="9" fontWeight="600" fill="#24262b">beats pill</text><path d="M84 60h26M104 55.5l7 4.5l-7 4.5" fill="none" stroke={MARK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></> : <text x="70" y="41.5" textAnchor="middle" fontSize="10" fontWeight="600" fill="#24262b">beats pill</text>}
        </svg>
      )
    case 'strap':
      return speaker({ form: 'pill', top: 'yes' }, '10 56 190 78')
    default:
      return null
  }
}
