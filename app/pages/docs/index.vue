<script setup lang="ts">
import { organizationId } from '~/composables/usePageSeo'
import { features } from '~/data/shared'
import { absoluteUrl } from '~/data/site'

const { locale, toc, pages: docsPages, t, checked } = useDocs()
const to = useLocalLink()
const { query, results } = useDocsSearch()

const first = docsPages.value.find(p => p.slug === 'first-recording')
const start = [
  'ivy', 'data-flow', 'organizations',
].map(slug => docsPages.value.find(p => p.slug === slug)!).filter(Boolean)

usePageSeo({
  path: '/docs/',
  meta: () => ({
    title: t('homeTitle'),
    description: t('homeDescription', { version: toc.value.version }),
    breadcrumb: t('docs'),
  }),
  schema: () => [{
    '@type': 'CollectionPage',
    '@id': `${absoluteUrl('/docs/')}#collection`,
    'name': t('docsName'),
    'url': absoluteUrl('/docs/'),
    'inLanguage': locale.value,
    'dateModified': toc.value.updated,
    'publisher': { '@id': organizationId },
    'mainEntity': {
      '@type': 'ItemList',
      'numberOfItems': docsPages.value.length,
      'itemListElement': docsPages.value.map((p, i) => ({
        '@type': 'ListItem',
        'position': i + 1,
        'name': p.title,
        'url': absoluteUrl(`/docs/${p.slug}/`),
      })),
    },
  }],
})
</script>

<template>
  <main id="main" class="docs-home">
    <header class="hero">
      <h1>{{ t('heading') }}</h1>
      <p class="hero__lead">
        {{ t('lead') }}
      </p>
      <p class="hero__version">
        <UIcon name="i-lucide-badge-check" class="size-4 shrink-0" />
        <span>{{ checked.before }}<b>{{ checked.version }}</b>{{ checked.after }}</span>
        <NuxtLink :to="to('/changelog/')">
          {{ t('releaseNotes') }}
        </NuxtLink>
      </p>

      <label class="search island">
        <UIcon name="i-lucide-search" class="size-5 shrink-0" />
        <span class="sr-only">{{ t('searchLabel') }}</span>
        <input v-model="query" type="search" :placeholder="t('searchPlaceholder')" autocomplete="off" spellcheck="false">
      </label>
    </header>

    <section v-if="query" class="results" aria-live="polite" :aria-label="t('resultsLabel')">
      <p class="results__count">
        {{ results.length === 1 ? t('resultsOne', { query }) : t('resultsMany', { count: results.length, query }) }}
      </p>
      <ol>
        <li v-for="hit in results" :key="hit.slug">
          <NuxtLink :to="to(`/docs/${hit.slug}/`)" class="result island">
            <small>{{ hit.group }}</small>
            <span>{{ hit.title }}</span>
            <p>{{ hit.description }}</p>
          </NuxtLink>
        </li>
      </ol>
    </section>

    <template v-else>
      <section class="start" aria-labelledby="start-title">
        <h2 id="start-title" class="sr-only">
          {{ t('startHere') }}
        </h2>
        <NuxtLink v-if="first" :to="to(`/docs/${first.slug}/`)" class="first">
          <span class="first__text">
            <span class="start__title first__title">{{ first.title }}<UIcon name="i-lucide-arrow-right" class="size-5 shrink-0" /></span>
            <span class="start__desc">{{ first.description }}</span>
          </span>
          <span class="first__stage"><ThemeImage :dark="features[0]!.shot.src" :light="features[0]!.shot.light" :width="features[0]!.shot.width" :height="features[0]!.shot.height" alt="" priority /></span>
        </NuxtLink>
        <NuxtLink v-for="page in start" :key="page.slug" :to="to(`/docs/${page.slug}/`)" class="start__item">
          <span class="start__title">{{ page.title }}<UIcon name="i-lucide-arrow-right" class="size-4 shrink-0" /></span>
          <span class="start__desc">{{ page.description }}</span>
        </NuxtLink>
      </section>

      <section class="groups" :aria-label="t('allPages')">
        <div v-for="group in toc.groups" :key="group.title" class="group">
          <h2>{{ group.title }}</h2>
          <ul>
            <li v-for="page in group.pages" :key="page.slug">
              <NuxtLink :to="to(`/docs/${page.slug}/`)">{{ page.title }}</NuxtLink>
            </li>
          </ul>
        </div>
      </section>
    </template>

    <p class="more">
      {{ t('moreLead') }}
      <a href="https://github.com/monoone-dev/index-one-landing-page/blob/main/docs/use-with-your-agent.md" target="_blank" rel="noopener">{{ t('agentGuide') }}</a>
      {{ t('moreAnd') }}
      <a href="https://github.com/monoone-dev/index-one-landing-page/tree/main/vault-skills" target="_blank" rel="noopener">{{ t('skillPack') }}</a>.
    </p>
  </main>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.docs-home {
  display: grid;
  gap: 40px;
  max-width: 73rem;
  margin-inline: auto;
  padding: 56px 24px 80px;

  @include below(xs) {
    gap: 28px;
    padding: 40px 16px 64px;
  }
}

