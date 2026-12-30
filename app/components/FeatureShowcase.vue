<script setup lang="ts">
import type { FeatureId } from '~~/i18n/content/types'
import type { features } from '~/data/shared'

// Several features in one place: a list on the left, and one large picture that follows the choice.
// Every text is in the page from the start; choosing a line only changes what is on show.
const props = defineProps<{ items: typeof features, heading: 'h2' | 'h3' }>()
const c = useContent()
const active = ref<FeatureId>(props.items[0]!.id)

// The address can name one of them (/features/#memory). The router restores the hash after the page is
// mounted, so follow it instead of reading it once.
const route = useRoute()
onMounted(() => {
  watch(() => route.hash, (hash) => {
    const linked = props.items.find(item => `#${item.id}` === hash)
    if (linked) active.value = linked.id
  }, { immediate: true })
})
</script>

<template>
  <div class="showcase">
    <div v-for="(item, i) in items" :id="item.id" :key="item.id" class="showcase__item" :style="{ '--n': i }" :class="{ 'is-open': active === item.id }">
      <component :is="heading" class="showcase__title">
        <button type="button" :aria-expanded="active === item.id" :aria-controls="`${item.id}-panel`" @click="active = item.id">
          {{ c.features.items[item.id].title }}<UIcon name="i-lucide-chevron-down" />
        </button>
      </component>
      <div :id="`${item.id}-panel`" class="showcase__panel">
        <div class="showcase__text">
          <p v-html="c.features.items[item.id].body" />
          <ul>
            <li v-for="point in c.features.items[item.id].points" :key="point" v-html="point" />
          </ul>
        </div>
        <FeatureStage class="showcase__stage" :shot="item.shot" :look="item.look" :alt="c.features.items[item.id].alt" ground="shore" />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.showcase {
  --list: 340px;

  position: relative;
  margin-top: clamp(72px, 8vw, 120px);

  // The picture sits beside the whole list, not under its own line.
  @media (min-width: 941px) {
    min-height: 620px;
  }

  &__item {
    border-top: 1px solid var(--rule);
    scroll-margin-top: 96px;

    &:last-child {
      border-bottom: 1px solid var(--rule);
    }

    // A link to one line shows the picture too: leave room for the closed lines above it.
    @media (min-width: 941px) {
      width: var(--list);
      scroll-margin-top: calc(96px + var(--n) * 78px);
    }
  }

  &__title button {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    width: 100%;
    padding: 20px 0;
    color: var(--text-primary);
    font-size: clamp(20px, 1.7vw, 23px);
    font-weight: 620;
    line-height: 1.2;
    letter-spacing: -0.02em;
    text-align: left;
    cursor: pointer;

    > :last-child {
      flex: none;
      color: var(--text-muted);
      transition: transform 0.24s var(--ease);
    }

    &:hover {
      color: var(--accent-text);
    }
  }

  .is-open &__title button {
    padding-bottom: 10px;

    > :last-child {
      transform: rotate(180deg);
    }
  }

  &__text {
    padding-bottom: 20px;
    color: var(--text-secondary);
    font-size: 16px;
    line-height: 1.5;

    ul {
      margin: 12px 0 0;
      padding: 0;
      list-style: none;
    }

    li {
      padding: 8px 0;
      border-top: 1px solid var(--rule);
      font-size: 15px;
      line-height: 1.42;
    }
  }

  // Without JavaScript nothing can be opened, so every text stays on the page.
  &__item:not(.is-open) &__panel {
    display: none;

    @media (scripting: none) {
      display: block;
    }
  }

  &__item:not(.is-open) &__stage {
    display: none;
  }

  &__stage {
    @media (min-width: 941px) {
      position: absolute;
      top: 0;
      right: 0;
      left: calc(var(--list) + 64px);
      animation: showcase-in 0.35s ease-out;
    }

    @include below(lg) {
      margin-bottom: 24px;
    }

    @include reduced-motion {
      animation: none;
    }
  }
}

@keyframes showcase-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}
</style>
