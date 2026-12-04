<script setup lang="ts">
const c = useContent()
const { locale } = useI18n()
const tour = computed(() => `/assets/indexone-tour-${locale.value === 'pl' ? 'pl' : 'en'}`)
// Wider screens get the 16:9 cut (English for every language); phones keep the vertical tour.
const WIDE = '(min-width: 821px)'
const WIDE_TOUR = '/assets/indexone-tour-wide'
const player = useTemplateRef<HTMLVideoElement>('player')
const started = ref(false)
let playRequest = 0

function reset() {
  playRequest++
  started.value = false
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
  }
  catch {
    if (request === playRequest) reset()
  }
}

watch(tour, reset)
onBeforeUnmount(reset)
</script>

<template>
  <div class="hero-video">
    <video
      id="hero-video"
      ref="player"
      class="hero-video__player"
      preload="none"
      playsinline
      :controls="started"
      :aria-label="c.hero.videoLabel"
    />
    <picture v-if="!started">
      <source :media="WIDE" :srcset="`${WIDE_TOUR}.webp`" width="1600" height="900">
      <img
        class="hero-video__poster"
        :src="`${tour}.webp`"
        width="1080"
        height="1920"
        alt=""
        fetchpriority="high"
        decoding="async"
      >
    </picture>
    <button v-if="!started" class="hero-video__play" type="button" aria-controls="hero-video" @click="play">
      <span class="hero-video__disc"><UIcon name="i-lucide-play" /></span>
      <span>{{ c.hero.play }}</span>
    </button>
  </div>
</template>

<style lang="scss" scoped>
.hero-video {
  position: relative;
  width: min(100%, 24rem, calc(75svh * 9 / 16));
  aspect-ratio: 9 / 16;
  margin-inline: auto;

  @media (min-width: 821px) {
    width: 100%;
    aspect-ratio: 16 / 9;
  }
  overflow: hidden;
  border-radius: var(--radius);
  background: var(--surface-solid);
  box-shadow: 0 0 0 var(--gap) var(--glass-frame), var(--pop);

  &__player,
  &__poster {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  &__player { object-fit: contain; }
  &__poster { object-fit: cover; }

  &__play {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
    width: 100%;
    border: 0;
    cursor: pointer;
    color: #fff;
    font: inherit;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: -0.01em;
    text-shadow: 0 2px 14px rgb(0 0 0 / 0.8);
    background: linear-gradient(to top, rgb(4 4 8 / 0.55), rgb(4 4 8 / 0.12) 46%, rgb(4 4 8 / 0));
    transition: opacity 0.18s ease;

    &:hover {
      opacity: 0.88;
    }
  }

  &__disc {
    display: grid;
    place-items: center;
    width: 62px;
    height: 62px;
    padding-left: 4px;
    border-radius: var(--round-pill);
    color: var(--text-on-accent);
    background: var(--accent);
    box-shadow: 0 12px 34px rgb(0 0 0 / 0.55);
    font-size: 26px;
  }
}
</style>
