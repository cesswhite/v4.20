// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  runtimeConfig: {
    public: {
      cloudflareBeaconToken: 'b8832e5dee764959abba84280b938061',
    },
  },
  modules: ['@nuxt/ui', '@pinia/nuxt', '@nuxt/image'],
  image:{
    format: ['webp']
  },
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  compatibilityDate: '2025-11-11'
})