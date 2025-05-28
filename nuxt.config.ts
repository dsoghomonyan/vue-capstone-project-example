// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2024-11-27',
  devtools: { enabled: true },
  devServer: {
    port: 4000,
    host: 'localhost'
  },
  imports: {
    dirs: ['components', 'composables', 'utils'],
  },
  future: { compatibilityVersion: 4 },  
  modules: ['@nuxt/ui', '@nuxt/eslint', '@nuxt/test-utils'],
  vite: {},
})