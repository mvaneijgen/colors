<script setup>
import work from '../../work.json'

useHead({ script: [{ type: 'application/ld+json', textContent: JSON.stringify(work) }] })
definePageMeta({
  count: 1024,
  title: '4096 Colors · Hex color picker and CSS palettes',
  description: 'Start with 1,024 three-digit hex colors. Click a swatch to copy its code, browse all 4,096 colors or build a six-color CSS palette.',
})
</script>

<template>
  <div>
    <ColorGrid :count="1024" />
    <!-- work:guide -->
    <details class="tool-guide">
      <summary>How to use 4096 Colors</summary>
      <p>Browse short CSS hex colors and build a six-color palette.</p>
      <p>Open Palette and pick #0ba for one swatch. Leave it locked and press Space to generate five new colors. Copy CSS gives you all six custom properties.</p>
      <h2>Why are there 4,096 colors?</h2>
      <p>Each of three digits has 16 choices. CSS repeats each digit, so #0ba and #00bbaa give exactly the same teal.</p>
      <p><a href="https://filters.mvaneijgen.nl/">Filter Lab</a> · <a href="https://clip-path.mvaneijgen.nl/">Clip / Path</a> · <a href="https://mvaneijgen.nl/work/#colors">All projects</a></p>
    </details>
    <!-- /work:guide -->
  </div>
</template>

<style scoped>
.tool-guide { max-width: 70ch; margin: 0 auto; padding: 1em 1.25em; font-size: 15px; line-height: 1.55; text-align: left; }
.tool-guide summary { cursor: pointer; font-weight: 600; }
.tool-guide p, .tool-guide h2 { margin: .75em 0 0; font-size: inherit; line-height: inherit; letter-spacing: normal; }
.tool-guide a { color: inherit; text-decoration: underline; text-underline-offset: .15em; }
</style>
