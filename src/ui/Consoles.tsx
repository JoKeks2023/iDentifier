import type { ReactNode } from 'react'
import { Lit } from './kit'

type Trait = (id: string) => string | undefined
type Props = { trait: Trait; hex: string }

const LINE = { stroke: '#000', strokeOpacity: 0.32, strokeWidth: 1.5, strokeLinejoin: 'round' as const }
const DARK = '#1b1c1f'
const GLASS = 'url(#k-sky)'
const WAVE = 'url(#k-wave)'
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const Unknown = ({ x = 100, y = 92, size = 36 }: { x?: number; y?: number; size?: number }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight="600" fill="#fff" stroke="#0c0c0e" strokeOpacity=".55" strokeWidth="2.5" paintOrder="stroke">?</text>
)
const Box = ({ x, y, w, h, r = 3, fill }: { x: number; y: number; w: number; h: number; r?: number; fill: string }) => <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} {...LINE} />
const Dot = ({ x, y, r = 3, fill = DARK }: { x: number; y: number; r?: number; fill?: string }) => <circle cx={x} cy={y} r={r} fill={fill} stroke="#000" strokeOpacity=".35" strokeWidth=".8" />
const Pad = ({ x, y, s = 6, fill = DARK }: { x: number; y: number; s?: number; fill?: string }) => <path d={`M${x - s / 3} ${y - s}h${(2 * s) / 3}v${(2 * s) / 3}h${(2 * s) / 3}v${(2 * s) / 3}h-${(2 * s) / 3}v${(2 * s) / 3}h-${(2 * s) / 3}v-${(2 * s) / 3}h-${(2 * s) / 3}v-${(2 * s) / 3}h${(2 * s) / 3}z`} fill={fill} />
const Four = ({ x, y, d = 6, r = 2.8, fill = DARK }: { x: number; y: number; d?: number; r?: number; fill?: string }) => <>{[[0, -d], [d, 0], [0, d], [-d, 0]].map(([dx, dy]) => <Dot key={`${dx}${dy}`} x={x + dx} y={y + dy} r={r} fill={fill} />)}</>
/** Bildschirm mit schwarzem Rand; b = Randbreite */
const Screen = ({ x, y, w, h, b = 4, mono }: { x: number; y: number; w: number; h: number; b?: number; mono?: boolean }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="3" fill={DARK} />
    <rect x={x + b} y={y + b} width={w - 2 * b} height={h - 2 * b} fill={mono ? '#a9b36a' : GLASS} />
    <path d={`M${x + b} ${y + h * 0.66}q${(w - 2 * b) * 0.4}-${h * 0.25} ${w - 2 * b} ${h * 0.05}v${h * 0.29 - b}h-${w - 2 * b}z`} fill={mono ? '#7f8a45' : WAVE} />
  </g>
)
const Lines = ({ x, y, w, n, gap }: { x: number; y: number; w: number; n: number; gap: number }) => <>{range(n).map((i) => <path key={i} d={`M${x} ${y + i * gap}h${w}`} stroke="#000" strokeOpacity=".3" strokeWidth="1.4" />)}</>

// ---------- Zum Mitnehmen ----------

function GameBoy({ trait, hex }: Props) {
  const color = trait('lcd') === 'yes'
  const button = color ? '#33343a' : '#9b2c5a'
  return (
    <g>
      <Lit><path d="M58 6h84q5 0 5 5v124q0 19-19 19H58q-5 0-5-5V11q0-5 5-5z" fill={hex} {...LINE} /></Lit>
      <rect x="61" y="16" width="78" height="60" rx="6" fill={color ? DARK : '#6c6f7a'} />
      <Screen x={72} y={21} w={56} h={50} b={3} mono={trait('lcd') === 'no'} />
      <Pad x={74} y={101} s={11} />
      <Dot x={113} y={106} r={6.5} fill={button} />
      <Dot x={130} y={97} r={6.5} fill={button} />
      {[82, 97].map((x) => <path key={x} d={`M${x} 131l9-5`} stroke="#4b4d55" strokeWidth="4" strokeLinecap="round" />)}
      {range(5).map((i) => <path key={i} d={`M${113 + i * 5.5} 145l7-13`} stroke="#000" strokeOpacity=".35" strokeWidth="2" strokeLinecap="round" />)}
      {trait('lcd') === undefined && <Unknown y={58} />}
    </g>
  )
}

const Advance = ({ hex }: Props) => (
  <g>
    <Lit><path d="M44 38q56-13 112 0 26 3 28 24 3 26-8 46-10 14-30 10-46-8-92 0-20 4-30-10-11-20-8-46 2-21 28-24z" fill={hex} {...LINE} /></Lit>
    <rect x="54" y="44" width="92" height="62" rx="9" fill={DARK} />
    <Screen x={62} y={49} w={76} h={52} b={2} />
    <Pad x={35} y={72} s={10} />
    <Dot x={158} y={78} r={6.5} fill="#e4e5ea" /><Dot x={173} y={70} r={6.5} fill="#e4e5ea" />
  </g>
)
const Micro = ({ hex }: Props) => (
  <g>
    <Box x={22} y={48} w={156} h={64} r={16} fill={hex} />
    <rect x="58" y="52" width="84" height="56" rx="4" fill="#d9dadd" />
    <Screen x={66} y={56} w={68} h={48} b={3} />
    <Pad x={40} y={79} s={10} fill="#e4e5ea" /><Dot x={153} y={84} r={6} fill="#e4e5ea" /><Dot x={167} y={76} r={6} fill="#e4e5ea" />
  </g>
)

