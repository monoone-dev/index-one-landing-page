<script setup lang="ts">
// Every moving demonstration on the home page can be paused, resumed and replayed here.
defineProps<{ state: 'pause' | 'play' | 'replay' }>()
const c = useContent()
const icons = { pause: 'i-lucide-pause', play: 'i-lucide-play', replay: 'i-lucide-rotate-ccw' }
</script>

<template>
  <button type="button" class="motion-button" :aria-label="c.home.motion[state]" :title="c.home.motion[state]">
    <!-- All three are in the page: an icon that swaps its name right after hydration can stay empty. -->
    <UIcon v-for="(icon, name) in icons" v-show="state === name" :key="name" :name="icon" />
  </button>
</template>

<style lang="scss" scoped>
.motion-button {
  display: grid;
  place-items: center;
  flex: none;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: var(--soft);
  color: var(--text-primary);
  font-size: 18px;
  cursor: pointer;

  &:hover {
    box-shadow: inset 0 0 0 2px currentColor;
  }
}
</style>
