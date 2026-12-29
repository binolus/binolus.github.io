import type { AccentTone } from '../content'

// Raycast category accent palette — used exclusively inside app-icon tiles and status indicators.
export const accentStyles: Record<AccentTone, { fg: string; bg: string; border: string; dot: string }> = {
  yellow: {
    fg: '#ffc533',
    bg: 'rgb(255 197 51 / 0.14)',
    border: 'rgb(255 197 51 / 0.28)',
    dot: '#ffc533',
  },
  blue: {
    fg: '#57c1ff',
    bg: 'rgb(87 193 255 / 0.14)',
    border: 'rgb(87 193 255 / 0.28)',
    dot: '#57c1ff',
  },
  green: {
    fg: '#59d499',
    bg: 'rgb(89 212 153 / 0.14)',
    border: 'rgb(89 212 153 / 0.28)',
    dot: '#59d499',
  },
  red: {
    fg: '#ff6161',
    bg: 'rgb(255 97 97 / 0.14)',
    border: 'rgb(255 97 97 / 0.28)',
    dot: '#ff6161',
  },
}
