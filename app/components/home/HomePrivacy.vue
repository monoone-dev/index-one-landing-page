<script setup lang="ts">
const c = useContent()
const to = useLocalLink()
const p = computed(() => c.value.home.privacy)
</script>

<template>
  <section class="home-block home-wide" aria-labelledby="home-privacy-title">
    <div class="places">
      <h2 id="home-privacy-title">{{ p.title }}</h2>
      <div class="places__map">
        <div class="place">
          <svg viewBox="0 0 128 96" aria-hidden="true">
            <rect x="14" y="11" width="100" height="67" rx="6" />
            <path d="M5 78h118q-1 8-11 8H16Q6 86 5 78Z" />
            <path class="is-blue" d="M54 39v-7a10 10 0 0 1 20 0v7" />
            <rect class="is-lock" x="47" y="39" rx="5" width="34" height="25" />
            <path class="is-blue" d="M64 49v5" />
          </svg>
          <h3>{{ p.local.title }}</h3>
          <p v-for="point in p.local.points" :key="point">{{ point }}</p>
        </div>
        <div class="places__bridge"><span>{{ p.optional }}</span></div>
        <div class="place">
          <svg viewBox="0 0 128 96" aria-hidden="true">
            <path d="M32 80C1 80 2 35 33 35C42 1 92 5 96 37C124 37 127 80 96 80Z" />
            <path class="is-blue" d="M43 52v6m7-12v18m7-24v30m7-37v37m7-26v17m7-12v8m7-6v4" />
          </svg>
          <h3>{{ p.cloud.title }}</h3>
          <p v-for="point in p.cloud.points" :key="point">{{ point }}</p>
        </div>
      </div>
      <p class="places__note">{{ p.note }}</p>
      <NuxtLink :to="to('/privacy')" class="home-more">{{ p.more }}<UIcon name="i-lucide-arrow-right" /></NuxtLink>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.places {
  padding: clamp(38px, 5vw, 76px) 7%;
  border-radius: 26px;
  background: var(--soft);
  text-align: center;

  @include below(sm) {
    padding: 38px 23px;
    border-radius: 20px;
  }

  &__map {
    position: relative;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12%;
    max-width: 970px;
    margin: 52px auto 0;

    @include below(sm) {
      grid-template-columns: minmax(0, 1fr);
      gap: 0;
      margin-top: 30px;
    }
  }

  // The dashed line is the choice: nothing takes that way until you turn on a cloud space.
  &__bridge {
    position: absolute;
    top: 46px;
    right: calc(22% + 80px);
    left: calc(22% + 80px);
    border-top: 2px dashed var(--accent-text);

    &::after {
      content: '';
      position: absolute;
      top: -5.5px;
      right: 0;
      width: 8px;
      height: 8px;
      border: solid var(--accent-text);
      border-width: 2px 2px 0 0;
      transform: rotate(45deg);
    }

    span {
      position: absolute;
      top: 0;
      left: 50%;
      padding: 4px 14px;
      background: var(--soft);
      color: var(--accent-text);
      font-size: 16px;
      font-weight: 570;
      white-space: nowrap;
      transform: translate(-50%, -50%);
    }

    @include below(sm) {
      position: relative;
      inset: auto;
      width: 0;
      height: 62px;
      margin: 18px auto 12px;
      border-top: 0;
      border-left: 2px dashed var(--accent-text);

      &::after {
        top: auto;
        right: auto;
        bottom: 1px;
        left: -6px;
        transform: rotate(135deg);
      }

      span {
        top: 50%;
        font-size: 14px;
      }
    }
  }

  .places__note {
    max-width: 46em;
    margin: 36px auto 0;
    padding-top: 24px;
    border-top: 1px solid var(--rule);
    color: var(--text-muted);
    font-size: 15px;
  }
}

.place {
  svg {
    width: 125px;
    height: 94px;
    margin: 0 auto 22px;
    fill: var(--page);
    stroke: var(--text-primary);
    stroke-width: 2.6;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .is-blue {
    fill: none;
    stroke: var(--accent-text);
  }

  .is-lock {
    fill: var(--wash);
    stroke: var(--accent-text);
  }

  h3 {
    margin-bottom: 14px;
    font-size: 24px;
  }

  p {
    margin: 0;
    font-size: 17px;

    + p {
      margin-top: 10px;
    }
  }
}
</style>
