<script setup lang="ts">
import { macPhases } from '~/data/shared'

const c = useContent()
const track = useTemplateRef<HTMLElement>('track')
const { beat, cinema } = useScrollScene(track, { beats: [1 / 3, 2 / 3] })

const current = computed(() => Math.min(macPhases.length - 1, beat.value))

function show(i: number) {
  if (cinema.value) {
    const target = (i + 0.5) / macPhases.length
    scrollSceneTo(track.value, target)
    return
  }
  track.value?.querySelectorAll<HTMLElement>('.mac__still')[i]?.scrollIntoView({ block: 'center' })
}
</script>

<template>
  <section id="mac" ref="track" class="scene mac" aria-labelledby="mac-title">
    <div class="scene__sticky mac__sticky">
      <div class="wrap mac__wrap">
        <header class="mac__head">
          <h2 id="mac-title">{{ c.home.mac.title }}</h2>
          <p>{{ c.home.mac.lead }}</p>
        </header>

        <div class="mac__body">
          <ol class="mac__steps">
            <li
              v-for="(phase, i) in macPhases"
              :key="phase.id"
              class="mac__step"
              :class="{ 'is-active': cinema && current === i }"
              :style="{ '--i': i }"
            >
              <span class="mac__num" aria-hidden="true"><UIcon :name="phase.icon" /></span>
              <div class="mac__text">
                <h3>
                  <button
                    type="button"
                    class="mac__switch"
                    :aria-current="cinema && current === i ? 'step' : undefined"
                    @click="show(i)"
                  >
                    {{ c.home.mac.phases[phase.id].title }}
                  </button>
                </h3>
                <p>{{ c.home.mac.phases[phase.id].body }}</p>
              </div>
              <span class="mac__bar" aria-hidden="true"><span /></span>
              <figure class="mac__still">
                <ThemeImage
                  :dark="phase.shot.src"
                  :light="phase.shot.light"
                  :width="phase.shot.width"
                  :height="phase.shot.height"
                  :alt="c.home.mac.phases[phase.id].alt"
                />
              </figure>
            </li>
          </ol>

          <div class="mac__device">
            <div class="mac__window">
              <div class="mac__layers">
                <figure
                  v-for="(phase, i) in macPhases"
                  :key="phase.id"
                  class="mac__layer"
                  :class="{ 'is-active': current === i }"
                  :aria-hidden="current !== i"
                >
                  <ThemeImage
                    :dark="phase.shot.src"
                    :light="phase.shot.light"
                    :width="phase.shot.width"
                    :height="phase.shot.height"
                    :alt="c.home.mac.phases[phase.id].alt"
                  />
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

// Act 3. Static: each phase's text with its real 3.2K Surface screenshot below. Cinema: one pinned
// 16:9 macOS window crossfading smoothly across the 3 phases as the visitor scrolls.
.mac {
  --scene-track: 320vh;

  &__sticky {
    padding: 96px 0;

    @include below(sm) {
      padding: 64px 0;
    }
  }

  &__wrap {
    max-width: 1280px;
  }

  &__head {
    max-width: 760px;
    margin: 0 auto 44px;
    text-align: center;

    @include below(sm) {
      margin-bottom: 28px;
    }

    h2 {
      margin: 0 0 10px;
      font-size: clamp(28px, 4vw, 48px);
      line-height: 1.08;
    }

    p {
      color: var(--text-secondary);
      font-size: clamp(15px, 1.6vw, 17.5px);
    }
  }

  &__body {
    display: grid;
    gap: 24px;
  }

  &__steps {
    display: grid;
    gap: 40px;
    width: 100%;
    max-width: 880px;
    margin: 0 auto;
    padding: 0;
    list-style: none;

    @include below(sm) {
      gap: 20px;
    }
  }

  &__step {
    position: relative;
    display: grid;
    grid-template-columns: 44px minmax(0, 1fr);
    gap: 14px 14px;
    align-items: start;

    @include below(sm) {
      grid-template-columns: 40px minmax(0, 1fr);
      gap: 10px 12px;
      align-items: center;
      padding: 18px 18px 0;
      overflow: hidden;
      border-radius: var(--round-xl);
      background: var(--surface-raised);
      box-shadow: var(--island-shadow);
    }

    h3 {
      margin: 0 0 6px;
      font-size: clamp(18px, 2vw, 21px);
      line-height: 1.25;

      @include below(sm) {
        margin: 0;
      }
    }

    p {
      color: var(--text-secondary);
      font-size: 15px;

      @include below(sm) {
        grid-column: 1 / -1;
        line-height: 1.5;
      }
    }
  }

  &__text {
    min-width: 0;

    @include below(sm) {
      display: contents;
    }
  }

  &__switch {
    display: flex;
    align-items: center;
    width: 100%;
    min-height: 44px;
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    text-align: start;
    overflow-wrap: anywhere;
    cursor: pointer;
  }

  &__num {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border: 1px solid var(--border);
    border-radius: var(--round-md);
    background: var(--fill-1);
    color: var(--text-primary);
    font-size: 19px;

    @include below(sm) {
      width: 40px;
      height: 40px;
      font-size: 18px;
    }
  }

  &__bar {
    display: none;
  }

  &__still {
    grid-column: 1 / -1;
    margin: 6px 0 0;
    overflow: hidden;
    border: 1px solid var(--border);
    border-radius: var(--round-lg);
    background: var(--surface-raised);
    box-shadow: var(--pop);

    @include below(sm) {
      margin: 6px -18px 0;
      border-inline: 0;
      border-bottom: 0;
      border-radius: var(--round-md) var(--round-md) 0 0;
      box-shadow: none;
    }
  }

  &__device {
    display: none;
  }
}

