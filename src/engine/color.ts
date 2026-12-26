import type { ColorFamily } from '../data/types'

export const FAMILY_INFO: Record<ColorFamily, { label: string; hex: string }> = {
  black: { label: 'Schwarz', hex: '#1c1c1e' },
  gray: { label: 'Grau', hex: '#77777b' },
  silver: { label: 'Silber', hex: '#d5d6d9' },
  white: { label: 'Weiß', hex: '#fbfbf9' },
  gold: { label: 'Gold / Beige', hex: '#dfc49c' },
  yellow: { label: 'Gelb', hex: '#f7df6e' },
  orange: { label: 'Orange', hex: '#f5823a' },
  red: { label: 'Rot', hex: '#c4142d' },
  pink: { label: 'Rosa / Pink', hex: '#f1b4c4' },
  purple: { label: 'Lila', hex: '#a99bd6' },
  blue: { label: 'Blau', hex: '#4a82b8' },
  green: { label: 'Grün', hex: '#7ea583' },
}

type Lab = [number, number, number]
const cache = new Map<string, Lab>()

function toLab(hex: string): Lab {
  const hit = cache.get(hex)
  if (hit) return hit
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116)
  const x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047)
  const y = f(0.2126 * r + 0.7152 * g + 0.0722 * b)
  const z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883)
  const lab: Lab = [116 * y - 16, 500 * (x - y), 200 * (y - z)]
  cache.set(hex, lab)
  return lab
}

/** Wahrgenommener Farbabstand (CIE76). Unter etwa 5 kaum zu unterscheiden. */
export function colorDistance(a: string, b: string): number {
  const [p, q] = [toLab(a), toLab(b)]
  return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2])
}
