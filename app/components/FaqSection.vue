<script setup lang="ts">
defineProps<{ level?: 1 | 2 }>()

const c = useContent()
const items = computed(() => c.value.faq.items.map((f, i) => ({ label: f.question, content: f.answer, value: `faq-${i}` })))
</script>

<template>
  <section id="faq" class="section" aria-labelledby="faq-title">
    <div class="wrap faq">
      <SectionHead id="faq-title" :level="level" :title="c.faq.title">
        <span v-html="c.faq.leadHtml" />
      </SectionHead>
      <div v-reveal class="faq__list">
      <UAccordion
        :items="items"
        type="multiple"
        :unmount-on-hide="false"
        :ui="{ trigger: 'text-lg font-semibold text-highlighted py-5', body: 'text-base text-toned pb-6' }"
      />
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.faq {
  max-width: 880px;

  &__list {
    border-block: 1px solid var(--rule);
  }

  :deep(.section-head a) {
    color: var(--accent-text);
    text-decoration: underline;
    text-underline-offset: 3px;
  }
}
</style>
