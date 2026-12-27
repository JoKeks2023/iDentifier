import type { ReactNode } from 'react'
import { Hole, Lit } from './kit'
type Trait = (id: string) => string | undefined
type Props = { trait: Trait; hex?: string }

const LINE = { stroke: '#000', strokeOpacity: 0.32, strokeWidth: 1.3 }
const PLAIN = '#d5dae3'
const COPPER = '#c98a5e'
const BOX = '0 0 130 150'
const Unknown = ({ x, y, size = 34 }: { x: number; y: number; size?: number }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight="600" fill="#fff" stroke="#0c0c0e" strokeOpacity=".7" strokeWidth={size / 9} paintOrder="stroke">?</text>
)
const one = (question: string, value: string, rest: Record<string, string> = {}): Trait => (id) => (id === question ? value : rest[id])
/** Auf dunklen Gehäusen ist die Schrift hell, auf hellen dunkel. */
const isDark = (hex: string) => [1, 3, 5].reduce((sum, i, k) => sum + parseInt(hex.slice(i, i + 2), 16) * [0.3, 0.59, 0.11][k], 0) < 128
const ink = (hex: string) => (isDark(hex) ? '#f4f4f2' : '#2a2b2f')

/** Weicher, dunkler abgesetzter Stoff in der Farbe des Geräts */
const Cushion = ({ x, y, rx, ry }: { x: number; y: number; rx: number; ry: number }) => (
  <g>
    <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#2b2c31" {...LINE} />
    <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="url(#k-round)" />
    <ellipse cx={x} cy={y} rx={rx - 2.6} ry={ry - 2.6} fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth="1.2" />
  </g>
)

/* Kopfhörer mit Bügel, schräg von vorn */

function Headphones({ trait, hex = '#ffffff' }: Props) {
  const small = trait('kind') === 'on'
  const padded = trait('padding') !== 'no'
  const folds = trait('fold') === 'yes'
  const [cy, rx, ry, thick] = small ? [102, 16.5, 20, 8] : [98, 20, 28, 10.5]
  const band = 'M23 78C15 -4 115 -4 107 78'
  return (
    <g>
      <path d={band} fill="none" stroke="#000" strokeOpacity=".35" strokeWidth={thick + 2.4} />
      <path d={band} fill="none" stroke={hex} strokeWidth={thick} />
      <path d="M25 58C27 6 103 6 105 58" fill="none" stroke="#000" strokeOpacity=".16" strokeWidth={thick * 0.35} />
      <path d="M22 50C29 3 101 3 108 50" fill="none" stroke="#fff" strokeOpacity=".38" strokeWidth="1.8" strokeLinecap="round" />
      {padded && <><path d="M34 45C42 18 88 18 96 45" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="8.4" strokeLinecap="round" /><path d="M34 45C42 18 88 18 96 45" fill="none" stroke="#34353a" strokeWidth="7" strokeLinecap="round" /><path d="M36 41C45 18 85 18 94 41" fill="none" stroke="#fff" strokeOpacity=".2" strokeWidth="1.2" strokeLinecap="round" /></>}
      {[0, 1].map((side) => (
        <g key={side} transform={side ? 'translate(130 0) scale(-1 1)' : undefined}>
          <Cushion x={small ? 37 : 41} y={cy} rx={rx - 3} ry={ry - 0.5} />
          {/* Verstellbarer Arm */}
          <Lit round><rect x="18.6" y="58" width="9.4" height={cy - 74} rx="2" fill={hex} {...LINE} /></Lit>
          <path d="M19.6 65h7.4" stroke="#000" strokeOpacity=".35" />
          <Lit><path d={`M${28 - rx * 0.62} ${cy - ry * 0.62}Q${22} ${cy - ry - 12} ${28 + rx * 0.5} ${cy - ry * 0.72}z`} fill={hex} {...LINE} /></Lit>
          {folds && <><Lit><rect x="17" y={cy - ry - 11} width="12.6" height="9" rx="3.4" fill={hex} {...LINE} /></Lit><circle cx="23.3" cy={cy - ry - 6.5} r="2.3" fill="#9da1aa" stroke="#000" strokeOpacity=".5" strokeWidth=".7" /></>}
          <ellipse cx="29" cy={cy} rx={rx} ry={ry} fill="#000" fillOpacity=".3" />
          <Lit><ellipse cx="27.5" cy={cy} rx={rx} ry={ry} fill={hex} {...LINE} /></Lit>
          <ellipse cx="26" cy={cy} rx={rx * 0.72} ry={ry * 0.78} fill="url(#k-gloss)" fillOpacity=".45" stroke="#000" strokeOpacity=".12" />
          <Hole x={27} y={cy + ry - 4.2} r={1.1} />
        </g>
      ))}
    </g>
  )
}

