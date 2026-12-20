import { useInView } from 'motion/react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const stepMs = 11_000
const mobile = '(max-width: 620px) and (prefers-reduced-motion: no-preference)'

// Keep one real button per category. Each loops from just outside one
// edge to beyond the other, with the same spacing as the static grid.
function startRows(grid: HTMLDivElement) {
  const cards = Array.from(grid.querySelectorAll('button'))
  const columns = Math.ceil(cards.length / 2)
  const rows = [cards.slice(0, columns), cards.slice(columns)]
  const tracks = rows.map((row, index) => {
    const period = stepMs * row.length
    return row.map((card, slot) => {
      const left = `calc(${-1 - slot} * (100% + var(--gutter)))`
      const right = `calc(${row.length - 1 - slot} * (100% + var(--gutter)))`
      // Start each row a different fraction of a card from the left edge.
      const start = slot + (index === 0 ? 0.14 : 0.4)
      const phase = index === 0 ? row.length - 1 - start : start + 1
      return card.animate(
        { translate: index === 0 ? [right, left] : [left, right] },
        {
          duration: period,
          delay: -((phase + row.length) % row.length) * stepMs,
          iterations: Infinity,
        },
      )
    })
  })
  const animations = tracks.flat()
  let running = false
  let drag: { row: number; x: number; dragged: boolean } | undefined
  const update = () => {
    const playing = running && !drag && !grid.querySelector(':focus-visible')
    for (const animation of animations) {
      if (playing) animation.play()
      else animation.pause()
    }
  }
  const move = (row: number, dx: number) => {
    const period = stepMs * rows[row].length
    const [first, second] = rows[row]
    const pitch = second.offsetLeft - first.offsetLeft
    if (!pitch) return
    const delta = ((row ? dx : -dx) / pitch) * stepMs
    for (const animation of tracks[row]) {
      animation.currentTime =
        (Number(animation.currentTime) + delta + period) % period
    }
  }
  const focus = (event: FocusEvent) => {
    const card = event.target as HTMLButtonElement
    if (!card.matches(':focus-visible')) return
    update()
    const box = card.getBoundingClientRect()
    const frame = grid.getBoundingClientRect()
    if (box.left < frame.left || box.right > frame.right)
      move(
        rows[0].includes(card) ? 0 : 1,
        frame.left + (frame.width - box.width) / 2 - box.left,
      )
  }
  const events = new AbortController()
  const options = { signal: events.signal }
  grid.addEventListener('focusin', focus, options)
  grid.addEventListener('focusout', update, options)
  grid.addEventListener(
    'pointerdown',
    (event) => {
      if (!event.isPrimary || event.button !== 0) return
      const row =
        event.clientY < grid.getBoundingClientRect().top + grid.clientHeight / 2
          ? 0
          : 1
      drag = { row, x: event.clientX, dragged: false }
      update()
    },
    options,
  )
  grid.addEventListener(
    'pointermove',
    (event) => {
      if (!drag || !event.isPrimary) return
      const dx = event.clientX - drag.x
      if (!drag.dragged && Math.abs(dx) < 7) return
      if (!drag.dragged) grid.setPointerCapture(event.pointerId)
      drag.dragged = true
      move(drag.row, dx)
      drag.x = event.clientX
    },
    options,
  )
  const release = () => {
    if (!drag) return
    drag = undefined
    update()
  }
  window.addEventListener('pointerup', release, options)
  grid.addEventListener('pointercancel', release, options)
  return {
    play(enabled: boolean) {
      running = enabled
      update()
    },
    destroy() {
      events.abort()
      for (const animation of animations) animation.cancel()
    },
  }
}

export function useGalleryRows(open: boolean) {
  const grid = useRef<HTMLDivElement>(null)
  const visible = useInView(grid)
  const [loop, setLoop] = useState(false)
  const controller = useRef<ReturnType<typeof startRows> | null>(null)
  useEffect(() => {
    const media = matchMedia(mobile)
    const sync = () =>
      setLoop(media.matches && CSS.supports('translate', '1px'))
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])
  useLayoutEffect(() => {
    if (!loop || !grid.current) return
    const rows = startRows(grid.current)
    controller.current = rows
    return () => {
      rows.destroy()
      controller.current = null
    }
  }, [loop])
  useLayoutEffect(() => {
    controller.current?.play(visible && !open)
  }, [loop, visible, open])
  return { grid, loop }
}
