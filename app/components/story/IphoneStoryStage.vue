<script setup lang="ts">
import { iphoneStates, iphoneTour } from '~/data/shared'

const c = useContent()
const track = useTemplateRef<HTMLElement>('track')
const mobileRail = useTemplateRef<HTMLElement>('mobileRail')
const { progress, cinema } = useScrollScene(track, { beats: [0.38, 0.62] })
const mobileActive = ref(0)
let mobileObserver: IntersectionObserver | undefined

const beatStops = [0.26, 0.5, 0.74] as const

const steps = iphoneStates.map((state, i) => ({
  ...state,
  beatIndex: i,
  text: () => c.value.home.iphone.states[state.id],
}))

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

const activeStep = computed(() => {
  const p = progress.value
  if (p < 0.38) return 0
  if (p < 0.62) return 1
  return 2
})

// Calm Apple zoom-in -> scroll through 3 Super-Retina (1206x2622) light-mode iPhone UI sections -> graceful exit.
const stageStyle = computed(() => {
  const p = progress.value
  const zoomIn = smoothstep(0.02, 0.22, p)
  const exitOut = smoothstep(0.82, 1, p)

  const scale = 0.84 + 0.26 * zoomIn - 0.22 * exitOut
  const y = 7 * (1 - zoomIn) - 1.5 * zoomIn + 6 * exitOut
  const headOut = smoothstep(0.04, 0.19, p)
  const deviceOpacity = 1 - 0.72 * exitOut
  const footerOpacity = smoothstep(0.1, 0.22, p) * (1 - smoothstep(0.84, 0.98, p))

  return {
    '--head-out': headOut.toFixed(4),
    '--phone-scale': scale.toFixed(4),
    '--phone-y': `${y.toFixed(2)}svh`,
    '--phone-opacity': deviceOpacity.toFixed(4),
    '--footer-opacity': footerOpacity.toFixed(4),
  }
})

function showStep(index: number) {
  if (cinema.value) {
    scrollSceneTo(track.value, beatStops[index] ?? beatStops[0])
    return
  }
  mobileActive.value = index
  const rail = mobileRail.value
  const target = rail?.querySelector<HTMLElement>(`.phone__mobile-item[data-index="${index}"]`)
  if (!rail || !target) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const left = target.offsetLeft - (rail.clientWidth - target.clientWidth) / 2
  rail.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' })
}

const video = useTemplateRef<HTMLVideoElement>('video')
type Player = 'idle' | 'loading' | 'playing' | 'paused'
const player = ref<Player>('idle')
let request = 0

async function play() {
  const el = video.value
  if (!el) return
  const mine = ++request
  if (!el.hasAttribute('src')) {
    const ext = el.canPlayType('video/webm; codecs="vp9"') || el.canPlayType('video/webm') ? 'webm' : 'mp4'
    el.src = `${iphoneTour.base}.${ext}`
    player.value = 'loading'
  }
  try {
    await el.play()
    if (mine === request) player.value = 'playing'
  }
  catch {
    if (mine === request) stop()
  }
}

function pause() {
  video.value?.pause()
  player.value = 'paused'
}

function stop() {
  request++
  const el = video.value
  player.value = 'idle'
  if (!el?.hasAttribute('src')) return
  el.pause()
  el.removeAttribute('src')
  el.load()
}

function toggle() {
  if (player.value === 'playing' || player.value === 'loading') pause()
  else void play()
}

onMounted(() => {
  const rail = mobileRail.value
  if (!rail || !('IntersectionObserver' in window)) return
  mobileObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        mobileActive.value = Number((entry.target as HTMLElement).dataset.index)
      }
    }
  }, { root: rail, threshold: 0.6 })
  for (const item of rail.querySelectorAll<HTMLElement>('.phone__mobile-item')) {
    mobileObserver.observe(item)
  }
})

onBeforeUnmount(() => {
  mobileObserver?.disconnect()
  stop()
})
</script>

