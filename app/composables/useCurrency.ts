export type CurrencyCode = 'PLN' | 'EUR' | 'USD'
export const currencyCodes: readonly CurrencyCode[] = ['PLN', 'EUR', 'USD']

const euroTimeZones = new Set([
  'Europe/Berlin', 'Europe/Paris', 'Europe/Madrid', 'Europe/Rome', 'Europe/Amsterdam', 'Europe/Brussels',
  'Europe/Vienna', 'Europe/Lisbon', 'Europe/Dublin', 'Europe/Helsinki', 'Europe/Athens', 'Europe/Luxembourg',
  'Europe/Tallinn', 'Europe/Riga', 'Europe/Vilnius', 'Europe/Bratislava', 'Europe/Ljubljana', 'Europe/Zagreb',
  'Europe/Malta', 'Asia/Nicosia', 'Europe/Monaco', 'Europe/Andorra', 'Europe/San_Marino', 'Europe/Vatican',
  'Atlantic/Azores', 'Atlantic/Madeira', 'Africa/Ceuta',
])
const euroRegions = new Set(['AT', 'BE', 'HR', 'CY', 'EE', 'FI', 'FR', 'DE', 'GR', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PT', 'SK', 'SI', 'ES', 'MC', 'AD', 'SM', 'VA'])

/** Where the visitor is, as far as the browser tells without any request: the time zone, then the language's region. */
export function currencyFromBrowser(timeZone: string | undefined, languages: readonly string[]): CurrencyCode {
  if (timeZone === 'Europe/Warsaw') return 'PLN'
  if (timeZone && euroTimeZones.has(timeZone)) return 'EUR'
  if (timeZone) return 'USD'
  const region = languages.map(l => l.split('-')[1]?.toUpperCase()).find(Boolean)
  if (region === 'PL') return 'PLN'
  return region && euroRegions.has(region) ? 'EUR' : 'USD'
}

/** The page is built once, so it starts in the currency of the site language and switches after load. */
export function useCurrency() {
  const { locale } = useI18n()
  const detected = useState<CurrencyCode | null>('visitor-currency', () => null)
  const byLanguage = computed<CurrencyCode>(() => locale.value === 'pl' ? 'PLN' : ['de', 'es', 'fr', 'it'].includes(locale.value) ? 'EUR' : 'USD')
  return { currency: computed(() => detected.value ?? byLanguage.value), detected, choose: (code: CurrencyCode) => { detected.value = code } }
}
