export default defineNuxtConfig({
  compatibilityDate: '2025-03-01',
  devtools: { enabled: false },
  ssr: true,
  css: ['~/assets/css/main.css'],

  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || '/pangasinan-heritage-digital-showcase/',
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      title: 'Pangasinan Heritage Digital Showcase',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Explore Pangasinan’s most iconic heritage sites — Alaminos’ Hundred Islands, Bolinao Lighthouse, and Balungao Hot Spring — in a fast, accessible, mobile-first digital showcase.',
        },
        { name: 'theme-color', content: '#be185d' },
      ],
      link: [
        {
          rel: 'icon',
          type: 'image/svg+xml',
          href: `${process.env.NUXT_APP_BASE_URL || '/pangasinan-heritage-digital-showcase/'}favicon.svg`,
        },
      ],
    },
  },

  nitro: {
    preset: 'github_pages',
    prerender: {
      crawlLinks: true,
      routes: ['/', '/sites', '/about'],
    },
  },

  routeRules: {
    '/': { prerender: true },
    '/sites': { prerender: true },
    '/about': { prerender: true },
  },
})
