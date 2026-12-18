<script setup>
import '../credits/maker-credit.js'
</script>

<template>
  <component
    :is="'maker-credit'"
    project="4096 Colors"
    reason="Give me 16 million colors and I’ll spend all day choosing one. So I kept just the 4,096 I can write in three hex digits. #0ab is the same color as #00aabb, and I can actually remember it."
  />
</template>

<style scoped>
maker-credit {
  --credit-panel: white;
  --credit-text: #141618;
  --credit-accent: #006d64;
}
</style>
