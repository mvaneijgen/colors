export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  experimental: {
    payloadExtraction: 'client',
    // All six picker links open the same grid with a different slot selected.
    defaults: {
      nuxtLink: { prefetchOn: { visibility: false, interaction: true } },
    },
  },
  modules: ['@nuxt/eslint'],
  css: [
    '@fontsource-variable/raleway/index.css',
    '~/assets/main.scss',
  ],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [{ name: 'theme-color', content: '#00bbaa' }],
    },
  },
  nitro: {
    prerender: { routes: ['/', '/all', '/sophie', '/palette', '/about'] },
  },
})
