import { OptionArt } from './Phone'
import { Lit } from './kit'

type Trait = (id: string) => string | undefined

const LINE = { stroke: '#000', strokeOpacity: 0.3, strokeWidth: 1.5 }
const DARK = '#17181b'
const range = (n: number) => Array.from({ length: n }, (_, i) => i)

function Remote({ kind }: { kind?: string }) {
  const body = { white: '#fbfbfa', alu: '#d9dadc', glass: '#26262a', pad: '#d9dadc' }[kind ?? '']
  if (!body) return null
  const [w, h] = { white: [22, 78], alu: [19, 116], glass: [28, 116], pad: [27, 122] }[kind!]!
  const y = 80 - h / 2
  const dot = (cx: number, cy: number, r = 3.4) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill={kind === 'glass' ? '#3c3d42' : DARK} stroke="#000" strokeOpacity=".25" strokeWidth=".6" />
  return (
    <g>
      <rect x={-w / 2} y={y} width={w} height={h} rx={kind === 'white' ? 6 : 5} fill={body} {...LINE} />
      {kind === 'white' && <><circle cx="0" cy={y + 17} r="7.5" fill="#d8dadf" /><circle cx="0" cy={y + 17} r="2.8" fill="#fbfbfa" /><circle cx="0" cy={y + 34} r="2.6" fill="#c3c6cd" /></>}
      {kind === 'alu' && <><circle cx="0" cy={y + 17} r="7.5" fill={DARK} /><circle cx="0" cy={y + 17} r="3" fill={body} />{dot(-4, y + 33, 2.8)}{dot(4, y + 33, 2.8)}</>}
      {kind === 'glass' && <><path d={`M${-w / 2 + 1} ${y + 44}V${y + 6}q0-5 5-5h${w - 12}q5 0 5 5v38z`} fill="#55575e" />{[50, 62, 74].flatMap((dy) => [dot(-6, y + dy), dot(6, y + dy)])}</>}
      {kind === 'pad' && <><circle cx="0" cy={y + 25} r="10" fill={DARK} /><circle cx="0" cy={y + 25} r="5.5" fill="#35363b" />{[45, 57, 69].flatMap((dy) => [dot(-6, y + dy), dot(6, y + dy)])}<circle cx="7" cy={y + 7} r="1.8" fill={DARK} /></>}
    </g>
  )
}

export function AppleTv({ trait, hex = '#ffffff' }: { trait: Trait; hex?: string }) {
  const box = trait('box')
  const [w, h] = { silver: [150, 20], flat: [94, 22], tall: [94, 34], small: [88, 30] }[box ?? ''] ?? [94, 30]
  const remote = trait('remote')
  const x = remote ? 8 : 100 - w / 2
  const y = 118 - h
  const light = trait('light')
  return (
    <svg viewBox="0 0 200 160" aria-hidden="true">
      <Lit><path d={`M${x + 4} ${y + 4}L${x + 16} ${y - 24}q2-4 6-4h${w - 44}q4 0 6 4L${x + w - 4} ${y + 4}z`} fill={hex} {...LINE} /></Lit>
      <path d={`M${x + 4} ${y + 4}L${x + 16} ${y - 24}q2-4 6-4h${w - 44}q4 0 6 4L${x + w - 4} ${y + 4}z`} fill="#fff" fillOpacity=".12" />
      <Lit><rect x={x} y={y} width={w} height={h} rx="7" fill={hex} {...LINE} /></Lit>
      {light && <circle cx={light === 'center' ? x + w / 2 : x + w - 12} cy={y + h / 2} r="2" fill="#fff" />}
      {box === undefined && <text x={x + w / 2} y={y + h / 2 + 10} textAnchor="middle" fontSize="28" fontWeight="600" fill="#fff" stroke="#0c0c0e" strokeOpacity=".55" strokeWidth="2.5" paintOrder="stroke">?</text>}
      {remote && <g transform={`translate(${box === 'silver' ? 182 : 150} 0)`}><Remote kind={remote} /></g>}
    </svg>
  )
}

const MESH = range(9)

