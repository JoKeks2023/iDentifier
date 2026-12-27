import { cloneElement, type ReactElement, type ReactNode, type SVGProps } from 'react'

/**
 * Gemeinsame Bauteile der Gerätezeichnungen: Linsen, Blitz, Gehäuse, Display.
 * Licht kommt immer von oben links. Verläufe sind nur Hell und Dunkel mit Deckkraft, so passen sie zu jeder Gerätefarbe.
 */

/** Die Verläufe stehen einmal je Seite und werden von allen Zeichnungen benutzt. */
export const Paints = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
    <defs>
      <linearGradient id="k-ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".85" /><stop offset=".45" stopColor="#fff" stopOpacity=".1" /><stop offset=".6" stopColor="#000" stopOpacity=".25" /><stop offset="1" stopColor="#fff" stopOpacity=".4" /></linearGradient>
      <radialGradient id="k-glass" cx=".42" cy=".38" r=".7"><stop offset="0" stopColor="#3d4a78" /><stop offset=".45" stopColor="#1a2036" /><stop offset="1" stopColor="#050608" /></radialGradient>
      <radialGradient id="k-coat" cx=".62" cy=".7" r=".6"><stop offset="0" stopColor="#8f6fd6" stopOpacity=".75" /><stop offset=".5" stopColor="#3f7fb8" stopOpacity=".4" /><stop offset="1" stopColor="#0a0c14" stopOpacity="0" /></radialGradient>
      <radialGradient id="k-flash" cx=".4" cy=".35" r=".75"><stop offset="0" stopColor="#fffdf2" /><stop offset=".55" stopColor="#ffeeb8" /><stop offset="1" stopColor="#d9b76a" /></radialGradient>
      <linearGradient id="k-body" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".3" /><stop offset=".4" stopColor="#fff" stopOpacity=".04" /><stop offset="1" stopColor="#000" stopOpacity=".16" /></linearGradient>
      <linearGradient id="k-frame" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#000" stopOpacity=".3" /><stop offset=".025" stopColor="#fff" stopOpacity=".55" /><stop offset=".06" stopColor="#000" stopOpacity=".12" /><stop offset=".94" stopColor="#000" stopOpacity=".12" /><stop offset=".975" stopColor="#fff" stopOpacity=".4" /><stop offset="1" stopColor="#000" stopOpacity=".4" /></linearGradient>
      <linearGradient id="k-round" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#000" stopOpacity=".34" /><stop offset=".09" stopColor="#fff" stopOpacity=".3" /><stop offset=".2" stopColor="#fff" stopOpacity="0" /><stop offset=".84" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".36" /></linearGradient>
      <linearGradient id="k-gloss" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".42" /><stop offset="1" stopColor="#fff" stopOpacity=".04" /></linearGradient>
      <linearGradient id="k-bump" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".34" /><stop offset="1" stopColor="#fff" stopOpacity=".1" /></linearGradient>
      <linearGradient id="k-sky" x1=".1" y1="0" x2=".7" y2="1"><stop offset="0" stopColor="#1c3fae" /><stop offset=".45" stopColor="#5c8df0" /><stop offset=".75" stopColor="#bcd3ff" /><stop offset="1" stopColor="#ffd9c2" /></linearGradient>
      <linearGradient id="k-wave" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#3557d6" stopOpacity=".5" /></linearGradient>
      <linearGradient id="k-shine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".3" /><stop offset=".38" stopColor="#fff" stopOpacity=".06" /><stop offset=".39" stopColor="#fff" stopOpacity="0" /></linearGradient>
    </defs>
  </svg>
)

