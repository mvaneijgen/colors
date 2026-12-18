<script setup>
import avatar from '../credits/mitchel.jpg'

useHead({
  script: [{ key: 'maker-credit', src: 'https://mvaneijgen.nl/credits/maker-credit.js', async: true }],
})
</script>

<template>
  <component
    :is="'maker-credit'"
    :avatar="avatar"
    project="4096 Colors"
    reason="Give me 16 million colors and I’ll spend all day choosing one. So I kept just the 4,096 I can write in three hex digits. #0ab is the same color as #00aabb, and I can actually remember it."
  >
    <a href="https://mvaneijgen.nl/">About the maker</a>
  </component>
</template>

<style scoped>
maker-credit {
  --credit-panel: white;
  --credit-text: #141618;
  --credit-accent: #006d64;
}
</style>
