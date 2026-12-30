<script setup lang="ts">
import type { Screenshot } from '~/data/shared'

defineProps<{ shot: Screenshot, alt: string }>()
</script>

<template>
  <figure class="shot">
    <ThemeImage
      :dark="shot.src"
      :light="shot.light"
      :width="shot.width"
      :height="shot.height"
      :alt="alt"
    />
  </figure>
</template>

<style lang="scss" scoped>
.shot {
  position: relative;
  margin: 0;
  overflow: hidden;
  border-radius: var(--radius);
  background: var(--surface-solid);
  box-shadow: 0 0 0 1px var(--border), 0 14px 44px -8px rgb(7 21 52 / 0.24);
}
</style>