@media (min-width: 821px) and (min-height: 600px) and (prefers-reduced-motion: no-preference) {
  .mac {
    --e: clamp(0, calc(var(--p, 0) * 10), 1);

    &__sticky {
      display: flex;
      align-items: center;
      padding: 88px 0 28px;
    }

    &__wrap {
      width: 100%;
    }

    &__head {
      margin-bottom: clamp(18px, 3svh, 36px);

      h2 {
        font-size: clamp(28px, min(3.6vw, 5svh), 44px);
      }
    }

    &__body {
      grid-template-columns: minmax(280px, 360px) minmax(0, 1fr);
      gap: 44px;
      align-items: center;
    }

    &__steps {
      gap: 6px;
      max-width: none;
    }

    &__step {
      padding: 12px 16px 16px;
      gap: 0 14px;
      border-radius: var(--round-lg);
      opacity: 0.52;
      transition: opacity 0.28s ease, background-color 0.28s ease;

      &:hover {
        opacity: 0.82;
      }

      h3 {
        margin: 0;
      }

      p {
        max-height: 0;
        overflow: hidden;
        opacity: 0;
        transition: max-height 0.36s var(--ease), opacity 0.25s ease;
      }

      &.is-active {
        opacity: 1;
        background: var(--surface-raised);
        box-shadow: var(--island-shadow);

        p {
          max-height: 12em;
          opacity: 1;
        }

        .mac__bar {
          opacity: 1;
        }
      }
    }

    &__switch {
      &::after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: var(--round-lg);
      }

      &:focus-visible {
        outline: none;

        &::after {
          outline: 2px solid var(--accent);
          outline-offset: 2px;
        }
      }
    }

    &:not(.is-cinema) .mac__step:first-child {
      opacity: 1;
      background: var(--surface-raised);
      box-shadow: var(--island-shadow);

      p {
        max-height: 12em;
        opacity: 1;
      }
    }

    &__bar {
      position: absolute;
      left: 16px;
      right: 16px;
      bottom: 7px;
      display: block;
      height: 2px;
      overflow: hidden;
      border-radius: 2px;
      background: var(--fill-2);
      opacity: 0;
      transition: opacity 0.25s ease;

      span {
        display: block;
        height: 100%;
        background: var(--accent);
        transform-origin: 0 50%;
        transform: scaleX(clamp(0, calc((var(--p, 0) - var(--i) / 3) * 3), 1));
      }
    }

    &__still {
      display: none;
    }

    &__device {
      display: block;
      width: min(100%, calc((100svh - 260px) * 16 / 9));
      justify-self: center;
      transform: translate3d(0, calc((1 - var(--e)) * 36px), 0) scale(calc(0.95 + 0.05 * var(--e)));
      will-change: transform;
    }

    &__window {
      position: relative;
      overflow: hidden;
      border: 1px solid var(--border-strong);
      border-radius: var(--round-xl);
      background: var(--surface-raised);
      box-shadow: var(--pop);
    }

    &__layers {
      position: relative;
      aspect-ratio: 16 / 9;
      width: 100%;
    }

    &__layer {
      position: absolute;
      inset: 0;
      margin: 0;
      opacity: 0;
      transform: scale(1.015);
      transition: opacity 0.38s var(--ease), transform 0.45s var(--ease);
      will-change: opacity, transform;

      &.is-active {
        opacity: 1;
        transform: scale(1);
      }

      :deep(.theme-image),
      :deep(img) {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: top left;
      }
    }
  }
}
</style>
