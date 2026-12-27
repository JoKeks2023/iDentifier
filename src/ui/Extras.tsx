import type { ReactNode } from 'react'
import { OptionArt } from './Phone'
import { Lit } from './kit'

type Trait = (id: string) => string | undefined
type Props = { trait: Trait; hex: string }

const LINE = { stroke: '#000', strokeOpacity: 0.3, strokeWidth: 1.5, strokeLinejoin: 'round' as const }
const DARK = '#17181b'
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
/** Weiße Oberseite, das Metall darunter zeigt die Farbe */
const topOf = (hex: string) => (['#2a2a2d', '#5b5c61'].includes(hex) ? '#3a3a3e' : '#fbfbfa')

const Pencil = ({ trait, hex }: Props) => {
  const end = trait('end')
  const text = { pencil: 'Pencil', pro: 'Pencil Pro' }[trait('pencilText') ?? '']
  return (
    <g transform="rotate(-14 100 80)">
      <path d="M30 71L10 80l20 9z" fill="#f1f1f0" {...LINE} />
      <Lit><path d={`M30 71h152q8 0 8 9t-8 9H30z`} fill={hex} {...LINE} /></Lit>
      {end !== 'cap' && end && <path d="M31 75h150" stroke="#000" strokeOpacity=".12" strokeWidth="2" />}
      {end === 'cap' && <path d="M160 71v18M166 71v18" stroke="#b4b7bd" strokeWidth="4" />}
      {end === 'slide' && <path d="M158 71v18" stroke="#000" strokeOpacity=".55" strokeWidth="2" />}
      {text && <text x="136" y="84" textAnchor="middle" fontSize="10" fontWeight="600" fill="#8d9098">{text}</text>}
    </g>
  )
}

const Tag = ({ trait }: Props) => {
  const text = trait('tagText')
  return (
    <g>
      <circle cx="78" cy="84" r="58" fill="#fbfbfa" {...LINE} />
      <circle cx="122" cy="80" r="58" fill="#d5d8dd" {...LINE} />
      <circle cx="122" cy="80" r="50" fill="#e6e8ec" stroke="#000" strokeOpacity=".15" />
      {text && (
        <g>
          <path id="tag-ring" d="M84 80a38 38 0 0 1 76 0a38 38 0 0 1-76 0" fill="none" />
          <text fontSize={text === 'caps' ? 8.6 : 9} fontWeight="600" fill="#5d6068"><textPath href="#tag-ring">{text === 'caps' ? 'FIND MY · NFC · IP67 · BLUETOOTH LE' : 'Designed by Apple in California'}</textPath></text>
        </g>
      )}
      <circle cx="122" cy="80" r="9" fill="#a9adb5" />
    </g>
  )
}

const Mouse = ({ trait, hex }: Props) => {
  const old = trait('ball') === 'yes'
  return (
    <g>
      {trait('power') === 'cable' && <path d="M100 20q0-14 30-14" fill="none" stroke="#cfd2d8" strokeWidth="4" strokeLinecap="round" />}
      <Lit><rect x="62" y="16" width="76" height="136" rx={old ? 38 : 34} fill={hex} {...LINE} /></Lit>
      <rect x="65" y="18" width="70" height="130" rx={old ? 35 : 31} fill={topOf(hex)} />
      {old ? <circle cx="100" cy="46" r="5" fill="#8d9098" /> : <circle cx="100" cy="126" r="5" fill="#a9adb5" />}
    </g>
  )
}

const Trackpad = ({ trait, hex }: Props) => {
  const old = trait('power') === 'cells'
  const r = trait('radius') === 'round' ? 13 : 5
  return (
    <g>
      <Lit><rect x="20" y="24" width="160" height="118" rx={old ? 7 : r} fill={hex} {...LINE} /></Lit>
      {old ? <rect x="20" y="24" width="160" height="13" rx="6" fill="#000" fillOpacity=".14" /> : <rect x="22" y="25" width="156" height="114" rx={r - 1} fill={topOf(hex)} />}
    </g>
  )
}

