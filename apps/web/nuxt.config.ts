// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/eslint', '@nuxt/ui', '@nuxt/devtools'],
  eslint: {
    config: {
      standalone: false,
    },
  },
  ui: {
    fonts: true,
  },
  devServer: {
    port: 7001,
  },
})
