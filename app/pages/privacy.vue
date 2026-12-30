<script setup lang="ts">
const c = useContent()
const to = useLocalLink()

usePageSeo({
  path: '/privacy',
  meta: () => c.value.meta.privacy,
})

const legal = useLegalDocs()
</script>

<template>
  <main id="main">
    <PrivacySection :level="1" />
    <section class="section plan-details" aria-labelledby="plan-details-title">
      <div class="wrap">
        <aside class="plan-details__card island" aria-labelledby="hosting-title">
          <h2 id="hosting-title">{{ c.privacy.hosting.title }}</h2>
          <p>{{ c.privacy.hosting.body }}</p>
          <p class="plan-details__links">
            <a :href="legal.privacy" :hreflang="legal.lang" target="_blank" rel="noopener">{{ c.privacy.hosting.policyLink }}</a>
          </p>
        </aside>
        <aside class="plan-details__card island">
          <h2 id="plan-details-title">{{ c.offer.detailsTitle }}</h2>
          <p>{{ c.offer.details }}</p>
          <p class="plan-details__links">
            <NuxtLink :to="to('/pricing#comparison')">{{ c.offer.comparison }}</NuxtLink>
            <NuxtLink :to="to('/docs/plans-and-billing/')">{{ c.offer.docs }}</NuxtLink>
            <NuxtLink :to="legal.terms" external>{{ c.footer.terms }}</NuxtLink>
          </p>
        </aside>
      </div>
    </section>
    <section class="section" aria-labelledby="lifecycle-title">
      <div class="wrap">
        <h2 id="lifecycle-title">{{ c.privacy.lifecycle.title }}</h2>
        <div class="lifecycle">
          <article v-for="item in c.privacy.lifecycle.items" :key="item.title">
            <h3>{{ item.title }}</h3>
            <p>{{ item.body }}</p>
          </article>
        </div>
      </div>
    </section>
    <CtaSection />
  </main>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.plan-details {
  padding-block: 0;

  .wrap {
    display: grid;
    gap: 16px;
  }

  &__card {
    padding: clamp(24px, 3vw, 40px);
    color: var(--text-secondary);
    font-size: 16px;
    line-height: 1.55;
  }

  h2 {
    margin-bottom: 10px;
    font-size: clamp(20px, 1.9vw, 25px);
  }

  &__links {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 20px;
    margin-top: 16px;

    a {
      color: var(--accent-text);
      font-weight: 570;
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }
}

#lifecycle-title {
  font-size: clamp(28px, 3.2vw, 44px);
  line-height: 1.08;
}

.lifecycle {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0 40px;
  margin-top: 32px;

  @include below(md) {
    grid-template-columns: minmax(0, 1fr);
  }

  article {
    padding: 22px 0;
    border-top: 1px solid var(--rule);
  }

  p {
    margin-top: 10px;
    color: var(--text-secondary);
    font-size: 16px;
    line-height: 1.5;
  }
}
</style>