<template>
  <section id="iphone" ref="track" class="scene phone" :style="stageStyle" aria-labelledby="iphone-title">
    <div class="scene__sticky phone__sticky">
      <div class="wrap phone__inner" :data-player="player">
        <header class="phone__head">
          <h2 id="iphone-title">{{ c.home.iphone.title }}</h2>
          <p class="phone__lead">{{ c.home.iphone.body }}</p>
        </header>

        <div class="phone__visual">
          <!-- Crisp Natural Titanium vector iPhone 16 Pro floating on Apple's bright #f4f8fb studio band -->
          <div class="phone__device">
            <div class="phone__bezel">
              <div class="phone__screen">
                <img
                  v-for="(item, i) in steps"
                  :key="item.id"
                  :src="item.src"
                  :width="item.width"
                  :height="item.height"
                  :alt="item.text().title"
                  class="phone__screen-img"
                  :class="{
                    'is-active': activeStep === i,
                    'is-past': activeStep > i,
                  }"
                  decoding="async"
                >
              </div>
            </div>
          </div>

          <!-- Optional full tour video overlay when requested -->
          <div class="phone__video-overlay">
            <img
              v-if="player !== 'idle'"
              class="phone__film"
              :src="iphoneTour.poster"
              width="1920"
              height="1080"
              alt=""
            >
            <video
              ref="video"
              class="phone__film phone__video"
              width="1920"
              height="1080"
              muted
              playsinline
              preload="none"
              :aria-label="c.home.iphone.videoLabel"
              @playing="player = 'playing'"
              @ended="stop"
              @error="stop"
            />
          </div>
        </div>

        <div class="phone__footer">
          <ol class="phone__steps">
            <li
              v-for="(item, i) in steps"
              :key="item.id"
              class="phone__step"
              :class="{ 'is-active': !cinema || activeStep === i }"
            >
              <button
                type="button"
                class="phone__step-btn"
                :aria-current="cinema && activeStep === i ? 'step' : undefined"
                @click="showStep(i)"
              >
                <span class="phone__step-title">{{ item.text().title }}</span>
                <span class="phone__step-body">{{ item.text().body }}</span>
              </button>
            </li>
          </ol>

          <div class="phone__action">
            <button
              type="button"
              class="phone__play"
              :aria-pressed="player === 'playing' || player === 'loading'"
              @click="toggle"
            >
              <UIcon v-if="player === 'playing' || player === 'loading'" name="i-lucide-pause" />
              <UIcon v-else name="i-lucide-play" />
              <span>{{ player === 'playing' || player === 'loading' ? c.home.iphone.pause : c.home.iphone.play }}</span>
            </button>
          </div>
        </div>

        <!-- Swipeable horizontal showcase for phones, short viewports and reduced motion -->
        <div class="phone__mobile-wrap">
          <ol ref="mobileRail" class="phone__mobile" :aria-label="c.home.iphone.title">
            <li
              v-for="(item, i) in steps"
              :key="item.id"
              class="phone__mobile-item"
              :class="{ 'is-active': mobileActive === i }"
              :data-index="i"
            >
              <div class="phone__mobile-copy">
                <h3>{{ item.text().title }}</h3>
                <p>{{ item.text().body }}</p>
              </div>
              <div class="phone__mobile-device">
                <div class="phone__mobile-bezel">
                  <img
                    :src="item.src"
                    :width="item.width"
                    :height="item.height"
                    :alt="item.text().title"
                    loading="lazy"
                    decoding="async"
                  >
                </div>
              </div>
            </li>
          </ol>

          <ol class="phone__mobile-dots" :aria-label="c.home.iphone.title">
            <li v-for="(item, i) in steps" :key="item.id">
              <button
                type="button"
                class="phone__mobile-dot"
                :class="{ 'is-active': mobileActive === i }"
                :aria-label="item.text().title"
                :aria-current="mobileActive === i ? 'step' : undefined"
                @click="showStep(i)"
              >
                <span />
              </button>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

