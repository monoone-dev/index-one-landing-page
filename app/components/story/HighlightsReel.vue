<script setup lang="ts">
import { highlights } from '~/data/shared'

const c = useContent()
const to = useLocalLink()
const DWELL = 5200

const root = useTemplateRef<HTMLElement>('root')
const reel = useTemplateRef<HTMLElement>('reel')
const trackEl = useTemplateRef<HTMLElement>('trackEl')
// Cinema: the act is pinned and the page scroll moves the inner track with GPU-only translate3d
// (zero layout reads or scrollLeft writes during scroll). Static: native horizontal swipe.
const { progress, cinema } = useScrollScene(root)
const active = ref(0)
const playing = ref(false)
const inView = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
let observer: IntersectionObserver | undefined
let slideObserver: IntersectionObserver | undefined
let resizeObserver: ResizeObserver | undefined
let programmatic = 0
let cachedOffsets: number[] = []

const label = (i: number) => fill(c.value.home.highlights.slide, { n: i + 1, total: highlights.length })

function slides() {
  return Array.from(reel.value?.querySelectorAll<HTMLElement>('.reel__slide') ?? [])
}

function measureOffsets() {
  const container = reel.value
  const list = slides()
  if (!container || !list.length) return
  const vw = container.clientWidth
  cachedOffsets = list.map(slide => slide.offsetLeft - (vw - slide.clientWidth) / 2)
}

function centred(slide: HTMLElement, container: HTMLElement) {
  return slide.offsetLeft - (container.clientWidth - slide.clientWidth) / 2
}

const EDGE = 0.06

function slideAt(p: number, count: number) {
  const f = Math.min(1, Math.max(0, (p - EDGE) / (1 - 2 * EDGE))) * (count - 1)
  const index = Math.min(Math.floor(f), count - 2)
  const t = Math.min(1, Math.max(0, (f - index - 0.2) / 0.6))
  return { index, t: t * t * (3 - 2 * t) }
}

function follow(p: number) {
  const inner = trackEl.value
  if (!inner) return
  if (cachedOffsets.length < 2) measureOffsets()
  if (cachedOffsets.length < 2) return
  const { index, t } = slideAt(p, cachedOffsets.length)
  const from = cachedOffsets[index]!
  const to = cachedOffsets[index + 1]!
  const x = from + (to - from) * t
  inner.style.transform = `translate3d(${-x.toFixed(1)}px, 0, 0)`
  const nextActive = Math.round(index + t)
  if (nextActive !== active.value) active.value = nextActive
}

function seek(index: number) {
  const el = root.value
  if (!el) return
  const travel = el.offsetHeight - window.innerHeight
  const p = EDGE + (index / (highlights.length - 1)) * (1 - 2 * EDGE)
  window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top + travel * p, behavior: 'smooth' })
}

function go(index: number, user = false) {
  const list = slides()
  const next = (index + list.length) % list.length
  const slide = list[next]
  const track = reel.value
  if (!slide || !track) return
  if (cinema.value) {
    seek(next)
    return
  }
  if (user) playing.value = false
  active.value = next
  programmatic = Date.now()
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  track.scrollTo({ left: centred(slide, track), behavior: reduce ? 'auto' : 'smooth' })
  arm()
}

function arm() {
  clearTimeout(timer)
  if (playing.value && inView.value && !cinema.value) timer = setTimeout(() => go(active.value + 1), DWELL)
}

function toggle() {
  playing.value = !playing.value
  arm()
}

function onKey(event: KeyboardEvent) {
  if (event.key === 'ArrowRight') { event.preventDefault(); go(active.value + 1, true) }
  else if (event.key === 'ArrowLeft') { event.preventDefault(); go(active.value - 1, true) }
  else if (event.key === 'Home') { event.preventDefault(); go(0, true) }
  else if (event.key === 'End') { event.preventDefault(); go(highlights.length - 1, true) }
}

function onUserScroll() {
  if (Date.now() - programmatic < 900) return
  playing.value = false
  clearTimeout(timer)
}

watch(playing, arm)
watch(inView, arm)
watch(progress, (p) => { if (cinema.value) follow(p) })
watch(cinema, (on) => {
  if (on) {
    playing.value = false
    if (reel.value) reel.value.scrollLeft = 0
    measureOffsets()
    follow(progress.value)
  }
  else {
    if (trackEl.value) trackEl.value.style.transform = ''
    arm()
  }
})

