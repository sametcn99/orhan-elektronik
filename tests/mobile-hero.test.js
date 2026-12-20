import { expect, test } from 'bun:test'
import { motionValue } from 'motion'
import { mobileHero } from '../src/components/home/mobileHero'

// Deliver gestures before the next animation frame, as on a busy phone.
test('rapid swipes advance the mobile hero without scrolling until the final exit', () => {
  const screen = Object.assign(new EventTarget(), {
    scrollY: 0,
    scrollTo({ top }) {
      this.scrollY = top
      this.dispatchEvent(new Event('scroll'))
    },
    clearTimeout,
  })
  const hero = Object.assign(new EventTarget(), {
    clientHeight: 810,
    offsetHeight: 810,
    style: {},
    contains: (target) => target === screen,
  })
  let frame
  const mocks = {
    window: screen,
    document: new EventTarget(),
    Node: EventTarget,
    requestAnimationFrame: (callback) => {
      frame = callback
      return 1
    },
    cancelAnimationFrame: () => {
      frame = undefined
    },
  }
  const saved = Object.getOwnPropertyDescriptors(globalThis)
  const position = motionValue(0)
  let driver
  const send = (target, name, y) =>
    target.dispatchEvent(
      Object.assign(new Event(name, { cancelable: true }), {
        touches: y ? [{ clientX: 150, clientY: y }] : [],
      }),
    )
  function swipe() {
    send(screen, 'touchstart', 610)
    send(hero, 'touchmove', 460)
    send(screen, 'touchend')
  }
  try {
    Object.assign(globalThis, mocks)
    driver = mobileHero(hero, position, 3, 8000)
    swipe()
    swipe()
    expect(screen.scrollY).toBe(0)
    expect(position.get()).toBeGreaterThan(1)
    swipe()
    expect(position.get()).toBe(3)
    expect(screen.scrollY).toBeGreaterThan(0)
    expect(screen.scrollY).toBeLessThan(hero.offsetHeight)
    frame(performance.now() + 1000)
    expect(screen.scrollY).toBe(hero.offsetHeight)
    expect(hero.style.touchAction).toBe('')
    screen.scrollTo({ top: 0 })
    expect(position.get()).toBe(2)
    expect(hero.style.touchAction).toContain('pinch-zoom')
  } finally {
    driver?.dispose()
    for (const key of Object.keys(mocks)) {
      if (saved[key]) Object.defineProperty(globalThis, key, saved[key])
      else delete globalThis[key]
    }
  }
})
