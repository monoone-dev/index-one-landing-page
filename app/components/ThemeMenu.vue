<script setup lang="ts">
const { items, mode } = useThemeMenu()
const c = useContent()
</script>

<template>
  <UDropdownMenu :items="items" :content="{ align: 'end' }" :ui="{ content: 'min-w-44' }">
    <UButton color="neutral" variant="ghost" square :aria-label="c.theme.label">
      <!-- All three stay in the page and only one shows, so each is always part of the bundle. -->
      <UIcon v-show="mode === 'light'" name="i-lucide-sun" class="size-5" />
      <UIcon v-show="mode === 'dark'" name="i-lucide-moon" class="size-5" />
      <UIcon v-show="mode === 'system'" name="i-lucide-monitor" class="size-5" />
    </UButton>
  </UDropdownMenu>
</template>
