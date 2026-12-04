import type { Ref } from 'vue'

/**
 * The media query under which the home page plays its pinned, scroll-driven scenes. Below it (phones,
 * short windows) and with reduced motion every act is a plain, static stack. Keep it in sync with the
 * `cinema` blocks in the story components.
 */
export const CINEMA_QUERY = '(min-width: 821px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)'

export interface ScrollSceneOptions {
  /**
   * Progress values (0..1) where the next beat starts, in order. `[0.33, 0.66]` gives three beats:
   * 0 below 0.33, 1 up to 0.66, 2 after that.
   */
  beats?: number[]
}

/**
 * Follows how far a tall scroll track has moved through the viewport and hands that to CSS.
 *
 * The track (`target`) is a tall section whose child is `position: sticky`. Progress runs from 0, when
 * the track's top reaches the top of the viewport, to 1, when its bottom reaches the bottom. It is
 * written to the track as `--p` (0..1) and `--beat`, and the beat also as `data-beat`, so the scene is
 * drawn with GPU-composited `transform`, `opacity` and `clip-path` in CSS. Nothing here prevents or
 * redirects scrolling: the wheel, the keyboard and touch scroll the page as usual.
 *
 * The work runs only while the track is near the viewport (IntersectionObserver) and at most once per
 * frame (requestAnimationFrame). With reduced motion, or outside `CINEMA_QUERY`, the scene is static:
 * `--p` is 1 and every beat is shown.
 */
export function useScrollScene(target: Ref<HTMLElement | null | undefined>, options: ScrollSceneOptions = {}) {
  const progress = ref(0)
  const beat = ref(0)
  const cinema = ref(false)
  const visible = ref(false)

  let frame = 0
  let observer: IntersectionObserver | undefined
  let media: MediaQueryList | undefined

  function beatOf(p: number) {
    const marks = options.beats ?? []
    let index = 0
    while (index < marks.length && p >= marks[index]!) index++
    return index
  }

  function write(p: number) {
    const el = target.value
    if (!el) return
    const next = beatOf(p)
    progress.value = p
    el.style.setProperty('--p', p.toFixed(4))
    if (next !== beat.value || !el.hasAttribute('data-beat')) {
      beat.value = next
      el.style.setProperty('--beat', String(next))
      el.dataset.beat = String(next)
    }
  }

  function measure() {
    frame = 0
    const el = target.value
    if (!el || !cinema.value) return
    const rect = el.getBoundingClientRect()
    const travel = rect.height - window.innerHeight
    const p = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : (rect.top <= 0 ? 1 : 0)
    if (p !== progress.value || !el.hasAttribute('data-beat')) write(p)
  }

  function schedule() {
    if (!frame && visible.value) frame = requestAnimationFrame(measure)
  }

  function apply() {
    const el = target.value
    cinema.value = !!media?.matches
    if (!el) return
    el.classList.toggle('is-cinema', cinema.value)
    if (cinema.value) {
      measure()
    }
    else {
      // Static: the whole act at once, its last beat included.
      write(1)
      el.style.setProperty('--beat', 'all')
      el.dataset.beat = 'all'
    }
  }

  onMounted(() => {
    const el = target.value
    if (!el) return
    media = window.matchMedia(CINEMA_QUERY)
    media.addEventListener('change', apply)
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        visible.value = !!entry?.isIntersecting
        if (visible.value) schedule()
      }, { rootMargin: '25% 0px 25% 0px' })
      observer.observe(el)
    }
    else {
      visible.value = true
    }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    apply()
  })

  onBeforeUnmount(() => {
    if (frame) cancelAnimationFrame(frame)
    observer?.disconnect()
    media?.removeEventListener('change', apply)
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
  })

  return { progress, beat, cinema, visible }
}

/**
 * Scrolls the page so a pinned scene (`useScrollScene` track) stands at `progress`. Used by the phase
 * switches; with reduced motion the jump is instant.
 */
export function scrollSceneTo(track: HTMLElement | null | undefined, progress: number) {
  if (!track) return
  const top = track.getBoundingClientRect().top + window.scrollY
  const travel = Math.max(0, track.offsetHeight - window.innerHeight)
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: Math.round(top + travel * progress), behavior: smooth ? 'smooth' : 'auto' })
}
