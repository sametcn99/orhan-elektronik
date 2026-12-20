'use client'

import {
  AnimatePresence,
  type MotionValue,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
} from 'motion/react'
import Image from 'next/image'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { sectionIds } from '@/data/constants'
import aydinlatma from '../../../public/hero/aydinlatma.webp'
import aydinlatmaPortrait from '../../../public/hero/aydinlatma-portrait.webp'
import elektrik from '../../../public/hero/elektrik.webp'
import elektrikPortrait from '../../../public/hero/elektrik-portrait.webp'
import guvenlik from '../../../public/hero/guvenlik.webp'
import guvenlikPortrait from '../../../public/hero/guvenlik-portrait.webp'
import styles from './HeroSection.module.css'

const scenes = [
  {
    title: 'ELEKTRİK',
    photo: elektrik.src,
    portrait: elektrikPortrait.src,
    trace: 'M2 24H26C43 24 44 5 54 5S64 43 75 43S86 24 102 24H126',
    caption: ['Ankara’da ev ve iş yerleri için', 'tesisat, bakım ve onarım.'],
  },
  {
    title: 'GÜVENLİK',
    photo: guvenlik.src,
    portrait: guvenlikPortrait.src,
    trace:
      'M2 24H34Q64 -8 94 24Q64 56 34 24M54 24A10 10 0 1 0 74 24A10 10 0 1 0 54 24M94 24H126',
    caption: ['Eviniz ve iş yeriniz için', 'kamera ve alarm sistemleri.'],
  },
  {
    title: 'AYDINLATMA',
    photo: aydinlatma.src,
    portrait: aydinlatmaPortrait.src,
    trace:
      'M2 32H46A18 18 0 0 1 82 32H126M37 22L31 20M46 11L41 6M64 7V1M82 11L87 6M91 22L97 20',
    caption: ['İç ve dış mekânlarda', 'ışık tasarımı ve montaj.'],
  },
]

const sceneMs = 8000
const sceneAt = (position: number) =>
  Math.min(scenes.length - 1, Math.floor(position))
const titleMotion = {
  enter: (direction: number) => ({ y: `${direction * 100}%`, opacity: 0 }),
  exit: (direction: number) => ({ y: `${direction * -105}%`, opacity: 0 }),
}
const ease = [0.22, 1, 0.36, 1] as const

function trackBounds(element: HTMLElement) {
  const track = element.getBoundingClientRect()
  const frame =
    element.firstElementChild?.getBoundingClientRect().height ?? track.height
  return {
    start: window.scrollY + track.top,
    distance: Math.max(0, track.height - frame),
    frame,
  }
}

// Both autoplay and gestures move the same native scroll position. Only drive
// the pinned part of the track, and yield immediately to other scroll sources.
function autoScroll(element: HTMLElement) {
  const listeners = new AbortController()
  const options = { passive: true, signal: listeners.signal }
  let frame = 0
  let timer = 0
  let lastY = window.scrollY
  let touching = false
  let navigationUntil = 0

  function stop() {
    cancelAnimationFrame(frame)
    window.clearTimeout(timer)
  }

  function resume() {
    const { start, distance } = trackBounds(element)
    let offset = window.scrollY - start
    if (offset < 0 || offset >= distance || document.hidden) return
    lastY = window.scrollY
    let previous = performance.now()
    function tick(now: number) {
      if (window.scrollY !== lastY) return interrupt()
      const elapsed = Math.max(0, now - previous)
      previous = now
      offset += (elapsed * distance) / (sceneMs * scenes.length)
      if (offset >= distance) offset = 0
      const top = Math.floor(start + offset)
      if (top !== lastY) {
        window.scrollTo({ top, behavior: 'instant' })
        lastY = window.scrollY
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
  }

  function interrupt() {
    stop()
    lastY = window.scrollY
    if (touching || document.hidden) return
    const delay = Math.max(450, navigationUntil - performance.now())
    timer = window.setTimeout(resume, delay)
  }
  function touch(event: TouchEvent) {
    touching = event.touches.length > 0
    interrupt()
  }
  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY !== lastY) interrupt()
    },
    options,
  )
  // A smooth anchor jump can take several frames to emit its first scroll
  // event. Leave the browser in control through that jump and history restore.
  function navigate() {
    navigationUntil = performance.now() + 2000
    interrupt()
  }
  window.addEventListener(
    'click',
    (event) => {
      if (
        event.target instanceof Element &&
        event.target.closest('a[href*="#"]')
      )
        navigate()
      else interrupt()
    },
    { ...options, capture: true },
  )
  window.addEventListener('popstate', navigate, options)
  document.addEventListener('visibilitychange', interrupt, options)
  for (const event of ['wheel', 'keydown', 'resize']) {
    window.addEventListener(event, interrupt, options)
  }
  window.addEventListener('touchstart', touch, options)
  window.addEventListener('touchend', touch, options)
  window.addEventListener('touchcancel', touch, options)
  interrupt()
  return () => {
    stop()
    listeners.abort()
  }
}

