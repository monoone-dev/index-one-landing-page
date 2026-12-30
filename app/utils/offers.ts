import catalog from '~/data/billing-catalog.v1.json'
import type { PlanId } from '~~/i18n/content/types'

// Every amount, allowance and seat minimum comes from the billing catalog. A plan missing from it
// must stop the build, never render as a price of zero.
export function offerOf(id: PlanId) {
  const offer = catalog.offers.find(o => o.id === id)
  if (!offer) throw new Error(`billing-catalog.v1.json has no offer "${id}"`)
  return offer
}

// The catalog prices in PLN and lists the other currencies beside it; a missing one stops the build.
export function priceOf(id: PlanId, code: string) {
  const { price } = offerOf(id)
  if (code === price.currency) return price.amountMinor
  const other = price.otherCurrencies.find(p => p.currency === code)
  if (!other) throw new Error(`billing-catalog.v1.json has no ${code} price for "${id}"`)
  return other.amountMinor
}
