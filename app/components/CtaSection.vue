<script setup lang="ts">
import { site } from '~/data/site'

const c = useContent()
const legacy = computed(() => fill(c.value.cta.legacyHtml, { download: site.links.latestRelease }))
const copied = ref(false)
async function copyBrew() {
  try {
    await navigator.clipboard.writeText(site.brew)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  }
  catch {
    // Clipboard blocked: the command stays selectable with one click.
  }
}
</script>

<template>
  <section class="cta" aria-labelledby="cta-title">
    <div class="wrap">
      <h2 id="cta-title">{{ c.cta.title }}</h2>
      <HomeActions />
      <p class="cta__note">{{ c.hero.note }}</p>
      <p class="cta__brew">
        <span>{{ c.cta.brew }}</span>
        <span class="cta__brew-cmd">
          <code>{{ site.brew }}</code>
          <UButton size="xs" color="neutral" variant="ghost" :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'" :aria-label="c.cta.brewCopy" @click="copyBrew" />
        </span>
      </p>
      <p class="cta__legacy" v-html="legacy" />
    </div>
    <div class="cta__shore" />
  </section>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

// The closing call, then the shore from the hero once more.
.cta {
  position: relative;
  z-index: 1;
  background: var(--page);
  text-align: center;

  .wrap {
    padding-block: clamp(76px, 9vw, 136px) 0;
  }

  h2 {
    margin-bottom: 26px;
    font-size: clamp(36px, 4.35vw, 62px);
    font-weight: 640;
    line-height: 1.04;
  }

  &__note {
    margin-top: 18px;
    color: var(--text-muted);
    font-size: 15px;
    text-wrap: balance;
  }

  &__brew {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 8px;
    margin-top: 26px;
    color: var(--text-secondary);
    font-size: 14px;

    &-cmd {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      max-width: 100%;
      padding: 2px 4px 2px 12px;
      border-radius: 10px;
      background: var(--soft);
    }

    code {
      padding: 4px 2px;
      background: transparent;
      font-size: 12.5px;
      user-select: all;
      overflow-wrap: anywhere;
      text-align: left;
    }
  }

  &__legacy {
    max-width: 58em;
    margin: 14px auto 0;
    color: var(--text-muted);
    font-size: 13px;
    text-wrap: pretty;

    :deep(a) {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }

  &__shore {
    height: clamp(110px, 17vw, 290px);
    margin-top: clamp(40px, 5vw, 68px);
    background: #125bc4 var(--shore) center 72% / cover;
  }
}
</style>