/* Eine Muschel von der Seite, mit Tasten und Aufdruck */

const WORDS: Record<string, string[]> = { ncamb: ['', 'NC/AMB'], ambient: ['', 'NC/AMBIENT'], custom: ['', 'CUSTOM'], nc: ['', 'NC'], two: ['', 'NC', 'AMBIENT SOUND'], ult: ['', 'NC/AMB', 'ULT'] }

/** Einschaltzeichen */
const Power = ({ x, y, fill }: { x: number; y: number; fill: string }) => <path d={`M${x - 2} ${y - 1.6}a2.7 2.7 0 1 0 4 0M${x} ${y - 3}v3`} fill="none" stroke={fill} strokeWidth=".9" strokeLinecap="round" />

function Key({ x, y, w, h, hex, turn = 0, shiny = false }: { x: number; y: number; w: number; h: number; hex: string; turn?: number; shiny?: boolean }) {
  const r = Math.min(w, h) / 2
  const box = { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: r }
  return (
    <g transform={`rotate(${turn} ${x} ${y})`}>
      <rect {...box} x={box.x + 0.4} y={box.y + 1} fill="#000" fillOpacity=".45" />
      <rect {...box} fill={shiny ? '#c9d3ea' : hex} />
      {shiny ? <rect {...box} fill="url(#k-coat)" /> : <rect {...box} fill="url(#k-bump)" />}
      <rect {...box} fill="none" stroke="#000" strokeOpacity=".5" strokeWidth=".7" />
    </g>
  )
}

/** Aufgedrucktes „N“, bewusst nur angedeutet */
const Mark = ({ x, y, size = 10, hex }: { x: number; y: number; size?: number; hex: string }) => (
  <g transform={`translate(${x - size / 2} ${y - size / 2}) scale(${size / 10})`} fill="none" stroke={ink(hex)} strokeOpacity=".85" strokeLinecap="round" strokeLinejoin="round">
    <rect x=".5" y=".5" width="9" height="9" rx="2.2" strokeOpacity=".45" strokeWidth=".7" />
    <path d="M3 7.5V3l4 4V2.5" strokeWidth="1.4" />
  </g>
)