// The ONE signature pinned showcase on the page, set on Apple's bright studio paper band (#f4f8fb)
// with a Natural Titanium vector iPhone 16 Pro displaying 1206x2622 3x Super-Retina light-mode UI:
// zooms smoothly in, steps through Recordings -> Summary -> Action items & Quotes, then eases out.
.phone {
  --scene-track: 280vh;
  --studio-bg: linear-gradient(155deg, #f4f7fd 0%, #f4f8fb 55%, #f3f4fb 100%);
  --studio-ink: #1d1d1f;
  --studio-muted: #6e6e73;
  --studio-rule: rgb(29 29 31 / 0.12);

  position: relative;
  z-index: 1;
  background: var(--studio-bg);
  color: var(--studio-ink);

  &__sticky {
    padding: 96px 0;

    @include below(sm) {
      padding: 64px 0;
    }
  }

  &__inner {
    max-width: 1120px;
  }

  &__head {
    max-width: 720px;
    margin: 0 auto;
    text-align: center;

    h2 {
      margin: 0 0 12px;
      color: var(--studio-ink);
      font-size: clamp(30px, 4.4vw, 52px);
      font-weight: 700;
      line-height: 1.06;
      letter-spacing: -0.03em;
    }
  }

  &__lead {
    color: var(--studio-muted);
    font-size: clamp(16px, 1.7vw, 19px);
    line-height: 1.48;
  }

  &__visual {
    display: none;
  }

  &__footer {
    display: none;
  }

  &__mobile-wrap {
    margin-top: 28px;
    margin-inline: calc(var(--pad) * -1);
  }

  &__mobile {
    --phone-slide-w: min(304px, calc(100vw - 56px));

    display: flex;
    gap: 16px;
    margin: 0;
    padding: 4px calc((100% - var(--phone-slide-w)) / 2) 20px;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    list-style: none;

    &::-webkit-scrollbar {
      display: none;
    }

    @media (min-width: 641px) {
      --phone-slide-w: 320px;
      gap: 28px;
    }
  }

  &__mobile-item {
    flex: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: var(--phone-slide-w);
    text-align: center;
    scroll-snap-align: center;
    opacity: 0.62;
    transition: opacity 0.3s var(--ease);

    &.is-active {
      opacity: 1;
    }
  }

  &__mobile-copy {
    min-height: 76px;
    margin-bottom: 16px;

    h3 {
      margin: 0 0 6px;
      color: var(--studio-ink);
      font-size: 18px;
      font-weight: 600;
      line-height: 1.25;
    }

    p {
      max-width: 30em;
      color: var(--studio-muted);
      font-size: 14.5px;
      line-height: 1.45;
    }
  }

  &__mobile-device {
    width: min(244px, 66vw);
    margin-top: auto;
    padding: 3px;
    border-radius: 42px;
    background: linear-gradient(145deg, #dcd8d2 0%, #9b9791 38%, #e2ded8 66%, #88847e 100%);
    box-shadow:
      0 22px 48px -16px rgb(28 40 72 / 0.26),
      0 4px 12px rgb(28 40 72 / 0.1);
  }

  &__mobile-bezel {
    padding: 6px;
    border-radius: 39px;
    background: #111114;

    img {
      display: block;
      width: 100%;
      height: auto;
      border-radius: 33px;
      background: #f6f7fb;
    }
  }

  &__mobile-dots {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 2px;
    width: fit-content;
    margin: 4px auto 0;
    padding: 0 8px;
    border: 1px solid rgb(29 29 31 / 0.1);
    border-radius: var(--round-pill);
    background: rgb(255 255 255 / 0.78);
    list-style: none;
  }

  &__mobile-dot {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    background: transparent;
    cursor: pointer;

    span {
      display: block;
      width: 8px;
      height: 8px;
      border-radius: var(--round-pill);
      background: rgb(29 29 31 / 0.22);
      transition: width 0.28s var(--ease), background-color 0.2s ease;
    }

    &.is-active span {
      width: 28px;
      background: var(--studio-ink);
    }

    &:focus-visible {
      outline: 2px solid #0071e3;
      outline-offset: -4px;
      border-radius: var(--round-pill);
    }
  }

  &__video-overlay {
    display: none;
    position: absolute;
    inset: 16px 0;
    z-index: 5;
    overflow: hidden;
    border-radius: 22px;
    background: #f4f8fb;
  }

  &__inner[data-player='loading'] &__video-overlay,
  &__inner[data-player='playing'] &__video-overlay,
  &__inner[data-player='paused'] &__video-overlay {
    display: block;
  }

  &__film {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
    background: #f4f8fb;
  }

  &__video {
    opacity: 0;
    transition: opacity 0.25s ease;
  }

  &__inner[data-player='playing'] &__video,
  &__inner[data-player='paused'] &__video {
    opacity: 1;
  }

  &__inner[data-player='idle'] &__video {
    visibility: hidden;
  }

  &__play {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    padding: 0 20px;
    border: 1px solid rgb(29 29 31 / 0.16);
    border-radius: var(--round-pill);
    background: rgb(255 255 255 / 0.8);
    color: var(--studio-ink);
    font: inherit;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.16s ease, border-color 0.16s ease;

    &:hover {
      background: #ffffff;
      border-color: rgb(29 29 31 / 0.3);
    }

    &:focus-visible {
      outline: 2px solid #0071e3;
      outline-offset: 2px;
    }
  }
}

@media (min-width: 821px) and (min-height: 600px) and (prefers-reduced-motion: no-preference) {
  .phone {
    &__sticky {
      display: flex;
      align-items: stretch;
      padding: 0;
      overflow: hidden;
    }

    &__inner {
      position: relative;
      display: grid;
      grid-template-rows: 1fr auto;
      height: 100svh;
      padding-top: 72px;
      padding-bottom: 24px;
    }

    &__head {
      position: absolute;
      top: 86px;
      right: 24px;
      left: 24px;
      z-index: 3;
      pointer-events: none;
      transform: translate3d(0, calc(var(--head-out, 0) * -56px), 0);
      opacity: clamp(0, calc(1 - var(--head-out, 0) * 1.4), 1);
      will-change: transform, opacity;

      h2 {
        margin-bottom: 8px;
        font-size: clamp(28px, min(3.8vw, 5svh), 46px);
      }
    }

    &__lead {
      font-size: clamp(15px, 1.4vw, 17px);
    }

    &__mobile-wrap {
      display: none;
    }

    &__visual {
      position: relative;
      z-index: 2;
      display: grid;
      place-items: center;
      min-height: 0;
      width: 100%;
    }

    // Natural Titanium brushed outer rim + thin OLED black bezel: razor-sharp at 5K Retina.
    &__device {
      position: relative;
      height: min(64svh, 620px);
      aspect-ratio: 1254 / 2670;
      padding: 3px;
      border-radius: 52px;
      background: linear-gradient(145deg, #dcd8d2 0%, #9b9791 36%, #e4e0da 64%, #87837d 100%);
      box-shadow:
        inset 0 0 0 1px rgb(255 255 255 / 0.5),
        0 34px 72px -22px rgb(28 40 72 / 0.28),
        0 6px 18px -4px rgb(28 40 72 / 0.12);
      opacity: var(--phone-opacity, 1);
      transform:
        translate3d(0, var(--phone-y, 7svh), 0)
        scale(var(--phone-scale, 0.84));
      transform-origin: 50% 50%;
      will-change: transform, opacity;
    }

    &__bezel {
      width: 100%;
      height: 100%;
      padding: 7px;
      border-radius: 49px;
      background: #111114;
    }

    &__screen {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
      border-radius: 42px;
      background: #f6f7fb;
    }

    &__screen-img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 0;
      transform: translate3d(0, 18px, 0) scale(1.012);
      transition: opacity 0.42s var(--ease), transform 0.5s var(--ease);
      will-change: transform, opacity;

      &.is-active {
        opacity: 1;
        transform: translate3d(0, 0, 0) scale(1);
      }

      &.is-past {
        opacity: 0;
        transform: translate3d(0, -16px, 0) scale(0.988);
      }
    }

    &__footer {
      position: relative;
      z-index: 4;
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: start;
      gap: 24px;
      padding-top: 14px;
      border-top: 1px solid var(--studio-rule);
      opacity: var(--footer-opacity, 0);
      transform: translate3d(0, calc((1 - var(--footer-opacity, 0)) * 12px), 0);
      will-change: transform, opacity;
    }

    &__steps {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 24px;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    &__step {
      position: relative;
      padding-top: 10px;
      opacity: 0.45;
      transition: opacity 0.28s ease;

      &::before {
        content: '';
        position: absolute;
        top: -15px;
        left: 0;
        right: 0;
        height: 2px;
        background: var(--studio-ink);
        transform: scaleX(0);
        transform-origin: 0 50%;
        transition: transform 0.35s var(--ease);
      }

      &:hover {
        opacity: 0.78;
      }

      &.is-active {
        opacity: 1;

        &::before {
          transform: scaleX(1);
        }
      }
    }

    &__step-btn {
      display: grid;
      gap: 4px;
      width: 100%;
      padding: 0;
      border: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      text-align: start;
      cursor: pointer;

      &:focus-visible {
        outline: 2px solid #0071e3;
        outline-offset: 4px;
        border-radius: 6px;
      }
    }

    &__step-title {
      color: var(--studio-ink);
      font-size: 14.5px;
      font-weight: 600;
      line-height: 1.3;
    }

    &__step-body {
      color: var(--studio-muted);
      font-size: 13px;
      line-height: 1.4;
    }

    &__action {
      padding-top: 6px;
    }
  }
}
</style>