const Keyboard = ({ trait, hex }: Props) => {
  const pad = trait('numpad') === 'yes'
  const w = pad ? 188 : 142
  const x = 100 - w / 2
  const plastic = trait('body') === 'plastic'
  const dark = hex === '#5b5c61'
  const corner = trait('corner')
  const main = pad ? 128 : w - 12
  return (
    <g>
      {trait('power') === 'cable' && <path d="M100 50q0-22 26-26" fill="none" stroke="#cfd2d8" strokeWidth="3.5" strokeLinecap="round" />}
      <Lit><rect x={x} y="46" width={w} height="68" rx={plastic ? 5 : 7} fill={hex} {...LINE} /></Lit>
      {range(5).map((r) => (
        <g key={r} strokeWidth={r === 0 ? 6 : 9.6} strokeDasharray="8.4 1.5">
          <path d={`M${x + 6} ${r === 0 ? 54 : 52.5 + r * 11.3}h${main}`} stroke="#000" strokeOpacity=".3" />
          <path d={`M${x + 6} ${r === 0 ? 53.6 : 52 + r * 11.3}h${main}`} stroke={dark ? '#232326' : '#fff'} />
          {pad && <path d={`M${x + 140} ${r === 0 ? 54 : 52.5 + r * 11.3}h42`} stroke="#000" strokeOpacity=".3" />}
          {pad && <path d={`M${x + 140} ${r === 0 ? 53.6 : 52 + r * 11.3}h42`} stroke={dark ? '#232326' : '#fff'} />}
        </g>
      ))}
      {corner === 'touch' && <circle cx={x + (pad ? 178 : w - 11)} cy="53.6" r="2.6" fill="#8d9098" />}
    </g>
  )
}

const Headset = ({ trait, hex }: Props) => {
  const dual = trait('band') === 'dual'
  return (
    <g>
      <path d="M28 66Q100-34 172 66" fill="none" stroke="#000" strokeOpacity=".3" strokeWidth={dual ? 15 : 27} />
      <path d="M28 66Q100-34 172 66" fill="none" stroke="#c9ccd2" strokeWidth={dual ? 12.5 : 24} strokeDasharray="3 1.2" />
      {dual && <path d="M40 62Q100 6 160 62" fill="none" stroke="#b2b6be" strokeWidth="11" strokeDasharray="3 1.2" />}
      <Lit><path d="M24 66q76-20 152 0 16 6 12 42-6 34-42 34-24 0-34-16-6-9-12-9t-12 9q-10 16-34 16-36 0-42-34-4-36 12-42z" fill={hex} {...LINE} /></Lit>
      <path d="M31 73q69-17 138 0 11 5 8 33-5 27-32 27-19 0-28-14-9-12-17-12t-17 12q-9 14-28 14-27 0-32-27-3-28 8-33z" fill={DARK} />
      <path d="M44 82q50-11 90-6-60 4-92 28z" fill="#fff" fillOpacity=".16" />
    </g>
  )
}

const THINGS: Record<string, (p: Props) => ReactNode> = { pencil: Pencil, tag: Tag, mouse: Mouse, trackpad: Trackpad, keyboard: Keyboard, headset: Headset }

export function Extra({ trait, hex = '#ffffff' }: { trait: Trait; hex?: string }) {
  const Thing = THINGS[trait('thing') ?? '']
  return (
    <svg viewBox="0 0 200 160" aria-hidden="true">
      {Thing ? <Thing trait={trait} hex={hex} /> : (
        <>
          <g transform="translate(-34 26) scale(.8)"><Mouse trait={trait} hex="#ffffff" /></g>
          <g transform="translate(72 34) scale(.62)"><Tag trait={trait} hex="#ffffff" /></g>
          <g transform="translate(0 -38)"><Pencil trait={trait} hex="#ffffff" /></g>
        </>
      )}
    </svg>
  )
}

const TYPICAL: Record<string, Record<string, string>> = {
  end: { thing: 'pencil' }, tagText: { thing: 'tag' }, numpad: { thing: 'keyboard', body: 'metal' }, radius: { thing: 'trackpad', power: 'usbc' }, band: { thing: 'headset' }, pencilText: { thing: 'pencil', end: 'plain' },
}

/** Kleine Zeichnung zu einer Antwortmöglichkeit, falls es eine gibt. */
export function ExtraOptionArt({ question, value }: { question: string; value: string }) {
  if (question === 'thing') return <Extra trait={(id) => (id === 'thing' ? value : undefined)} hex="#e3e5e9" />
  if (question === 'power' && ['usbc', 'lightning'].includes(value)) return <OptionArt question="connector" value={value} />
  if (question === 'corner')
    return (
      <svg viewBox="0 0 60 44" aria-hidden="true" fill="none" stroke="#2b2c30" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="2" width="44" height="40" rx="8" fill="#fbfbfa" stroke="#55585f" strokeWidth="2" />
        {value === 'touch' && <circle cx="30" cy="22" r="11" fill="#d9dce2" />}
        {value === 'lock' && <><rect x="22" y="21" width="16" height="12" rx="2.5" fill="#2b2c30" /><path d="M25 21v-4a5 5 0 0 1 10 0v4" /></>}
        {value === 'eject' && <><path d="M21 25l9-11 9 11z" fill="#2b2c30" /><path d="M21 31h18" /></>}
      </svg>
    )
  const typical = TYPICAL[question]
  return typical ? <Extra trait={(id) => (id === question ? value : typical[id])} hex="#f4f5f6" /> : null
}
