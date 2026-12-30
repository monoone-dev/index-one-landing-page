<script setup lang="ts">
import { features } from '~/data/shared'

// Three features shown at full size, five in one switchable picture, and the way in and out as text.
const props = defineProps<{ level?: 1 | 2 }>()
const c = useContent()
const heading = computed(() => props.level === 1 ? 'h2' as const : 'h3' as const)
</script>

<template>
  <section id="features" class="section" aria-labelledby="features-title">
    <div class="wrap">
      <SectionHead id="features-title" :level="level" :title="c.features.title">
        {{ c.features.lead }}
      </SectionHead>
      <FeatureRow v-for="(feature, i) in features.slice(0, 3)" :key="feature.id" :feature-id="feature.id" :shot="feature.shot" :look="feature.look" :flip="i % 2 === 1" :ground="i === 1 ? 'soft' : 'shore'" :heading="heading" />
      <FeatureShowcase :items="features.slice(3, 8)" :heading="heading" />
      <div class="transfer">
        <article v-for="feature in features.slice(8)" :id="feature.id" :key="feature.id">
          <component :is="heading">{{ c.features.items[feature.id].title }}</component>
          <p v-html="c.features.items[feature.id].body" />
          <ul>
            <li v-for="point in c.features.items[feature.id].points" :key="point" v-html="point" />
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.transfer {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 56px clamp(40px, 6vw, 88px);
  margin-top: clamp(72px, 8vw, 120px);

  @include below(md) {
    grid-template-columns: minmax(0, 1fr);
  }

  h2,
  h3 {
    font-size: clamp(26px, 2.5vw, 36px);
    font-weight: 640;
    line-height: 1.1;
  }

  p {
    margin: 14px 0 18px;
    color: var(--text-secondary);
    font-size: 17px;
    line-height: 1.5;
  }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    padding: 11px 0;
    border-top: 1px solid var(--rule);
    color: var(--text-secondary);
    font-size: 16px;
    line-height: 1.42;
  }
}
</style>