onMounted(() => {
  playing.value = !cinema.value && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  measureOffsets()
  if ('ResizeObserver' in window && reel.value) {
    resizeObserver = new ResizeObserver(() => {
      measureOffsets()
      if (cinema.value) follow(progress.value)
    })
    resizeObserver.observe(reel.value)
  }
  if (!('IntersectionObserver' in window)) return
  observer = new IntersectionObserver(([entry]) => { inView.value = !!entry?.isIntersecting }, { threshold: 0.35 })
  if (root.value) observer.observe(root.value)
  slideObserver = new IntersectionObserver((entries) => {
    if (cinema.value || Date.now() - programmatic < 900) return
    for (const entry of entries) {
      if (entry.isIntersecting) active.value = Number((entry.target as HTMLElement).dataset.index)
    }
  }, { root: reel.value, threshold: 0.6 })
  for (const slide of slides()) slideObserver.observe(slide)
})

onBeforeUnmount(() => {
  clearTimeout(timer)
  observer?.disconnect()
  slideObserver?.disconnect()
  resizeObserver?.disconnect()
})
</script>

<template>
  <section id="highlights" ref="root" class="scene highlights" aria-labelledby="highlights-title">
    <div class="scene__sticky highlights__sticky">
      <div class="wrap highlights__head">
        <h2 id="highlights-title">{{ c.home.highlights.title }}</h2>
      </div>

      <div
        ref="reel"
        class="reel"
        role="group"
        aria-roledescription="carousel"
        :aria-label="c.home.highlights.title"
        tabindex="0"
        @keydown="onKey"
        @wheel.passive="onUserScroll"
        @touchstart.passive="onUserScroll"
      >
        <div ref="trackEl" class="reel__track">
          <article
            v-for="(item, i) in highlights"
            :key="item.id"
            class="reel__slide"
            :class="{ 'is-active': i === active }"
            :data-index="i"
            role="group"
            aria-roledescription="slide"
            :aria-label="label(i)"
          >
            <div class="reel__text">
              <UIcon :name="item.icon" class="reel__icon" />
              <h3>{{ c.home.highlights.items[item.id].title }}</h3>
              <p>{{ c.home.highlights.items[item.id].body }}</p>
              <NuxtLink :to="to(item.to)" class="reel__link" :tabindex="i === active ? 0 : -1">
                <span class="sr-only">{{ c.home.highlights.items[item.id].title }}</span>
                <UIcon name="i-lucide-arrow-right" />
              </NuxtLink>
            </div>
            <div class="reel__shot" aria-hidden="true">
              <ThemeImage :dark="item.shot.src" :light="item.shot.light" :width="item.shot.width" :height="item.shot.height" alt="" />
            </div>
          </article>
        </div>
      </div>

      <div class="wrap highlights__controls">
        <div class="reel__dock glass">
          <button type="button" class="reel__arrow" :aria-label="c.home.highlights.previous" @click="go(active - 1, true)">
            <UIcon name="i-lucide-chevron-left" />
          </button>
          <ol class="reel__dots">
            <li v-for="(item, i) in highlights" :key="item.id">
              <button
                type="button"
                class="reel__dot"
                :class="{ 'is-active': i === active, 'is-playing': i === active && playing && inView }"
                :aria-label="label(i)"
                :aria-current="i === active ? 'true' : undefined"
                @click="go(i, true)"
              >
                <span class="reel__dot-fill" />
              </button>
            </li>
          </ol>
          <button type="button" class="reel__arrow" :aria-label="c.home.highlights.next" @click="go(active + 1, true)">
            <UIcon name="i-lucide-chevron-right" />
          </button>
        </div>
        <button v-if="!cinema" type="button" class="reel__play glass" :aria-label="playing ? c.home.highlights.pause : c.home.highlights.play" :aria-pressed="playing" @click="toggle">
          <UIcon v-if="playing" name="i-lucide-pause" />
          <UIcon v-else name="i-lucide-play" />
        </button>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.highlights {
  --slide-w: min(980px, calc(100vw - 160px));
  --scene-track: 340vh;

  &__sticky {
    padding: 96px 0;

    @include below(sm) {
      padding: 64px 0;
    }
  }

  @include below(md) {
    --slide-w: min(640px, calc(100vw - 56px));
  }

  @include below(sm) {
    --slide-w: calc(100vw - 36px);
  }

  &__head {
    margin-bottom: 40px;

    @include below(sm) {
      margin-bottom: 24px;
    }

    h2 {
      font-size: clamp(28px, 4.6vw, 56px);
      line-height: 1.05;
    }
  }

  &__controls {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 12px;
    margin-top: 28px;

    @include below(sm) {
      margin-top: 18px;
      gap: 10px;
    }
  }
}

