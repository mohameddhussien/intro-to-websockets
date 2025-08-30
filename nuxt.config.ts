export default defineNuxtConfig({
  runtimeConfig: {
    apiSecret: process.env.NUXT_AUTH_SECRET || '371202c24744d988133cd08729d9d0e3',
    githubClientId: process.env.NUXT_OAUTH_GITHUB_CLIENT_ID,
    githubClientSecret: process.env.NUXT_OAUTH_GITHUB_CLIENT_SECRET,
    googleClientId: process.env.NUXT_OAUTH_GOOGLE_CLIENT_ID,
    googleClientSecret: process.env.NUXT_OAUTH_GOOGLE_CLIENT_SECRET,
  },
  modules: [
    '@nuxt/ui',
    '@nuxt/eslint',
    '@nuxthub/core',
    '@sidebase/nuxt-auth',
    '@pinia/nuxt',
    '@pinia/colada-nuxt'
  ],
  devtools: {
    vueDevTools: true
  },
  css: ['~/assets/main.css'],
  future: { compatibilityVersion: 4 },
  compatibilityDate: '2025-04-02',
  hub: {
    database: true,
  },
  auth: {

  },
  // Development config
  eslint: {
    config: {
      stylistic: {
        quotes: 'single',
        commaDangle: 'never'
      }
    }
  }
})
