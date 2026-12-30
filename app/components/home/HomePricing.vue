<script setup lang="ts">
import { plans } from '~/data/shared'

// The three prices and nothing else; the allowances and the comparison are on /pricing.
const c = useContent()
const to = useLocalLink()
const { locale } = useI18n()
const { currency } = useCurrency()

const format = (minor: number, code: string) =>
  new Intl.NumberFormat(locale.value, { style: 'currency', currency: code, maximumFractionDigits: 0 }).format(minor / 100)
const billedIn = offerOf('personal').price.currency

const rows = computed(() => plans.map(({ id }) => {
  const copy = c.value.pricing.plans[id]
  const amount = priceOf(id, currency.value)
  return {
    id,
    name: copy.name,
    audience: copy.audience,
    price: `${amount && currency.value !== billedIn ? '≈\u00A0' : ''}${format(amount, currency.value)}`,
    period: fill(copy.period, { seats: offerOf(id).minSeats }),
  }
}))
const billing = computed(() => fill(c.value.pricing.billing, {
  personal: format(priceOf('personal', billedIn), billedIn),
  team: format(priceOf('team', billedIn), billedIn),
}))
</script>

<template>
  <section class="home-block home-inner home-split prices" aria-labelledby="home-pricing-title">
    <div>
      <h2 id="home-pricing-title">{{ c.home.pricing.title }}</h2>
      <NuxtLink :to="to('/pricing')" class="home-more">{{ c.cta.compare }}<UIcon name="i-lucide-arrow-right" /></NuxtLink>
    </div>
    <div>
      <ul class="prices__list">
        <li v-for="row in rows" :key="row.id">
          <div>
            <h3>{{ row.name }}</h3>
            <p>{{ row.audience }}</p>
          </div>
          <p class="prices__cost"><b>{{ row.price }}</b><span>{{ row.period }}</span></p>
        </li>
      </ul>
      <p v-if="currency !== billedIn" class="prices__note">{{ billing }}</p>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.prices {
  align-items: start;

  &__list {
    margin: 0;
    padding: 0;
    border-top: 1px solid var(--rule);
    list-style: none;

    li {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      padding: 24px 0;
      border-bottom: 1px solid var(--rule);
    }

    h3 {
      font-size: 24px;

      @include below(sm) {
        font-size: 21px;
      }
    }

    p {
      margin: 4px 0 0;
      font-size: 16px;
    }
  }

  .prices__cost {
    max-width: 11em;
    margin: 0;
    text-align: right;

    b {
      display: block;
      font-size: 38px;
      font-weight: 620;
      line-height: 1.15;
      letter-spacing: -0.04em;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;

      @include below(sm) {
        font-size: 32px;
      }
    }

    span {
      display: block;
      color: var(--text-muted);
      font-size: 14px;
      line-height: 1.35;
      text-wrap: balance;
    }
  }

  .prices__note {
    margin: 16px 0 0;
    color: var(--text-muted);
    font-size: 14px;
  }
}
</style>