function SwitchLike({ trait, hex }: Props) {
  const loose = trait('joycon') === 'yes'
  const oled = trait('stand') === 'wide'
  const two = trait('stand') === 'bar'
  const right = hex === '#1fb6d9' ? '#f0483e' : hex
  const body = loose ? '#2c2d31' : hex
  const b = oled || two ? 3 : 7
  return (
    <g>
      <rect x="38" y="42" width="124" height="76" rx={loose ? 1 : 0} fill={body} {...LINE} />
      <Lit><path d="M38 42H26q-16 0-16 16v44q0 16 16 16h12z" fill={hex} {...LINE} /></Lit>
      <path d="M162 42h12q16 0 16 16v44q0 16-16 16h-12z" fill={right} {...LINE} />
      {two && <><path d="M37 44v72" stroke="#3ab5e6" strokeWidth="3" /><path d="M163 44v72" stroke="#ee5a4a" strokeWidth="3" /></>}
      <Screen x={42} y={46} w={116} h={68} b={b} />
      <Dot x={24} y={64} r={6} fill={two ? '#3ab5e6' : '#3b3c41'} /><Dot x={24} y={64} r={4} fill="#3b3c41" />
      <Dot x={176} y={92} r={6} fill={two ? '#ee5a4a' : '#3b3c41'} /><Dot x={176} y={92} r={4} fill="#3b3c41" />
      {trait('joycon') === 'no' ? <Pad x={24} y={90} s={7} /> : <Four x={24} y={90} r={2.4} />}
      <Four x={176} y={65} r={2.4} />
      {trait('joycon') === undefined && <Unknown />}
    </g>
  )
}
const Wide = (p: Props) => (p.trait('batt') === '2aa' ? <Advance {...p} /> : p.trait('tiny') === 'yes' ? <Micro {...p} /> : <SwitchLike {...p} />)

