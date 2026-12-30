<script setup lang="ts">
const c = useContent()
</script>

<template>
  <section class="hero">
    <div class="home-inner hero__intro">
      <h1>{{ c.hero.title }}</h1>
      <p>{{ c.hero.sub }}</p>
      <HomeActions />
    </div>
    <HomeFilm />
  </section>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.hero {
  &__intro {
    padding-block: clamp(32px, 2.6vw, 48px) clamp(26px, 2.3vw, 38px);
    text-align: center;
  }

  h1 {
    max-width: 10.4em;
    margin-inline: auto;
    font-size: clamp(38px, 5.6vw, 82px);
    font-weight: 640;
    line-height: 1.02;
    letter-spacing: -0.034em;

    // Long titles keep to two or three lines instead of growing past the first screen.
    :lang(en) & {
      max-width: 8.55em;
    }

    :lang(pl) &,
    :lang(fr) &,
    :lang(es) &,
    :lang(pt) &,
    :lang(it) & {
      font-size: clamp(36px, 4.9vw, 70px);
    }
  }

  p {
    max-width: 29em;
    margin: 16px auto 24px;
    font-size: clamp(18px, 1.46vw, 21px);
    line-height: 1.38;
    text-wrap: balance;
  }
}
</style>
