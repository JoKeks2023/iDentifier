import type { ReactNode } from 'react'
import { Lit } from './kit'

type Trait = (id: string) => string | undefined
type Props = { trait: Trait; hex: string }

const LINE = { stroke: '#000', strokeOpacity: 0.3, strokeWidth: 1.5, strokeLinejoin: 'round' as const }
const DARK = '#17181b'
const Unknown = ({ x, y }: { x: number; y: number }) => <text x={x} y={y} textAnchor="middle" fontSize="30" fontWeight="600" fill="#fff" stroke="#0c0c0e" strokeOpacity=".55" strokeWidth="2.5" paintOrder="stroke">?</text>
const Screen = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="2" fill="url(#k-sky)" />
    <path d={`M${x} ${y + h * 0.7}q${w * 0.4}-${h * 0.36} ${w} ${h * 0.06}v${h * 0.24}h-${w}z`} fill="url(#k-wave)" />
  </g>
)

/** iMac G3 und eMac: vorne hell, außen farbig */
const Tube = ({ trait, hex }: Props) => (
  <g>
    <Lit><path d="M44 20q56-16 112 0 20 8 22 44 2 42-12 72-66 16-132 0-14-30-12-72 2-36 22-44z" fill={hex} {...LINE} /></Lit>
    <path d="M52 26q48-11 96 0 11 4 12 26 2 26-3 44-57 12-114 0-5-18-3-44 1-22 12-26z" fill="#f6f7f8" {...LINE} />
    <Screen x={56} y={34} w={88} h={56} />
    {trait('cd') === 'slot' && <rect x="66" y="117" width="68" height="3.4" rx="1.7" fill={DARK} />}
    {trait('cd') === 'tray' && <rect x="64" y="111" width="72" height="13" rx="4" fill="#f6f7f8" fillOpacity=".75" {...LINE} />}
    {[50, 150].map((x) => <circle key={x} cx={x} cy="120" r="7" fill="#fff" fillOpacity=".5" {...LINE} />)}
  </g>
)

const LAMP: Record<string, [number, number]> = { '15': [92, 70], '17': [116, 73], '20': [132, 84] }
const Lamp = ({ trait, hex }: Props) => {
  const [w, h] = LAMP[trait('size') ?? '15']
  return (
    <g>
      <Lit><path d="M50 150a50 46 0 0 1 100 0q0 4-5 4H55q-5 0-5-4z" fill={hex} {...LINE} /></Lit>
      <path d="M100 108V70" stroke="#a9adb5" strokeWidth="7" strokeLinecap="round" />
      <rect x="76" y="132" width="48" height="8" rx="3" fill="none" stroke="#000" strokeOpacity=".25" />
      <rect x={100 - w / 2} y="5" width={w} height={h} rx="5" fill="#eef1f4" fillOpacity=".95" {...LINE} />
      <Lit><rect x={105 - w / 2} y="10" width={w - 10} height={h - 10} rx="3" fill={hex} /></Lit>
      <Screen x={108 - w / 2} y={13} w={w - 16} h={h - 16} />
    </g>
  )
}

const Tower = ({ trait, hex }: Props) => {
  const front = trait('front')
  const mark = '#000'
  return (
    <g>
      <path d="M62 26q-6-18 8-20h60q14 2 8 20M62 134q-6 18 8 20h60q14-2 8-20" fill="none" stroke="#000" strokeOpacity=".3" strokeWidth="11" />
      <path d="M62 26q-6-18 8-20h60q14 2 8 20M62 134q-6 18 8 20h60q14-2 8-20" fill="none" stroke={front === 'g3' ? '#eef4f8' : '#dfe2e6'} strokeWidth="8.5" />
      <Lit><rect x="54" y="20" width="92" height="120" rx="9" fill={hex} {...LINE} /></Lit>
      {front === 'mirror' ? (
        <g>
          {[30, 47].map((y) => <rect key={y} x="66" y={y} width="68" height="13" rx="2" fill="#eef3f8" stroke={mark} strokeOpacity=".4" />)}
          {[70, 90, 110, 130].map((x) => <circle key={x} cx={x} cy="77" r="6" fill={DARK} fillOpacity=".75" />)}
        </g>
      ) : (
        <g>
          <rect x="66" y="30" width="68" height="13" rx="3" fill="#fff" fillOpacity={front === 'silver' ? 0.15 : 0.4} stroke={mark} strokeOpacity=".3" />
          {front !== 'silver' && <rect x="66" y="47" width="68" height="13" rx="3" fill="#fff" fillOpacity=".3" stroke={mark} strokeOpacity=".3" />}
        </g>
      )}
      {front === 'g3' ? <text x="100" y="117" textAnchor="middle" fontSize="38" fontWeight="600" fill="#fff" fillOpacity=".85">G3</text> : <circle cx="100" cy="106" r={front === 'silver' ? 16 : 10} fill="#000" fillOpacity=".16" stroke={mark} strokeOpacity=".25" />}
      {front === undefined && <Unknown x={100} y={84} />}
    </g>
  )
}

