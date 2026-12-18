<script setup>
definePageMeta({ count: 1024 })
useHead({ title: '1024 colors' })
</script>

<template>
  <ColorGrid :count="1024" />
</template>
