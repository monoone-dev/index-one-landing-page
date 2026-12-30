<script setup lang="ts">
import { film, filmSteps } from '~/data/shared'

// A recording of the app itself on the painted shore. The still underneath is what the page shows
// first, without JavaScript, when the video cannot play, and to visitors who asked for less motion.
const c = useContent()
const colorMode = useColorMode()
const root = useTemplateRef('root')
const video = useTemplateRef('video')
const icons = ['i-lucide-audio-lines', 'i-lucide-message-square-text', 'i-lucide-file-text', 'i-lucide-link-2']

const source = ref<string>()
const shown = ref(false)
const playing = ref(false)
const step = ref(0)
const progress = ref(0)
let wanted = false
let visible = false
let position = 0
let observer: IntersectionObserver | undefined

const fileFor = (mode: string) => (mode === 'light' ? film.lightVideo : film.video)

function load() {
  source.value ??= fileFor(document.documentElement.classList.contains('light') ? 'light' : 'dark')
}
async function sync() {
  if (wanted && visible && !document.hidden) {
    load()
    await nextTick()
    video.value?.play().catch((error: DOMException) => {
      if (error.name !== 'AbortError') wanted = false
    })
  }
  else {
    video.value?.pause()
  }
}
function update() {
  const player = video.value
  if (!player || !player.duration) return
  position = player.currentTime
  const index = filmSteps.findLastIndex(start => start <= position + 0.05)
  step.value = Math.max(0, index)
  const start = filmSteps[step.value]!
  progress.value = Math.min(1, (position - start) / ((filmSteps[step.value + 1] ?? player.duration) - start))
}
function ready() {
  if (video.value && Math.abs(video.value.currentTime - position) > 0.05) video.value.currentTime = position
  void sync()
}
function toggle() {
  wanted = !playing.value
  void sync()
}
async function jump(index: number) {
  position = filmSteps[index]! + 0.02
  step.value = index
  progress.value = 0
  load()
  await nextTick()
  const player = video.value
  if (player?.readyState) player.currentTime = position
  shown.value = true
}

onMounted(() => {
  wanted = !matchMedia('(prefers-reduced-motion: reduce)').matches
  observer = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting
    void sync()
  }, { threshold: 0.2 })
  if (root.value) observer.observe(root.value)
  document.addEventListener('visibilitychange', sync)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  document.removeEventListener('visibilitychange', sync)
})
watch(() => colorMode.value, (mode) => {
  if (!source.value || (mode !== 'light' && mode !== 'dark')) return
  shown.value = false
  source.value = fileFor(mode)
})
</script>

<template>
  <figure ref="root" class="film home-wide" :aria-label="c.home.demo.label">
    <div class="film__stage">
      <div class="film__window" :data-step="step">
        <ThemeImage class="film__still" :dark="film.src" :light="film.light" :width="film.width" :height="film.height" :alt="c.home.demo.alt" priority />
        <video
          v-if="source"
          ref="video"
          :key="source"
          :src="source"
          :class="{ 'is-shown': shown }"
          muted
          loop
          playsinline
          preload="auto"
          disablepictureinpicture
          aria-hidden="true"
          tabindex="-1"
          @loadedmetadata="ready"
          @playing="playing = true; shown = true"
          @pause="playing = false"
          @timeupdate="update"
          @seeked="update"
          @error="shown = false; playing = false"
        />
      </div>
      <HomeMotionButton class="film__control" :state="playing ? 'pause' : 'play'" @click="toggle" />
    </div>
    <div class="film__steps" role="group" :aria-label="c.home.demo.label">
      <button v-for="(label, i) in c.home.demo.steps" :key="label" type="button" class="film__step" :aria-pressed="step === i" @click="jump(i)">
        <UIcon :name="icons[i]!" />
        <span>{{ label }}</span>
        <i :style="{ transform: `scaleX(${step === i ? Math.max(0.04, progress) : 0})` }" />
      </button>
    </div>
  </figure>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.film {
  margin-block: 0;

  &__stage {
    position: relative;
    padding: 6.2% 8% 5%;
    border-radius: clamp(16px, 1.6vw, 24px);
    background: #125bc4 var(--shore) center / cover;
  }

  &__window {
    position: relative;
    overflow: hidden;
    aspect-ratio: 16 / 10;
    border-radius: clamp(8px, 1.1vw, 16px);
    background: var(--surface-base);
    box-shadow: 0 1px 5px rgb(7 21 52 / 0.2), 0 14px 44px rgb(7 21 52 / 0.24), 0 36px 90px rgb(4 30 78 / 0.24);
  }

  &__still,
  video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  // Two classes deep, so these win over ThemeImage's own `height: auto` in any order of the files.
  .film__window .film__still :deep(img),
  .film__window video {
    object-fit: cover;
    object-position: var(--look, 50%) 0;
  }

  .film__window .film__still :deep(img) {
    width: 100%;
    height: 100%;
    border-radius: 0;
  }

  video {
    display: block;
    opacity: 0;
    transition: opacity 0.35s ease;

    &.is-shown {
      opacity: 1;
    }
  }

  &__control {
    position: absolute;
    right: 18px;
    bottom: 18px;
    background: #fff;
    color: #101722;
  }

  &__steps {
    display: flex;
    justify-content: center;
    gap: clamp(18px, 3vw, 54px);
    margin-top: 16px;
  }

  &__step {
    position: relative;
    display: flex;
    align-items: center;
    gap: 9px;
    min-height: 48px;
    padding: 13px 3px;
    color: var(--text-muted);
    font-size: 16px;
    font-weight: 550;
    cursor: pointer;

    > :first-child {
      flex: none;
      font-size: 21px;
    }

    &::after,
    i {
      content: '';
      position: absolute;
      inset: auto 0 0;
      height: 3px;
      border-radius: 3px;
      background: currentColor;
    }

    &::after {
      opacity: 0;
    }

    i {
      transform: scaleX(0);
      transform-origin: left;
    }

    &:hover,
    &[aria-pressed='true'] {
      color: var(--accent-text);
    }

    &[aria-pressed='true']::after {
      opacity: 0.16;
    }
  }

  // A phone gets the same recording, framed closer: the picture follows the part that is in use.
  @include below(sm) {
    &__stage {
      padding: 8% 6% 13%;
    }

    &__window {
      aspect-ratio: 4 / 5;

      &[data-step='0'] { --look: 43%; }
      &[data-step='1'] { --look: 88%; }
      &[data-step='2'],
      &[data-step='3'] { --look: 100%; }
    }

    video {
      transition: opacity 0.35s ease, object-position 0.6s var(--ease);
    }

    &__control {
      right: 8px;
      bottom: 6px;
      width: 36px;
      height: 36px;
    }

    &__steps {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 6px;
      margin-top: 10px;
    }

    &__step {
      flex-direction: column;
      justify-content: flex-start;
      gap: 6px;
      padding: 8px 0 10px;
      font-size: 13px;
      line-height: 1.23;
      text-align: center;
      overflow-wrap: anywhere;
    }
  }

  @include reduced-motion {
    video {
      transition: none;
    }
  }
}
</style>