.reel {
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;

  &__track {
    display: flex;
    gap: 24px;
    width: max-content;
    padding: 12px calc((100% - var(--slide-w)) / 2) 24px;
    will-change: transform;

    @include below(md) {
      gap: 14px;
    }

    @include below(sm) {
      gap: 12px;
      padding: 8px calc((100% - var(--slide-w)) / 2) 16px;
    }
  }

  &::-webkit-scrollbar {
    display: none;
  }

  @media (min-width: 1240px) {
    -webkit-mask-image: linear-gradient(to right, transparent 56px, #000 136px, #000 calc(100% - 136px), transparent calc(100% - 56px));
    mask-image: linear-gradient(to right, transparent 56px, #000 136px, #000 calc(100% - 136px), transparent calc(100% - 56px));
  }

  &:focus-visible {
    outline-offset: -4px;
  }

  &__slide {
    flex: none;
    display: grid;
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
    gap: 32px;
    align-items: center;
    width: var(--slide-w);
    min-height: 440px;
    padding: 40px;
    border-radius: var(--round-xl);
    background: var(--surface-raised);
    box-shadow: var(--island-shadow);
    scroll-snap-align: center;
    opacity: 0.55;
    transform: scale(0.97);
    transition: opacity 0.4s var(--ease), transform 0.5s var(--ease);

    &.is-active {
      opacity: 1;
      transform: none;
    }

    @include below(md) {
      grid-template-columns: 1fr;
      gap: 18px;
      min-height: 0;
      padding: 22px 20px 0;
      overflow: hidden;
      align-items: start;
      transform: none;
    }
  }

  &__text {
    position: relative;

    h3 {
      margin: 16px 0 12px;
      font-size: clamp(22px, 2.8vw, 34px);
      line-height: 1.12;

      @include below(md) {
        margin: 14px 0 8px;
      }
    }

    p {
      color: var(--text-secondary);
      font-size: 16.5px;

      @include below(md) {
        font-size: 15px;
        line-height: 1.5;
      }
    }
  }

  &__icon {
    width: 44px;
    height: 44px;
    padding: 10px;
    border: 1px solid var(--border);
    border-radius: var(--round-md);
    background: var(--fill-1);
    color: var(--text-primary);
  }

  &__link {
    display: inline-grid;
    place-items: center;
    width: 44px;
    height: 44px;
    margin-top: 22px;
    border-radius: var(--round-pill);
    background: var(--fill-2);
    color: var(--text-primary);
    transition: background-color 0.15s ease;

    @include below(md) {
      position: absolute;
      top: 0;
      right: 0;
      margin-top: 0;
    }

    &:hover {
      background: var(--accent-soft);
      color: var(--accent-text);
    }
  }

  &__shot {
    overflow: hidden;
    border: 1px solid var(--border);
    border-radius: var(--round-md);
    box-shadow: var(--pop);

    @include below(md) {
      margin: 0 -2px -2px;
      border-radius: var(--round-md) var(--round-md) 0 0;
    }
  }

  &__dock {
    display: flex;
    align-items: center;
    gap: 2px;
    padding: 0 4px;
    border-radius: var(--round-pill);
  }

  &__arrow,
  &__play {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border: 0;
    border-radius: var(--round-pill);
    background: transparent;
    color: var(--text-primary);
    font-size: 18px;
    cursor: pointer;

    &:hover {
      background: var(--fill-2);
    }
  }

  &__arrow {
    @include below(sm) {
      display: none;
    }
  }

  &__play {
    width: 52px;
    height: 52px;
    background: var(--glass);
  }

  &__dots {
    display: flex;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__dot {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    background: transparent;
    cursor: pointer;
    transition: width 0.3s var(--ease);

    &.is-active {
      width: 60px;
    }

    @include below(xs) {
      width: 36px;

      &.is-active {
        width: 50px;
      }
    }
  }

  &__dot-fill {
    position: relative;
    width: 8px;
    height: 8px;
    overflow: hidden;
    border-radius: var(--round-pill);
    background: var(--border-strong);
    transition: width 0.3s var(--ease), background-color 0.2s ease;

    .reel__dot.is-active & {
      width: 40px;
      background: var(--text-primary);
    }

    .reel__dot.is-playing & {
      background: var(--border-strong);

      &::after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: var(--text-primary);
        transform-origin: 0 50%;
        animation: reel-fill 5.2s linear forwards;
      }
    }
  }
}

@media (min-width: 821px) and (min-height: 600px) and (prefers-reduced-motion: no-preference) {
  .highlights__sticky {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 72px 0 24px;
  }

  .highlights__head {
    margin-bottom: clamp(16px, 3vh, 40px);
  }

  .highlights__controls {
    margin-top: clamp(12px, 2vh, 28px);
  }

  .highlights.is-cinema .reel {
    overflow-x: hidden;
    scroll-snap-type: none;
  }

  .highlights.is-cinema .reel__slide {
    min-height: min(440px, 50vh);
  }
}

@keyframes reel-fill {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}

@include reduced-motion {
  .reel__slide {
    opacity: 1;
    transform: none;
  }
}
</style>
