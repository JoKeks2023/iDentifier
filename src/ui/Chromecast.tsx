import type { ReactNode } from 'react'
import { Lit } from './kit'

type Trait = (id: string) => string | undefined
type Props = { trait: Trait; hex?: string }

const LINE = { stroke: '#000', strokeOpacity: 0.3, strokeWidth: 1.5 }
/** Schwarze Geräte brauchen auf dunklem Grund eine helle Kante */
const RIM = { stroke: '#8a8e98', strokeOpacity: 0.75, strokeWidth: 1.4 }
const DARK = '#17181b'
const PLAIN = '#c3c9d3'
const BLACK = '#3a3d44'
const MARK = '#e0342f'
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const isDark = (hex: string) => parseInt(hex.slice(1, 3), 16) * 0.3 + parseInt(hex.slice(3, 5), 16) * 0.6 + parseInt(hex.slice(5, 7), 16) * 0.1 < 120
const inkOn = (hex: string) => (isDark(hex) ? '#fff' : '#1b1c1f')
const line = (hex: string) => (isDark(hex) ? RIM : LINE)
const one = (question: string, value: string, rest: Record<string, string> = {}): Trait => (id) => (id === question ? value : rest[id])

const Floor = ({ y, rx }: { y: number; rx: number }) => <><ellipse cx="100" cy={y} rx={rx} ry="5" fill="#000" fillOpacity=".1" /><ellipse cx="100" cy={y} rx={rx * 0.86} ry="3.2" fill="#000" fillOpacity=".16" /></>

/** Buchsen, vergrößert unter dem Gerät */
const PORTS: Record<string, () => ReactNode> = {
  usbc: () => <><rect x="-8" y="-3.4" width="16" height="6.8" rx="3.4" fill={DARK} /><path d="M-4.4 0h8.8" stroke="#8a8e98" strokeWidth="1.5" /></>,
  micro: () => <path d="M-7-3.4h14v3.6l-2.6 3.2h-8.8L-7 .2z" fill={DARK} stroke={DARK} strokeLinejoin="round" />,
}
const Port = ({ kind, x = 100, y = 148 }: { kind?: string; x?: number; y?: number }) => (kind ? <g><Lit><rect x={x - 14} y={y - 8.5} width="28" height="17" rx="6" fill="#b9bdc6" {...LINE} /></Lit><g transform={`translate(${x} ${y})`}>{PORTS[kind]()}</g></g> : null)

/** HDMI-Stecker, zeigt nach rechts */
const Hdmi = ({ hex, plate }: { hex: string; plate?: boolean }) => (
  <g>
    <path d="M25-8h15v11l-3 5H25z" fill="#d8b562" stroke="#000" strokeOpacity=".45" />
    <path d="M28-4h9" stroke="#000" strokeOpacity=".4" strokeWidth="2" />
    <Lit><rect x="0" y="-12" width="26" height="24" rx="3" fill={hex} {...line(hex)} /></Lit>
    {plate && <rect x="7" y="-5.5" width="12" height="11" rx="2" fill="#dfe2e7" stroke="#000" strokeOpacity=".4" />}
  </g>
)
/** Kleiner runder Stecker wie bei Kopfhörern */
const JackPlug = ({ hex }: { hex: string }) => <g><Lit><rect x="0" y="-6" width="18" height="12" rx="3" fill={hex} {...line(hex)} /></Lit><path d="M18-2.6h14l5 2.6-5 2.6H18z" fill="#d5d7dc" stroke="#000" strokeOpacity=".5" /><path d="M24-2.6v5.2M29-2.6v5.2" stroke="#3a3d44" strokeWidth="1.4" /></g>

