<script setup>
definePageMeta({
  count: 4096,
  title: 'All 4,096 three-digit hex colors · 4096 Colors',
  description: 'Browse every three-digit CSS hex color in one grid. Click to copy a code or use the arrow keys to compare nearby shades.',
})
</script>

<template>
  <ColorGrid :count="4096" />
</template>
