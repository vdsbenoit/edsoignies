import { association } from './app/data/association'

const siteUrl = 'https://edsoignies.be'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: [
    '@nuxtjs/i18n',
    '@nuxt/fonts',
    '@nuxt/image',
    '@nuxtjs/robots',
    '@nuxtjs/sitemap',
    'nuxt-schema-org',
  ],
  css: [
    '~/assets/css/tokens.css',
    '~/assets/css/base.css',
    '~/assets/css/layout.css',
    '~/assets/css/components.css',
  ],
  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
      meta: [
        { name: 'theme-color', content: '#ffffff' },
      ],
    },
  },
  vite: {
    $client: {
      build: {
        /** Lists every library sent to visitors. Nuxt only publishes what is in `_nuxt`. Fonts and icons are in `public/font-and-icon-licenses.txt`. */
        license: { fileName: '_nuxt/third-party-licenses.txt' },
      },
    },
  },
  site: {
    url: siteUrl,
    name: association.name,
  },
  i18n: {
    baseUrl: siteUrl,
    defaultLocale: 'fr',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    locales: [
      {
        code: 'fr',
        language: 'fr-BE',
        name: 'Français',
        file: 'fr.json',
      },
      {
        code: 'nl',
        language: 'nl-BE',
        name: 'Nederlands',
        file: 'nl.json',
      },
      {
        code: 'en',
        language: 'en',
        name: 'English',
        file: 'en.json',
      },
    ],
  },
  fonts: {
    defaults: {
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin'],
    },
    families: [
      { name: 'Gabarito', provider: 'google', global: true },
      { name: 'Nunito Sans', provider: 'google', global: true },
      {
        name: 'OpenDyslexic',
        provider: 'fontsource',
        weights: [400, 700],
        global: true,
        preload: false,
      },
    ],
  },
  image: {
    quality: 75,
    format: ['webp'],
  },
  schemaOrg: {
    identity: {
      type: 'Organization',
      name: association.name,
      logo: '/images/logo.png',
      email: association.email,
      foundingDate: association.foundingYear,
      address: {
        streetAddress: association.address.street,
        postalCode: association.address.postalCode,
        addressLocality: association.address.city,
        addressCountry: 'BE',
      },
      sameAs: [association.facebook],
    },
  },
})
