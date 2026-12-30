/**
 * One finite clock for a small product demonstration. It runs once when the element comes into view,
 * pauses off screen and in a hidden tab, and never starts by itself when the visitor asked for less motion.
 */
export function useDemoClock(root: Readonly<Ref<HTMLElement | null>>, duration: number, render: (time: number) => void, share = 0.38) {
  const running = ref(false)
  const done = ref(true)
  let time = 0
  let last = 0
  let frame = 0
  let inView = false
  let observer: IntersectionObserver | undefined
  let motion: MediaQueryList | undefined

  function tick(now: number) {
    time = Math.min(duration, time + (last ? now - last : 0))
    last = now
    render(time)
    if (time < duration) frame = requestAnimationFrame(tick)
    else finish()
  }
  function refresh() {
    cancelAnimationFrame(frame)
    last = 0
    if (inView && running.value && !document.hidden) frame = requestAnimationFrame(tick)
  }
  /** Stop for good, for example when the visitor takes over. The caller decides what is left on screen. */
  function finish() {
    time = duration
    running.value = false
    done.value = true
    refresh()
  }
  function toggle() {
    if (done.value) {
      time = 0
      done.value = false
    }
    running.value = !running.value
    refresh()
  }
  function onMotion() {
    if (!motion?.matches) return
    finish()
    render(duration)
  }

  onMounted(() => {
    motion = matchMedia('(prefers-reduced-motion: reduce)')
    motion.addEventListener('change', onMotion)
    document.addEventListener('visibilitychange', refresh)
    if (!motion.matches) {
      running.value = true
      done.value = false
    }
    observer = new IntersectionObserver(([entry]) => {
      inView = !!entry?.isIntersecting && entry.intersectionRatio >= share
      refresh()
    }, { threshold: [0, share] })
    if (root.value) observer.observe(root.value)
  })
  onBeforeUnmount(() => {
    cancelAnimationFrame(frame)
    observer?.disconnect()
    motion?.removeEventListener('change', onMotion)
    document.removeEventListener('visibilitychange', refresh)
  })

  const state = computed(() => running.value ? 'pause' as const : done.value ? 'replay' as const : 'play' as const)
  return { state, toggle, finish }
}
