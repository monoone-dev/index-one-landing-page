<script setup lang="ts">
import type { Screenshot } from '~/data/shared'

// A picture of the app on its ground: the painted shore, or the plain soft panel.
withDefaults(defineProps<{ shot: Screenshot, alt: string, ground?: 'shore' | 'soft', look?: number }>(), { ground: 'soft', look: 68 })
</script>

<template>
  <div class="stage" :class="`stage--${ground}`" :style="{ '--look': `${look}%` }">
    <ScreenShot :shot="shot" :alt="alt" />
  </div>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.stage {
  padding: 7%;
  border-radius: 24px;
  background: var(--soft);

  &--shore {
    background: #125bc4 var(--shore) center / cover;
  }

  // On a phone the window is cropped to the part being described, so its text can still be read.
  @include below(sm) {
    padding: 6% 0 0 6%;
    border-radius: 18px;
    overflow: hidden;

    :deep(.shot) {
      aspect-ratio: 1 / 0.92;
      border-radius: 10px 0 0 0;
    }

    :deep(.shot .theme-image),
    :deep(.shot .theme-image img) {
      height: 100%;
      object-fit: cover;
      object-position: var(--look) 0;
    }
  }
}
</style>
