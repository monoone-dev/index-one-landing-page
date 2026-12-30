<script setup lang="ts">
import { plans } from '~/data/shared'
import catalog from '~/data/billing-catalog.v1.json'
import type { PlanId } from '~~/i18n/content/types'

const props = withDefaults(defineProps<{ level?: 1 | 2 }>(), { level: 2 })

const sub = computed(() => props.level === 1 ? 'h2' : 'h3')
const c = useContent()
const to = useLocalLink()
const { locale } = useI18n()
const legal = useLegalDocs()
const { currency: visitorCurrency, choose: chooseCurrency } = useCurrency()

const currency = (code: string) => new Intl.NumberFormat(locale.value, { style: 'currency', currency: code, maximumFractionDigits: 0 })
const quantity = (n: number) => new Intl.NumberFormat(locale.value).format(n)
const gigabytes = (bytes: number) => quantity(bytes / 1e9)
// Plural forms by Intl.PluralRules, as changelog.vue picks them; `n` chooses the form, `shown` is printed.
function plural(forms: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }, n: number, shown: string = quantity(n)) {
  return fill(forms[new Intl.PluralRules(locale.value).select(n)] ?? forms.other, { count: shown })
}
const hours = (ms: number) => plural(c.value.offer.hours, ms / 3_600_000)
function days(list: number[]) {
  const shown = new Intl.ListFormat(locale.value, { type: 'disjunction' }).format(list.map(quantity))
  return plural(c.value.offer.days, list.at(-1) ?? 0, shown)
}

// Checkout and invoices are in the catalog's own currency (PLN); the other currencies are approximate.
const billedIn = offerOf('personal').price.currency
const approximate = computed(() => visitorCurrency.value !== billedIn)
const billing = computed(() => fill(c.value.pricing.billing, {
  personal: currency(billedIn).format(priceOf('personal', billedIn) / 100),
  team: currency(billedIn).format(priceOf('team', billedIn) / 100),
}))

const trustIcons: Record<PlanId, string> = {
  free: 'i-lucide-credit-card',
  personal: 'i-lucide-rotate-ccw',
  team: 'i-lucide-settings-2',
}

const cards = computed(() => plans.map((plan) => {
  const offer = offerOf(plan.id)
  const copy = c.value.pricing.plans[plan.id]
  const values = { ivy: quantity(offer.limits.ivyUnits), storage: gigabytes(offer.limits.storageBytes), asr: hours(offer.limits.asrMs), seats: offer.minSeats }
  return {
    ...plan,
    copy,
    featured: plan.id === 'personal',
    approximate: approximate.value && offer.price.amountMinor > 0,
    // Split so the number can be the hero and the currency sits beside it, in every locale's order.
    price: currency(visitorCurrency.value).formatToParts(priceOf(plan.id, visitorCurrency.value) / 100),
    period: fill(copy.period, values),
    points: copy.points.map(point => fill(point, values)),
    trustIcon: trustIcons[plan.id],
  }
}))

// Phones stack the cards, so Free fills the first screen; this line keeps the paid offer in view.
const peek = computed(() => cards.value.find(card => card.featured)!)

const note = computed(() => {
  const team = offerOf('team')
  return fill(c.value.pricing.note, {
    seats: team.minSeats,
    total: currency(visitorCurrency.value).format(priceOf('team', visitorCurrency.value) * team.minSeats / 100),
  })
})

const rows = computed(() => {
  const o = c.value.offer
  return [
    { label: o.local, values: catalog.offers.map(() => o.included) },
    { label: o.basics, values: catalog.offers.map(() => o.included) },
    { label: o.asr, values: catalog.offers.map(x => `${fill(x.id === 'free' ? o.asrBasic : o.asrPaid, { hours: hours(x.limits.asrMs) })}${x.payerKind === 'workspace' ? ` · ${o.seat}` : ''}`) },
    { label: o.ivy, values: catalog.offers.map(x => `${quantity(x.limits.ivyUnits)}${x.payerKind === 'workspace' ? ` · ${o.seat}` : ''}`) },
    { label: o.storage, values: catalog.offers.map(x => `${gigabytes(x.limits.storageBytes)} ${o.gb}${x.payerKind === 'workspace' ? ` · ${o.seat}` : ''}`) },
    { label: o.screen, values: catalog.offers.map(x => x.id === 'free' ? o.notIncluded : o.included) },
    { label: o.retention, values: catalog.offers.map(x => days(x.audioRetentionDays)) },
    { label: o.meetBot, values: catalog.offers.map(x => x.meetBotAvailable ? o.included : o.notIncluded) },
  ]
})
</script>

