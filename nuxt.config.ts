import { readFileSync } from 'node:fs'

const localeFile = { path: 'bundled.ts', cache: false }

const locales = [
  { code: 'en', language: 'en-US', name: 'English', file: localeFile },
  { code: 'pl', language: 'pl-PL', name: 'Polski', file: localeFile },
  { code: 'es', language: 'es-ES', name: 'Español', file: localeFile },
  { code: 'it', language: 'it-IT', name: 'Italiano', file: localeFile },
  { code: 'fr', language: 'fr-FR', name: 'Français', file: localeFile },
  { code: 'pt', language: 'pt-BR', name: 'Português', file: localeFile },
  { code: 'de', language: 'de-DE', name: 'Deutsch', file: localeFile },
  { code: 'zh', language: 'zh-CN', name: '简体中文', file: localeFile },
  { code: 'ja', language: 'ja-JP', name: '日本語', file: localeFile },
]

const pages = ['/', '/features/', '/privacy/', '/pricing/', '/changelog/', '/meeting-bot/']
const localizedRoutes = locales.flatMap(({ code }) =>
  pages.map(page => (code === 'en' ? page : `/${code}${page}`)),
)

// The documentation, in every language: /docs/ and one page per entry in user-docs/nav.json.
const docsNav = JSON.parse(readFileSync(new URL('./user-docs/nav.json', import.meta.url), 'utf8')) as { groups: { pages: string[] }[] }
const docsPaths = ['/docs/', ...docsNav.groups.flatMap(g => g.pages.map(slug => `/docs/${slug}/`))]
const docsRoutes = locales.flatMap(({ code }) => docsPaths.map(path => (code === 'en' ? path : `/${code}${path}`)))

export default defineNuxtConfig({
  compatibilityDate: '2026-10-01',
  modules: ['@nuxt/ui', '@nuxtjs/i18n'],
  css: ['~/assets/css/main.css', '~/assets/scss/main.scss'],
  devtools: { enabled: false },
  telemetry: false,

  ui: {
    fonts: false,
    theme: { colors: ['primary', 'neutral'] },
    experimental: { componentDetection: true },
  },

  i18n: {
    baseUrl: 'https://index-one.io',
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    trailingSlash: true,
    locales,
    // The module would record every visited page as the visitor's choice and redirect by it. The
    // site does this itself: app/plugins/root-language.client.ts and the language menu.
    detectBrowserLanguage: false,
  },

  colorMode: {
    preference: 'system',
    fallback: 'dark',
    storageKey: 'index-one-theme',
  },

  icon: {
    mode: 'svg',
    provider: 'none',
    fallbackToApi: false,
    serverBundle: 'local',
    clientBundle: {
      scan: { globInclude: ['app/**/*.{vue,ts}'] },
      sizeLimitKb: 0,
    },
  },

  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/assets/icon.svg' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', type: 'image/png', href: '/favicon-32.png', sizes: '32x32' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
      meta: [
        { name: 'theme-color', content: '#0862f6' },
        { name: 'color-scheme', content: 'light dark' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
    },
  },

  experimental: {
    appManifest: false,
    payloadExtraction: false,
  },

  features: {
    inlineStyles: true,
  },

  nitro: {
    prerender: {
      routes: [...localizedRoutes, ...docsRoutes, '/sitemap.xml'],
      crawlLinks: false,
      failOnError: true,
    },
  },

  vite: {
    build: { assetsInlineLimit: 0 },
  },

  typescript: { strict: true },
})
