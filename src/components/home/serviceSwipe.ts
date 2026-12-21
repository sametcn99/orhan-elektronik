import { HEADER_HEIGHT } from '@/data/constants'

// Keep a short, deliberate flick useful even on a wide phone. A cancelled
// drag returns to the exact starting point, which may be between cards.
export function swipeTarget(
  stops: number[],
  start: number,
  delta: number,
  elapsed: number,
) {
  const distance = Math.abs(delta)
  if (distance < 18 || (distance < 52 && distance < elapsed * 0.45))
    return start

  const direction = Math.sign(delta)
  const end = start + delta
  const candidates = stops.filter((x) => (x - start) * direction > 8)
  if (!candidates.length) return direction > 0 ? stops[stops.length - 1] : 0
  return candidates.reduce((a, b) =>
    Math.abs(b - end) < Math.abs(a - end) ? b : a,
  )
}

export function bindServiceSwipe(
  section: HTMLElement,
  row: HTMLElement,
  travel: number,
) {
  const listeners = new AbortController()
  const options = { passive: true, signal: listeners.signal }
  const stops = Array.from(row.querySelectorAll('a'), (a) =>
    Math.min(a.offsetLeft, travel),
  )
  const clamp = (x: number) => Math.max(0, Math.min(travel, x))
  let drag: {
    id: number
    x: number
    y: number
    time: number
    origin: number
    start: number
    pending?: number
    pinned: boolean
    horizontal: boolean
  } | null = null
  let suppressClick = false

  let pending: number | undefined
  let frame = 0

  function cancel() {
    drag = null
    pending = undefined
    cancelAnimationFrame(frame)
  }

  // A new touch stops the animation immediately. If it becomes a second
  // horizontal swipe, count it from the previous swipe's destination.
  function settle(origin: number, target: number) {
    const from = window.scrollY
    const distance = origin + target - from
    if (Math.abs(distance) < 0.5) return
    const duration = Math.min(340, 165 + Math.abs(distance) * 0.3)
    const start = performance.now()
    pending = target
    function tick(now: number) {
      const t = Math.max(0, Math.min(1, (now - start) / duration))
      window.scrollTo({
        top: from + distance * (1 - (1 - t) ** 3),
        behavior: 'instant',
      })
      if (t < 1) frame = requestAnimationFrame(tick)
      else pending = undefined
    }
    frame = requestAnimationFrame(tick)
  }

  function syncZoom() {
    const zoomed = (window.visualViewport?.scale ?? 1) > 1
    if (zoomed) cancel()
    row.style.touchAction = zoomed ? '' : 'pan-y pinch-zoom'
  }
  function down(event: PointerEvent) {
    const destination = pending
    cancel()
    suppressClick = false
    if (
      event.pointerType !== 'touch' ||
      !event.isPrimary ||
      !(event.target instanceof Node && row.contains(event.target)) ||
      (window.visualViewport?.scale ?? 1) > 1
    )
      return
    const progress = HEADER_HEIGHT - section.getBoundingClientRect().top
    drag = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      time: event.timeStamp,
      origin: window.scrollY - progress,
      start: clamp(progress),
      pending: destination,
      pinned: progress >= -1 && progress <= travel + 1,
      horizontal: false,
    }
  }
  function move(event: PointerEvent) {
    if (!drag || drag.id !== event.pointerId) return
    const dx = drag.x - event.clientX
    if (!drag.horizontal) {
      const dy = Math.abs(drag.y - event.clientY)
      if (Math.max(Math.abs(dx), dy) < 8) return
      if (Math.abs(dx) <= dy * 1.15) return cancel()
      drag.horizontal = true
      suppressClick = true
      row.setPointerCapture(event.pointerId)
    }
    // Move the document. The existing scroll handler owns the transform,
    // image loading and edge fades. Never jump a partially visible row.
    if (drag.pinned) {
      window.scrollTo({
        top: drag.origin + clamp(drag.start + dx),
        behavior: 'instant',
      })
    }
  }
  function up(event: PointerEvent) {
    if (!drag || drag.id !== event.pointerId) return
    const swipe = drag
    drag = null
    if (!swipe.horizontal) return
    const target = swipeTarget(
      stops,
      swipe.pending ?? swipe.start,
      swipe.x - event.clientX,
      event.timeStamp - swipe.time,
    )
    if (!swipe.pinned && target === swipe.start) return
    settle(swipe.origin, target)
  }

  syncZoom()
  window.visualViewport?.addEventListener('resize', syncZoom, options)
  window.addEventListener('pointerdown', down, options)
  window.addEventListener('wheel', cancel, options)
  window.addEventListener('keydown', cancel, options)
  row.addEventListener('pointermove', move, options)
  row.addEventListener('pointerup', up, options)
  row.addEventListener('pointercancel', cancel, options)
  row.addEventListener(
    'click',
    (event) => {
      if (!suppressClick || event.detail === 0) return
      event.preventDefault()
      event.stopPropagation()
    },
    { capture: true, signal: listeners.signal },
  )
  return () => {
    cancel()
    listeners.abort()
    row.style.touchAction = ''
  }
}
