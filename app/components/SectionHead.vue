<script setup lang="ts">
withDefaults(defineProps<{
  id: string
  title: string
  level?: 1 | 2
}>(), { level: 2 })
</script>

<template>
  <header v-reveal class="section-head" :class="{ 'section-head--page': level === 1 }">
    <component :is="`h${level}`" :id="id">{{ title }}</component>
    <p v-if="$slots.default"><slot /></p>
  </header>
</template>
