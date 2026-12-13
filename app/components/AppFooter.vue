<script setup lang="ts">
import { site } from '~/data/site'

const c = useContent()
const route = useRoute()
const isPricing = computed(() => /\/pricing\/?$/.test(route.path))
const to = useLocalLink()

const links = computed(() => [
  { label: c.value.nav.features, to: to('/features') },
  { label: c.value.nav.privacy, to: to('/privacy') },
  { label: c.value.nav.pricing, to: to('/pricing') },
  { label: c.value.offer.web, to: site.links.web },
  { label: c.value.nav.faq, to: to('/pricing#faq') },
  { label: c.value.nav.docs, to: to('/docs') },
  { label: c.value.nav.changelog, to: to('/changelog') },
  { label: c.value.nav.github, to: site.links.repo, external: true },
  { label: c.value.nav.download, to: site.links.download, external: true },
])

const docs = useLegalDocs()
const supportAddress = site.links.support.replace('mailto:', '')

const legalLinks = computed<{ label: string, to: string | ReturnType<typeof to>, external?: boolean }[]>(() => [
  { label: c.value.footer.terms, to: docs.value.terms, external: true },
  { label: c.value.footer.privacyPolicy, to: docs.value.privacy, external: true },
  { label: c.value.footer.withdrawal, to: docs.value.withdrawal, external: true },
  { label: c.value.footer.dpa, to: docs.value.dpa, external: true },
  { label: c.value.footer.meetingBot, to: to('/meeting-bot') },
  { label: c.value.footer.community, to: `${site.links.discussions}/categories/q-a`, external: true },
])

const legal = computed(() => fill(c.value.footer.legalHtml, { year: 2026, authors: site.links.authors, license: site.links.license }))
</script>

<template>
  <footer class="foot">
    <div class="wrap">
      <div class="foot__panel glass">
      <div class="foot__inner">
        <BrandMark :size="26" />
        <nav class="foot__links" :aria-label="c.common.footerNav">
          <NuxtLink v-for="link in links" :key="link.label" :to="link.to" :external="link.external">
            {{ link.label }}
          </NuxtLink>
        </nav>
      </div>
      <div class="foot__contacts">
        <div>
          {{ c.footer.contact }}
          <a class="foot__mail" :href="`mailto:${site.contactEmail}`">
            <UIcon name="i-lucide-mail" aria-hidden="true" />
            {{ site.contactEmail }}
          </a>
        </div>
        <div>
          {{ c.footer.support }}
          <a class="foot__mail" :href="site.links.support">
            <UIcon name="i-lucide-circle-help" aria-hidden="true" />
            {{ supportAddress }}
          </a>
        </div>
      </div>
      <nav class="foot__docs" :aria-label="c.footer.legalNav">
        <NuxtLink v-for="link in legalLinks" :key="link.label" :to="link.to" :external="link.external">
          {{ link.label }}
        </NuxtLink>
      </nav>
      <p class="foot__legal"><NuxtLink :to="to('/docs/plans-and-billing/')">{{ c.offer.docs }}</NuxtLink><template v-if="!isPricing"> · {{ c.offer.status }}</template></p>
      <p class="foot__legal" v-html="legal" />
      </div>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.foot {
  position: relative;
  z-index: 1;
  padding: 48px 0 var(--gap);

  &__panel {
    padding: 28px 24px 22px;
    border-radius: var(--radius);
  }

  &__inner {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  &__links {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 24px;

    a {
      padding: 8px 0;
      color: var(--text-secondary);
      font-size: 14.5px;
      transition: color 0.15s;

      &:hover {
        color: var(--text-primary);
      }

      @include coarse-pointer {
        padding: 12px 4px;
      }
    }
  }

  &__contacts {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 4px 44px;
    margin-top: 18px;
    padding-top: 14px;
    border-top: 1px solid var(--border);

    div {
      display: flex;
      align-items: center;
      gap: 12px;
      color: var(--text-secondary);
      font-size: 14px;
    }

    @media (max-width: 720px) {
      &, div {
        flex-direction: column;
        align-items: flex-start;
      }

      div {
        gap: 0;
      }
    }
  }

  &__docs {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 4px 20px;
    margin-top: 14px;
    padding-top: 16px;
    border-top: 1px solid var(--border);

    a {
      padding: 6px 0;
      color: var(--text-secondary);
      font-size: 13.5px;
      transition: color 0.15s;

      &:hover {
        color: var(--text-primary);
      }

      @include coarse-pointer {
        padding: 10px 4px;
      }
    }
  }

  &__mail {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    color: var(--text-primary);
    font-size: 15px;
    font-weight: 550;
    overflow-wrap: anywhere;

    :deep(svg) {
      flex-shrink: 0;
      color: var(--accent-text);
      font-size: 17px;
    }

    &:hover,
    &:active {
      text-decoration: underline;
      text-underline-offset: 4px;
    }

    &:focus-visible {
      outline: 2px solid currentColor;
      outline-offset: 3px;
    }
  }

  &__legal {
    margin-top: 22px;
    padding-top: 16px;
    border-top: 1px solid var(--border);
    color: var(--text-muted);
    font-size: 13px;
    text-align: center;

    :deep(a) {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }
}
</style>