.hero {
  display: grid;
  gap: 12px;

  h1 {
    margin: 0;
    font-size: clamp(38px, 5.6vw, 80px);
    font-weight: 640;
    line-height: 1.02;
    letter-spacing: -0.03em;
  }

  &__lead {
    max-width: 40rem;
    margin: 0;
    color: var(--text-secondary);
    font-size: clamp(17px, 1.42vw, 20px);
  }

  &__version {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 8px;
    margin: 0;
    color: var(--text-muted);
    font-size: 13px;

    b {
      color: var(--text-primary);
      font-family: var(--font-mono);
    }

    a {
      color: var(--accent-text);
      font-weight: 600;
      text-decoration: none;
    }
  }
}

.search {
  display: flex;
  align-items: center;
  gap: 10px;
  width: min(100%, 36rem);
  margin-top: 16px;
  padding: 0 16px;
  color: var(--text-muted);

  &:focus-within {
    box-shadow: 0 0 0 1px var(--accent), 0 0 0 4px var(--accent-ring);
  }

  input {
    flex: 1;
    min-width: 0;
    height: 50px;
    border: 0;
    background: none;
    color: var(--text-primary);
    font: inherit;
    font-size: 16px;
    outline: none;

    &::placeholder {
      color: var(--text-muted);
    }
  }
}

// The page most people need first, with the app in view.
.first {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: 1fr 1.2fr;
  gap: 48px;
  align-items: center;
  margin-bottom: 40px;
  color: inherit;
  text-decoration: none;

  @include below(sm) {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
    margin-bottom: 28px;
  }

  &__text {
    display: grid;
    gap: 10px;
  }

  .first__title {
    font-size: clamp(26px, 2.8vw, 38px);
    line-height: 1.1;
    letter-spacing: -0.03em;
  }

  &__stage {
    display: block;
    height: 280px;
    padding: 32px 36px 0;
    overflow: hidden;
    border-radius: 22px;
    background: #125bc4 var(--shore) center / cover;

    @include below(sm) {
      height: 190px;
      padding: 20px 22px 0;
    }

    :deep(img) {
      border-radius: 10px 10px 0 0;
    }
  }

  &:hover .first__title {
    text-decoration: underline;
    text-underline-offset: 5px;
  }
}

// Three more pages people look for. Text on the page ground, one rule above each.
.start {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0 40px;

  @include below(sm) {
    grid-template-columns: minmax(0, 1fr);
  }

  &__item {
    display: grid;
    align-content: start;
    gap: 6px;
    padding: 20px 0 24px;
    border-top: 1px solid var(--border-strong);
    color: inherit;
    text-decoration: none;

    &:hover .start__title {
      text-decoration: underline;
      text-underline-offset: 4px;
    }
  }

  &__title {
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--accent-text);
    font-size: 19px;
    font-weight: 600;
    letter-spacing: -0.01em;
  }

  &__desc {
    color: var(--text-secondary);
    font-size: 15.5px;
    line-height: 1.5;
  }
}

// The whole table of contents: the group on the left, its pages in reading order beside it.
.group {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  gap: 4px 24px;
  padding: 20px 0;
  border-top: 1px solid var(--border-strong);

  @include below(sm) {
    grid-template-columns: minmax(0, 1fr);
    padding: 16px 0;
  }

  h2 {
    margin: 0;
    padding: 5px 0;
    font-size: 18px;
    letter-spacing: -0.01em;
  }

  ul {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0 24px;
    margin: 0;
    padding: 0;
    list-style: none;

    @include below(xs) {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  a {
    display: block;
    padding: 6px 0;
    color: var(--text-secondary);
    font-size: 16px;
    text-decoration: none;

    &:hover {
      color: var(--text-primary);
      text-decoration: underline;
      text-underline-offset: 4px;
    }
  }
}

.results {
  display: grid;
  gap: 12px;
  width: min(100%, 46rem);

  &__count {
    margin: 0;
    color: var(--text-muted);
    font-size: 14px;
  }

  ol {
    display: grid;
    gap: 10px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
}

.result {
  display: grid;
  gap: 4px;
  padding: 16px 18px;
  color: inherit;
  text-decoration: none;

  &:hover {
    box-shadow: 0 0 0 1px var(--accent), var(--shadow-md);
  }

  small {
    color: var(--text-muted);
    font-size: 12px;
  }

  span {
    color: var(--text-primary);
    font-weight: 600;
  }

  p {
    margin: 0;
    color: var(--text-secondary);
    font-size: 14px;
  }
}

.more {
  margin: 0;
  color: var(--text-muted);
  font-size: 14px;

  a {
    color: var(--accent-text);
    font-weight: 600;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}
</style>
