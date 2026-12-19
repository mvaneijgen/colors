<script setup>
const route = useRoute()
const { app } = useRuntimeConfig()
const site = 'https://colors.mvaneijgen.nl/'
const canonical = computed(() => site + (route.name === 'index' ? '' : route.name + '/'))
const image = site + 'share.jpg'
const imageAlt = '4096 Colors over a grid of rainbow hex swatches'
const title = computed(() => route.meta.title || '4096 Colors')
const description = computed(() => route.meta.description)

useSavedPalette()
useHead({
  link: [
    { rel: 'icon', href: app.baseURL + 'favicon.png', type: 'image/png' },
    { rel: 'apple-touch-icon', href: app.baseURL + 'apple-touch-icon.png' },
    { rel: 'canonical', href: canonical },
  ],
})
useSeoMeta({
  title,
  description,
  author: 'Mitchel van Eijgen',
  robots: 'max-image-preview:large',
  ogSiteName: '4096 Colors',
  ogLocale: 'en_GB',
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogUrl: canonical,
  ogImage: image,
  ogImageType: 'image/jpeg',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: imageAlt,
  twitterCard: 'summary_large_image',
  twitterCreator: '@mvaneijgen',
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: image,
  twitterImageAlt: imageAlt,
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
