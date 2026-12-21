import { expect, test } from 'bun:test'
import {
  bindServiceSwipe,
  swipeTarget,
} from '../src/components/home/serviceSwipe'

const stops = [0, 339, 678, 992.5]

test('horizontal swipes start at the current vertical position and respect both ends', () => {
  expect(swipeTarget(stops, 481, 148, 300)).toBe(678)
  expect(swipeTarget(stops, 481, -142, 300)).toBe(339)
  expect(swipeTarget(stops, 0, -90, 150)).toBe(0)
  expect(swipeTarget(stops, 678, 130, 150)).toBe(992.5)
  expect(swipeTarget(stops, 992.5, 90, 150)).toBe(992.5)
})

test('distinguishes a flick from a short drag without snapping vertical progress', () => {
  expect(swipeTarget(stops, 155, 30, 50)).toBe(339)
  expect(swipeTarget(stops, 155, 30, 230)).toBe(155)
  expect(swipeTarget(stops, 155, -8, 12)).toBe(155)
})

test('rapid swipes count pending cards and a vertical gesture interrupts settling', () => {
  const origin = 772
  const screen = Object.assign(new EventTarget(), {
    scrollY: origin,
    scrollTo({ top }) {
      this.scrollY = top
    },
  })
  const section = {
    getBoundingClientRect: () => ({ top: 844 - screen.scrollY }),
  }
  const row = Object.assign(new EventTarget(), {
    contains: (target) => target === screen,
    querySelectorAll: () =>
      [0, 339, 678, 1017].map((offsetLeft) => ({ offsetLeft })),
    setPointerCapture() {},
    style: {},
  })
  let tick
  const mocks = {
    window: screen,
    Node: EventTarget,
    requestAnimationFrame(callback) {
      tick = callback
      return 1
    },
    cancelAnimationFrame() {
      tick = undefined
    },
  }
  const saved = Object.getOwnPropertyDescriptors(globalThis)
  const send = (type, x, y = 410) => {
    const target = type === 'pointerdown' ? screen : row
    target.dispatchEvent(
      Object.assign(new Event(type), {
        pointerId: 1,
        pointerType: 'touch',
        isPrimary: true,
        clientX: x,
        clientY: y,
      }),
    )
  }
  function swipe(dx) {
    send('pointerdown', 190)
    send('pointermove', 190 - dx)
    send('pointerup', 190 - dx)
  }

  let release
  try {
    Object.assign(globalThis, mocks)
    release = bindServiceSwipe(section, row, stops.at(-1))
    swipe(95)
    swipe(95)
    swipe(95)
    tick(performance.now() + 500)
    expect(screen.scrollY).toBe(origin + stops.at(-1))
    swipe(-120)
    expect(screen.scrollY).toBe(origin + stops.at(-1) - 120)
    send('pointerdown', 190)
    send('pointermove', 182, 310)
    expect(tick).toBeUndefined()
    expect(screen.scrollY).toBe(origin + stops.at(-1) - 120)
  } finally {
    release?.()
    for (const key of Object.keys(mocks)) {
      if (saved[key]) Object.defineProperty(globalThis, key, saved[key])
      else delete globalThis[key]
    }
  }
})