// The translucent glyphs reveal the actual photograph underneath, so the
// browser only fetches each frame once. Stretch only the lettering.
function SceneTitle({
  scene,
  tint,
  mobileBox,
}: {
  scene: (typeof scenes)[number]
  tint?: MotionValue<number>
  mobileBox?: MotionValue<string>
}) {
  const gradient = `letters-${scene.title}-ink`
  // Keep the same SVG through hydration so its entrance plays only once.
  // On phones zoom the vector drawing instead of a large, clipped texture.
  return (
    <motion.svg
      viewBox={mobileBox ?? '0 0 1000 250'}
      preserveAspectRatio="none"
      aria-hidden="true"
      overflow={mobileBox ? 'visible' : 'hidden'}
    >
      <defs>
        <linearGradient
          id={gradient}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="0"
          y2="250"
        >
          <stop stopColor="#fff9ea" offset="0%" stopOpacity=".99" />
          <stop stopColor="#fff6df" offset="57%" stopOpacity=".89" />
          <stop stopColor="#ffd192" offset="100%" stopOpacity=".66" />
        </linearGradient>
      </defs>
      <motion.text
        x="0"
        y="242"
        fontSize="214"
        textLength="1000"
        lengthAdjust="spacingAndGlyphs"
        fill={`url(#${gradient})`}
        className={styles.ink}
        style={{ opacity: tint }}
      >
        {scene.title}
      </motion.text>
    </motion.svg>
  )
}

