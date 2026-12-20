import type { MotionValue } from 'motion/react'

// The page stays at its real top until a drag reaches the end of the
// slideshow. A browser can't take over a gesture halfway through, so finish
// that one gesture here and leave subsequent scrolling to the browser.
export function mobileHero(
  element: HTMLElement,
  position: MotionValue<number>,
  count: number,
  duration: number,
) {
  const listeners = new AbortController()
  const options = { passive: true, signal: listeners.signal }
  let frame = 0
  let timer = 0
  let playing = false
  let atTop: boolean | undefined
  let touching = false
  let settling = false
  let pendingSlide: number | null = null
  let drag: {
    x: number
    y: number
    start: number
    step: number
    travel: number
    delta: number
    time: number
    speed: number
    moved: boolean
  } | null = null

  function stop() {
    cancelAnimationFrame(frame)
    window.clearTimeout(timer)
    settling = false
    // A new swipe can arrive before the progress bar reaches its next stop.
    if (pendingSlide !== null) position.set(pendingSlide)
    pendingSlide = null
  }

  function resume() {
    if (touching || settling || !playing || !atTop || document.hidden) return
    window.clearTimeout(timer)
    timer = window.setTimeout(() => {
      let previous = performance.now()
      function tick(now: number) {
        const elapsed = Math.max(0, now - previous)
        previous = now
        position.set((position.get() + elapsed / duration) % count)
        frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, 450)
  }

  function zoomed() {
    return (window.visualViewport?.scale ?? 1) > 1
  }

  function updateTouchAction() {
    element.style.touchAction = atTop && !zoomed() ? 'pan-x pinch-zoom' : ''
  }

  function sync() {
    const top = window.scrollY <= 0
    if (top === atTop) return
    atTop = top
    // Set before the next gesture. Never block a native swipe in the page.
    updateTouchAction()
    if (!top) {
      if (!settling) stop()
      position.set(count)
    } else if (!drag) {
      if (position.get() === count) position.set(count - 1)
      resume()
    }
  }

  function start(event: TouchEvent) {
    stop()
    touching = true
    drag = null
    if (
      !atTop ||
      event.touches.length !== 1 ||
      zoomed() ||
      !(event.target instanceof Node && element.contains(event.target))
    )
      return
    const finger = event.touches[0]
    const step = (element.clientHeight * 2) / count
    const start = position.get()
    // On the final scene, blend the remaining timer into the beginning
    // of the exit gesture instead of requiring another full swipe.
    const travel = (count - start) * step
    drag = {
      x: finger.clientX,
      y: finger.clientY,
      start,
      step,
      travel: start >= count - 1 ? Math.min(step * 0.16, travel) : travel,
      time: event.timeStamp,
      speed: 0,
      delta: 0,
      moved: false,
    }
  }

  function move(event: TouchEvent) {
    if (!drag || event.touches.length !== 1) return
    const finger = event.touches[0]
    const delta = drag.y - finger.clientY
    if (!drag.moved) {
      if (Math.abs(delta) <= Math.abs(finger.clientX - drag.x)) return
      drag.moved = true
    }
    if (event.cancelable) event.preventDefault()
    const dt = Math.max(1, event.timeStamp - drag.time)
    drag.speed = (0.6 * (delta - drag.delta)) / dt + 0.4 * drag.speed
    drag.delta = delta
    drag.time = event.timeStamp
    const progress =
      delta >= 0 && drag.travel > 0
        ? drag.start + ((count - drag.start) * delta) / drag.travel
        : drag.start + delta / drag.step
    position.set(Math.min(count, Math.max(0, progress)))
    const top = Math.max(0, delta - drag.travel)
    if (top || window.scrollY > 0) window.scrollTo({ top, behavior: 'instant' })
  }

  function settle(
    from: number,
    to: number,
    ms: number,
    write: (value: number) => void,
    speed = 0,
  ) {
    const start = performance.now()
    // Match the release velocity while keeping the curve monotone.
    const slope = Math.min(3, Math.max(0, (speed * ms) / (to - from)))
    settling = true
    function tick(now: number) {
      const t = Math.min(1, Math.max(0, now - start) / ms)
      const progress = t * t * (3 - 2 * t) + slope * t * (1 - t) ** 2
      write(from + (to - from) * progress)
      if (t < 1) frame = requestAnimationFrame(tick)
      else {
        settling = false
        pendingSlide = null
        resume()
      }
    }
    frame = requestAnimationFrame(tick)
  }

  function end(event: TouchEvent) {
    touching = event.touches.length > 0
    const swipe = drag
    drag = null
    if (!swipe?.moved || event.type === 'touchcancel') return resume()
    const speed = event.timeStamp - swipe.time < 100 ? swipe.speed : 0
    const { delta, start, travel } = swipe
    const forward = delta > 45 || (delta > 12 && speed > 0.45)
    if (forward && speed >= -0.1 && (start >= count - 1 || delta >= travel)) {
      position.set(count)
      const from = window.scrollY
      const target = element.offsetHeight
      const ms = Math.max(
        250,
        Math.min(650, (3 * (target - from)) / Math.max(0.1, speed)),
      )
      if (from < target)
        settle(
          from,
          target,
          ms,
          (top) => window.scrollTo({ top, behavior: 'instant' }),
          speed,
        )
    } else if (window.scrollY === 0) {
      // A short intentional flick should still reach the adjacent slide.
      const value = position.get()
      const index = Math.floor(start)
      const target = forward
        ? Math.max(value, index + 1)
        : delta < -45 || (delta < -12 && speed < -0.45)
          ? Math.min(value, index - 1)
          : value
      const next = Math.max(0, Math.min(count, target))
      if (next !== value) {
        pendingSlide = next
        settle(value, next, 210, (v) => position.set(v), speed / swipe.step)
      } else resume()
    }
  }

  function interrupt() {
    stop()
    drag = null
    touching = false
    resume()
  }
  sync()
  window.addEventListener('scroll', sync, options)
  window.visualViewport?.addEventListener('resize', updateTouchAction, options)
  window.addEventListener('touchstart', start, options)
  element.addEventListener('touchmove', move, {
    passive: false,
    signal: listeners.signal,
  })
  window.addEventListener('touchend', end, options)
  window.addEventListener('touchcancel', end, options)
  window.addEventListener('wheel', interrupt, options)
  window.addEventListener('keydown', interrupt, options)
  document.addEventListener('visibilitychange', interrupt, options)
  return {
    setPlaying(value: boolean) {
      playing = value
      if (!settling) {
        stop()
        resume()
      }
    },
    dispose() {
      stop()
      listeners.abort()
      element.style.touchAction = ''
    },
  }
}