function Clam({ trait, hex }: Props) {
  const single = trait('screens') === '1'
  const large = trait('width') === 'l'
  const three = trait('cams') === '2'
  const [w, x] = single ? [74, 63] : large ? [128, 36] : [112, 44]
  const cy = 122
  return (
    <g>
      <Box x={x} y={6} w={w} h={71} r={single ? 6 : 9} fill={hex} />
      <Box x={x} y={81} w={w} h={71} r={single ? 6 : 9} fill={hex} />
      <Lit><rect x={x + 8} y="75" width={w - 16} height="8" rx="4" fill={hex} {...LINE} /></Lit>
      {single ? (
        <>
          <Screen x={x + 7} y={13} w={w - 14} h={52} b={4} />
          <Pad x={x + 19} y={110} s={9} fill="#e4e5ea" /><Dot x={x + 50} y={114} r={5.5} fill="#e4e5ea" /><Dot x={x + 62} y={107} r={5.5} fill="#e4e5ea" />
          <Dot x={x + w / 2} y={92} r={3.4} fill={trait('lamp') === 'bright' ? '#ffe48a' : '#e4e5ea'} />
        </>
      ) : (
        <>
          <Screen x={three ? x + 8 : x + 20} y={13} w={three ? w - 24 : w - 40} h={56} b={3} />
          <Screen x={x + 26} y={89} w={w - 52} h={54} b={3} />
          {three ? <><Dot x={x + 13} y={100} r={6.5} fill="#8b8e96" /><Pad x={x + 13} y={cy} s={7} /></> : <Pad x={x + 13} y={108} s={8} fill="#e4e5ea" />}
          <Four x={x + w - 13} y={108} d={5.5} r={2.8} fill="#e4e5ea" />
          {trait('nub') === 'yes' && <Dot x={x + w - 22} y={95} r={2.4} fill="#c3c6cd" />}
          {trait('slider') === 'yes' && <><path d={`M${x + w - 8} 28v26`} stroke="#000" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" /><path d={`M${x + w - 8} 34v5`} stroke="#fff" strokeWidth="4" strokeLinecap="round" /></>}
        </>
      )}
      {trait('screens') === undefined && <Unknown y={52} />}
    </g>
  )
}
const Slab = ({ hex }: Props) => (
  <g>
    <Box x={38} y={5} w={124} h={148} r={8} fill={hex} />
    <rect x="44" y="11" width="112" height="136" rx="5" fill={DARK} fillOpacity=".85" />
    <Screen x={60} y={15} w={80} h={56} b={3} /><Screen x={68} y={88} w={64} h={54} b={3} />
    <Dot x={54} y={64} r={7} fill="#8b8e96" /><Pad x={54} y={88} s={7} fill="#e4e5ea" /><Four x={147} y={66} d={5} r={2.6} fill="#e4e5ea" />
  </g>
)

const Psp = ({ trait, hex }: Props) => (
  <g>
    <Lit><path d="M36 46h128q26 0 26 34t-26 34H36q-26 0-26-34t26-34z" fill={hex} {...LINE} /></Lit>
    <Screen x={43} y={50} w={114} h={56} b={3} />
    <Four x={27} y={70} r={3} fill="#777a83" /><Dot x={27} y={94} r={5} fill="#4b4d55" />
    <Four x={173} y={72} r={3} fill="#777a83" />
    {range(5).map((i) => <rect key={i} x={62 + i * 14} y="108.5" width="9" height="3" rx="1.5" fill="#777a83" />)}
    {trait('mic') === 'yes' && <Dot x={150} y={110} r={1.5} />}
  </g>
)
const PspGo = ({ hex }: Props) => (
  <g>
    <Box x={34} y={82} w={132} h={48} r={18} fill={hex} />
    <Pad x={54} y={112} s={8} fill="#777a83" /><Dot x={80} y={117} r={5} fill="#4b4d55" /><Four x={146} y={112} r={3} fill="#777a83" />
    <Box x={34} y={28} w={132} h={74} r={14} fill={hex} />
    <Screen x={48} y={34} w={104} h={60} b={2} />
  </g>
)
const Vita = ({ hex }: Props) => (
  <g>
    <Lit><path d="M38 44h124q28 0 28 36t-28 36H38q-28 0-28-36t28-36z" fill={hex} {...LINE} /></Lit>
    <Screen x={44} y={49} w={112} h={62} b={2} />
    <Pad x={26} y={66} s={7} fill="#777a83" /><Dot x={27} y={90} r={5.5} fill="#4b4d55" /><Four x={174} y={66} d={5.5} fill="#777a83" /><Dot x={173} y={90} r={5.5} fill="#4b4d55" />
  </g>
)
const Portal = ({ hex }: Props) => (
  <g>
    {[0, 1].map((s) => (
      <g key={s} transform={s ? 'translate(200 0) scale(-1 1)' : undefined}>
        <Lit><path d="M44 48H30Q12 48 9 74q-4 30-3 52 1 12 12 11 10-1 14-17l12-8z" fill={hex} {...LINE} /></Lit>
        <Dot x={33} y={98} r={6.5} />
      </g>
    ))}
    <Screen x={40} y={36} w={120} h={76} b={5} />
    <Pad x={24} y={72} s={8} fill="#9a9da6" /><Four x={176} y={72} r={3} fill="#9a9da6" />
  </g>
)
const Ally = ({ hex }: Props) => (
  <g>
    {[0, 1].map((s) => <Lit key={s}><path transform={s ? 'translate(200 0) scale(-1 1)' : undefined} d="M50 42H28Q12 42 8 66q-5 32-1 54 3 12 13 9 8-3 13-17l17-2z" fill={hex} {...LINE} /></Lit>)}
    <Screen x={42} y={40} w={116} h={74} b={6} />
    <Dot x={25} y={62} r={6.5} fill="#4b4d55" /><Pad x={27} y={88} s={7} fill="#4b4d55" /><Four x={174} y={62} r={2.8} fill="#4b4d55" /><Dot x={172} y={88} r={6.5} fill="#4b4d55" />
  </g>
)

// ---------- Für den Fernseher ----------

const Feet = ({ x, y, w }: { x: number; y: number; w: number }) => <path d={`M${x + 10} ${y}h16M${x + w - 26} ${y}h16`} stroke="#000" strokeOpacity=".5" strokeWidth="4" />
/** Zwei Schalen der PS5 mit schwarzem Kern */
const Wings = ({ hex, line, stripes }: { hex: string; line?: boolean; stripes?: boolean }) => (
  <g>
    <path d="M84 14h32v136H84z" fill={DARK} />
    {[0, 1].map((s) => (
      <g key={s} transform={s ? 'translate(200 0) scale(-1 1)' : undefined}>
        <Lit><path d="M66 4q14 5 23 16 5 7 5 20v110H72q-6 0-6-8z" fill={hex} {...LINE} /></Lit>
        {line && <path d="M66 74h28" stroke={DARK} strokeWidth="3.4" />}
        {stripes && [64, 72, 80].map((y) => <path key={y} d={`M66 ${y}h28`} stroke={DARK} strokeWidth="3" />)}
      </g>
    ))}
    <path d="M95.5 22v120M104.5 22v120" stroke="#4d8dff" strokeOpacity=".75" strokeWidth="1.3" />
    <path d="M70 153h60" stroke="#6f727a" strokeWidth="5" strokeLinecap="round" />
  </g>
)

const BOXES: Record<string, (p: Props) => ReactNode> = {
  nes: ({ hex }) => (
    <g>
      <Lit><path d="M22 62l10-22h136l10 22z" fill={hex} {...LINE} /></Lit>
      <Box x={22} y={62} w={156} h={32} r={2} fill={hex} />
      <path d="M30 94h140l-6 28H36z" fill="#77787d" {...LINE} />
      <path d="M36 66h92v24H36z" fill="#000" fillOpacity=".12" {...LINE} />
      <Lines x={136} y={68} w={36} n={4} gap={6} />
      <Box x={44} y={101} w={16} h={8} fill="#c8c7c3" /><Box x={65} y={101} w={16} h={8} fill="#c8c7c3" /><Dot x={38} y={105} r={2} fill="#e0342f" />
      <Box x={112} y={99} w={18} h={14} fill={DARK} /><Box x={136} y={99} w={18} h={14} fill={DARK} />
    </g>
  ),
  nestop: ({ hex }) => (
    <g>
      <Lit><path d="M30 84l14-32h112l14 32z" fill={hex} {...LINE} /></Lit>
      <Lit><path d="M58 76q2-38 16-38h52q14 0 16 38z" fill={hex} {...LINE} /></Lit><rect x="72" y="44" width="56" height="8" rx="3" fill={DARK} />
      <Lines x={68} y={60} w={64} n={3} gap={5} />
      <Box x={28} y={84} w={144} h={30} r={6} fill={hex} />
      <Box x={36} y={92} w={24} h={9} r={3} fill="#d23a3a" /><Box x={66} y={92} w={24} h={9} r={3} fill="#d23a3a" />
      <Box x={106} y={91} w={24} h={15} fill={DARK} /><Box x={137} y={91} w={24} h={15} fill={DARK} />
    </g>
  ),
  snesus: ({ hex }) => (
    <g>
      <Lit><path d="M26 80l12-42h124l12 42z" fill={hex} {...LINE} /></Lit><path d="M58 72l6-34h72l6 34z" fill="#8a8a92" {...LINE} />
      <rect x="68" y="45" width="64" height="9" rx="2" fill={DARK} />
      <Box x={40} y={58} w={14} h={14} r={2} fill="#7d6bb3" /><Box x={146} y={58} w={14} h={14} r={2} fill="#7d6bb3" /><Box x={86} y={60} w={28} h={8} r={2} fill="#55565c" />
      <Box x={22} y={80} w={156} h={16} r={2} fill={hex} /><Box x={30} y={96} w={140} h={26} r={2} fill="#9b9ba2" />
      <Box x={48} y={101} w={42} h={15} r={6} fill="#4b4c52" /><Box x={110} y={101} w={42} h={15} r={6} fill="#4b4c52" />
    </g>
  ),
  snesjr: ({ hex }) => (
    <g>
      <Lit><path d="M38 80q2-34 20-34h84q18 0 20 34z" fill={hex} {...LINE} /></Lit><path d="M70 74q2-24 10-24h40q8 0 10 24z" fill="#9b9ba2" {...LINE} />
      <rect x="78" y="55" width="44" height="8" rx="3" fill={DARK} />
      <Box x={48} y={56} w={15} h={7} r={3} fill="#7d6bb3" /><Box x={46} y={67} w={15} h={7} r={3} fill="#7d6bb3" />
      <Box x={34} y={80} w={132} h={34} r={12} fill={hex} /><Box x={54} y={89} w={38} h={15} r={6} fill="#4b4c52" /><Box x={108} y={89} w={38} h={15} r={6} fill="#4b4c52" />
    </g>
  ),
  snes: ({ hex }) => (
    <g>
      <Lit><path d="M34 60q6-24 26-24h80q20 0 26 24z" fill={hex} {...LINE} /></Lit>
      <Lit><path d="M26 72q0-12 12-12h124q12 0 12 12v34q0 14-14 14H40q-14 0-14-14z" fill={hex} {...LINE} /></Lit>
      <rect x="62" y="43" width="76" height="11" rx="3" fill="#55565c" />
      <path d="M44 62h112v16H44z" fill="#77787f" /><Box x={54} y={66} w={20} h={8} fill="#c9c8c4" /><Box x={126} y={66} w={20} h={8} fill="#c9c8c4" />
      <Box x={48} y={90} w={42} h={16} r={7} fill="#55565c" /><Box x={110} y={90} w={42} h={16} r={7} fill="#55565c" />
    </g>
  ),
  n64: ({ hex }) => (
    <g>
      <Lit><path d="M30 118q-8 0-6-14 6-36 22-44 14-10 24-8l8 16h44l8-16q10-2 24 8 16 8 22 44 2 14-6 14-12 6-22-4H52q-10 10-22 4z" fill={hex} {...LINE} /></Lit>
      <Lit><path d="M72 48h56l6 18H66z" fill={hex} {...LINE} /></Lit><rect x="76" y="51" width="48" height="7" rx="2" fill={DARK} />
      <path d="M92 74h16l3 14H89z" fill="#e0342f" fillOpacity=".85" {...LINE} />
      {[64, 88, 112, 136].map((x) => <path key={x} d={`M${x - 8} 98a8 8 0 0 1 16 0v8h-16z`} fill={DARK} fillOpacity=".75" />)}
    </g>
  ),
  cube: ({ hex }) => (
    <g>
      <path d="M62 34V14h76v20" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="11" strokeLinejoin="round" /><path d="M62 34V14h76v20" fill="none" stroke={hex} strokeWidth="8.5" strokeLinejoin="round" />
      <Lit><path d="M44 58l10-26h92l10 26z" fill={hex} {...LINE} /></Lit><Box x={42} y={57} w={116} h={90} r={5} fill={hex} />
      <ellipse cx="100" cy="45" rx="29" ry="10" fill="#000" fillOpacity=".2" {...LINE} /><ellipse cx="100" cy="45" rx="13" ry="4.5" fill="#d9dadd" {...LINE} />
      {[60, 87, 113, 140].map((x) => <Dot key={x} x={x} y={91} r={8.5} />)}
      <Box x={56} y={114} w={34} h={18} fill="#000" /><Box x={110} y={114} w={34} h={18} fill="#000" />
    </g>
  ),
  wii: ({ hex, trait }) => (
    <g>
      <path d="M66 134h74l14 18H58z" fill="#8f929a" {...LINE} />
      <Lit><path d="M78 8h52v132H78z" fill={hex} {...LINE} /></Lit><Lit><path d="M130 8l16 6v124l-16 2z" fill={hex} {...LINE} /></Lit><path d="M130 8l16 6v124l-16 2z" fill="#000" fillOpacity=".12" />
      <path d="M90 24v62" stroke="#3aa9dc" strokeWidth="7" strokeLinecap="round" /><path d="M90 24v62" stroke={DARK} strokeWidth="4" strokeLinecap="round" />
      <Dot x={116} y={24} r={4.5} fill="#e4e5ea" /><Dot x={116} y={96} r={3.5} fill="#e4e5ea" /><Dot x={116} y={118} r={4.5} fill="#e4e5ea" />
      {trait('gcports') === 'yes' && <path d="M137 26v30M137 64v30" stroke="#000" strokeOpacity=".45" strokeWidth="3" />}
    </g>
  ),
  wiimini: ({ hex }) => (
    <g>
      <path d="M36 72l12-30h104l12 30z" fill={DARK} {...LINE} /><path d="M62 66l7-19h62l7 19z" fill="#34353a" {...LINE} />
      <Box x={32} y={72} w={136} h={40} r={5} fill={DARK} /><Lit><path d="M32 86h136v26q0 5-5 5H37q-5 0-5-5z" fill={hex} {...LINE} /></Lit>
      <Dot x={48} y={79} r={3} fill="#e4e5ea" />
    </g>
  ),
  wiiu: ({ hex }) => (
    <g>
      <Lit><path d="M22 78l22-34h112l22 34z" fill={hex} {...LINE} /></Lit><Lit><path d="M22 78h156v18q0 18-18 18H40q-18 0-18-18z" fill={hex} {...LINE} /></Lit>
      <path d="M36 90h72" stroke={DARK} strokeWidth="4" strokeLinecap="round" /><path d="M36 90h72" stroke="#8f929a" strokeWidth="1" />
      <Dot x={126} y={90} r={4} fill="#e4e5ea" /><Box x={138} y={83} w={30} h={20} r={3} fill="#000" />
    </g>
  ),
  ps1: ({ hex }) => (
    <g>
      <Lit><path d="M18 92l12-56h140l12 56z" fill={hex} {...LINE} /></Lit><Box x={18} y={92} w={164} h={30} r={3} fill={hex} />
      <ellipse cx="100" cy="64" rx="44" ry="23" fill="#fff" fillOpacity=".18" {...LINE} />
      <Lit><ellipse cx="44" cy="80" rx="11" ry="6" fill={hex} {...LINE} /></Lit><Lit><ellipse cx="156" cy="80" rx="11" ry="6" fill={hex} {...LINE} /></Lit>
      <Box x={48} y={99} w={42} h={16} fill="#6f7076" /><Box x={110} y={99} w={42} h={16} fill="#6f7076" /><Feet x={18} y={124} w={164} />
    </g>
  ),
  psone: ({ hex }) => (
    <g>
      <Lit><path d="M36 86q2-46 30-46h68q28 0 30 46v14q0 18-18 18H54q-18 0-18-18z" fill={hex} {...LINE} /></Lit>
      <ellipse cx="100" cy="66" rx="38" ry="21" fill="#fff" fillOpacity=".3" {...LINE} /><Dot x={55} y={82} r={5} fill="#c3c6cb" /><Dot x={145} y={82} r={5} fill="#c3c6cb" />
      <Box x={58} y={95} w={34} h={14} fill="#6f7076" /><Box x={108} y={95} w={34} h={14} fill="#6f7076" />
    </g>
  ),
  ps2: ({ hex }) => (
    <g>
      <Lit><path d="M20 58l10-20h140l10 20z" fill={hex} {...LINE} /></Lit><Box x={20} y={58} w={160} h={30} r={2} fill={hex} /><Box x={28} y={88} w={144} h={34} r={2} fill={hex} />
      <Lines x={24} y={64} w={70} n={4} gap={6} /><Box x={100} y={64} w={72} h={13} fill="#000" /><Dot x={166} y={82} r={2} fill="#5bd06f" />
      <Box x={38} y={96} w={34} h={14} fill="#000" /><Box x={78} y={96} w={34} h={14} fill="#000" /><Lines x={122} y={95} w={44} n={4} gap={6} />
    </g>
  ),
  ps2slim: ({ hex }) => (
    <g>
      <Lit><path d="M26 98l14-54h120l14 54z" fill={hex} {...LINE} /></Lit><ellipse cx="100" cy="70" rx="46" ry="22" fill="#fff" fillOpacity=".1" {...LINE} />
      <text x="100" y="75" textAnchor="middle" fontSize="13" fontWeight="600" fill="#8f929a">PS2</text>
      <Box x={26} y={98} w={148} h={16} r={2} fill={hex} /><Box x={44} y={101} w={26} h={10} fill="#000" /><Box x={78} y={101} w={26} h={10} fill="#000" />
    </g>
  ),
  ps3: ({ hex, trait }) => (
    <g>
      <Lit><path d="M16 74q84-54 168 0v36q0 8-8 8H24q-8 0-8-8z" fill={hex} {...LINE} /></Lit><path d="M26 68q74-42 148 0-74-22-148 0z" fill="#fff" fillOpacity=".35" />
      <path d="M16 78h168" stroke="#d9dadd" strokeWidth="2.5" /><path d="M96 90h72" stroke="#000" strokeWidth="3.5" /><path d="M96 92h72" stroke="#fff" strokeOpacity=".3" />
      {range(Number(trait('usb') ?? 2)).map((i) => <rect key={i} x={30 + i * 12} y="100" width="8" height="4" fill="#d9dadd" stroke="#000" />)}<Feet x={16} y={120} w={168} />
    </g>
  ),
  ps3slim: ({ hex }) => (
    <g>
      <Lit><path d="M22 76q78-34 156 0v26q0 6-6 6H28q-6 0-6-6z" fill={hex} {...LINE} /></Lit><text x="100" y="78" textAnchor="middle" fontSize="13" fontWeight="600" fill="#8f929a">PS3</text>
      <path d="M96 88h70" stroke="#000" strokeWidth="3.5" /><path d="M96 90h70" stroke="#fff" strokeOpacity=".3" />{[32, 46].map((x) => <rect key={x} x={x} y="94" width="8" height="4" fill="#d9dadd" stroke="#000" />)}<Feet x={22} y={110} w={156} />
    </g>
  ),
  ps3super: ({ hex }) => (
    <g>
      <Lit><path d="M28 72q72-36 144 0v32q0 6-6 6H34q-6 0-6-6z" fill={hex} {...LINE} /></Lit><path d="M80 56v27M172 78H80" fill="none" stroke="#8f929a" strokeWidth="1.5" />
      <Lines x={30} y={86} w={140} n={5} gap={5} /><text x="126" y="72" textAnchor="middle" fontSize="12" fontWeight="600" fill="#8f929a">PS3</text><Feet x={28} y={112} w={144} />
    </g>
  ),
  ps4: ({ hex, trait }) => (
    <g>
      <path d="M24 88h140l14-34v28l-14 32H24z" fill={DARK} /><Lit><path d="M22 86l22-36h136l-14 36z" fill={hex} {...LINE} /></Lit>{trait('top') !== 'matte' && <path d="M22 86l22-36h42l-14 36z" fill="#fff" fillOpacity=".28" />}
      <path d="M72 86l14-36" stroke="#4d8dff" strokeWidth="2.5" /><path d="M22 86h144l-10 14H34z" fill={DARK} {...LINE} /><Lit><path d="M34 100h122l10 16H22z" fill={hex} {...LINE} /></Lit>
      <path d="M40 93h50" stroke="#8f929a" strokeWidth="1.5" /><Lit><path d="M166 86l14-36v30l-14 36z" fill={hex} {...LINE} /></Lit>
    </g>
  ),
  ps4slim: ({ hex }) => (
    <g>
      <Lit><path d="M26 90l20-40q2-4 7-4h116q9 0 6 8l-14 36z" fill={hex} {...LINE} /></Lit><text x="106" y="76" textAnchor="middle" fontSize="15" fontWeight="600" fill="#8f929a">PS</text>
      <Box x={24} y={90} w={138} h={8} r={3} fill={hex} /><path d="M32 98h122v5H32z" fill={DARK} /><Box x={24} y={103} w={138} h={8} r={3} fill={hex} />
    </g>
  ),
  ps4pro: ({ hex }) => (
    <g>
      <Lit><path d="M20 76l22-34h138l-14 34z" fill={hex} {...LINE} /></Lit><text x="102" y="66" textAnchor="middle" fontSize="15" fontWeight="600" fill="#8f929a">PS</text>
      {[76, 91, 106].map((y) => <g key={y}><Box x={20} y={y} w={146} h={11} r={2} fill={hex} /><path d={`M26 ${y + 13}h134`} stroke="#000" strokeWidth="3" /></g>)}
    </g>
  ),
  ps5: ({ hex }) => <Wings hex={hex} />,
  ps5slim: ({ hex }) => <Wings hex={hex} line />,
  ps5pro: ({ hex }) => <Wings hex={hex} stripes />,
  classic: (p) => <g transform="translate(45 42) scale(.55)">{BOXES.ps1(p)}</g>,
  tv: ({ hex }) => <g><Lit><path d="M52 90l10-18h76l10 18z" fill={hex} {...LINE} /></Lit><Box x={52} y={90} w={96} h={20} r={5} fill={hex} /><text x="100" y="86" textAnchor="middle" fontSize="11" fontWeight="600" fill="#8f929a">PS</text></g>,

  xbox: ({ hex }) => (
    <g>
      <Lit><path d="M20 84l12-46h136l12 46z" fill={hex} {...LINE} /></Lit><path d="M38 78l48-14-38-22M162 78l-48-14 38-22" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="8" /><ellipse cx="100" cy="62" rx="17" ry="10" fill="#7fc241" {...LINE} />
      <Box x={20} y={84} w={160} h={38} r={3} fill={hex} /><Box x={30} y={90} w={64} h={10} fill="#3a3b40" />{[42, 66, 134, 158].map((x) => <Dot key={x} x={x} y={111} r={6} fill="#5b5d64" />)}
    </g>
  ),
  '360': ({ hex }) => (
    <g>
      <Lit><path d="M66 6h64q-10 74 0 148H66q10-74 0-148z" fill={hex} {...LINE} /></Lit><Lit><path d="M130 6h12q-10 74 0 148h-12q-10-74 0-148z" fill={hex} {...LINE} /></Lit><path d="M130 6h12q-10 74 0 148h-12q-10-74 0-148z" fill="#000" fillOpacity=".12" />
      <path d="M84 16q-6 64 0 128" fill="none" stroke="#c3c6cb" strokeWidth="6" /><Dot x={106} y={122} r={10} fill="#d9dadd" /><circle cx="106" cy="122" r="7" fill="none" stroke="#7fc241" strokeWidth="2.5" />
    </g>
  ),
  '360s': ({ hex }) => (
    <g>
      <Lit><path d="M72 8h42l-6 76 6 68H72l6-68z" fill={hex} {...LINE} /></Lit><Lit><path d="M114 8h24l-5 76 5 68h-24l-6-68z" fill={hex} {...LINE} /></Lit><path d="M115 86l17-2 4 60-20 2z" fill="#6f727a" {...LINE} />
      <path d="M86 18v84" stroke="#8f929a" strokeWidth="2.5" /><Dot x={94} y={128} r={7} fill="#d9dadd" /><circle cx="94" cy="128" r="4.5" fill="none" stroke="#7fc241" strokeWidth="2" />
    </g>
  ),
  '360e': ({ hex }) => (
    <g>
      <Lit><path d="M26 76l12-34h124l12 34z" fill={hex} {...LINE} /></Lit><Box x={26} y={76} w={148} h={18} r={2} fill={hex} /><path d="M26 76h148v9H26z" fill="#fff" fillOpacity=".22" /><Box x={26} y={94} w={148} h={18} r={2} fill={hex} />
      <Dot x={158} y={103} r={6} fill="#d9dadd" /><circle cx="158" cy="103" r="4" fill="none" stroke="#7fc241" strokeWidth="1.8" /><path d="M38 86h62" stroke="#8f929a" strokeWidth="1.5" />
    </g>
  ),
  one: ({ hex }) => (
    <g>
      <Lit><path d="M16 82l14-38h140l14 38z" fill={hex} {...LINE} /></Lit><path d="M100 82V44H30L16 82z" fill="#fff" fillOpacity=".22" />{range(7).map((i) => <path key={i} d={`M${108 + i * 10} 48l${2 + i} 30`} stroke="#000" strokeOpacity=".6" strokeWidth="3" />)}
      <Box x={16} y={82} w={168} h={34} r={2} fill={hex} /><path d="M100 82v34H18V84z" fill="#fff" fillOpacity=".14" /><path d="M28 97h54" stroke="#000" strokeWidth="3.5" /><circle cx="168" cy="99" r="6" fill="none" stroke="#f1f1f0" strokeWidth="1.8" />
    </g>
  ),
  ones: ({ hex, trait }) => (
    <g>
      <Lit><path d="M24 78l12-32h128l12 32z" fill={hex} {...LINE} /></Lit><Box x={24} y={78} w={152} h={16} r={2} fill={hex} /><Box x={24} y={94} w={152} h={18} r={2} fill={hex} />
      {range(3).flatMap((r) => range(8).map((i) => <circle key={`${r}-${i}`} cx={106 + i * 8} cy={99 + r * 5} r="1.5" fill={DARK} />))}
      {trait('drive') !== 'none' && <path d="M34 87h60" stroke={DARK} strokeWidth="3" />}<circle cx="164" cy="86" r="4.5" fill="none" stroke={DARK} strokeWidth="1.5" />
      <circle cx="136" cy="62" r="12" fill="#000" fillOpacity=".18" transform="matrix(1.3 0 0 .8 -41 12)" />
    </g>
  ),
  onex: ({ hex }) => (
    <g>
      <Lit><path d="M28 76l12-28h120l12 28z" fill={hex} {...LINE} /></Lit><Box x={28} y={76} w={144} h={20} r={2} fill={hex} /><path d="M32 98h136" stroke="#000" strokeWidth="4" /><Box x={32} y={100} w={136} h={12} r={2} fill={hex} />
      <circle cx="160" cy="86" r="5" fill="none" stroke="#f1f1f0" strokeWidth="1.6" />
    </g>
  ),
  seriesx: ({ hex, trait }) => (
    <g>
      <Lit><path d="M62 28l14-18h62v122l-14 20H62z" fill={hex} {...LINE} /></Lit><path d="M124 28l14-18v122l-14 20z" fill="#000" fillOpacity=".18" {...LINE} /><path d="M62 28h62" {...LINE} />
      {[13.5, 18, 22.5].map((y, r) => range(6).map((i) => <circle key={`${y}-${i}`} cx={79 + i * 9 - r * 3.4} cy={y} r="1.9" fill="#58c04d" stroke="#000" strokeOpacity=".5" strokeWidth=".6" />))}
      {trait('drive') !== 'none' && <path d="M74 88v50" stroke="#000" strokeWidth="4" strokeLinecap="round" />}<circle cx="74" cy="42" r="5" fill="none" stroke="#9fa2aa" strokeWidth="1.8" />
    </g>
  ),
  seriess: ({ hex }) => (
    <g>
      <Box x={58} y={12} w={70} h={138} r={3} fill={hex} /><Lit><path d="M128 14l12 5v126l-12 5z" fill={hex} {...LINE} /></Lit><path d="M128 14l12 5v126l-12 5z" fill="#000" fillOpacity=".12" />
      <circle cx="93" cy="58" r="28" fill={hex === '#2a2b2e' ? '#111214' : '#26272b'} {...LINE} />{[22, 16, 10, 4].map((r) => <circle key={r} cx="93" cy="58" r={r} fill="none" stroke="#777a83" strokeWidth="1.5" strokeDasharray="2 2.5" />)}
    </g>
  ),
  ally: (p) => <Ally {...p} />,
}

/** Virtual Boy: rotes Gehäuse, schwarzer Augenschutz, zweibeiniger Ständer */
const Goggles = ({ hex }: Props) => (
  <g>
    <path d="M100 96L62 148M100 96l38 52" stroke={DARK} strokeWidth="7" strokeLinecap="round" />
    <path d="M42 150h40M118 150h40" stroke={DARK} strokeWidth="6" strokeLinecap="round" />
    <path d="M34 34q4-14 20-14h92q16 0 20 14l6 40q2 24-22 24H50q-24 0-22-24z" fill={hex === '#c9ced8' ? '#c8283a' : hex} {...LINE} />
    <path d="M44 42q2-10 14-10h84q12 0 14 10l4 26q2 18-16 18-16 0-24-10-20-10-40 0-8 10-24 10-18 0-16-18z" fill={DARK} {...LINE} />
    <ellipse cx="72" cy="56" rx="17" ry="13" fill="#3a0a10" /><ellipse cx="128" cy="56" rx="17" ry="13" fill="#3a0a10" />
    {[72, 128].map((x) => <path key={x} d={`M${x - 10} 60l6-8 5 5 5-7 6 10z`} fill="#ff3b47" />)}
  </g>
)

const HELD: Record<string, (p: Props) => ReactNode> = { tall: GameBoy, wide: Wide, clam: Clam, slab: Slab, goggles: Goggles, psp: Psp, go: PspGo, vita: Vita, portal: Portal }

export function Console({ trait, hex = '#ffffff', handheld }: { trait: Trait; hex?: string; handheld?: boolean }) {
  const draw = HELD[trait('held') ?? ''] ?? BOXES[trait('box') ?? '']
  const small = trait('mini') === 'yes'
  return (
    <svg viewBox="0 0 200 160" aria-hidden="true">
      {draw ? <g transform={small ? 'translate(35 30) scale(.65)' : undefined}>{draw({ trait, hex })}</g> : (
        <>{handheld ? <><Box x={14} y={42} w={172} h={76} r={18} fill={hex} /><Screen x={46} y={48} w={108} h={64} /></> : <><Lit><path d="M22 78l14-34h128l14 34z" fill={hex} {...LINE} /></Lit><Box x={22} y={78} w={156} h={38} r={4} fill={hex} /></>}<Unknown y={handheld ? 92 : 108} /></>
      )}
    </svg>
  )
}

/** Kleine Zeichnung zu einer Antwortmöglichkeit, falls es eine gibt. */
export function ConsoleOptionArt({ question, value }: { question: string; value: string }) {
  if (question !== 'box' && question !== 'held') return null
  const trait: Trait = (id) => (id === question ? value : ({ joycon: 'no', screens: '2', cams: '0', lcd: 'no' } as Record<string, string>)[id])
  return <Console trait={trait} hex={value === 'wiimini' ? '#c8283a' : '#c9ced8'} />
}
