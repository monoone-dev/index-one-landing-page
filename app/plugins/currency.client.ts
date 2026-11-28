import type { CurrencyCode } from '~/composables/useCurrency'

/** Picks the price currency from the visitor's time zone and language. Nothing is sent or stored. */
export default defineNuxtPlugin((nuxtApp) => {
  // The state is taken here, not through useCurrency(): that calls useI18n(), which works only inside
  // a component, and from a hook it replaces every page with the error screen.
  const detected = useState<CurrencyCode | null>('visitor-currency', () => null)
  nuxtApp.hook('app:mounted', () => {
    let timeZone: string | undefined
    try { timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone } catch { /* the language decides */ }
    detected.value = currencyFromBrowser(timeZone, navigator.languages ?? [navigator.language])
  })
})