const Cube = ({ hex }: Props) => (
  <g>
    <path d="M52 20h96l8 12v122h-10V132H54v22H44V32z" fill="#eaf1f6" fillOpacity=".75" {...LINE} />
    <Lit><rect x="56" y="34" width="88" height="96" rx="4" fill={hex} {...LINE} /></Lit>
    <path d="M56 34l8-10h72l8 10z" fill="#e4e7ea" {...LINE} />
    <rect x="76" y="28" width="48" height="2.6" rx="1.3" fill={DARK} />
    <circle cx="100" cy="84" r="9" fill="#000" fillOpacity=".12" />
  </g>
)

const BOOK: Record<string, number> = { '12': 0.86, '14': 0.94, '15': 0.98, '17': 1.06 }
const Book = ({ trait, hex }: Props) => {
  const shell = trait('shell')
  const s = BOOK[trait('size') ?? '14']
  const at = `translate(${100 - 100 * s} ${84 - 84 * s}) scale(${s})`
  if (shell === 'clam')
    // Zugeklappt von oben, so erkennt man es am besten
    return (
      <g transform={at}>
        <path d="M70 18q30-14 60 0" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="10" strokeLinecap="round" />
        <path d="M70 18q30-14 60 0" fill="none" stroke={hex} strokeWidth="7.5" strokeLinecap="round" />
        <Lit><path d="M46 22q54-10 108 0 24 6 28 52 4 44-14 66-68 14-136 0-18-22-14-66 4-46 28-52z" fill={hex} {...LINE} /></Lit>
        <path d="M66 24q34-6 68 0 6 56-4 119-30 4-60 0-10-63-4-119z" fill="#f4f6f8" fillOpacity=".92" {...LINE} />
        <Lit><circle cx="100" cy="80" r="11" fill={hex} /></Lit>
      </g>
    )
  const titan = trait('frame') === 'titan'
  const curved = shell === 'curved'
  const keys = shell === 'white' ? '#fff' : titan || curved ? '#2b2c30' : '#e9ebee'
  return (
    <g transform={at}>
      <Lit><rect x="28" y="8" width="144" height="98" rx={curved ? 14 : 6} fill={hex} {...LINE} /></Lit>
      <Screen x={37} y={16} w={126} h={80} />
      <Lit><path d="M26 108h148l16 38q2 6-6 6H16q-8 0-6-6z" fill={hex} {...LINE} /></Lit>
      {[114, 119.5, 125].map((y, i) => <path key={y} d={`M${38 - i * 2} ${y}h${124 + i * 4}`} stroke="#000" strokeOpacity=".3" strokeWidth="4.8" />)}
      {[114, 119.5, 125].map((y, i) => <path key={y} d={`M${38 - i * 2} ${y}h${124 + i * 4}`} stroke={keys} strokeWidth="4" strokeDasharray="8.4 1.4" />)}
      <path d="M80 131h40l2 11H78zM78.5 145h43" fill="#fff" fillOpacity=".25" stroke="#000" strokeOpacity=".3" />
      {shell === undefined && <Unknown x={100} y={66} />}
    </g>
  )
}

const LOOKS: Record<string, (p: Props) => ReactNode> = { tube: Tube, lamp: Lamp, tower: Tower, cube: Cube, laptop: Book }

export function Retro({ trait, hex = '#ffffff' }: { trait: Trait; hex?: string }) {
  const Look = LOOKS[trait('look') ?? '']
  return <svg viewBox="0 0 200 160" aria-hidden="true">{Look ? <Look trait={trait} hex={hex} /> : <><Tube trait={trait} hex={hex} /><Unknown x={100} y={74} /></>}</svg>
}

/** Kleine Zeichnung zu einer Antwortmöglichkeit, falls es eine gibt. */
export function RetroOptionArt({ question, value }: { question: string; value: string }) {
  if (question === 'look') {
    const hex: Record<string, string> = { tube: '#4aa3c0', lamp: '#fff', tower: '#9da3ad', cube: '#c4c7cc', laptop: '#e3e5e9' }
    const typical: Record<string, string> = { look: value, shell: 'white', front: 'graphite', cd: 'slot' }
    return <Retro trait={(id) => typical[id]} hex={hex[value]} />
  }
  if (question === 'shell') {
    const hex: Record<string, string> = { clam: '#f28a2e', white: '#fdfdfc', curved: '#3a3a3e', metal: '#c9ccd1' }
    return <Retro trait={(id) => ({ look: 'laptop', shell: value }[id])} hex={hex[value]} />
  }
  if (question === 'front') return <Retro trait={(id) => ({ look: 'tower', front: value }[id])} hex={{ g3: '#4d8fc0', graphite: '#777b83' }[value] ?? '#c0c4ca'} />
  return null
}
