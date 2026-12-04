<script setup lang="ts">
import { chapters } from '~/data/shared'

const c = useContent()
const active = ref<string>()
let observer: IntersectionObserver | undefined
const shown = new Set<string>()

// The chapter whose section crosses the middle of the viewport is the current one; outside the five
// acts (news, pricing, the footer) the rail fades away.
onMounted(() => {
  if (!('IntersectionObserver' in window)) return
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) shown.add(entry.target.id)
      else shown.delete(entry.target.id)
    }
    active.value = chapters.find(ch => shown.has(ch.anchor))?.anchor
  }, { rootMargin: '-50% 0px -50% 0px' })
  for (const chapter of chapters) {
    const el = document.getElementById(chapter.anchor)
    if (el) observer.observe(el)
  }
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <nav class="rail" :class="{ 'is-on': active }" :aria-label="c.home.chapters.aria">
    <ol>
      <li v-for="chapter in chapters" :key="chapter.id">
        <a :href="`#${chapter.anchor}`" class="rail__link" :aria-current="active === chapter.anchor ? 'step' : undefined">
          <span class="rail__label">{{ c.home.chapters.items[chapter.id] }}</span>
          <span class="rail__dot" aria-hidden="true" />
        </a>
      </li>
    </ol>
  </nav>
</template>

<style lang="scss" scoped>
// A quiet rail of five dots on the right edge of wide screens; the current chapter's dot grows into a
// bar and each label shows on hover or focus. Links jump to each act with the page's own smooth scroll.
.rail {
  position: fixed;
  top: 50%;
  right: 14px;
  z-index: 30;
  display: none;
  transform: translateY(-50%);
  opacity: 0;
  transition: opacity 0.3s ease;

  @media (min-width: 1240px) {
    display: block;
  }

  &.is-on,
  &:focus-within {
    opacity: 1;
  }

  ol {
    display: grid;
    gap: 2px;
    margin: 0;
    padding: 6px;
    border-radius: var(--round-pill);
    list-style: none;
  }

  &__link {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    min-width: 44px;
    height: 32px;
    padding: 0 12px;
    color: var(--text-muted);
    font-size: 12.5px;
    font-weight: 600;
    text-decoration: none;

    &:hover,
    &:focus-visible,
    &[aria-current] {
      color: var(--text-primary);
    }
  }

  &__label {
    padding: 2px 8px;
    border-radius: var(--round-pill);
    background: var(--glass);
    -webkit-backdrop-filter: var(--glass-filter);
    backdrop-filter: var(--glass-filter);
    box-shadow: 0 0 0 1px var(--border);
    white-space: nowrap;
    opacity: 0;
    transform: translateX(6px);
    transition: opacity 0.2s ease, transform 0.2s ease;

    .rail__link:hover &,
    .rail__link:focus-visible & {
      opacity: 1;
      transform: none;
    }
  }

  &__dot {
    flex: none;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--border-strong);
    box-shadow: 0 0 0 3px var(--glass);
    transition: height 0.25s ease, background-color 0.25s ease;

    .rail__link[aria-current] & {
      height: 22px;
      border-radius: 4px;
      background: var(--accent);
    }
  }
}
</style>
