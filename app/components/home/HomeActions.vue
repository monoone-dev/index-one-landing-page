<script setup lang="ts">
import { site } from '~/data/site'

const c = useContent()
</script>

<template>
  <div class="actions">
    <UButton :to="site.links.download" external size="xl" icon="i-lucide-arrow-down-to-line" :label="c.hero.download" />
    <UButton :to="site.links.signup" external size="xl" color="neutral" variant="soft" trailing-icon="i-lucide-arrow-up-right" :label="c.cta.signup" />
  </div>
</template>

<style lang="scss" scoped>
.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;

  :deep(a) {
    justify-content: center;
    min-height: 50px;
    padding-inline: 22px;
    font-size: 17px;

    &:last-child {
      background: var(--soft);

      &:hover {
        background: var(--rule);
      }
    }
  }

  @media (max-width: 510px) {
    display: grid;
    width: min(100%, 355px);
    margin-inline: auto;
  }
}
</style>