/** Zeichen vorne drauf, bewusst nur angedeutet */
function Sign({ mark, x, y, r = 14, ink }: { mark?: string; x: number; y: number; r?: number; ink: string }) {
  if (mark === 'circle' || mark === 'word') {
    const [cx, cy] = mark === 'word' ? [x - r * 1.9, y] : [x, y]
    return (
      <g stroke={ink} strokeOpacity=".75" fill="none" strokeWidth={r * 0.11}>
        <circle cx={cx} cy={cy} r={r} />
        <circle cx={cx} cy={cy} r={r * 0.42} />
        {[0, 120, 240].map((a) => <path key={a} d={`M${cx} ${cy - r * 0.42}V${cy - r}`} transform={`rotate(${a} ${cx} ${cy})`} />)}
        {mark === 'word' && <g fill={ink} fillOpacity=".8" stroke="none">{range(6).map((i) => <rect key={i} x={cx + r * (1.45 + i * 0.78)} y={y - r * (i === 1 ? 0.75 : 0.45)} width={r * 0.55} height={r * (i === 1 ? 1.2 : 0.9)} rx={r * 0.12} />)}</g>}
      </g>
    )
  }
  if (mark === 'g') return <text x={x} y={y + r * 0.5} textAnchor="middle" fontSize={r * 1.45} fontWeight="700" fill={ink} fillOpacity=".6">G</text>
  return null
}

function Stick({ trait, hex = BLACK }: Props) {
  return (
    <g>
      <g transform="rotate(-24 100 74)">
        <path d="M24 78c0-26 18-37 36-37 16 0 22 11 38 11h52v52H98c-16 0-22 11-38 11-18 0-36-11-36-37z" fill="#000" fillOpacity=".14" transform="translate(3 5)" />
        <path d="M150 63h26v22l-5 8h-21z" fill="#d8b562" stroke="#000" strokeOpacity=".45" /><path d="M156 71h15" stroke="#000" strokeOpacity=".4" strokeWidth="3" />
        <Lit><path d="M24 78c0-26 18-37 36-37 16 0 22 11 38 11h52v52H98c-16 0-22 11-38 11-18 0-36-11-36-37z" fill={hex} {...line(hex)} /></Lit>
        <Sign mark={trait('mark')} x={83} y={78} r={11.5} ink={inkOn(hex)} />
        <path d="M32 72v12" stroke="#fff" strokeOpacity=".7" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <Port kind={trait('socket')} />
    </g>
  )
}

function Disc({ trait, hex = BLACK }: Props) {
  const wide = trait('width') === 'm'
  const r = wide ? 47 : 42
  const [x, y] = [62, 74]
  const ink = inkOn(hex)
  const finish = trait('finish')
  const magnet = trait('magnet')
  const mark = trait('mark')
  const jack = trait('output') === 'jack'
  const cable = jack ? '#dfe34a' : hex
  // Das Kabel kommt oben rechts heraus
  const path = magnet === 'yes' ? `M${x + r * 0.8} ${y - r * 0.55}c26 -20 62 -18 70 6 3 14 -4 24 -10 30` : `M${x + r * 0.9} ${y - r * 0.3}c22 -8 34 -8 48 -2`
  return (
    <g>
      <ellipse cx={x + 3} cy={y + 6} rx={r} ry={r} fill="#000" fillOpacity=".14" />
      <path d={path} fill="none" stroke={isDark(cable) ? '#8a8e98' : '#000'} strokeOpacity={isDark(cable) ? 1 : 0.35} strokeWidth={jack ? 7 : 12.5} /><path d={path} fill="none" stroke={cable} strokeWidth={jack ? 5 : 10} />
      {jack ? <g transform={`translate(${x + r * 0.9 + 46} ${y - r * 0.3 - 2}) rotate(14)`}><JackPlug hex={cable} /></g>
        : magnet === 'yes' ? <g transform={`translate(${x + r * 0.8 + 62} ${y - r * 0.55 + 32}) rotate(116)`}><Hdmi hex={hex} plate /></g>
          : <g transform={`translate(${x + r * 0.9 + 45} ${y - r * 0.3 - 3}) rotate(16)`}><Hdmi hex={hex} /></g>}
      <Lit><circle cx={x} cy={y} r={r} fill={hex} {...line(hex)} /></Lit>
      {finish === 'groove' && range(7).map((i) => <circle key={i} cx={x} cy={y} r={r * 0.52 + i * 2.8} fill="none" stroke={ink} strokeOpacity=".32" strokeWidth="1" />)}
      {finish === 'groove' && <path d={`M${x} ${y}L${x - r * 0.42} ${y - r * 0.86}A${r * 0.95} ${r * 0.95} 0 0 1 ${x - r * 0.05} ${y - r * 0.95}zM${x} ${y}L${x + r * 0.42} ${y + r * 0.86}A${r * 0.95} ${r * 0.95} 0 0 1 ${x + r * 0.05} ${y + r * 0.95}z`} fill="#fff" fillOpacity=".16" />}
      {finish === 'gloss' && <path d={`M${x - r * 0.88} ${y + r * 0.2}A${r * 0.9} ${r * 0.9} 0 0 1 ${x + r * 0.6} ${y - r * 0.67}Q${x - r * 0.1} ${y - r * 0.2} ${x - r * 0.88} ${y + r * 0.2}z`} fill="#fff" fillOpacity=".42" />}
      {finish === 'matte' && range(26).map((i) => { const a = i * 2.4; const q = r * 0.92 * Math.sqrt((i + 1) / 27); return <circle key={i} cx={x + Math.cos(a) * q} cy={y + Math.sin(a) * q} r=".8" fill={ink} fillOpacity=".28" /> })}
      <Sign mark={mark} x={x} y={wide ? y + r * 0.45 : y} r={mark === 'circle' ? r * 0.4 : 13} ink={ink} />
      <Port kind={trait('socket')} x={x} y={137} />
    </g>
  )
}

