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

// Docs pages merged into others: the old address stays, in every language, and leads to the new page.
const movedDocs: Record<string, string> = { 'lock-model': 'app-lock', 'feedback': 'diagnostics' }
const docsRedirects = Object.fromEntries(locales.flatMap(({ code }) => Object.entries(movedDocs).map(([from, to]) => {
  const prefix = code === 'en' ? '' : `/${code}`
  return [`${prefix}/docs/${from}/`, { redirect: { to: `${prefix}/docs/${to}/`, statusCode: 301 as const } }]
})))

/** What a moved address serves: a page that names the new one and goes there, also without JavaScript. */
function movedPage(route: string) {
  const code = locales.find(l => route.startsWith(`/${l.code}/`))?.code ?? 'en'
  const slug = movedDocs[route.split('/').at(-2)!]!
  const source = readFileSync(new URL(`./user-docs/${code === 'en' ? '' : `${code}/`}${slug}.md`, import.meta.url), 'utf8')
  const field = (key: string) => (source.match(new RegExp(`^${key}: (.*)$`, 'm'))?.[1] ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
  const to = `${code === 'en' ? '' : `/${code}`}/docs/${slug}/`
  return `<!doctype html>
<html lang="${code}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${field('title')}</title>
  <meta name="description" content="${field('description')}">
  <meta name="robots" content="noindex, follow">
  <link rel="canonical" href="https://index-one.io${to}">
  <meta property="og:title" content="${field('title')}">
  <meta property="og:url" content="https://index-one.io${to}">
  <meta property="og:image" content="https://index-one.io/og-image.png">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/svg+xml" href="/assets/icon.svg">
  <meta http-equiv="refresh" content="0; url=${to}">
</head>
<body>
  <h1><a href="${to}">${field('title')}</a></h1>
</body>
</html>
`
}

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

  routeRules: docsRedirects,

  nitro: {
    prerender: {
      routes: [...localizedRoutes, ...docsRoutes, ...Object.keys(docsRedirects), '/sitemap.xml'],
      crawlLinks: false,
      failOnError: true,
    },
    hooks: {
      'prerender:generate'(route) {
        if (route.route in docsRedirects) route.contents = movedPage(route.route)
      },
    },
  },

  vite: {
    build: { assetsInlineLimit: 0 },
  },

  typescript: { strict: true },
})