/** Kameralinse mit Metallring in der Farbe `rim`, vergütetem Glas und Lichtpunkt */
export const Lens = ({ x, y, r = 9, rim = '#5c5f67' }: { x: number; y: number; r?: number; rim?: string }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={rim} />
    <circle cx={x} cy={y} r={r} fill="url(#k-ring)" />
    <circle cx={x} cy={y} r={r * 0.86} fill="#08090b" />
    <circle cx={x} cy={y} r={r * 0.66} fill="url(#k-glass)" stroke="#2c303b" strokeWidth={r * 0.05} />
    <circle cx={x} cy={y} r={r * 0.5} fill="url(#k-coat)" />
    <circle cx={x} cy={y} r={r * 0.2} fill="#020203" />
    <ellipse cx={x - r * 0.26} cy={y - r * 0.32} rx={r * 0.2} ry={r * 0.12} fill="#fff" fillOpacity=".85" transform={`rotate(-38 ${x - r * 0.26} ${y - r * 0.32})`} />
    <circle cx={x + r * 0.3} cy={y + r * 0.32} r={r * 0.06} fill="#cfe0ff" fillOpacity=".8" />
  </g>
)

export const Flash = ({ x, y, r = 3.2 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="url(#k-flash)" stroke="#000" strokeOpacity=".35" strokeWidth=".6" />
    <path d={`M${x - r * 0.55} ${y}h${r * 1.1}M${x} ${y - r * 0.55}v${r * 1.1}`} stroke="#b88f3c" strokeOpacity=".45" strokeWidth=".4" />
  </g>
)

/** Rückseite mit Rahmen: runde Kanten bekommen einen weichen Verlauf, flache einen sichtbaren Metallrahmen. */
export const Shell = ({ w, h, r, hex, round = false, glossy = false }: { w: number; h: number; r: number; hex: string; round?: boolean; glossy?: boolean }) => {
  const i = 2.6
  const inner = Math.max(r - i, 1)
  return (
    <g>
      <rect width={w} height={h} rx={r} fill={hex} />
      <rect width={w} height={h} rx={r} fill={round ? 'url(#k-round)' : 'url(#k-frame)'} stroke="#000" strokeOpacity=".4" strokeWidth=".9" />
      <rect x={i} y={i} width={w - 2 * i} height={h - 2 * i} rx={inner} fill={hex} fillOpacity={round ? 0.35 : 1} />
      <rect x={i} y={i} width={w - 2 * i} height={h - 2 * i} rx={inner} fill="url(#k-body)" stroke="#000" strokeOpacity={round ? 0 : 0.16} strokeWidth=".6" />
      {glossy && <path d={`M${w * 0.62} ${i}H${w - i - inner}a${inner} ${inner} 0 0 1 ${inner} ${inner}V${h * 0.42}L${w * 0.3} ${h - i}H${i + inner}a${inner} ${inner} 0 0 1-${inner}-${inner}z`} fill="url(#k-gloss)" fillOpacity=".5" />}
    </g>
  )
}

/** Vorderseite ohne Display: Rahmen in Gerätefarbe, darin das schwarze (oder weiße) Glas */
export const Face = ({ w, h, r, hex, glass = '#08080a', edge = 2.2 }: { w: number; h: number; r: number; hex: string; glass?: string; edge?: number }) => (
  <g>
    <rect width={w} height={h} rx={r} fill={hex} />
    <rect width={w} height={h} rx={r} fill="url(#k-frame)" stroke="#000" strokeOpacity=".4" strokeWidth=".9" />
    <rect x={edge} y={edge} width={w - 2 * edge} height={h - 2 * edge} rx={Math.max(r - edge + 0.2, 1)} fill={glass} />
  </g>
)

/** Die Erhöhung um die Kameras, mit Schatten und Lichtkante */
export const Bump = (p: { x: number; y: number; w: number; h: number; r: number; hex: string }) => (
  <g>
    <rect x={p.x - 0.3} y={p.y + 0.4} width={p.w + 0.6} height={p.h + 1.6} rx={p.r + 0.4} fill="#000" fillOpacity=".2" />
    <rect x={p.x} y={p.y} width={p.w} height={p.h} rx={p.r} fill={p.hex} />
    <rect x={p.x} y={p.y} width={p.w} height={p.h} rx={p.r} fill="url(#k-bump)" stroke="#000" strokeOpacity=".22" strokeWidth=".7" />
    <rect x={p.x + 0.9} y={p.y + 0.9} width={p.w - 1.8} height={p.h - 1.8} rx={Math.max(p.r - 0.9, 0)} fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth=".7" />
  </g>
)

/** Frontkamera im Display */
export const Selfie = ({ x, y, r = 3.6 }: { x: number; y: number; r?: number }) => <><circle cx={x} cy={y} r={r} fill="#050506" /><circle cx={x} cy={y} r={r * 0.55} fill="url(#k-glass)" /></>

/** Kleines Loch, z. B. für Mikrofon oder Abstandsmesser */
export const Hole = ({ x, y, r = 1 }: { x: number; y: number; r?: number }) => <circle cx={x} cy={y} r={r} fill="#0a0a0c" stroke="#fff" strokeOpacity=".25" strokeWidth=".3" />

/** Taste, die seitlich aus dem Gehäuse schaut; bei `x` sitzt die Gehäusekante. */
export const SideKey = ({ side, x, y, h, hex }: { side: 'left' | 'right'; x: number; y: number; h: number; hex: string }) => (
  <g>
    <rect x={x - 1.5} y={y} width="3" height={h} rx="1.1" fill={hex} />
    <rect x={x - 1.5} y={y} width="3" height={h} rx="1.1" fill="#000" fillOpacity={side === 'left' ? 0.18 : 0.34} stroke="#000" strokeOpacity=".35" strokeWidth=".4" />
  </g>
)

/** Sperrbildschirm mit Uhr. Das Gehäuse liefert den Ausschnitt, hier kommt nur der Inhalt. */
export function Wallpaper({ x, y, w, h, r, clock = true }: { x: number; y: number; w: number; h: number; r: number; clock?: boolean }): ReactNode {
  const at = (px: number, py: number) => `${(x + w * px).toFixed(1)} ${(y + h * py).toFixed(1)}`
  const rounded = (top: number) => `V${(y + h - r).toFixed(1)}a${r} ${r} 0 0 1-${r} ${r}H${x + r}a${r} ${r} 0 0 1-${r}-${r}V${(y + h * top).toFixed(1)}`
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={r} fill="url(#k-sky)" />
      <path d={`M${at(0, 0.62)}C${at(0.3, 0.48)} ${at(0.55, 0.72)} ${at(1, 0.5)}${rounded(0.62)}z`} fill="url(#k-wave)" />
      <path d={`M${at(0, 0.8)}C${at(0.35, 0.66)} ${at(0.6, 0.9)} ${at(1, 0.7)}${rounded(0.8)}z`} fill="url(#k-wave)" />
      {clock && <text x={x + w / 2} y={y + h * 0.27} textAnchor="middle" fontSize={Math.min(w * 0.25, h * 0.16)} fontWeight="600" fill="#fff" fillOpacity=".95" letterSpacing="-.5">9:41</text>}
      <rect x={x} y={y} width={w} height={h} rx={r} fill="url(#k-shine)" />
    </g>
  )
}

