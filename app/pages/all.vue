<script setup>
definePageMeta({ count: 4096 })
useHead({ title: 'All 4096 colors' })
</script>

<template>
  <ColorGrid :count="4096" />
</template>
