/**
 * Ronin brand tokens — canonical reference.
 *
 * apps/web mirrors these values in tailwind.config.js / index.css
 * (Tailwind needs static CSS variables at build time). When you change a
 * value here, change it there too. Future apps (nutrition, logbook)
 * should consume this file directly.
 */

export const colors = {
  /** Deep ink — primary background */
  ink: '#0D0D0C',
  /** Raised panel surface */
  surface: '#141413',
  /** Bone — primary text */
  bone: '#EBE7DC',
  /** Muted text */
  ash: '#96907F',
  /** Hairline borders */
  line: '#262624',
  /** Vermillion (shu-iro) — the single accent. Use sparingly. */
  vermillion: '#CE3A1D',
  /** Vermillion, hover/active */
  vermillionHot: '#E04A2A',
} as const

export const fonts = {
  display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
  body: ['Inter', 'system-ui', 'sans-serif'],
  mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
  /** CJK watermark glyphs (浪人) — Mincho serif for martial weight */
  cjkSerif: ['"Hiragino Mincho ProN"', '"Yu Mincho"', '"Noto Serif JP"', 'serif'],
} as const

export const radii = {
  /** Ronin surfaces are nearly square — discipline, not decoration */
  base: '0.125rem',
} as const

export type RoninColor = keyof typeof colors
