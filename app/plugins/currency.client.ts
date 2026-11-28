/** Picks the price currency from the visitor's time zone and language. Nothing is sent or stored. */
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:mounted', () => {
    const { detected } = useCurrency()
    let timeZone: string | undefined
    try { timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone } catch { /* the language decides */ }
    detected.value = currencyFromBrowser(timeZone, navigator.languages ?? [navigator.language])
  })
})
