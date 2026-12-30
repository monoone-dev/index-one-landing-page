<script setup lang="ts">
import type { FeatureId } from '~~/i18n/content/types'
import { ivyFeatureIds, type Screenshot } from '~/data/shared'

const props = withDefaults(defineProps<{ featureId: FeatureId, shot: Screenshot, look?: number, flip?: boolean, ground?: 'shore' | 'soft', heading?: 'h2' | 'h3' }>(), { heading: 'h3', ground: 'soft' })
const c = useContent()
const feature = computed(() => c.value.features.items[props.featureId])
const isIvy = computed(() => ivyFeatureIds.includes(props.featureId))
</script>

<template>
  <article :id="featureId" v-reveal class="feature" :class="{ 'feature--flip': flip }" :aria-labelledby="`feature-${featureId}`">
    <div class="feature__text">
      <BrandIcon v-if="isIvy" name="ivy" :size="40" class="feature__ivy" />
      <component :is="heading" :id="`feature-${featureId}`" class="feature__title">{{ feature.title }}</component>
      <p v-html="feature.body" />
      <ul class="feature__points">
        <li v-for="point in feature.points" :key="point" v-html="point" />
      </ul>
    </div>
    <FeatureStage :shot="shot" :look="look" :alt="feature.alt" :ground="ground" />
  </article>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.feature {
  display: grid;
  grid-template-columns: minmax(0, 4.4fr) minmax(0, 7.6fr);
  gap: clamp(32px, 5vw, 72px);
  align-items: center;

  & + & {
    margin-top: clamp(72px, 8vw, 120px);
  }

  &--flip {
    grid-template-columns: minmax(0, 7.6fr) minmax(0, 4.4fr);

    .feature__text {
      order: 2;
    }
  }

  @include below(lg) {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;

    .feature__text {
      order: 0;
    }
  }

  &__ivy {
    margin-bottom: 14px;
  }

  &__title {
    font-size: clamp(28px, 2.9vw, 42px);
    font-weight: 640;
    line-height: 1.08;
  }

  &__text > p {
    margin: 16px 0 20px;
    color: var(--text-secondary);
    font-size: clamp(17px, 1.3vw, 18px);
    line-height: 1.5;
  }

  &__points {
    margin: 0;
    padding: 0;
    list-style: none;

    li {
      padding: 11px 0;
      border-top: 1px solid var(--rule);
      color: var(--text-secondary);
      font-size: 16px;
      line-height: 1.42;
    }
  }
}
</style>