export function HomePod({ trait, hex = '#ffffff' }: { trait: Trait; hex?: string }) {
  const body = trait('body')
  const mini = body === 'mini'
  const shape = mini ? 'M66 60q34-9 68 0 15 12 15 34t-15 34q-34 9-68 0-15-12-15-34t15-34z' : 'M64 18q36-8 72 0 12 5 12 24v76q0 19-12 24-36 8-72 0-12-5-12-24V42q0-19 12-24z'
  const [top, bottom, cy, rx] = mini ? [68, 124, 59, 30] : [30, 136, 19, 32]
  const glow = trait('glow') === 'yes'
  return (
    <svg viewBox="0 0 200 160" aria-hidden="true">
      <Lit><path d={shape} fill={hex} {...LINE} /></Lit>
      {trait('twotone') === 'yes' && <path d={shape} fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="7" strokeDasharray="2 3" transform="translate(12 11.3) scale(.88)" />}
      {MESH.map((i) => {
        const y = top + ((bottom - top) / 8) * i
        return <path key={i} d={`M${mini ? 56 : 54} ${y}q44 7 ${mini ? 88 : 92} 0`} fill="none" stroke="#000" strokeOpacity=".22" strokeWidth="2" strokeDasharray="3 3" strokeDashoffset={i % 2 ? 3 : 0} />
      })}
      <ellipse cx="100" cy={cy} rx={rx} ry="7" fill={DARK} stroke="#000" strokeOpacity=".4" />
      <ellipse cx="100" cy={cy} rx={glow ? 26 : 13} ry={glow ? 5.4 : 3.4} fill={glow ? '#ff7ab8' : '#8fb4ee'} />
      {glow && <ellipse cx="94" cy={cy} rx="14" ry="3.4" fill="#7ab8ff" />}
      {body === undefined && <text x="100" y="98" textAnchor="middle" fontSize="38" fontWeight="600" fill="#fff" stroke="#0c0c0e" strokeOpacity=".55" strokeWidth="2.5" paintOrder="stroke">?</text>}
    </svg>
  )
}

function Ports({ value }: { value: string }) {
  const list: Record<string, string[]> = {
    hdmi: ['hdmi'], eth: ['hdmi', 'eth'], usbc: ['hdmi', 'usbc', 'eth'], optical: ['hdmi', 'micro', 'optical', 'eth'], component: ['eth', 'hdmi', 'rca'],
  }
  const width: Record<string, number> = { hdmi: 26, eth: 18, usbc: 13, micro: 11, optical: 11, rca: 38 }
  const ports = list[value]
  const total = ports.reduce((s, p) => s + width[p], 0) + (ports.length - 1) * 6
  let x = 60 - total / 2
  return (
    <svg viewBox="0 0 120 46" aria-hidden="true">
      <rect x="1" y="4" width="118" height="38" rx="8" fill="#dfe3ea" stroke="#55585f" strokeWidth="2" />
      {ports.map((p) => {
        const at = x
        x += width[p] + 6
        if (p === 'rca') return <g key={p}>{['#2f9e44', '#2b6cb0', '#c92a2a'].map((f, i) => <circle key={f} cx={at + 6 + i * 13} cy="23" r="4.2" fill="#fff" stroke={f} strokeWidth="3" />)}</g>
        const h = { hdmi: 10, eth: 15, usbc: 5, micro: 5, optical: 11 }[p]!
        return <rect key={p} x={at} y={23 - h / 2} width={width[p]} height={h} rx={p === 'usbc' ? 2.5 : 1.5} fill={DARK} />
      })}
    </svg>
  )
}

/** Kleine Zeichnung zu einer Antwortmöglichkeit, falls es eine gibt. */
export function AppleTvOptionArt({ question, value }: { question: string; value: string }) {
  if (question === 'box') return <AppleTv trait={(id) => (id === 'box' ? value : undefined)} hex={value === 'silver' ? '#d9dce2' : '#3a3b40'} />
  if (question === 'ports') return <Ports value={value} />
  if (question === 'remote') return <svg viewBox="-60 14 120 132" aria-hidden="true"><Remote kind={value} /></svg>
  if (question === 'charge') return <OptionArt question="connector" value={value} />
  return null
}

export function HomePodOptionArt({ question, value }: { question: string; value: string }) {
  return question === 'body' ? <HomePod trait={(id) => (id === 'body' ? value : undefined)} hex="#e6e7ea" /> : null
}