export function HeroSection() {
  const hero = useRef<HTMLElement>(null)
  const [{ active, direction }, setScene] = useState({
    active: 0,
    direction: 1,
  })
  function show(index: number) {
    setScene((prev) =>
      prev.active === index
        ? prev
        : { active: index, direction: index > prev.active ? 1 : -1 },
    )
  }
  const [reduced, setReduced] = useState(true)
  const [mobile, setMobile] = useState(false)
  useEffect(() => {
    const query = window.matchMedia('(pointer: coarse), (max-width: 890px)')
    const update = () => setMobile(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const [ready, setReady] = useState<number[]>([])
  const [through, setThrough] = useState(0)
  const position = useMotionValue(0)
  const scrollYProgress = useMotionValue(0)
  const sceneIndex = useTransform(position, sceneAt)
  const fill = useTransform(position, (value) => value - sceneAt(value))

  useLayoutEffect(() => {
    const element = hero.current
    const panel = element?.firstElementChild
    if (!element || !panel) return
    let bounds = trackBounds(element)
    // The native sticky offset is defined by these two boxes, independent
    // of visualViewport.height. Only remeasure when the boxes actually resize.
    const sync = () => {
      const { start, distance, frame } = bounds
      const offset = Math.max(0, window.scrollY - start)
      position.set(
        distance ? Math.min(1, offset / distance) * scenes.length : 0,
      )
      scrollYProgress.set(
        frame ? Math.min(1, Math.max(0, (offset - distance) / frame)) : 0,
      )
    }
    const observer = new ResizeObserver(() => {
      bounds = trackBounds(element)
      sync()
    })
    observer.observe(element)
    observer.observe(panel)
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', sync)
    }
  }, [position, scrollYProgress])

  const zoom = useTransform(
    scrollYProgress,
    [0, 0.2, 0.42, 0.62, 0.82, 1],
    [1, 1.28, 2.55, 4.9, 7.6, 10],
  )
  // Preserve the 50% / 68% focal point of the desktop title.
  const mobileBox = useTransform(zoom, (scale) => {
    const size = 1 / scale
    return `${500 * (1 - size)} ${170 * (1 - size)} ${1000 * size} ${250 * size}`
  })
  const titleOverflow = useTransform(scrollYProgress, (v) =>
    v > 0 ? ('visible' as const) : ('hidden' as const),
  )
  const fade = useTransform(
    scrollYProgress,
    [0, 0.5, 0.68, 0.84, 0.96],
    [1, 1, 0.88, 0.46, 0],
  )
  const rail = useTransform(scrollYProgress, [0, 0.14], [1, 0])
  const railVisibility = useTransform(scrollYProgress, (v) =>
    v >= 0.14 ? ('hidden' as const) : ('visible' as const),
  )
  const tint = useTransform(scrollYProgress, [0, 0.62, 0.94], [1, 0.94, 0.58])
  const shade = useTransform(scrollYProgress, [0, 0.55], [1, 0])
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '54%'])
  const depth = useTransform(scrollYProgress, [0, 1], [1, 1.16])
  const captionY = useTransform(scrollYProgress, [0, 0.14], [0, -32])
  useMotionValueEvent(sceneIndex, 'change', (index) => {
    if (!reduced) show(index)
  })
  const playing = !paused && !reduced && ready.length > 1
  // Keep the nearest decoded frame in view if the requested image is still loading.
  const current =
    !ready.length || ready.includes(active)
      ? active
      : ready.reduce((last, index) =>
          Math.abs(index - active) < Math.abs(last - active) ? index : last,
        )
  const scene = scenes[current]

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const preference = () => {
      setReduced(media.matches)
      if (!media.matches) show(sceneIndex.get())
    }
    const element = hero.current
    if (!element) return
    let intersects = false
    const sync = () => setVisible(intersects && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      intersects = entry.isIntersecting
      sync()
    })
    observer.observe(element)
    preference()
    media.addEventListener('change', preference)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      media.removeEventListener('change', preference)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [sceneIndex])

  useEffect(() => {
    if (playing && hero.current) return autoScroll(hero.current)
  }, [playing])

  // Allow the second frame to decode before fetching the last one.
  // A direct gesture always takes precedence over the idle callback.
  useEffect(() => {
    if (through !== 1 || !visible || !ready.includes(1)) return
    const load = () => setThrough(2)
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(load, { timeout: 1500 })
      return () => window.cancelIdleCallback(id)
    }
    const id = setTimeout(load, 750)
    return () => clearTimeout(id)
  }, [through, visible, ready])

  function select(index: number) {
    show(index)
    const element = hero.current
    if (reduced || !element) return
    const { start, distance } = trackBounds(element)
    if (distance <= 0) return
    const top = Math.ceil(start + (distance * index) / scenes.length)
    window.scrollTo({ top, behavior: 'instant' })
  }

  // Next reassigns src when given onError during hydration. Capture later
  // errors instead and check even a completed frame before marking it ready.
  function settleFrame(idx: number, image: HTMLImageElement) {
    if (idx === 0) setThrough((value) => Math.max(1, value))
    if (idx === 1 && !image.naturalWidth) setThrough(2)
    if (!image.naturalWidth) {
      image.style.visibility = 'hidden'
      return
    }
    setReady((old) => (old.includes(idx) ? old : [...old, idx]))
  }

  return (
    <section
      id={sectionIds.hero}
      ref={hero}
      className={styles.sequence}
      aria-labelledby="hero-title"
    >
      <div className={styles.hero} data-playing={playing && visible}>
        <motion.div
          className={styles.backdrop}
          style={reduced ? {} : { y, scale: depth }}
        >
          {scenes.map(
            ({ photo, portrait }, idx) =>
              (idx <= through || idx === active || ready.includes(idx)) && (
                <picture key={photo}>
                  <source media="(max-aspect-ratio: 4/5)" srcSet={portrait} />
                  <Image
                    data-scene={idx + 1}
                    alt=""
                    src={photo}
                    fill
                    unoptimized
                    loading="eager"
                    fetchPriority={idx === 0 ? 'high' : 'low'}
                    data-active={current === idx}
                    onLoad={(e) => settleFrame(idx, e.currentTarget)}
                    onErrorCapture={(e) => settleFrame(idx, e.currentTarget)}
                  />
                </picture>
              ),
          )}
          <motion.div
            className={styles.shade}
            style={reduced ? {} : { opacity: shade }}
          />
        </motion.div>
        <div className={`site-width ${styles.content}`}>
          <h1 id="hero-title" className="sr-only">
            Ankara’da elektrik, güvenlik ve aydınlatma sistemleri
          </h1>
          <motion.div
            className={styles.caption}
            style={reduced ? {} : { y: captionY, opacity: rail }}
          >
            <p key={current}>
              <span className={styles.intro}>{scene.caption[0]}</span>{' '}
              <span className={styles.detail}>
                <svg
                  viewBox="0 0 128 48"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d={scene.trace}
                    pathLength="1"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
                <em>{scene.caption[1]}</em>
              </span>
            </p>
          </motion.div>
          <motion.div
            className={styles.title}
            style={
              reduced
                ? {}
                : mobile
                  ? { overflow: titleOverflow, opacity: fade }
                  : { scale: zoom, opacity: fade }
            }
            aria-hidden="true"
          >
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={current}
                variants={titleMotion}
                custom={direction}
                initial={reduced ? false : 'enter'}
                animate={{ y: '0%', opacity: 1 }}
                exit={reduced ? undefined : 'exit'}
                transition={{ duration: reduced ? 0 : 0.62, ease }}
              >
                <SceneTitle
                  scene={scene}
                  tint={reduced ? undefined : tint}
                  mobileBox={mobile && !reduced ? mobileBox : undefined}
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
          <motion.div
            className={styles.rail}
            style={reduced ? {} : { opacity: rail, visibility: railVisibility }}
          >
            <div className={styles.controls} data-ready={ready.length > 1}>
              {scenes.map(({ title }, i) => (
                <button
                  type="button"
                  key={title}
                  data-umami-event="hero_select"
                  data-umami-event-location="hero"
                  data-umami-event-slide={title}
                  data-umami-event-previous={scene.title}
                  disabled={ready.length === 0}
                  aria-pressed={current === i}
                  aria-label={`${title.toLocaleLowerCase('tr')} görselini göster`}
                  onClick={() => select(i)}
                >
                  <span>
                    {current === i ? (
                      <motion.i style={{ scaleX: reduced ? 1 : fill }} />
                    ) : (
                      !reduced && i < current && <i />
                    )}
                  </span>
                </button>
              ))}
              {!reduced && (
                <button
                  type="button"
                  className={styles.pause}
                  data-umami-event="hero_playback"
                  data-umami-event-location="hero"
                  data-umami-event-action={paused ? 'play' : 'pause'}
                  data-umami-event-slide={scene.title}
                  aria-label={
                    paused
                      ? 'Görsel geçişlerini başlat'
                      : 'Görsel geçişlerini durdur'
                  }
                  onClick={() => {
                    if (paused && scrollYProgress.get() > 0) select(current)
                    setPaused(!paused)
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      d={
                        paused
                          ? 'M7 4 20 12 7 20Z'
                          : 'M6 5H10V19H6ZM14 5H18V19H14Z'
                      }
                    />
                  </svg>
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
