import { hexAt } from './colors.js'

export const schemes = {
  Random: [],
  Monochromatic: [0],
  Analogous: [0, 30, -30],
  Complementary: [0, 180],
  'Split complementary': [0, 150, 210],
  Triadic: [0, 120, 240],
}

export function initialPalette() {
  const colors = ['#234', '#087', '#0ba', '#fe9', '#f86', '#d35']
  return colors.map(hex => ({ hex, locked: false }))
}

export function isPalette(value) {
  return Array.isArray(value) && value.length === 6 && value.every(swatch =>
    typeof swatch?.locked === 'boolean' && typeof swatch.hex === 'string' && /^#[a-f0-9]{3}$/.test(swatch.hex),
  )
}

export function paletteCSS(palette) {
  const variables = palette.map(({ hex }, index) => `  --color-${index + 1}: ${hex};`)
  return [':root {', ...variables, '}'].join('\n')
}

function describe(hex) {
  const [red, green, blue] = hex.slice(1).split('').map(digit => parseInt(digit, 16))
  const max = Math.max(red, green, blue)
  const min = Math.min(red, green, blue)
  const range = max - min
  const lightness = (min + max) / 30
  if (!range) return { hex, hue: null, lightness, saturation: 0 }

  let sector
  if (max === red) sector = (green - blue) / range
  else if (max === green) sector = (blue - red) / range + 2
  else sector = (red - green) / range + 4

  return {
    hex,
    hue: (sector * 60 + 360) % 360,
    saturation: range / (15 - Math.abs(max + min - 15)),
    lightness,
  }
}

const colors = Array.from({ length: 4096 }, (_, index) => describe(hexAt(index)))

function hueDistance(a, b) {
  const difference = Math.abs(a - b)
  return Math.min(difference, 360 - difference)
}

// Search the actual shorthand gamut. Rounding six-digit colors can collapse
// distinct shades into one swatch, especially near black and white.
function closestColor(hue, lightness, saturation, excluded) {
  let best
  let bestScore = Infinity
  for (const color of colors) {
    if (excluded.has(color.hex)) continue
    if ((color.hue === null) !== (hue === null)) continue
    const hueError = hue === null ? 0 : hueDistance(hue, color.hue) / 60
    const score = hueError
      + Math.abs(lightness - color.lightness)
      + Math.abs(saturation - color.saturation) * 0.3
    if (score < bestScore) {
      bestScore = score
      best = color.hex
    }
  }
  return best
}

export function generatePalette(palette, scheme, random = Math.random) {
  const locked = palette.filter(swatch => swatch.locked).map(swatch => describe(swatch.hex))
  const base = locked.find(color => color.hue !== null)
  const grayscale = scheme === 'Monochromatic' && locked.length > 0 && !base
  const anchor = base?.hue ?? random() * 360
  const hues = schemes[scheme].map(offset => (anchor + offset + 360) % 360)
  const excluded = new Set(palette.map(swatch => swatch.hex))
  const saturation = base?.saturation ?? 0.5 + random() * 0.4
  const tones = [0.15, 0.28, 0.41, 0.54, 0.67, 0.80]

  // Start with a companion hue when the base is already locked.
  let nextHue = base ? 1 : 0
  return palette.map((swatch, index) => {
    if (swatch.locked) return swatch
    const hue = hues.length ? hues[nextHue++ % hues.length] : random() * 360
    // Random palettes can put a dark or light color in any unlocked slot.
    const tone = scheme === 'Random'
      ? tones.splice(Math.floor(random() * tones.length), 1)[0]
      : tones[index]
    const lightness = tone + random() * 0.10
    const strength = scheme === 'Monochromatic' ? saturation : 0.4 + random() * 0.55
    const hex = closestColor(grayscale ? null : hue, lightness, strength, excluded)
    excluded.add(hex)
    return { hex, locked: false }
  })
}