function Oval({ trait, hex = PLAIN }: Props) {
  const path = 'M112 60c22 -14 30 -24 50 -12'
  return (
    <g>
      <g transform="rotate(-14 72 80)">
        <rect x="21" y="42" width="104" height="84" rx="41" fill="#000" fillOpacity=".13" />
      </g>
      <path d={path} fill="none" stroke="#000" strokeOpacity=".4" strokeWidth="13" /><path d={path} fill="none" stroke={hex} strokeWidth="10.5" />
      <g transform="translate(157 45) rotate(28)"><Hdmi hex={hex} /></g>
      <g transform="rotate(-14 72 80)">
        <Lit><rect x="18" y="37" width="104" height="84" rx="41" fill={hex} {...line(hex)} /></Lit>
        <Sign mark={trait('mark')} x={70} y={79} r={13} ink={inkOn(hex)} />
      </g>
      <Port kind={trait('socket')} x={74} y={146} />
    </g>
  )
}

function Wedge({ trait, hex = PLAIN }: Props) {
  return (
    <g>
      <Floor y={118} rx={88} />
      {/* Vorne flach, hinten höher */}
      <Lit><path d="M34 48q3-8 13-8h106q10 0 13 8l22 48q3 10-8 10H20q-11 0-8-10z" fill={hex} {...line(hex)} /></Lit>
      <path d="M12 97q-3 19 11 19h154q14 0 11-19 0 9-9 9H21q-9 0-9-9z" fill={hex} {...line(hex)} />
      <path d="M12 97q-3 19 11 19h154q14 0 11-19 0 9-9 9H21q-9 0-9-9z" fill="#000" fillOpacity=".2" />
      <circle cx="100" cy="111" r="1.8" fill="#fff" fillOpacity=".9" />
      <Port kind={trait('socket')} y={138} />
    </g>
  )
}

const Big = ({ trait, hex = BLACK }: Props) => (
  <g>
    <Floor y={112} rx={80} />
    <Lit round><path d="M18 72v18c0 14 36 24 82 24s82-10 82-24V72z" fill={hex} {...line(hex)} /></Lit>
    <Lit><ellipse cx="100" cy="72" rx="82" ry="28" fill={hex} {...line(hex)} /></Lit>
    <ellipse cx="100" cy="72" rx="62" ry="19" fill="none" stroke={inkOn(hex)} strokeOpacity=".16" />
    <Port kind={trait('socket')} y={136} />
  </g>
)