<template>
  <section id="pricing" class="section pricing" aria-labelledby="pricing-title">
    <div class="wrap">
      <SectionHead id="pricing-title" :level="level" :title="c.pricing.title">{{ c.pricing.lead }}</SectionHead>

      <p class="peek">
        <span class="peek__row">
          <span class="peek__plan">{{ peek.copy.name }}</span>
          <span class="peek__price"><b><template v-if="peek.approximate">≈&nbsp;</template>{{ peek.price.map(part => part.value).join('') }}</b> {{ peek.period }}</span>
        </span>
        <span class="peek__row">
          <span class="peek__benefit"><UIcon name="i-lucide-check" />{{ c.pricing.peek.benefit }}</span>
          <a class="peek__link" :href="`#plan-card-${peek.id}`">{{ c.pricing.peek.link }}<UIcon name="i-lucide-arrow-down" /></a>
        </span>
      </p>

      <div class="currency-switch" role="group" :aria-label="c.pricing.currencyLabel">
        <button
          v-for="code in currencyCodes"
          :key="code"
          type="button"
          class="currency-switch__btn"
          :aria-pressed="visitorCurrency === code"
          @click="chooseCurrency(code)"
        >{{ code }}</button>
      </div>

      <ul class="plans">
        <li v-for="plan in cards" :id="`plan-card-${plan.id}`" :key="plan.id" v-reveal class="plan island" :class="{ 'plan--featured': plan.featured, 'plan--free': plan.id === 'free' }">
          <div class="plan__head">
            <component :is="sub" :id="`plan-${plan.id}`" class="plan__name">{{ plan.copy.name }}</component>
            <span v-if="plan.featured" class="plan__badge">{{ c.pricing.recommended }}</span>
          </div>
          <p class="plan__for">{{ plan.copy.audience }}</p>
          <p class="plan__price">
            <span class="plan__amount">
              <span v-if="plan.approximate" class="plan__approx">≈</span>
              <span v-for="(part, i) in plan.price" :key="i" :class="part.type === 'currency' ? 'plan__currency' : 'plan__number'">{{ part.value }}</span>
            </span>
            <span class="plan__period">{{ plan.period }}</span>
          </p>
          <ul class="plan__points">
            <li v-for="point in plan.points" :key="point">
              <span class="plan__check"><UIcon name="i-lucide-check" /></span>{{ point }}
            </li>
          </ul>
          <UButton
            :to="plan.available ? plan.href : to('/docs/plans-and-billing/')"
            :external="plan.available"
            block
            class="plan__cta"
            size="xl"
            :color="plan.id === 'team' ? 'neutral' : 'primary'"
            :variant="plan.id === 'team' ? 'outline' : 'solid'"
            :icon="plan.id === 'free' ? 'i-lucide-arrow-down-to-line' : undefined"
            :trailing-icon="plan.id === 'free' ? undefined : 'i-lucide-arrow-up-right'"
            :label="plan.copy.cta"
            :aria-describedby="`plan-${plan.id}`"
          />
          <p class="plan__trust"><UIcon :name="plan.trustIcon" />{{ plan.copy.trust }}</p>
        </li>
      </ul>

      <!-- Paid transcription is never called unlimited: heavy use goes to a slower queue, and that has limits too. -->
      <p class="pricing__note">
        {{ c.offer.fairUse }}
        <a :href="legal.terms" target="_blank" rel="noopener" class="pricing__more">{{ c.offer.fairUseLink }}<UIcon name="i-lucide-arrow-up-right" /></a>
      </p>
      <p class="pricing__note">{{ billing }}</p>
      <p class="pricing__note">
        {{ note }}
      </p>

      <span id="compare" />
      <div id="comparison" class="comparison">
        <table>
          <caption>{{ c.offer.comparison }}</caption>
          <thead>
            <tr>
              <th scope="col">{{ c.offer.feature }}</th>
              <th v-for="plan in cards" :key="plan.id" scope="col">{{ plan.copy.name }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in rows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td v-for="(value, i) in row.values" :key="i">{{ value }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <aside class="details island" aria-labelledby="plan-details-title">
        <h2 id="plan-details-title" class="details__title"><UIcon name="i-lucide-info" />{{ c.offer.detailsTitle }}</h2>
        <p>{{ c.offer.details }}</p>
        <details class="details__more">
          <summary>{{ c.offer.more }}</summary>
          <p>{{ c.offer.after }}</p>
          <p>{{ c.offer.team }}</p>
          <p>{{ c.offer.lifecycle }}</p>
          <p>{{ c.offer.unit }}</p>
        </details>
        <p class="details__links">
          <NuxtLink :to="to('/privacy')">{{ c.nav.privacy }}</NuxtLink>
          <NuxtLink :to="to('/docs/plans-and-billing/')">{{ c.offer.docs }}</NuxtLink>
          <NuxtLink :to="legal.terms" external>{{ c.footer.terms }}</NuxtLink>
        </p>
      </aside>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.currency-switch {
  display: flex;
  justify-content: center;
  gap: 0.25rem;
  margin: 0 auto 1.5rem;
  padding: 0.25rem;
  width: fit-content;
  border-radius: 999px;
  background: var(--soft);

  &__btn {
    padding: 0.3rem 0.9rem;
    border-radius: 999px;
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--ui-text-muted);
    cursor: pointer;

    &[aria-pressed='true'] {
      background: var(--ui-primary);
      color: var(--ui-bg);
    }
  }
}

.peek {
  display: none;

  @include below(lg) {
    display: grid;
    gap: 8px;
    max-width: 520px;
    margin: -8px auto 20px;
    padding: 14px 16px;
    border-radius: 16px;
    background: var(--wash);
    color: var(--text-secondary);
    font-size: 14px;
  }

  &__row {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 4px 12px;
  }

  &__plan,
  &__benefit,
  &__link {
    display: inline-flex;
    align-items: center;
    gap: 6px;

    .iconify {
      flex-shrink: 0;
    }
  }

  &__plan {
    color: var(--accent-text);
    font-weight: 650;
  }

  &__price b {
    color: var(--text-primary);
    font-family: var(--font-display);
    font-size: 20px;
    font-weight: 650;
    letter-spacing: -0.02em;
  }

  &__benefit {
    color: var(--text-primary);

    .iconify {
      color: var(--accent-text);
    }
  }

  &__link {
    gap: 4px;
    color: var(--accent-text);
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 3px;
  }
}

.plans {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: stretch;
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;

  @include below(lg) {
    grid-template-columns: minmax(0, 1fr);
    max-width: 520px;
    margin-inline: auto;
    gap: 16px;
  }
}

.plan {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: clamp(24px, 2.4vw, 36px);

  @include below(sm) {
    padding: 24px;
  }

  &--featured {
    background: var(--wash);
  }

  // Free is where everyone starts: a wide row of its own above the two cloud plans.
  &--free {
    @media (min-width: 941px) {
      display: grid;
      grid-column: 1 / -1;
      grid-template-columns: minmax(0, 4fr) minmax(0, 5fr) minmax(0, 3.4fr);
      grid-template-rows: auto auto 1fr;
      column-gap: 48px;
      align-items: start;

      .plan__name { font-size: 30px; }

      .plan__price {
        grid-column: 1;
        margin: 22px 0 0;
        padding: 0;
        border: 0;
      }

      .plan__points {
        grid-row: 1 / 4;
        grid-column: 2;
        margin: 4px 0 0;
      }

      .plan__cta {
        grid-row: 1 / 3;
        grid-column: 3;
        align-self: center;
      }

      .plan__trust {
        grid-row: 3;
        grid-column: 3;
        justify-self: center;
        margin: 0;
      }
    }
  }

  &__head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    min-height: 28px;
  }

  &__name {
    margin: 0;
    font-size: 20px;
    line-height: 1.2;
  }

  &__badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    border-radius: var(--round-pill, 999px);
    background: var(--accent);
    color: var(--text-on-accent);
    font-size: 12.5px;
    font-weight: 600;
  }

  &__for {
    margin-top: 6px;
    color: var(--text-secondary);
    font-size: 15px;
  }

  &__price {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin: 22px 0 22px;
    padding-bottom: 22px;
    border-bottom: 1px solid var(--border);
  }

  &__amount {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    color: var(--text-primary);
    font-family: var(--font-display);
    font-weight: 650;
    letter-spacing: -0.035em;
  }

  &__number {
    font-size: 52px;
    line-height: 1;

    @include below(sm) {
      font-size: 46px;
    }
  }

  &__approx {
    padding-inline-end: 6px;
    color: var(--text-muted);
    font-size: 30px;
    font-weight: 500;
  }

  &__currency {
    padding-inline: 2px;
    color: var(--text-secondary);
    font-size: 22px;
    font-weight: 600;
    letter-spacing: -0.01em;
  }

  &__period {
    color: var(--text-muted);
    font-size: 14px;
  }

  &__points {
    display: grid;
    flex: 1;
    align-content: start;
    gap: 12px;
    margin: 0 0 24px;
    padding: 0;
    list-style: none;
    color: var(--text-primary);
    font-size: 15px;

    li {
      display: flex;
      gap: 10px;
      align-items: flex-start;
      min-width: 0;
    }
  }

  &__check {
    display: grid;
    flex-shrink: 0;
    place-items: center;
    width: 20px;
    height: 20px;
    margin-top: 1px;
    border-radius: 50%;
    color: var(--accent-text);
    font-size: 17px;
  }

  &__trust {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    margin-top: 12px;
    color: var(--text-muted);
    font-size: 13.5px;
    text-align: center;

    .iconify {
      flex-shrink: 0;
    }
  }
}

