<script setup lang="ts">
import { site } from '~/data/site'

const c = useContent()
const to = useLocalLink()

const product = computed(() => [
  { label: c.value.nav.features, to: to('/features') },
  { label: c.value.nav.privacy, to: to('/privacy') },
  { label: c.value.nav.pricing, to: to('/pricing') },
  { label: c.value.nav.download, to: site.links.download, external: true },
  { label: c.value.offer.web, to: site.links.web },
])
const resources = computed(() => [
  { label: c.value.nav.docs, to: to('/docs') },
  { label: c.value.nav.changelog, to: to('/changelog') },
  { label: c.value.offer.docs, to: to('/docs/plans-and-billing/') },
  { label: c.value.nav.faq, to: to('/pricing#faq') },
  { label: c.value.footer.community, to: `${site.links.discussions}/categories/q-a`, external: true },
  { label: c.value.nav.github, to: site.links.repo, external: true },
])

const docs = useLegalDocs()
const supportAddress = site.links.support.replace('mailto:', '')

const legalLinks = computed<{ label: string, to: string | ReturnType<typeof to>, external?: boolean }[]>(() => [
  { label: c.value.footer.terms, to: docs.value.terms, external: true },
  { label: c.value.footer.privacyPolicy, to: docs.value.privacy, external: true },
  { label: c.value.footer.withdrawal, to: docs.value.withdrawal, external: true },
  { label: c.value.footer.dpa, to: docs.value.dpa, external: true },
  { label: c.value.footer.meetingBot, to: to('/meeting-bot') },
])

const legal = computed(() => fill(c.value.footer.legalHtml, { year: 2026, authors: site.links.authors, license: site.links.license }))
</script>

<template>
  <footer class="foot">
    <div class="wrap">
      <div class="foot__grid">
        <BrandMark :size="28" class="foot__brand" />
        <nav :aria-label="c.common.footerNav">
          <p class="foot__title">{{ c.footer.product }}</p>
          <NuxtLink v-for="link in product" :key="link.label" :to="link.to" :external="link.external">{{ link.label }}</NuxtLink>
        </nav>
        <nav :aria-label="c.footer.resources">
          <p class="foot__title">{{ c.footer.resources }}</p>
          <NuxtLink v-for="link in resources" :key="link.label" :to="link.to" :external="link.external">{{ link.label }}</NuxtLink>
        </nav>
        <nav :aria-label="c.footer.legalNav">
          <p class="foot__title">{{ c.footer.legalNav }}</p>
          <NuxtLink v-for="link in legalLinks" :key="link.label" :to="link.to" :external="link.external">{{ link.label }}</NuxtLink>
        </nav>
        <div>
          <p class="foot__title">{{ c.footer.contact }}</p>
          <a class="foot__mail" :href="`mailto:${site.contactEmail}`">{{ site.contactEmail }}</a>
          <p class="foot__title foot__title--next">{{ c.footer.support }}</p>
          <a class="foot__mail" :href="site.links.support">{{ supportAddress }}</a>
        </div>
      </div>
      <p class="foot__legal" v-html="legal" />
    </div>
  </footer>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.foot {
  position: relative;
  z-index: 1;
  padding: 56px 0 36px;
  background: var(--page);

  &__grid {
    display: grid;
    grid-template-columns: 1.1fr repeat(4, minmax(0, 1fr));
    gap: 36px 28px;

    @include below(lg) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  &__brand {
    align-self: start;

    @include below(lg) {
      grid-column: 1 / -1;
    }
  }

  &__title {
    margin-bottom: 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;

    &--next {
      margin-top: 18px;
    }
  }

  nav a,
  &__mail {
    display: block;
    width: fit-content;
    max-width: 100%;
    padding: 5px 0;
    color: var(--text-secondary);
    font-size: 14.5px;
    line-height: 1.4;
    overflow-wrap: anywhere;

    &:hover {
      color: var(--text-primary);
      text-decoration: underline;
      text-underline-offset: 4px;
    }

    @media (max-width: 820px), (pointer: coarse) {
      padding: 12px 0;
    }
  }

  &__legal {
    margin-top: 44px;
    padding-top: 20px;
    border-top: 1px solid var(--rule);
    color: var(--text-muted);
    font-size: 13px;

    :deep(a) {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }
}
</style>
