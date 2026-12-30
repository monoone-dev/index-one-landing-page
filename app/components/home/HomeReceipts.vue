<script setup lang="ts">
import { receiptMoments, sampleLength } from '~/data/shared'

// The page's signature: pick a line of the note and the playhead goes to the moment it may have come
// from. The last line has no receipt, as happens in the app, and says so. It is a picture of the
// recording, not a player: nothing here makes a sound.
const c = useContent()
const to = useLocalLink()
const r = computed(() => c.value.home.receipts)
const root = useTemplateRef('root')
const active = ref(1)
const taken = ref(false)
const open = receiptMoments.length

const stamp = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
const lines = computed(() => [...r.value.rows, r.value.open])
const moment = computed(() => receiptMoments[active.value])
const last = ref(1)
const needle = computed(() => receiptMoments[last.value]!)

function choose(index: number) {
  active.value = index
  if (receiptMoments[index]) last.value = index
}
const { state, toggle, finish } = useDemoClock(root, 10200, t => choose(t < 2050 ? 0 : t < 4300 ? 1 : t < 6650 ? 2 : t < 9550 ? open : 1))
function pick(index: number) {
  finish()
  taken.value = true
  choose(index)
}

const x = (seconds: number) => seconds / sampleLength * 1000
const ticks = Array.from({ length: Math.floor(sampleLength / 20) + 1 }, (_, i) => i * 20)
  .map(at => `M${x(at).toFixed(1)} ${72 - (at % 300 === 0 ? 22 : at % 60 === 0 ? 12 : 5)}V${72 + (at % 300 === 0 ? 22 : at % 60 === 0 ? 12 : 5)}`).join('')
const labels = [0, 5, 10, 15, 20, 25, 30, 35, 40, sampleLength / 60].map(minute => ({ text: `${minute}:00`, left: `${x(minute * 60) / 10}%` }))
// Bars stand only where the three moments are; the height of each follows the length of a spoken word.
const speech = receiptMoments.map(({ at, words }) => words.map((length, n) => {
  const h = Math.min(37, 6 + length * 3.1)
  return `M${(x(at) + (n - (words.length - 1) / 2) * 5.5).toFixed(1)} ${(72 - h).toFixed(1)}v${(2 * h).toFixed(1)}`
}).join(''))
</script>

