<script setup lang="ts">
const c = useContent()
const to = useLocalLink()
const copy = computed(() => c.value.home.ivy)
const root = useTemplateRef('root')

// The finished answer is the state the page is built with; the clock only replays how it got there.
const time = ref(4600)
const { state, toggle } = useDemoClock(root, 4600, t => (time.value = t), 0.6)
const ramp = (n: number) => Math.max(0, Math.min(1, n))
const letters = computed(() => Array.from(copy.value.question))
const typed = computed(() => letters.value.slice(0, Math.ceil(letters.value.length * ramp(time.value / 2080))).join(''))
const typing = computed(() => time.value < 2080)
const lit = (i: number) => ramp((time.value - 2180 - i * 600) / 360)
const answer = computed(() => ramp((time.value - 3500) / 480))
</script>

<template>
  <section class="ivy home-block home-inner home-split" aria-labelledby="ivy-title">
    <div>
      <h2 id="ivy-title">{{ copy.title }}</h2>
      <p>{{ copy.body }}</p>
      <NuxtLink :to="to('/features')" class="home-more">{{ copy.link }}<UIcon name="i-lucide-arrow-right" /></NuxtLink>
    </div>
    <div ref="root" class="chat" role="group" aria-labelledby="ivy-title">
      <div class="chat__top">
        <span class="chat__name"><BrandIcon name="ivy" :size="34" />Ivy</span>
        <HomeMotionButton :state="state" @click="toggle" />
      </div>
      <p class="chat__question">
        <span :style="{ opacity: typing ? 0 : 1 }">{{ copy.question }}</span>
        <span v-if="typing" class="chat__typed" aria-hidden="true">{{ typed }}</span>
      </p>
      <p class="chat__answer" :style="{ opacity: answer, transform: `translateY(${(1 - answer) * 8}px)` }">{{ copy.answer }}</p>
      <p class="chat__label"><UIcon name="i-lucide-link-2" />{{ copy.sources }}</p>
      <ul>
        <li v-for="(meeting, i) in copy.meetings" :key="meeting" class="chat__source" :style="{ '--lit': lit(i) }">
          <UIcon name="i-lucide-audio-lines" />{{ meeting }}
        </li>
      </ul>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.chat {
  padding: clamp(20px, 2.6vw, 38px);
  border: 1px solid var(--rule);
  border-radius: 23px;
  background: var(--page);
  box-shadow: 0 18px 54px -21px rgb(16 39 70 / 0.2), 0 4px 12px rgb(16 39 70 / 0.05);

  &__top,
  &__name,
  &__label,
  &__source {
    display: flex;
    align-items: center;
  }

  &__top {
    justify-content: space-between;
    margin-bottom: 20px;
  }

  &__name {
    gap: 10px;
    color: var(--text-primary);
    font-size: 21px;
    font-weight: 600;
    letter-spacing: -0.03em;
  }

  .chat__question {
    position: relative;
    width: fit-content;
    max-width: 88%;
    margin: 0 0 0 auto;
    padding: 13px 18px;
    border-radius: 20px 20px 5px;
    background: #0862f6;
    color: #fff;
    font-size: 17px;
    line-height: 1.34;
  }

  &__typed {
    position: absolute;
    inset: 13px 18px;

    &::after {
      content: '';
      display: inline-block;
      width: 2px;
      height: 1em;
      margin-left: 1px;
      background: currentColor;
      vertical-align: -0.13em;
    }
  }

  .chat__answer {
    margin: 26px 0 21px;
    color: var(--text-primary);
    font-size: 19px;
    line-height: 1.43;
  }

  .chat__label {
    gap: 7px;
    margin: 0 0 10px;
    color: var(--text-muted);
    font-size: 14px;
    font-weight: 550;
  }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__source {
    position: relative;
    isolation: isolate;
    gap: 10px;
    margin-top: 6px;
    padding: 12px;
    border-radius: 10px;
    background: var(--soft);
    color: var(--accent-text);
    font-size: 16px;
    font-weight: 520;

    &::before {
      content: '';
      position: absolute;
      inset: 0;
      z-index: -1;
      border-radius: inherit;
      background: var(--wash);
      opacity: var(--lit, 1);
    }
  }
}
</style>
