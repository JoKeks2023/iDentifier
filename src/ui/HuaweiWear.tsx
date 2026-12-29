import type { ReactNode } from 'react'
import { Lit, RoundScreen } from './kit'
import type { OptionArt } from './Phone'

type Trait = (id: string) => string | undefined

/** Grau, damit auch schwarze Geräte auf dunklem und weiße auf hellem Grund einen Rand haben */
const LINE = { stroke: '#7b7f88', strokeWidth: 1.4 }
const PLAIN = '#dfe3ea'
const BAND = '#55585f'
const RED = { stroke: '#e0342f', strokeWidth: 3, fill: 'none', strokeLinecap: 'round' as const }

const at = (angle: number, r: number) => [60 + r * Math.cos((angle * Math.PI) / 180), 85 + r * Math.sin((angle * Math.PI) / 180)]

/** Taste an der Stelle x, y; der Knopf steht weiter hervor als die flache Taste */
function Key({ x, y, turn = 0, knob, hex }: { x: number; y: number; turn?: number; knob: boolean; hex: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      {knob ? (
        <><rect x="-3" y="-4" width="6" height="8" fill={hex} {...LINE} /><rect x="2" y="-8" width="8" height="16" rx="2" fill={hex} {...LINE} />{[-4, 0, 4].map((d) => <path key={d} d={`M3.5 ${d}h5`} stroke="#000" strokeOpacity=".4" strokeWidth="1.1" />)}</>
      ) : <rect x="-3" y="-8.5" width="6.5" height="17" rx="2.6" fill={hex} {...LINE} />}
    </g>
  )
}

const KEYS: Record<string, boolean[]> = { one: [true], both: [true, true], crown: [true, false], flat: [false, false], three: [true, false] }

