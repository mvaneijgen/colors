<script setup>
definePageMeta({
  count: 1024,
  title: '4096 Colors · Hex color picker and CSS palettes',
  description: 'Start with 1,024 three-digit hex colors. Click a swatch to copy its code, browse all 4,096 colors or build a six-color CSS palette.',
})
</script>

<template>
  <ColorGrid :count="1024" />
</template>