const Globe = ({ hex = BLACK }: Props) => (
  <g>
    <Floor y={141} rx={40} />
    <Lit round><path d="M36 76a64 64 0 1 1 128 0c0 30-18 52-36 63H72c-18-11-36-33-36-63z" fill={hex} {...line(hex)} /></Lit>
    <ellipse cx="78" cy="42" rx="24" ry="14" fill="#fff" fillOpacity=".2" transform="rotate(-30 78 42)" />
    {/* Leuchtring zwischen den beiden Hälften, die obere lässt sich drehen */}
    <path d="M36 78q64 26 128 0" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="7" />
    <path d="M36 78q64 26 128 0" fill="none" stroke="#48c6ea" strokeWidth="4" strokeDasharray="4 2" />
    <path d="M97 143h6" stroke="#fff" strokeOpacity=".4" />
  </g>
)

function Body(p: Props) {
  const { trait } = p
  const form = trait('form')
  if (form === 'stick' || (!form && trait('mark') === 'word')) return <Stick {...p} />
  if (form === 'oval') return <Oval {...p} />
  if (form === 'wedge') return <Wedge {...p} />
  if (form === 'puck') return <Big {...p} />
  if (form === 'ball') return <Globe {...p} />
  return <Disc {...p} hex={p.hex ?? (form ? BLACK : PLAIN)} />
}

export const Chromecast = ({ trait, hex }: Props) => <svg viewBox="0 0 200 160" aria-hidden="true"><Body trait={trait} hex={hex} /></svg>

const Ruler = ({ from, to, y }: { from: number; to: number; y: number }) => <path d={`M${from} ${y - 5}v10M${to} ${y - 5}v10M${from} ${y}H${to}`} fill="none" stroke={MARK} strokeWidth="3.4" strokeLinecap="round" />

/** Kleine Zeichnungen zu Antwortmöglichkeiten, falls es welche gibt. */
export function ChromecastOptionArt({ question, value }: { question: string; value: string }) {
  const draw = (rest: Record<string, string>, box = '0 0 200 160', hex: string = PLAIN) => <svg viewBox={box} aria-hidden="true"><Body trait={one(question, value, rest)} hex={hex} /></svg>
  switch (question) {
    case 'form':
      return draw({})
    case 'mark':
      return value === 'word' ? draw({ form: 'stick' }, '4 20 160 120') : draw({ form: 'disc' }, '10 22 104 104')
    case 'finish':
      return draw({ form: 'disc' }, '14 26 96 96', BLACK)
    case 'output':
      return (
        <svg viewBox="0 0 120 60" aria-hidden="true">
          <path d="M0 30h32" stroke="#8f949e" strokeWidth={value === 'hdmi' ? 14 : 7} />
          <g transform="translate(28 30) scale(2)">{value === 'hdmi' ? <Hdmi hex={PLAIN} /> : <JackPlug hex={PLAIN} />}</g>
        </svg>
      )
    case 'magnet':
      return (
        <svg viewBox="0 0 150 110" aria-hidden="true">
          <Lit><circle cx="56" cy="55" r="46" fill={PLAIN} {...LINE} /></Lit>
          {value === 'yes' ? (
            <>
              <path d="M98 44c44-16 48 46-6 31" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="13" /><path d="M98 44c44-16 48 46-6 31" fill="none" stroke="#8f949e" strokeWidth="10" />
              <g transform="translate(92 74) rotate(196)"><Hdmi hex="#8f949e" plate /></g>
            </>
          ) : (
            <>
              <path d="M98 50c22-4 22 18 22 24" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="13" /><path d="M98 50c22-4 22 18 22 24" fill="none" stroke="#8f949e" strokeWidth="10" />
              <g transform="translate(120 66) rotate(90)"><Hdmi hex="#8f949e" /></g>
            </>
          )}
        </svg>
      )
    case 'width': {
      const r = value === 'm' ? 47 : 42
      return <svg viewBox="8 22 108 124" aria-hidden="true"><Lit><circle cx="62" cy="74" r={r} fill={PLAIN} {...LINE} /></Lit><Ruler from={62 - r} to={62 + r} y={134} /></svg>
    }
    case 'socket':
      return (
        <svg viewBox="0 0 120 60" aria-hidden="true">
          <Lit><rect x="2" y="4" width="116" height="52" rx="14" fill={PLAIN} {...LINE} /></Lit>
          <g transform="translate(60 30) scale(2.5)">{PORTS[value]()}</g>
        </svg>
      )
    default:
      return null
  }
}
