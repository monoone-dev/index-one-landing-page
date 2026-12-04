<script setup lang="ts">
import notes from '#release-notes'
import { site } from '~/data/site'

const c = useContent()
const to = useLocalLink()
const latest = notes[0]
const announce = computed(() => latest ? fill(c.value.home.announce.text, { version: latest.tag.slice(1) }) : '')
</script>

<template>
  <section id="product" class="hero" aria-labelledby="hero-title">
    <div class="wrap hero__copy">
      <h1 id="hero-title" class="hero__title">
        {{ c.hero.titleStrong }}
        <span class="hero__title-break">{{ c.hero.titleSoft }}</span>
      </h1>
      <p class="hero__sub" v-html="c.hero.subHtml" />
      <div class="hero__actions">
        <a :href="site.links.download" class="hero__cta hero__cta--primary">
          <UIcon name="i-lucide-arrow-down-to-line" aria-hidden="true" />
          <span>{{ c.hero.download }}</span>
        </a>
        <a :href="site.links.signup" class="hero__cta hero__cta--secondary" rel="noopener">
          <span>{{ c.hero.signup }}</span>
          <UIcon name="i-lucide-arrow-up-right" aria-hidden="true" />
        </a>
      </div>
    </div>

    <div class="wrap hero__stage">
      <div class="hero__canvas">
        <div class="hero__window">
          <div class="hero__chrome" aria-hidden="true">
            <span class="hero__dots">
              <i /><i /><i />
            </span>
            <span class="hero__chrome-title">IndexOne</span>
          </div>
          <HeroVideo />
        </div>
      </div>

      <div class="hero__meta">
        <p class="hero__note">
          <UIcon name="i-lucide-check" class="hero__note-icon" aria-hidden="true" />
          {{ c.hero.note }}
        </p>
        <NuxtLink v-if="latest" :to="to(`/changelog#${latest.tag}`)" class="hero__announce">
          {{ announce }}
          <UIcon name="i-lucide-arrow-right" class="hero__announce-arrow" aria-hidden="true" />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

// Calm editorial Hero inspired by Notion's opening: unified crisp two-line display headline,
// clean pill actions, and a macOS app window + seamless video composed inside a tactile studio
// backdrop — zero scroll-hijacking on Act 1.
.hero {
  position: relative;
  z-index: 1;
  padding: 108px 0 88px;

  @include below(md) {
    padding: 88px 0 64px;
  }

  @include below(sm) {
    padding: 76px 0 52px;
  }

  &__copy {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  &__title {
    max-width: 18em;
    margin: 0 0 18px;
    color: var(--text-primary);
    font-size: clamp(29px, 5vw, 66px);
    font-weight: 700;
    line-height: 1.05;
    letter-spacing: -0.038em;

    @include below(sm) {
      margin-bottom: 14px;
      font-size: clamp(28px, 7.6vw, 40px);
      line-height: 1.08;
    }
  }

  &__title-break {
    display: block;
  }

  &__sub {
    max-width: 38em;
    margin: 0 0 28px;
    color: var(--text-secondary);
    font-size: clamp(15.5px, 1.6vw, 19px);
    line-height: 1.48;

    @include below(sm) {
      margin-bottom: 22px;
      font-size: 15.5px;
    }
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px;

    @media (max-width: 520px) {
      flex-direction: column;
      align-items: stretch;
      width: 100%;
      max-width: 340px;
      gap: 10px;
    }
  }

  &__cta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 46px;
    padding: 0 24px;
    border-radius: var(--round-pill);
    font-size: 15.5px;
    font-weight: 600;
    letter-spacing: -0.01em;
    text-decoration: none;
    transition: background-color 0.16s ease, transform 0.16s ease, color 0.16s ease;

    &:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 3px;
    }

    &--primary {
      background: var(--text-primary);
      color: var(--sky-base);

      &:hover {
        opacity: 0.9;
      }
    }

    &--secondary {
      background: var(--fill-2);
      color: var(--text-primary);

      &:hover {
        background: var(--surface-hover);
      }
    }
  }

  &__stage {
    max-width: 1180px;
    margin-top: 44px;

    @include below(md) {
      margin-top: 32px;
    }

    @include below(sm) {
      margin-top: 26px;
    }
  }

  // Painterly matte studio backdrop framing the floating macOS window (pure CSS gradients, zero data: URIs).
  &__canvas {
    position: relative;
    padding: 40px 48px 0;
    overflow: hidden;
    border: 1px solid var(--border);
    border-radius: 26px;
    background: var(--hero-canvas-bg);
    box-shadow: var(--hero-canvas-shadow);

    @include below(md) {
      padding: 20px 20px 0;
      border-radius: 20px;
    }

    @include below(sm) {
      padding: 12px 12px 0;
      border-radius: 16px;
    }
  }

  &__window {
    position: relative;
    overflow: hidden;
    border: 1px solid var(--hero-window-border);
    border-bottom: 0;
    border-radius: 14px 14px 0 0;
    background: var(--surface-solid);
    box-shadow: var(--hero-window-shadow);

    :deep(.hero-video) {
      border: 0;
      border-radius: 0;
      box-shadow: none;
    }

    @include below(sm) {
      border-radius: 10px 10px 0 0;
    }
  }

  &__chrome {
    display: grid;
    grid-template-columns: 64px 1fr 64px;
    align-items: center;
    height: 34px;
    padding: 0 14px;
    border-bottom: 1px solid var(--border);
    background: var(--surface-sunken);

    @include below(sm) {
      display: none;
    }
  }

  &__dots {
    display: inline-flex;
    align-items: center;
    gap: 7px;

    i {
      display: block;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--border-strong);
    }
  }

  &__chrome-title {
    color: var(--text-muted);
    font-size: 12px;
    font-weight: 500;
    text-align: center;
    letter-spacing: -0.01em;
  }

  &__meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px 24px;
    margin-top: 18px;
    padding: 0 4px;

    @include below(md) {
      justify-content: center;
      text-align: center;
    }
  }

  &__note {
    color: var(--text-muted);
    font-size: 13px;
    line-height: 1.5;
  }

  &__note-icon {
    display: inline-block;
    margin-right: 5px;
    vertical-align: -2px;
    color: var(--safe-text);
  }

  &__announce {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-height: 44px;
    color: var(--text-secondary);
    font-size: 13.5px;
    font-weight: 500;
    text-decoration: none;
    transition: color 0.16s ease;

    &:hover {
      color: var(--text-primary);
    }

    &:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 3px;
      border-radius: var(--round-sm);
    }
  }

  &__announce-arrow {
    flex: none;
    transition: transform 0.16s ease;

    .hero__announce:hover & {
      transform: translateX(3px);
    }
  }
}

</style>
