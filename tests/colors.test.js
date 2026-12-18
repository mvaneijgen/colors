import assert from 'node:assert/strict'
import test from 'node:test'
import { gridColors, ink } from '../app/utils/colors.js'
import { generatePalette, initialPalette, isPalette, paletteCSS, schemes } from '../app/utils/palette.js'

test('the grids contain distinct colors in the original order', () => {
  const full = gridColors(4096)
  assert.equal(full.length, 4096)
  assert.equal(new Set(full).size, 4096)
  assert.equal(full[0], '#000')
  assert.equal(full[186], '#0ba')
  assert.equal(full.at(-1), '#fff')
  assert.deepEqual(gridColors(1024), full.filter((_, index) => index % 1024 < 256))
  assert.equal(new Set(gridColors(1536)).size, 1536)
  assert.equal(ink('#00f'), '#fff')
  assert.equal(ink('#0ba'), '#000')
})

test('every scheme changes each unlocked swatch, even with repeated random values', () => {
  for (const scheme of Object.keys(schemes)) {
    const original = initialPalette()
    original[1].locked = true
    original[4].locked = true
    let previous = original
    for (let iteration = 0; iteration < 10; iteration++) {
      const next = generatePalette(previous, scheme, () => 0.5)
      assert.ok(isPalette(next))
      assert.equal(new Set(next.map(swatch => swatch.hex)).size, 6)
      next.forEach((swatch, index) => {
        if (original[index].locked) assert.deepEqual(swatch, original[index])
        else assert.notEqual(swatch.hex, previous[index].hex)
      })
      previous = next
    }
  }
})

test('monochromatic palettes follow the locked hue, including neutral grays', () => {
  const palette = initialPalette()
  palette[2] = { hex: '#777', locked: true }
  const neutral = generatePalette(palette, 'Monochromatic')
  assert.ok(neutral.every(({ hex }) => hex[1] === hex[2] && hex[2] === hex[3]))

  palette[2].hex = '#f00'
  const reds = generatePalette(palette, 'Monochromatic', () => 0.5)
  assert.ok(reds.every(({ hex }) => hex[1] > hex[2] && hex[2] === hex[3]))
})

test('all locks hold and CSS exports the exact displayed order', () => {
  const palette = initialPalette().map(swatch => ({ ...swatch, locked: true }))
  assert.deepEqual(generatePalette(palette, 'Random'), palette)
  assert.equal(paletteCSS(palette), `:root {
  --color-1: #234;
  --color-2: #087;
  --color-3: #0ba;
  --color-4: #fe9;
  --color-5: #f86;
  --color-6: #d35;
}`)
})

test('invalid saved palettes cannot replace the current colors', () => {
  assert.equal(isPalette(null), false)
  assert.equal(isPalette(initialPalette().slice(1)), false)
  const palette = initialPalette()
  palette[2] = { hex: 'bad', locked: true }
  assert.equal(isPalette(palette), false)
})
