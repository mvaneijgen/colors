<script setup>
const route = useRoute()
const { app } = useRuntimeConfig()
const site = 'https://colors.mvaneijgen.nl/'
const canonical = computed(() => site + (route.name === 'index' ? '' : route.name + '/'))

useSavedPalette()
useHead({
  titleTemplate: title => title ? `${title} · 4096 Colors` : '4096 Colors',
  link: [
    { rel: 'icon', href: app.baseURL + 'favicon.png', type: 'image/png' },
    { rel: 'apple-touch-icon', href: app.baseURL + 'apple-touch-icon.png' },
    { rel: 'canonical', href: canonical },
  ],
})
useSeoMeta({
  description: 'Browse 4,096 three-digit hex colors. Pick and lock your favorites, generate a six-color palette, and copy it as CSS.',
  ogTitle: '4096 Colors',
  ogType: 'website',
  ogUrl: canonical,
  ogImage: site + 'colors.jpg',
  ogImageAlt: 'The six-swatch palette builder in 4096 Colors',
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <div class="workspace">
    <NuxtRouteAnnouncer />
    <SiteSidebar />
    <main>
      <NuxtPage />
    </main>
    <footer class="mobile-credit">
      <ProjectCredit />
    </footer>
    <CopyNotice />
  </div>
</template>

<style scoped>
.mobile-credit { display: none; }
@media (max-width: 960px) {
  .mobile-credit {
    display: flex;
    justify-content: center;
    padding: 8px;
    border-top: 1px solid var(--line);
  }
}
</style>