function Cup({ trait, hex = '#ffffff' }: Props) {
  const small = trait('kind') === 'on'
  const [ry, rx, cy] = small ? [40, 38, 88] : [52, 42, 88]
  const label = trait('label')
  const words = WORDS[label ?? ''] ?? []
  const count = Math.max(Number(trait('keys') ?? 0), words.length)
  const power = trait('power')
  const text = ink(hex)
  const foot = cy + ry
  return (
    <g>
      <Lit round><path d={`M55 0h20l3 ${cy - ry + 12}h-26z`} fill={hex} {...LINE} /></Lit>
      <path d={`M54 ${small ? 24 : 16}h22`} stroke="#000" strokeOpacity=".35" />
      {trait('fold') === 'yes' && <><Lit round><rect x="49" y={cy - ry - 9} width="32" height="12" rx="4" fill={hex} {...LINE} /></Lit><circle cx="65" cy={cy - ry - 3} r="2.8" fill="#9da1aa" stroke="#000" strokeOpacity=".5" strokeWidth=".7" /></>}
      <ellipse cx="65" cy={cy + 1.6} rx={rx + 3} ry={ry + 2.4} fill="#2b2c31" {...LINE} />
      <Lit><ellipse cx="65" cy={cy} rx={rx} ry={ry} fill={hex} {...LINE} /></Lit>
      <ellipse cx="65" cy={cy - 3} rx={rx - 7} ry={ry - 9} fill="url(#k-gloss)" fillOpacity=".4" stroke="#000" strokeOpacity=".13" />
      <Hole x={43} y={cy - ry * 0.62} r={1.4} />
      {trait('playkeys') === 'yes' && [-1, 0, 1].map((i) => {
        const x = 65 + (rx - 5) * Math.cos(i * 0.36)
        const y = cy - 2 + (ry - 6) * Math.sin(i * 0.36)
        return (
          <g key={i}>
            <Key x={x} y={y} w={7.4} h={12} hex={hex} turn={i * 17} />
            {i === 0 ? <path d={`M${x - 1.4} ${y - 2.4}l3.4 2.4l-3.4 2.4z`} fill={text} /> : <path d={i < 0 ? `M${x - 2} ${y}h4M${x} ${y - 2}v4` : `M${x - 2} ${y}h4`} stroke={text} strokeWidth="1.1" />}
          </g>
        )
      })}
      {Array.from({ length: count }, (_, i) => {
        const x = 65 + (i - (count - 1) / 2) * 20
        const y = cy + (ry - 8) * Math.sqrt(1 - ((x - 65) / rx) ** 2)
        const turn = -(i - (count - 1) / 2) * 18
        const round = i === 0 && power === 'round'
        return (
          <g key={i}>
            {round ? <><circle cx={x} cy={y - 1} r="6.4" fill="#000" fillOpacity=".3" /><Key x={x} y={y - 1} w={9.6} h={9.6} hex={hex} /></> : <Key x={x} y={y} w={15} h={6.4} hex={hex} turn={turn} shiny={words[i] === 'ULT'} />}
            {i === 0 && <Power x={x} y={y + 0.8} fill={text} />}
          </g>
        )
      })}
      {trait('nfc') === 'yes' && <Mark x={65} y={cy - 4} size={13} hex={hex} />}
      {words.map((word, i) => word && (
        <text key={word} x="65" y={foot - 20 - (words.length - 1 - i) * 9} textAnchor="middle" fontSize={words.length > 2 ? 7 : 7.6} fontWeight="700" letterSpacing=".3" fill={text}>{word}</text>
      ))}
    </g>
  )
}

/* Ohrhörer. Gezeichnet wird der linke, der rechte ist gespiegelt. */

const Silicone = ({ d }: { d: string }) => <><path d={d} fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="6.4" strokeLinecap="round" /><path d={d} fill="none" stroke="#6d7078" strokeWidth="4.8" strokeLinecap="round" /><path d={d} fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="1.3" strokeLinecap="round" transform="translate(-.8 -1)" /></>

