export function hexAt(index) {
  return '#' + index.toString(16).padStart(3, '0')
}

// Each 16 × 16 plane fixes red and varies green downwards and blue across.
const redLevels = {
  1024: [0, 4, 8, 12],
  1536: [0, 1, 4, 5, 8, 9],
  4096: Array.from({ length: 16 }, (_, index) => index),
}

export function gridColors(count) {
  return redLevels[count].flatMap(red =>
    Array.from({ length: 256 }, (_, index) => hexAt(red * 256 + index)),
  )
}

const linear = Array.from({ length: 16 }, (_, digit) => {
  const value = digit / 15
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
})

// Pick the text color with the higher WCAG contrast ratio.
export function ink(hex) {
  const [red, green, blue] = hex.slice(1).split('').map(digit => linear[parseInt(digit, 16)])
  const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue
  return (luminance + 0.05) ** 2 > 0.0525 ? '#000' : '#fff'
}
