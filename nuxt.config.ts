// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2024-11-27',
  devtools: { enabled: true },
  devServer: {
    port: 4000,
    host: 'localhost'
  },
  // Single-page application: favourites live in Local Storage, which only exists in the browser
  ssr: false,
  app: {
    head: {
      title: 'Rick and Morty Characters',
      htmlAttrs: { lang: 'en' },
    },
  },
  imports: {
    dirs: ['components', 'composables', 'utils'],
  },
  future: { compatibilityVersion: 4 },
  modules: ['@nuxt/ui', '@nuxt/eslint', '@nuxt/test-utils', '@pinia/nuxt'],
  // The prototypes only have a light theme
  ui: { colorMode: false },
  // Ship the icons with the app, so it can be hosted as static files
  icon: {
    // The listed icons are used inside Nuxt UI components, so scanning our code misses them
    clientBundle: { scan: true, icons: ['lucide:check', 'lucide:chevron-down'] },
  },
  vite: {},
})