function RoundWatch({ trait, hex }: { trait: Trait; hex: string }) {
  const keys = trait('keys')
  const strap = (s: number) => `M39 ${85 + s * 36}l3 ${s * 46}h36l3 ${s * -46}z`
  const octagon = Array.from({ length: 8 }, (_, i) => at(i * 45 + 22.5, 48).join(' ')).join('L')
  return (
    <g>
      <path d={strap(-1) + strap(1)} fill={BAND} {...LINE} />
      {[-1, 1].map((s) => [-1, 1].map((x) => <path key={`${s}${x}`} d={`M${60 + x * 35} ${85 + s * 22}L${60 + x * 28} ${85 + s * 49}h${-x * 7}L${60 + x * 16} ${85 + s * 36}z`} fill={hex} {...LINE} />))}
      {(KEYS[keys ?? ''] ?? []).map((knob, i) => { const angle = i ? 28 : -28; const [x, y] = at(angle, 45.5); return <Key key={i} x={x} y={y} turn={angle} knob={knob} hex={hex} /> })}
      {/* Die Taucheruhr hat links oben eine dritte Taste */}
      {keys === 'three' && (() => { const [x, y] = at(208, 45.5); return <Key x={x} y={y} turn={208} knob={false} hex={hex} /> })()}
      {trait('tap') === 'yes' && <rect x="101" y="79" width="6" height="12" rx="3" fill="#17181b" stroke="#8b8e96" />}
      {trait('shape') === 'octagon' ? <Lit><path d={`M${octagon}Z`} fill={hex} strokeLinejoin="round" {...LINE} /></Lit> : <Lit><circle cx="60" cy="85" r="44" fill={hex} {...LINE} /></Lit>}
      <circle cx="60" cy="85" r="40" fill="#0c0c0e" />
      <RoundScreen x={60} y={85} r={trait('scale') === 'yes' ? 29 : 35.5} />
      {trait('scale') === 'yes' && Array.from({ length: 12 }, (_, i) => { const [x, y] = at(i * 30 - 90, 34.5); return i % 3 ? <path key={i} d={`M${at(i * 30, 37).join(' ')}L${at(i * 30, 32.5).join(' ')}`} stroke="#e9eaee" strokeWidth="1.6" /> : <text key={i} x={x} y={y + 2.6} textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#e9eaee">{i * 5 || 60}</text> })}
    </g>
  )
}

/** Eckige Uhr im richtigen Verhältnis: Breite aus den Antworten, die Höhe ist fast immer gleich */
function SquareWatch({ trait, hex }: { trait: Trait; hex: string }) {
  const mm = Number(trait('width') ?? 36)
  const w = mm * 1.95
  const h = mm < 35 ? 90 : 86
  const keys = trait('keys')
  const right = 60 + w / 2
  return (
    <g>
      {[-1, 1].map((s) => <path key={s} d={`M${60 - w * 0.36} ${85 + s * 38}l2 ${s * 44}h${w * 0.72 - 4}l2 ${s * -44}z`} fill={BAND} {...LINE} />)}
      {keys === 'one' && <Key x={right} y={85} knob={false} hex={hex} />}
      {keys === 'crown' && <><Key x={right} y={68} knob hex={hex} /><Key x={right} y={99} knob={false} hex={hex} /></>}
      <Lit><rect x={60 - w / 2} y={85 - h / 2} width={w} height={h} rx="17" fill={hex} {...LINE} /></Lit>
      <rect x={60 - w / 2 + 4} y={85 - h / 2 + 4} width={w - 8} height={h - 8} rx="13" fill="#0c0c0e" />
      <rect x={60 - w / 2 + 8} y={85 - h / 2 + 8} width={w - 16} height={h - 16} rx="9" fill="#33589f" />
      <text x="60" y="83" textAnchor="middle" fontSize={w * 0.26} fontWeight="600" fill="#fff">12:45</text>
      <path d={`M${60 - w * 0.25} 98h${w * 0.5}`} stroke="#9fc0ff" strokeWidth="4" strokeLinecap="round" />
    </g>
  )
}

/** Der linke Ohrhörer, etwa 60 breit und 100 hoch */
function Bud({ trait, hex }: { trait: Trait; hex: string }) {
  const stalk = trait('stalk')
  const tips = trait('tips')
  return (
    <g>
      {tips === 'yes' && <ellipse cx="51" cy="38" rx="10" ry="12.5" transform="rotate(-20 51 38)" fill="#c9cbd1" {...LINE} />}
      {stalk === 'curved' ? (
        <Lit><path d="M30 12c14-3 25 6 22 19c-3 12-14 13-19 20c-6 9-2 22-6 36c-2 7-10 8-13 1c-6-17-6-34-2-50c3-14 7-23 18-26z" fill={hex} {...LINE} /></Lit>
      ) : (
        <>
          <Lit><path d="M20 24q9-13 24-9q14 5 11 20q-4 15-21 15z" fill={hex} {...LINE} /></Lit>
          {stalk === 'flat'
            ? <><Lit><rect x="11" y="16" width="23" height="72" rx="8" fill={hex} {...LINE} /></Lit><rect x="15" y="20" width="15" height="64" rx="5" fill="#fff" fillOpacity=".28" stroke="#000" strokeOpacity=".15" /></>
            : <Lit><path d="M17 24q0-7 7-7t7 7v60q0 7-7 7t-7-7z" fill={hex} {...LINE} /></Lit>}
        </>
      )}
      {tips === 'no' && <ellipse cx="46" cy="29" rx="4.5" ry="7" transform="rotate(-20 46 29)" fill="#000" fillOpacity=".45" />}
    </g>
  )
}

const Ribs = () => <>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${49 + i * 1.6} ${30 + i * 8}l9 -4`} stroke="#000" strokeOpacity=".5" strokeWidth="1.6" />)}</>

function Clip({ trait, hex }: { trait: Trait; hex: string }) {
  return (
    <g>
      <path d="M36 84C68 80 66 26 30 24" fill="none" stroke="#000" strokeOpacity=".4" strokeWidth="13" strokeLinecap="round" />
      <path d="M36 84C68 80 66 26 30 24" fill="none" stroke={hex} strokeWidth="10.5" strokeLinecap="round" />
      {trait('denim') === 'yes' && <Ribs />}
      <Lit><circle cx="24" cy="29" r="14.5" fill={hex} {...LINE} /></Lit>
      <Lit><rect x="10" y="66" width="30" height="26" rx="13" fill={hex} {...LINE} /></Lit>
      {[18, 24, 30].map((x) => <circle key={x} cx={x} cy="29" r="1.7" fill="#8b8e96" />)}
    </g>
  )
}

function BudsCase({ trait, hex }: { trait: Trait; hex: string }) {
  const shape = trait('case')
  const [w, h, r] = shape === 'round' ? [96, 96, 48] : shape === 'square' ? [84, 84, 27] : shape === 'oval' ? [110, 82, 38] : [96, 82, 30]
  const x = 60 - w / 2
  const y = 60 - h / 2
  return (
    <g>
      <Lit><rect x={x} y={y} width={w} height={h} rx={r} fill={hex} {...LINE} /></Lit>
      <path d={`M${x + 1.5} ${y + h * 0.38}h${w - 3}`} stroke="#000" strokeOpacity=".45" strokeWidth="1.6" />
      <circle cx="60" cy={y + h * 0.38 + 11} r="2.4" fill="#5fd08a" stroke="#000" strokeOpacity=".35" />
      {trait('cover') === 'leather' && Array.from({ length: 24 }, (_, i) => <circle key={i} cx={x + 14 + (i % 8) * ((w - 28) / 7) + (i > 7 && i < 16 ? 4 : 0)} cy={y + h * 0.6 + Math.floor(i / 8) * 9} r="1.2" fill="#000" fillOpacity=".4" />)}
      {shape === undefined && trait('cover') === undefined && <text x="60" y={y + h * 0.88} textAnchor="middle" fontSize="24" fontWeight="600" fill="#000" fillOpacity=".5">?</text>}
    </g>
  )
}

const pair = (bud: ReactNode) => <g transform="translate(6 38) scale(.9)"><g transform="translate(-9 0)">{bud}</g><g transform="translate(129 0) scale(-1 1)">{bud}</g></g>

function Drawing({ trait, hex }: { trait: Trait; hex: string }) {
  const kind = trait('kind')
  if (kind === 'square') return <SquareWatch trait={trait} hex={hex} />
  if (kind === 'buds') return pair(<Bud trait={trait} hex={hex} />)
  if (kind === 'clip') return pair(<Clip trait={trait} hex={hex} />)
  return <RoundWatch trait={trait} hex={hex} />
}

const SCALE: Record<string, string> = { s: '.88', m: '.95', l: '1' }

export const HuaweiWear = ({ trait, hex = '#ffffff' }: { trait: Trait; hex?: string }) => (
  <svg viewBox="0 0 120 170" style={{ scale: SCALE[trait('size') ?? 'l'] }} aria-hidden="true"><Drawing trait={trait} hex={hex} /></svg>
)

/** Bei Ohrhörern steht das Case daneben. */
export const HuaweiWearPair = (p: { trait: Trait; hex?: string }) => (
  <><HuaweiWear {...p} />{p.trait('kind') === 'buds' && <svg viewBox="0 -25 120 170" aria-hidden="true"><BudsCase trait={p.trait} hex={p.hex ?? '#ffffff'} /></svg>}</>
)

/** Kleine Zeichnung zu einer Antwortmöglichkeit, falls es eine gibt. */
export const HuaweiWearOptionArt: typeof OptionArt = ({ question, value }) => {
  const only = (base: Record<string, string>): Trait => (id) => (id === question ? value : base[id])
  const art = (box: string, drawing: ReactNode) => <svg viewBox={box} aria-hidden="true">{drawing}</svg>
  switch (question) {
    case 'kind':
      return art('0 0 120 170', <Drawing trait={only({ stalk: 'slim', tips: 'yes', keys: value === 'round' ? 'both' : 'one' })} hex={PLAIN} />)
    case 'keys':
      return art('4 32 112 106', <RoundWatch trait={only({})} hex={PLAIN} />)
    case 'shape': case 'scale':
      return art('4 32 112 106', <RoundWatch trait={only({ keys: 'crown' })} hex={PLAIN} />)
    case 'width':
      return art('4 32 112 106', <><SquareWatch trait={only({})} hex={PLAIN} /><path d={`M${60 - Number(value) * 0.975} 134h${Number(value) * 1.95}`} {...RED} /></>)
    case 'tips':
      return art('0 4 70 96', <Bud trait={only({ stalk: 'slim' })} hex={PLAIN} />)
    case 'stalk':
      return art('0 4 70 96', <Bud trait={only({})} hex={PLAIN} />)
    case 'case':
      return art('2 8 116 104', <BudsCase trait={only({})} hex={PLAIN} />)
    case 'denim':
      return art('4 8 68 92', <Clip trait={only({})} hex={PLAIN} />)
    default:
      return null
  }
}
