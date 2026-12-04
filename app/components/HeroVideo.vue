<script setup lang="ts">
const c = useContent()
const { locale } = useI18n()
const tour = computed(() => `/assets/indexone-tour-${locale.value === 'pl' ? 'pl' : 'en'}`)
// Tablets and wider screens get the 16:9 cut; phones keep the vertical tour once started.
const WIDE = '(min-width: 641px)'
const WIDE_TOUR = '/assets/indexone-tour-wide'
const root = useTemplateRef<HTMLDivElement>('root')
const player = useTemplateRef<HTMLVideoElement>('player')
const started = ref(false)
const playing = ref(false)
const ended = ref(false)
const muted = ref(false)
const fullscreen = ref(false)
const current = ref(0)
const duration = ref(0)
const idle = ref(false)
let playRequest = 0
let frame = 0
let idleTimer: ReturnType<typeof setTimeout> | undefined

const progress = computed(() => (duration.value ? Math.min(100, (current.value / duration.value) * 100) : 0))
const controlsHidden = computed(() => playing.value && idle.value)

function clock(seconds: number) {
  const s = Math.max(0, Math.floor(seconds))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

// The fill follows the playhead every frame, not only on the 4 Hz timeupdate.
function tick() {
  const video = player.value
  if (video) current.value = video.currentTime
  frame = requestAnimationFrame(tick)
}

function onPlay() {
  playing.value = true
  ended.value = false
  cancelAnimationFrame(frame)
  tick()
}

function onStop(isEnd: boolean) {
  cancelAnimationFrame(frame)
  if (player.value) current.value = player.value.currentTime
  playing.value = false
  ended.value = isEnd
  idle.value = false
}

function reset() {
  playRequest++
  cancelAnimationFrame(frame)
  clearTimeout(idleTimer)
  started.value = false
  playing.value = false
  ended.value = false
  current.value = 0
  duration.value = 0
  const video = player.value
  if (!video?.hasAttribute('src')) return
  video.pause()
  video.removeAttribute('src')
  video.load()
}

async function play() {
  const video = player.value
  if (!video || video.hasAttribute('src')) return
  const request = ++playRequest
  const extension = video.canPlayType('video/webm; codecs="vp9, opus"') ? 'webm' : 'mp4'
  const base = window.matchMedia(WIDE).matches ? WIDE_TOUR : tour.value
  video.src = `${base}.${extension}`
  try {
    await video.play()
    if (request === playRequest) started.value = true
    wake()
  }
  catch {
    if (request === playRequest) reset()
  }
}

function toggle() {
  const video = player.value
  if (!video) return
  if (video.paused || video.ended) void video.play()
  else video.pause()
  wake()
}

function seek(event: Event) {
  const video = player.value
  if (!video) return
  video.currentTime = Number((event.target as HTMLInputElement).value)
  current.value = video.currentTime
}

function toggleMute() {
  const video = player.value
  if (!video) return
  video.muted = !video.muted
}

async function toggleFullscreen() {
  const box = root.value
  const video = player.value as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null
  if (!box || !video) return
  if (document.fullscreenElement) {
    await document.exitFullscreen()
  }
  else if (box.requestFullscreen) {
    await box.requestFullscreen().catch(() => video.webkitEnterFullscreen?.())
  }
  else {
    video.webkitEnterFullscreen?.()
  }
}

// While the film plays, the bar fades out after a moment without pointer movement.
function wake() {
  idle.value = false
  clearTimeout(idleTimer)
  idleTimer = setTimeout(() => (idle.value = true), 2200)
}

function onKey(event: KeyboardEvent) {
  if (!started.value) return
  const target = event.target as HTMLElement
  if (event.key === ' ' && target.tagName !== 'BUTTON') {
    event.preventDefault()
    toggle()
  }
  else if (event.key === 'f' || event.key === 'F') {
    void toggleFullscreen()
  }
  else if (event.key === 'm' || event.key === 'M') {
    toggleMute()
  }
}

function syncFullscreen() {
  fullscreen.value = document.fullscreenElement === root.value
}

onMounted(() => document.addEventListener('fullscreenchange', syncFullscreen))
watch(tour, reset)
onBeforeUnmount(() => {
  document.removeEventListener('fullscreenchange', syncFullscreen)
  reset()
})
</script>

<template>
  <div
    ref="root"
    class="hero-video"
    :class="{ 'is-started': started, 'is-idle': controlsHidden, 'is-fullscreen': fullscreen }"
    @pointermove="started && wake()"
    @keydown="onKey"
  >
    <video
      id="hero-video"
      ref="player"
      class="hero-video__player"
      preload="none"
      playsinline
      :aria-label="c.hero.videoLabel"
      @click="toggle"
      @play="onPlay"
      @pause="onStop(false)"
      @ended="onStop(true)"
      @loadedmetadata="duration = ($event.target as HTMLVideoElement).duration"
      @volumechange="muted = ($event.target as HTMLVideoElement).muted"
    />
    <div v-if="!started" class="hero-video__poster-wrap">
      <ThemeImage
        class="hero-video__poster-desktop"
        dark="/assets/screens/mac-record-hd.webp"
        light="/assets/docs/hero-record-light.webp"
        :width="3200"
        :height="1800"
        alt=""
        priority
      />
    </div>
    <button v-if="!started" class="hero-video__start" type="button" aria-controls="hero-video" @click="play">
      <span class="hero-video__start-pill">
        <span class="hero-video__disc"><UIcon name="i-lucide-play" /></span>
        <span>{{ c.hero.play }}</span>
      </span>
    </button>

    <div v-if="started" class="hero-video__bar" @pointerdown.stop>
      <button
        class="hero-video__btn hero-video__btn--main"
        type="button"
        aria-controls="hero-video"
        :aria-label="ended ? c.hero.controls.replay : playing ? c.hero.controls.pause : c.hero.controls.play"
        :title="ended ? c.hero.controls.replay : playing ? c.hero.controls.pause : c.hero.controls.play"
        @click="toggle"
      >
        <UIcon :name="ended ? 'i-lucide-rotate-ccw' : playing ? 'i-lucide-pause' : 'i-lucide-play'" />
      </button>
      <span class="hero-video__time">{{ clock(current) }}</span>
      <input
        class="hero-video__seek"
        type="range"
        min="0"
        :max="duration || 0"
        step="0.1"
        :value="current"
        :aria-label="c.hero.controls.seek"
        :aria-valuetext="`${clock(current)} / ${clock(duration)}`"
        :style="{ '--p': `${progress}%` }"
        @input="seek"
      >
      <span class="hero-video__time hero-video__time--muted">{{ clock(duration) }}</span>
      <button
        class="hero-video__btn"
        type="button"
        :aria-label="muted ? c.hero.controls.unmute : c.hero.controls.mute"
        :title="muted ? c.hero.controls.unmute : c.hero.controls.mute"
        @click="toggleMute"
      >
        <UIcon :name="muted ? 'i-lucide-volume-x' : 'i-lucide-volume-2'" />
      </button>
      <button
        class="hero-video__btn"
        type="button"
        :aria-label="fullscreen ? c.hero.controls.exitFullscreen : c.hero.controls.fullscreen"
        :title="fullscreen ? c.hero.controls.exitFullscreen : c.hero.controls.fullscreen"
        @click="toggleFullscreen"
      >
        <UIcon :name="fullscreen ? 'i-lucide-minimize' : 'i-lucide-maximize'" />
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.hero-video {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  margin-inline: auto;
  overflow: hidden;
  border: 1px solid var(--border-strong);
  border-radius: 18px;
  background: var(--surface-solid);
  box-shadow: 0 28px 72px -20px rgb(0 0 0 / 0.58);

  // On phones, switch smoothly to the native 9:16 portrait player only after pressing Play.
  @media (max-width: 640px) {
    &.is-started {
      width: min(100%, 24rem, calc(75svh * 9 / 16));
      aspect-ratio: 9 / 16;
    }
  }

  &.is-idle {
    cursor: none;
  }

  &.is-fullscreen {
    width: 100%;
    height: 100%;
    aspect-ratio: auto;
    border-radius: 0;
    background: #fafafa;
    box-shadow: none;
  }

  &__player,
  &__poster {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  &__player {
    object-fit: contain;
    cursor: pointer;
  }

  &__poster-wrap {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  &__poster-desktop {
    display: block;
    width: 100%;
    height: 100%;

    :deep(img) {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top left;
    }
  }

  // ── Start: unobtrusive watch pill docked cleanly near the bottom so the UI toolbar stays clear ─
  &__start {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    width: 100%;
    padding-bottom: 24px;
    border: 0;
    cursor: pointer;
    font: inherit;
    background: linear-gradient(180deg, transparent 58%, rgb(8 10 14 / 0.38) 100%);
    transition: background-color 0.2s ease;

    @media (max-width: 640px) {
      padding-bottom: 12px;
      background: linear-gradient(180deg, transparent 42%, rgb(8 10 14 / 0.42) 100%);
    }

    &:hover .hero-video__start-pill {
      transform: translateY(-2px);
      box-shadow: 0 18px 42px -12px rgb(0 0 0 / 0.55);
    }

    &:focus-visible {
      outline: none;

      .hero-video__start-pill {
        box-shadow: 0 0 0 3px var(--accent), 0 18px 42px -12px rgb(0 0 0 / 0.55);
      }
    }
  }

  &__start-pill {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 6px 20px 6px 6px;
    border: 1px solid rgb(255 255 255 / 0.16);
    border-radius: var(--round-pill);
    color: #f4f4f5;
    font-size: 14.5px;
    font-weight: 600;
    letter-spacing: -0.01em;
    background: rgb(16 18 24 / 0.86);
    -webkit-backdrop-filter: blur(14px);
    backdrop-filter: blur(14px);
    box-shadow: 0 12px 32px -10px rgb(0 0 0 / 0.5);
    transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;

    @media (max-width: 640px) {
      gap: 8px;
      padding: 5px 15px 5px 5px;
      font-size: 13.5px;
    }
  }

  &__disc {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    padding-left: 2px;
    border-radius: var(--round-pill);
    color: #fff;
    background: var(--accent);
    font-size: 16px;

    @media (max-width: 640px) {
      width: 32px;
      height: 32px;
      font-size: 14px;
    }
  }

  // ── Controls: one floating glass bar ─────────────────────────────────────────
  &__bar {
    position: absolute;
    left: 50%;
    bottom: 18px;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 10px;
    width: min(calc(100% - 36px), 760px);
    padding: 6px 10px 6px 6px;
    border-radius: var(--round-pill);
    color: #18181b;
    background: linear-gradient(135deg, rgb(255 255 255 / 0.82), rgb(255 255 255 / 0.62));
    -webkit-backdrop-filter: blur(18px) saturate(1.4);
    backdrop-filter: blur(18px) saturate(1.4);
    box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.9), 0 0 0 1px rgb(16 24 40 / 0.08), 0 18px 40px -18px rgb(16 24 40 / 0.45);
    transform: translateX(-50%);
    transition: opacity 0.3s ease, transform 0.3s ease;

    .is-idle & {
      opacity: 0;
      transform: translate(-50%, 10px);
      pointer-events: none;
    }

    @media (max-width: 820px) {
      bottom: 10px;
      width: calc(100% - 20px);
      gap: 6px;
    }
  }

  &__btn {
    display: grid;
    flex: none;
    place-items: center;
    width: 36px;
    height: 36px;
    border: 0;
    border-radius: var(--round-pill);
    color: inherit;
    font-size: 18px;
    background: transparent;
    cursor: pointer;
    transition: background 0.15s ease;

    &:hover { background: rgb(24 24 27 / 0.07); }
    &:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }

    &--main {
      width: 40px;
      height: 40px;
      color: #fff;
      background: var(--accent);

      &:hover { background: var(--accent-hover); }
    }
  }

  &__time {
    flex: none;
    min-width: 34px;
    font-family: var(--font-mono);
    font-size: 12.5px;
    font-variant-numeric: tabular-nums;
    text-align: center;

    &--muted { color: #63636a; }

    @media (max-width: 460px) {
      &--muted { display: none; }
    }
  }

  &__seek {
    --track: 4px;

    flex: 1;
    min-width: 0;
    height: 20px;
    margin: 0;
    background: transparent;
    cursor: pointer;
    appearance: none;

    &::-webkit-slider-runnable-track {
      height: var(--track);
      border-radius: 99px;
      background: var(--accent) 0 / var(--p) 100% no-repeat, rgb(24 24 27 / 0.12);
    }

    &::-moz-range-track {
      height: var(--track);
      border-radius: 99px;
      background: var(--accent) 0 / var(--p) 100% no-repeat, rgb(24 24 27 / 0.12);
    }

    &::-webkit-slider-thumb {
      width: 14px;
      height: 14px;
      margin-top: calc((var(--track) - 14px) / 2);
      border-radius: 50%;
      background: #fff;
      box-shadow: 0 0 0 1px rgb(16 24 40 / 0.14), 0 2px 6px rgb(16 24 40 / 0.3);
      transform: scale(0.7);
      transition: transform 0.15s ease;
      appearance: none;
    }

    &::-moz-range-thumb {
      width: 14px;
      height: 14px;
      border: 0;
      border-radius: 50%;
      background: #fff;
      box-shadow: 0 0 0 1px rgb(16 24 40 / 0.14), 0 2px 6px rgb(16 24 40 / 0.3);
    }

    &:hover::-webkit-slider-thumb,
    &:focus-visible::-webkit-slider-thumb { transform: scale(1); }

    &:focus-visible { outline: none; }
    &:focus-visible::-webkit-slider-runnable-track { box-shadow: 0 0 0 2px rgb(8 98 246 / 0.35); }
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-video__bar,
  .hero-video__start-pill { transition: none; }
}
</style>