/** Stöpsel aus Silikon mit Schirm und Hals */
const Tip = ({ x = 52, y = 62 }: { x?: number; y?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(32)`}>
    <Lit><rect x="-9" y="-6.5" width="13" height="13" rx="2" fill="#7e828b" {...LINE} /></Lit>
    <Lit><path d="M-1-10.500q12-1 14 10.500q-2 11.5-14 10.500q-3-10.5 0-21z" fill="#5a5d65" {...LINE} /></Lit>
    <ellipse cx="11" cy="0" rx="1.9" ry="4.2" fill="#17181b" />
  </g>
)

function Bud({ trait, hex = '#ffffff' }: Props) {
  const kind = trait('kind')
  if (kind === 'clip')
    return (
      <g>
        <path d="M44 92C68 84 66 34 36 36" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="11.5" strokeLinecap="round" />
        <path d="M44 92C68 84 66 34 36 36" fill="none" stroke={hex} strokeWidth="9" strokeLinecap="round" />
        <path d="M49 82C61 72 58 42 42 38" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.8" strokeLinecap="round" />
        <Lit><circle cx="31" cy="40" r="15" fill={hex} {...LINE} /></Lit>
        <circle cx="29" cy="41" r="7.5" fill="#1c1d21" stroke="#fff" strokeOpacity=".25" strokeWidth=".6" />
        {[25.5, 29, 32.5].flatMap((x) => [38, 41.5, 45].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r=".9" fill="#7d818a" />))}
        <Lit><rect x="16" y="78" width="36" height="27" rx="13" fill={hex} {...LINE} /></Lit>
        <path d="M23 85q4-4 11-4" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    )
  if (kind === 'ring')
    return (
      <g>
        {/* Bei den LinkBuds eine Schlaufe, bei den LinkBuds Open ein spitzer Flügel */}
        {trait('opener') === 'no' ? <Lit><path d="M15 46C13 24 24 6 42 3c7-1 8 6 3 8.5c-8 4-9 11 0 18z" fill={hex} {...LINE} /></Lit> : <Silicone d="M26 40C20 22 40 16 48 28" />}
        <Lit><path fillRule="evenodd" d="M44 62a18 18 0 1 0 .01 0zM44 71.500a8.5 8.5 0 1 1-.01 0z" fill={hex} {...LINE} /></Lit>
        <path d="M31 74q4-8 12-8.5" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.8" strokeLinecap="round" />
        <Lit><circle cx="36" cy="48" r="21" fill={hex} {...LINE} /></Lit>
        <ellipse cx="33" cy="46" rx="14" ry="15" fill="url(#k-gloss)" fillOpacity=".45" />
        <Hole x={38} y={62} r={1.3} />
      </g>
    )
  // Die beiden ältesten sind länglich, der Rest ist rundlich.
  const copper = trait('lid') === 'copper'
  const long = trait('case') === 'long' || copper
  const press = trait('press')
  return (
    <g>
      {trait('wing') === 'yes' && <Silicone d="M20 40C10 12 38 2 52 22" />}
      <Tip x={long ? 54 : 52} />
      {long ? (
        <g transform="rotate(-24 36 46)">
          <Lit><rect x="19" y="16" width="32" height="62" rx="16" fill={hex} {...LINE} /></Lit>
          <rect x="22.5" y="20" width="22" height="54" rx="11" fill="url(#k-gloss)" fillOpacity=".5" stroke={copper ? COPPER : '#000'} strokeOpacity={copper ? 1 : 0.2} strokeWidth={copper ? 1.6 : 1} />
          {copper && <circle cx="33.5" cy="26.5" r="2.3" fill={COPPER} stroke="#000" strokeOpacity=".4" strokeWidth=".5" />}
          {press === 'yes' && <Key x={34} y={64} w={12} h={6} hex={hex} />}
          {press === 'no' && <circle cx="33.5" cy="52" r="8" fill="#000" fillOpacity=".08" stroke="#000" strokeOpacity=".22" />}
        </g>
      ) : (
        <g>
          <Lit><path d="M35 20c16 0 26 11 25 26c-1 15-11 24-26 24s-24-10-24-25s10-25 25-25z" fill={hex} {...LINE} /></Lit>
          {press === 'yes' ? (
            <><circle cx="33" cy="46" r="13.5" fill="#000" fillOpacity=".3" /><Lit><circle cx="32.4" cy="45" r="12.3" fill={hex} stroke="#000" strokeOpacity=".45" /></Lit><path d="M24 40q3-5 8-5.5" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.6" strokeLinecap="round" /></>
          ) : (
            <circle cx="32.5" cy="45" r="15.5" fill={press === 'no' ? 'url(#k-gloss)' : 'none'} fillOpacity=".45" stroke="#000" strokeOpacity={press === 'no' ? 0.22 : 0} />
          )}
          <rect x="41" y="23.5" width="8" height="3.6" rx="1.8" fill="#17181b" stroke="#fff" strokeOpacity=".25" strokeWidth=".4" transform="rotate(38 45 25)" />
        </g>
      )}
      {trait('finish') === 'glossy' && <path d={long ? 'M20 32q3-9 12-12' : 'M17 38q4-12 15-14'} fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="3.2" strokeLinecap="round" />}
    </g>
  )
}

/* Ladecase von vorn: Breite, Höhe von Deckel und Unterteil sowie Rundung */

const CASES: Record<string, { w: number; lid: number; base: number; r: number }> = {
  tube: { w: 116, lid: 22, base: 31, r: 26 },
  small: { w: 92, lid: 26, base: 36, r: 25 },
  square: { w: 78, lid: 32, base: 45, r: 23 },
  large: { w: 104, lid: 32, base: 50, r: 25 },
  long: { w: 126, lid: 20, base: 32, r: 15 },
}

function Case({ trait, hex = '#ffffff', back = false }: Props & { back?: boolean }) {
  const shape = trait('case')
  const look = trait('lid')
  const { w, lid, base, r } = CASES[shape ?? 'small']
  const x = 65 - w / 2
  const y = 80 - (lid + base) / 2
  const seam = y + lid
  const [up, down] = [Math.min(r, lid), Math.min(r, base)]
  const top = `M${x} ${seam}v${up - lid}q0-${up} ${r}-${up}h${w - 2 * r}q${r} 0 ${r} ${up}v${lid - up}z`
  const bottom = `M${x} ${seam}h${w}v${base - down}q0 ${down}-${r} ${down}h-${w - 2 * r}q-${r} 0-${r}-${down}z`
  const cover = look === 'copper' ? COPPER : hex
  return (
    <g>
      <ellipse cx="65" cy={seam + base + 1} rx={w * 0.4} ry="3" fill="#000" fillOpacity=".18" />
      {look === 'clear' && [-1, 1].map((s) => <Lit key={s}><circle cx={65 + s * w * 0.22} cy={seam - 2} r={lid * 0.52} fill={hex} {...LINE} /></Lit>)}
      {look === 'turn' ? (
        <g transform={`translate(5 -4) rotate(9 ${x + w} ${seam})`}><Lit><path d={top} fill={cover} {...LINE} /></Lit><path d={`M${x + 16} ${y + 9}q12-5 26-5`} fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="2" strokeLinecap="round" /></g>
      ) : look === 'clear' ? (
        <><path d={top} fill={hex} fillOpacity=".42" {...LINE} /><path d={top} fill="url(#k-gloss)" /></>
      ) : (
        <Lit><path d={top} fill={cover} {...LINE} /></Lit>
      )}
      {look !== 'turn' && <path d={`M${x + r * 0.55} ${y + up * 0.42}q${r * 0.35}-${up * 0.28} ${r * 0.9}-${up * 0.28}h${w * 0.2}`} fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" />}
      {look === 'turn' && <rect x={x + 6} y={seam - 3.5} width={w - 12} height="5" rx="2.5" fill="#1c1d21" />}
      <Lit><path d={bottom} fill={hex} {...LINE} /></Lit>
      <path d={`M${x + 1.5} ${seam + 1.4}h${w - 3}`} stroke="#fff" strokeOpacity=".35" strokeWidth="1" />
      {back ? (
        <>
          <rect x="56" y={seam - 3.5} width="18" height="7" rx="2" fill={hex} stroke="#000" strokeOpacity=".4" />
          <rect x="57.5" y={seam + base - 13} width="15" height="5.6" rx="2.8" fill="#101114" stroke="#fff" strokeOpacity=".35" strokeWidth=".7" />
          {trait('casebutton') === 'yes' && <Key x={65} y={seam + 13} w={9} h={9} hex={hex} />}
        </>
      ) : (
        <>
          <circle cx="65" cy={seam + 10} r="1.9" fill="#5fd08a" stroke="#000" strokeOpacity=".4" strokeWidth=".7" />
          {/* Beim Case mit drehbarem Deckel sitzt das Zeichen hinten. */}
          {trait('nfc') === 'yes' && look !== 'turn' && <Mark x={65} y={seam + 21} hex={hex} />}
        </>
      )}
      {shape === undefined && <Unknown x={65} y={seam + 28} size={22} />}
    </g>
  )
}

/** `side="main"` zeigt das ganze Gerät, `side="detail"` eine Muschel von der Seite oder das Case. */
export function SonyAudio({ trait, hex = '#ffffff', side }: Props & { side: 'main' | 'detail' }) {
  const kind = trait('kind')
  const band = kind === 'over' || kind === 'on'
  const left = kind === 'clip' ? -9 : kind === 'ring' ? -4 : 0
  if (kind === undefined)
    return <svg viewBox={BOX} aria-hidden="true">{side === 'main' ? <><Headphones trait={trait} hex={hex} /><Unknown x={65} y={112} /></> : <><Buds trait={trait} hex={hex} left={0} /><Unknown x={65} y={140} size={30} /></>}</svg>
  return (
    <svg viewBox={BOX} aria-hidden="true">
      {band ? (side === 'main' ? <Headphones trait={trait} hex={hex} /> : <Cup trait={trait} hex={hex} />) : side === 'main' ? <Buds trait={trait} hex={hex} left={left} /> : <Case trait={trait} hex={hex} />}
    </svg>
  )
}

const Buds = ({ trait, hex, left }: Props & { left: number }) => (
  <g transform={`translate(0 ${trait('kind') === 'clip' ? 6 : 28})`}>
    <g transform={`translate(${left} 0)`}><Bud trait={trait} hex={hex} /></g>
    <g transform={`translate(${130 - left} 0) scale(-1 1)`}><Bud trait={trait} hex={hex} /></g>
  </g>
)

/** Stück vom Bügel, von innen oder von außen */
const Band = ({ children }: { children?: ReactNode }) => (
  <svg viewBox="0 0 120 60" aria-hidden="true">
    <Lit><path d="M4 54Q14 8 60 8t56 46h-22Q88 30 60 30T26 54z" fill={PLAIN} {...LINE} /></Lit>
    <path d="M14 38Q24 14 60 13" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.8" strokeLinecap="round" />
    {children}
  </svg>
)

export function SonyAudioOptionArt({ question, value }: { question: string; value: string }) {
  const cup = (rest: Record<string, string> = {}, box = '14 74 102 70') => <svg viewBox={box} aria-hidden="true"><Cup trait={one(question, value, { kind: 'over', ...rest })} hex={PLAIN} /></svg>
  const bud = (rest: Record<string, string> = {}, box = '0 6 76 78') => <svg viewBox={box} aria-hidden="true"><Bud trait={one(question, value, { kind: 'buds', ...rest })} hex={PLAIN} /></svg>
  const box = (rest: Record<string, string> = {}, back = false) => <svg viewBox="0 27 130 98" aria-hidden="true"><Case trait={one(question, value, { case: 'small', lid: 'plain', ...rest })} hex={PLAIN} back={back} /></svg>
  switch (question) {
    case 'kind':
      if (value === 'over' || value === 'on') return <svg viewBox="4 8 122 122" aria-hidden="true"><Headphones trait={one('kind', value)} hex={PLAIN} /></svg>
      return bud({ press: 'no' }, value === 'buds' ? undefined : value === 'ring' ? '4 14 70 88' : '6 18 62 92')
    case 'label':
      return cup({}, '22 102 86 41')
    case 'keys':
      return cup()
    case 'power':
      return cup({ keys: '2' })
    case 'nfc':
      return <svg viewBox="10 30 110 116" aria-hidden="true"><Cup trait={one('nfc', value, { kind: 'over' })} hex={PLAIN} /></svg>
    case 'portside':
      return (
        <svg viewBox="4 8 122 126" aria-hidden="true">
          <Headphones trait={one('kind', 'over')} hex={PLAIN} />
          {[{ x: 27.5, side: 'right', name: 'R' }, { x: 102.5, side: 'left', name: 'L' }].map(({ x, side, name }) => (
            <g key={side}>
              <circle cx={x} cy="94" r="9" fill="#fff" stroke="#000" strokeOpacity=".35" />
              <text x={x} y="98.5" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#24262b">{name}</text>
              {side === value && <><path d={`M${x} 121v11`} stroke="#5d616b" strokeWidth="3.4" /><rect x={x - 5} y="117" width="10" height="8" rx="2" fill="#17181b" stroke="#fff" strokeOpacity=".4" strokeWidth=".7" /></>}
            </g>
          ))}
        </svg>
      )
    case 'playkeys':
      return cup({}, '10 30 104 116')
    case 'fold':
      return value === 'no' ? <svg viewBox="4 8 122 122" aria-hidden="true"><Headphones trait={one('kind', 'over')} hex={PLAIN} /></svg> : (
        <svg viewBox="4 8 122 122" aria-hidden="true">
          <path d="M23 82C15 0 115 0 107 82" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="13" />
          <path d="M23 82C15 0 115 0 107 82" fill="none" stroke={PLAIN} strokeWidth="10.5" />
          <path d="M22 50C29 3 101 3 108 50" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.8" strokeLinecap="round" />
          {[0, 1].map((side) => (
            <g key={side} transform={side ? 'translate(130 0) scale(-1 1)' : undefined}>
              <g transform={side ? 'translate(0 -6)' : 'translate(0 8)'}>
                <Cushion x={47} y={72} rx={25} ry={16} />
                <Lit><ellipse cx="46" cy="80" rx="26" ry="16" fill={PLAIN} {...LINE} /></Lit>
              </g>
              <Lit><rect x="16" y="78" width="14" height="11" rx="4" fill={PLAIN} {...LINE} /></Lit>
              <circle cx="23" cy="83.5" r="2.6" fill="#8b8e96" stroke="#000" strokeOpacity=".5" strokeWidth=".7" />
            </g>
          ))}
        </svg>
      )
    case 'jack':
      return (
        <svg viewBox="0 0 104 46" aria-hidden="true">
          <Lit><rect x="3" y="6" width="98" height="34" rx="17" fill={PLAIN} {...LINE} /></Lit>
          <rect x="24" y="19" width="20" height="8" rx="4" fill="#101114" stroke="#fff" strokeOpacity=".5" />
          {value === 'yes' && <><circle cx="70" cy="23" r="8" fill="#8b8e96" /><circle cx="70" cy="23" r="8" fill="url(#k-ring)" /><circle cx="70" cy="23" r="5.4" fill="#101114" /></>}
        </svg>
      )
    case 'port':
      return (
        <svg viewBox="0 0 104 46" aria-hidden="true">
          <Lit><rect x="3" y="6" width="98" height="34" rx="17" fill={PLAIN} {...LINE} /></Lit>
          {value === 'usbc'
            ? <><rect x="34" y="16" width="36" height="14" rx="7" fill="#101114" stroke="#8b8e96" strokeWidth="1.8" /><rect x="42" y="21.5" width="20" height="3" rx="1" fill="#6a6d75" /></>
            : <><path d="M37 16h30q2 0 2 2v5l-6 7H41l-6-7v-5q0-2 2-2z" fill="#101114" stroke="#8b8e96" strokeWidth="1.8" /><rect x="43" y="19.5" width="18" height="3" rx="1" fill="#6a6d75" /></>}
        </svg>
      )
    case 'padding':
      return <Band>{value === 'yes' && <><path d="M29 50Q36 33 60 33t31 17" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="13" strokeLinecap="round" /><path d="M29 50Q36 33 60 33t31 17" fill="none" stroke="#3b3d43" strokeWidth="11" strokeLinecap="round" /><path d="M32 44Q40 30 60 30" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="1.8" strokeLinecap="round" /></>}</Band>
    case 'logo':
      return (
        <svg viewBox="0 0 104 46" aria-hidden="true" textAnchor="middle" fontSize="20" fontWeight="700" letterSpacing="2">
          <Lit><rect x="3" y="6" width="98" height="34" rx="9" fill={PLAIN} {...LINE} /></Lit>
          {value === 'engraved' ? <><text x="53.2" y="31.3" fill="#fff">Abc</text><text x="51.7" y="29.5" fill="#6f747f">Abc</text><text x="52.4" y="30.3" fill="#b9bfca">Abc</text></> : <text x="52" y="30" fill="#24262b">Abc</text>}
        </svg>
      )
    case 'wing':
      return bud({ press: 'no' })
    case 'press':
      return bud()
    case 'finish':
      return bud({ press: 'no' })
    case 'case':
    case 'lid':
      return box(question === 'lid' ? { case: value === 'turn' || value === 'copper' ? 'large' : 'tube' } : {})
    case 'casebutton':
      return box({}, true)
    case 'opener':
      return (
        <svg viewBox="16 32 98 98" aria-hidden="true">
          <Case trait={one('case', 'square', { lid: 'plain' })} hex={PLAIN} />
          {value === 'yes' && <Key x={65} y={72.5} w={20} h={7} hex={PLAIN} />}
        </svg>
      )
    default:
      return null
  }
}