/** Legt Licht und Schatten auf eine einzelne Fläche: `<Lit><rect fill={hex} /></Lit>`. `round` passt zu Walzen und dünnen, runden Teilen. */
export const Lit = ({ children, round }: { children: ReactElement<SVGProps<SVGElement>>; round?: boolean }) => (
  <>
    {children}
    {cloneElement(children, { fill: round ? 'url(#k-round)' : 'url(#k-body)', stroke: 'none' })}
  </>
)

/** Rundes Display, zum Beispiel einer Uhr */
export const RoundScreen = ({ x, y, r }: { x: number; y: number; r: number }) => {
  const at = (side: 1 | -1, down: number) => `${(x + side * r * Math.sqrt(1 - down * down)).toFixed(1)} ${(y + r * down).toFixed(1)}`
  const wave = (left: number, right: number) => <path d={`M${at(-1, left)}Q${x - r * 0.2} ${y + r * (left - 0.45)} ${x + r * 0.15} ${y + r * (left + 0.08)}T${at(1, right)}A${r} ${r} 0 0 1 ${at(-1, left)}z`} fill="url(#k-wave)" />
  return <g><circle cx={x} cy={y} r={r} fill="url(#k-sky)" />{wave(0.2, 0)}{wave(0.6, 0.45)}<circle cx={x} cy={y} r={r} fill="url(#k-shine)" /></g>
}