.pricing__note {
  max-width: 46em;
  margin: 32px auto 0;
  color: var(--text-secondary);
  font-size: 14.5px;
  text-align: center;

  & + & {
    margin-top: 8px;
  }
}

.pricing__more {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-left: 6px;
  color: var(--accent-text);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.comparison {
  overflow-x: auto;
  margin-top: clamp(72px, 8vw, 110px);
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 16px;
}

caption {
  padding: 0 0 28px;
  color: var(--text-primary);
  font-family: var(--font-display);
  font-size: clamp(28px, 3.2vw, 44px);
  font-weight: 640;
  letter-spacing: -0.03em;
  line-height: 1.08;
  text-align: left;
}

th,
td {
  padding: 18px 24px;
  border-top: 1px solid var(--rule);
  text-align: left;
}

thead th {
  color: var(--text-muted);
  font-size: 13px;
  font-weight: 600;
}

thead th:nth-child(3) {
  color: var(--accent-text);
}

th {
  color: var(--text-primary);
}

td {
  color: var(--text-secondary);
}

tbody th {
  padding-left: 0;
}

tbody td:nth-child(3) {
  background: color-mix(in oklch, var(--accent) 5%, transparent);
}

.details {
  margin-top: 24px;
  padding: clamp(24px, 3vw, 40px);
  color: var(--text-secondary);
  font-size: 15.5px;

  &__title {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 10px;
    font-size: 17px;
    letter-spacing: -0.01em;

    .iconify {
      color: var(--accent-text);
    }
  }

  &__more {
    margin-top: 14px;

    summary {
      width: fit-content;
      color: var(--text-primary);
      font-weight: 600;
      cursor: pointer;
    }

    p {
      margin-top: 10px;
    }
  }

  &__links {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 20px;
    margin-top: 16px;

    a {
      color: var(--accent-text);
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }
}

@include below(sm) {
  table,
  caption,
  thead,
  tbody {
    display: block;
  }

  caption {
    padding: 0 0 18px;
  }

  tr {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    border-top: 1px solid var(--border);
  }

  th,
  td {
    padding: 12px 8px;
    border-top: 0;
    overflow-wrap: anywhere;
  }

  th:first-child {
    grid-column: 1 / -1;
    padding-bottom: 4px;
  }

  thead th:first-child {
    display: none;
  }

  thead th:not(:first-child),
  td {
    text-align: center;
  }

  .details {
    padding: 20px;
  }
}
</style>
