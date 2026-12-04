<script setup lang="ts">
const c = useContent()
const to = useLocalLink()
const track = useTemplateRef<HTMLElement>('track')
useScrollScene(track, { beats: [0.3, 0.62] })
</script>

<template>
  <section id="privacy-model" ref="track" class="scene privacy" aria-labelledby="privacy-model-title">
    <div class="scene__sticky privacy__sticky">
      <div class="wrap">
        <header class="privacy__head">
          <h2 id="privacy-model-title">{{ c.home.privacy.title }}</h2>
          <p>{{ c.home.privacy.lead }}</p>
        </header>

        <div class="privacy__map">
          <article class="privacy__card is-local island">
            <div class="privacy__card-head">
              <UIcon name="i-lucide-laptop" class="privacy__icon" />
              <h3>{{ c.home.privacy.local.title }}</h3>
            </div>
            <ul>
              <li v-for="point in c.home.privacy.local.points" :key="point">
                <UIcon name="i-lucide-check" class="privacy__check" />
                <span>{{ point }}</span>
              </li>
            </ul>
          </article>

          <div class="privacy__link" aria-hidden="true">
            <span class="privacy__line" />
            <UIcon name="i-lucide-shield-check" class="privacy__shield" />
            <span class="privacy__line" />
          </div>

          <article class="privacy__card is-cloud island">
            <div class="privacy__card-head">
              <UIcon name="i-lucide-cloud" class="privacy__icon" />
              <h3>{{ c.home.privacy.cloud.title }}</h3>
              <span class="privacy__badge">{{ c.home.privacy.cloud.badge }}</span>
            </div>
            <ul>
              <li v-for="point in c.home.privacy.cloud.points" :key="point">
                <UIcon name="i-lucide-info" class="privacy__check is-info" />
                <span>{{ point }}</span>
              </li>
            </ul>
          </article>
        </div>

        <div class="privacy__foot">
          <p>
            <UIcon name="i-lucide-shield-plus" class="privacy__foot-icon" />
            {{ c.home.privacy.note }}
          </p>
          <UButton :to="to('/privacy')" color="neutral" variant="outline" size="lg" trailing-icon="i-lucide-arrow-right" :label="c.home.privacy.more" />
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

// Act 5. What stays on this Mac beside what goes to the cloud only when you choose it. Cinema: the
// Mac side first, then the cloud side, then the firewall note and the link to /privacy.
.privacy {
  --scene-track: 200vh;

  &__sticky {
    padding: 96px 0;

    @include below(sm) {
      padding: 64px 0;
    }
  }

  &__head {
    max-width: 680px;
    margin: 0 auto 44px;
    text-align: center;

    @include below(sm) {
      margin-bottom: 28px;
    }

    h2 {
      margin: 0 0 12px;
      font-size: clamp(28px, 4.4vw, 52px);
      line-height: 1.06;
    }

    p {
      color: var(--text-secondary);
      font-size: clamp(15px, 1.8vw, 18px);
    }
  }

  &__map {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 72px minmax(0, 1fr);
    align-items: stretch;

    @include below(md) {
      grid-template-columns: 1fr;
      gap: 0;
    }
  }

  &__card {
    padding: 28px;

    @include below(sm) {
      padding: 22px;
    }

    ul {
      display: grid;
      gap: 14px;
      margin: 18px 0 0;
      padding: 0;
      list-style: none;
    }

    li {
      display: grid;
      grid-template-columns: 22px minmax(0, 1fr);
      gap: 10px;
      color: var(--text-secondary);
      font-size: 15.5px;
    }

    &.is-cloud {
      background: color-mix(in oklch, var(--surface-raised) 78%, transparent);
      border: 1px dashed var(--border-strong);
      box-shadow: none;
    }
  }

  &__card-head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;

    h3 {
      font-size: 22px;
    }
  }

  &__icon {
    width: 44px;
    height: 44px;
    padding: 10px;
    border: 1px solid var(--border);
    border-radius: var(--round-md);
    background: var(--fill-1);
    color: var(--safe-text);

    .is-cloud & {
      color: var(--text-primary);
    }
  }

  &__badge {
    padding: 2px 10px;
    border-radius: var(--round-pill);
    background: var(--fill-2);
    color: var(--text-secondary);
    font-size: 12.5px;
    font-weight: 600;
  }

  &__check {
    margin-top: 3px;
    color: var(--safe-text);

    &.is-info {
      color: var(--accent-text);
    }
  }

  &__link {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;

    @include below(md) {
      flex-direction: column;
      height: 64px;
      gap: 0;
    }
  }

  &__line {
    flex: 1;
    width: 0;
    border-left: 2px dashed var(--border-strong);

    @include below(md) {
      flex: 1;
      width: 0;
      min-height: 10px;
    }
  }

  &__shield {
    flex: none;
    width: 40px;
    height: 40px;
    padding: 9px;
    border-radius: 50%;
    background: var(--surface-raised);
    box-shadow: var(--island-shadow);
    color: var(--safe-text);
  }

  &__foot {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px 28px;
    margin-top: 28px;

    @include below(sm) {
      margin-top: 22px;
      gap: 14px;
    }

    p {
      flex: 1 1 420px;
      color: var(--text-secondary);
      font-size: 15px;

      @include below(sm) {
        flex: 1 1 100%;
        font-size: 14.5px;
      }
    }

    :deep(a) {
      min-height: 44px;

      @include below(xs) {
        width: 100%;
        justify-content: center;
      }
    }
  }

  &__foot-icon {
    display: inline-block;
    margin-right: 6px;
    vertical-align: -3px;
    color: var(--safe-text);
  }
}

@media (min-width: 821px) and (min-height: 600px) and (prefers-reduced-motion: no-preference) {
  .privacy {
    --e: clamp(0, calc(var(--p, 0) * 4), 1);

    &__sticky {
      display: flex;
      align-items: center;
      padding: 72px 0 24px;
    }

    &__card.is-local {
      opacity: var(--e);
      transform: translate3d(calc((1 - var(--e)) * -60px), 0, 0);
    }

    &__card.is-cloud,
    &__link,
    &__foot {
      transition: opacity 0.6s ease, transform 0.7s var(--ease), clip-path 0.8s var(--ease);
    }

    &[data-beat='0'] &__card.is-cloud {
      opacity: 0;
      transform: translate3d(60px, 0, 0);
    }

    &[data-beat='0'] &__link {
      opacity: 0;
      clip-path: inset(0 100% 0 0);
    }

    &[data-beat='0'] &__foot,
    &[data-beat='1'] &__foot {
      opacity: 0;
      transform: translate3d(0, 20px, 0);
      pointer-events: none;
    }

    &__link {
      clip-path: inset(0 0 0 0);
    }
  }
}
</style>