<template>
  <section class="receipts home-block home-inner" aria-labelledby="receipts-title">
    <div class="receipts__head">
      <h2 id="receipts-title">{{ r.title }}</h2>
      <p>{{ r.sub }}</p>
    </div>
    <div ref="root" class="receipts__card" role="group" aria-labelledby="receipts-title">
      <div class="ruler">
        <div class="ruler__track" role="img" :aria-label="r.timeline">
          <svg viewBox="0 0 1000 130" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 72H1000" class="ruler__line" />
            <path :d="ticks" class="ruler__ticks" />
            <path v-for="(d, i) in speech" :key="i" :d="d" class="ruler__speech" :class="{ 'is-on': active === i }" />
          </svg>
          <div class="ruler__needle" :class="{ 'is-lost': !moment }" :style="{ transform: `translateX(${x(needle.at) / 10}%)` }"><span>{{ stamp(needle.at) }}</span></div>
        </div>
        <div class="ruler__times" aria-hidden="true">
          <span v-for="label in labels" :key="label.text" :style="{ left: label.left }">{{ label.text }}</span>
        </div>
        <HomeMotionButton class="ruler__control" :state="state" @click="toggle" />
      </div>
      <div class="receipts__body">
        <div>
          <h3>{{ r.written }}</h3>
          <button v-for="(line, i) in lines" :key="line.claim" type="button" class="receipts__line" :aria-pressed="active === i" @click="pick(i)">
            {{ line.claim }}<UIcon name="i-lucide-arrow-right" />
          </button>
        </div>
        <div :aria-live="taken ? 'polite' : undefined" aria-atomic="true">
          <h3>{{ r.possible }}</h3>
          <!-- Every answer holds its place, so the page never moves when another line is chosen. -->
          <div class="receipts__answers">
            <div v-for="(line, i) in lines" :key="line.said" class="receipts__answer" :class="{ 'is-on': active === i, 'is-lost': i === open }" :aria-hidden="active !== i">
              <p class="receipts__stamp"><b>{{ receiptMoments[i] ? stamp(receiptMoments[i].at) : '–:––' }}</b> <span v-if="receiptMoments[i]">{{ r[receiptMoments[i].speaker] }}</span></p>
              <p class="receipts__said">{{ line.said }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <NuxtLink :to="to('/docs/receipts/')" class="home-more">{{ r.link }}<UIcon name="i-lucide-arrow-right" /></NuxtLink>
  </section>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

.receipts {
  text-align: center;

  &__head p {
    max-width: 31em;
    margin-inline: auto;
    text-wrap: balance;
  }

  &__card {
    overflow: hidden;
    margin-top: 40px;
    border-radius: 24px;
    box-shadow: inset 0 0 0 1px var(--rule);
    text-align: left;

    @include below(sm) {
      margin-top: 28px;
      border-radius: 18px;
    }
  }

  &__body {
    display: grid;
    grid-template-columns: 1.08fr 1fr;

    > div {
      min-width: 0;
      padding: clamp(24px, 3vw, 44px);
    }

    > div + div {
      border-left: 1px solid var(--rule);
    }

    @include below(md) {
      grid-template-columns: minmax(0, 1fr);

      > div {
        padding: 22px;
      }

      > div + div {
        border-top: 1px solid var(--rule);
        border-left: 0;
      }
    }
  }

  h3 {
    margin-bottom: 14px;
    color: var(--text-muted);
    font-size: 16px;
    font-weight: 550;
    letter-spacing: -0.015em;
  }

  &__line {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    width: calc(100% + 28px);
    margin-left: -14px;
    padding: 13px 14px;
    border-radius: 11px;
    color: var(--text-primary);
    font-size: clamp(16px, 1.32vw, 19px);
    font-weight: 520;
    line-height: 1.34;
    letter-spacing: -0.014em;
    text-align: left;
    cursor: pointer;

    > :last-child {
      flex: none;
      color: var(--text-muted);
      font-size: 19px;
    }

    &:hover {
      background: var(--soft);
    }

    &[aria-pressed='true'] {
      background: var(--wash);
      color: var(--accent-text);

      > :last-child {
        color: inherit;
      }
    }
  }

  &__answers {
    display: grid;
  }

  &__answer {
    grid-area: 1 / 1;
    visibility: hidden;
    opacity: 0;
    transform: translateY(5px);

    &.is-on {
      visibility: visible;
      opacity: 1;
      transform: none;
      transition: opacity 0.24s ease-out, transform 0.24s ease-out;

      @include reduced-motion {
        transition: none;
      }
    }
  }

  &__stamp {
    display: flex;
    align-items: baseline;
    gap: 14px;
    margin: 0;
    font-size: 16px;
    font-weight: 540;
    line-height: 1.2;

    b {
      color: var(--accent-text);
      font-size: clamp(36px, 3.8vw, 54px);
      font-weight: 640;
      letter-spacing: -0.03em;
      font-variant-numeric: tabular-nums;
    }
  }

  &__said {
    margin-top: 9px;
    color: var(--text-primary);
    font-size: clamp(19px, 1.7vw, 24px);
    line-height: 1.35;
    letter-spacing: -0.016em;
  }

  .is-lost {
    b,
    .receipts__said {
      color: var(--text-muted);
    }
  }
}

.ruler {
  position: relative;
  padding: 34px 5% 24px;
  background: var(--ocean);
  color: #fff;

  @include below(sm) {
    padding: 27px 7% 16px;
  }

  &__track {
    position: relative;
    height: 133px;

    @include below(sm) {
      height: 96px;
    }
  }

  svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
  }

  path {
    fill: none;
    stroke: #fff;
  }

  &__line,
  &__ticks {
    stroke-width: 1.15;
    opacity: 0.55;
  }

  &__speech {
    stroke-width: 3.5;
    stroke-linecap: round;
    opacity: 0.72;
    transition: opacity 0.3s ease;

    &.is-on {
      opacity: 1;
    }
  }

  // The needle's box is as wide as the track, so a share of its own width is a place in the recording.
  &__needle {
    position: absolute;
    inset: 0 0 6px;
    pointer-events: none;
    transition: transform 0.56s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;

    &::before {
      content: '';
      position: absolute;
      inset: 0 auto 0 -1.5px;
      width: 3px;
      border-radius: 3px;
      background: var(--playhead);
    }

    span {
      position: absolute;
      top: -9px;
      left: 0;
      padding: 4px 10px;
      border-radius: 7px;
      background: var(--playhead);
      color: #111;
      font-size: 16px;
      font-weight: 650;
      line-height: 1.3;
      font-variant-numeric: tabular-nums;
      transform: translateX(-50%);

      @include below(sm) {
        font-size: 14px;
      }
    }

    &.is-lost {
      opacity: 0;
    }

    @include reduced-motion {
      transition: none;
    }
  }

  &__times {
    position: relative;
    height: 1.4em;
    font-size: 13px;
    font-weight: 500;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;

    span {
      position: absolute;
      transform: translateX(-50%);

      @include below(sm) {
        &:not(:first-child, :last-child) {
          display: none;
        }
      }
    }
  }

  &__control {
    position: absolute;
    top: 14px;
    right: 16px;
    background: rgb(0 0 0 / 0.16);
    color: #fff;

    &:focus-visible {
      outline-color: #fff;
    }

    @include below(sm) {
      top: 10px;
      right: 10px;
      width: 36px;
      height: 36px;
    }
  }
}
</style>
