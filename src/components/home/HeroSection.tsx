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
import {
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { previewUrl, saveData } from '@/components/ui/photoPreview'
import { sectionIds } from '@/data/constants'
import aydinlatma from '../../../public/hero/aydinlatma.webp'
import aydinlatmaPortrait from '../../../public/hero/aydinlatma-portrait.webp'
import elektrik from '../../../public/hero/elektrik.webp'
import elektrikPortrait from '../../../public/hero/elektrik-portrait.webp'
import guvenlik from '../../../public/hero/guvenlik.webp'
import guvenlikPortrait from '../../../public/hero/guvenlik-portrait.webp'
import styles from './HeroSection.module.css'
import { mobileHero } from './mobileHero'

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

const poster = {
  '--poster': `url("${previewUrl('/hero/elektrik.webp')}")`,
  '--poster-portrait': `url("${previewUrl('/hero/elektrik-portrait.webp')}")`,
} as CSSProperties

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

// On desktop, both autoplay and gestures move the same native scroll position. Only drive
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

// AYDINLATMA outlined from src/fonts/anton-latin.woff2 with its kerning,
// 214px on the same 1000 × 250 grid. No font layout during the zoom.
const lightingOutline =
  'M3.17 242 21.12 58.09H84.18L101.82 242H66.65L64.01 212.32H41.61L39.29 242ZM44.25 182.96H61.15L53.02 89.44H51.33ZM130.65 242V181.5L100.97 58.09H137.83L148.18 120.37L158.53 58.09H195.29L165.72 181.5V242ZM204.69 242V58.09H255.81Q275.88 58.09 286.02 69.12Q296.16 80.14 296.16 101.35V187.46Q296.16 213.58 286.91 227.79Q277.67 242 254.54 242ZM242.08 209.5H248.52Q258.77 209.5 258.77 199.68V104.8Q258.77 95.61 256.28 92.94Q253.8 90.28 246.2 90.28H242.08ZM309.67 242V58.09H345.59V242ZM360.37 242V58.09H398.61L415.72 146.18V58.09H451.63V242H415.29L396.7 150.05V242ZM468.1 242V58.09H505.28V210.65H543.51V242ZM549.01 242 566.96 58.09H630.02L647.66 242H612.48L609.84 212.32H587.45L585.13 242ZM590.09 182.96H606.99L598.86 89.44H597.17ZM672.26 242V93.41H650.19V58.09H731.52V93.41H709.44V242ZM741.87 242V58.09H798.48L814.11 170.21L829.64 58.09H886.78V242H852.77V109.5L831.43 242H798.06L775.45 109.5V242ZM898.18 242 916.14 58.09H979.19L996.83 242H961.66L959.02 212.32H936.63L934.31 242ZM939.27 182.96H956.17L948.04 89.44H946.35Z'

function LightingTitle({
  zoom,
  tint,
  fill,
}: {
  zoom: MotionValue<number>
  tint?: MotionValue<number>
  fill: string
}) {
  const path = useRef<SVGPathElement>(null)
  useLayoutEffect(() => {
    const draw = (scale: number) => {
      // Keep the same focal point as the desktop title (50%, 68%).
      path.current?.setAttribute(
        'transform',
        `translate(500 170) scale(${scale}) translate(-500 -170)`,
      )
    }
    draw(zoom.get())
    return zoom.on('change', draw)
  }, [zoom])
  return (
    <motion.path
      ref={path}
      fill={fill}
      d={lightingOutline}
      style={{ opacity: tint }}
    />
  )
}

// The translucent glyphs reveal the actual photograph underneath, so the
// browser only fetches each frame once. Stretch only the lettering.
function SceneTitle({
  scene,
  tint,
  mobileZoom,
}: {
  scene: (typeof scenes)[number]
  tint?: MotionValue<number>
  mobileZoom?: MotionValue<number>
}) {
  const gradient = `letters-${scene.title}-ink`
  // Keep the same SVG through hydration so its entrance plays only once.
  // On phones zoom the vector drawing instead of a large, clipped texture.
  return (
    <motion.svg
      viewBox="0 0 1000 250"
      data-outlined={mobileZoom ? true : undefined}
      preserveAspectRatio="none"
      aria-hidden="true"
      overflow={mobileZoom ? 'visible' : 'hidden'}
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
      {mobileZoom ? (
        <LightingTitle
          zoom={mobileZoom}
          tint={tint}
          fill={`url(#${gradient})`}
        />
      ) : (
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
      )}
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
  const controller = useRef<ReturnType<typeof mobileHero> | null>(null)
  const [mobile, setMobile] = useState(false)
  useEffect(() => {
    const query = window.matchMedia('(pointer: coarse)')
    const update = () => setMobile(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  const [paused, setPaused] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [visible, setVisible] = useState(false)
  const [ready, setReady] = useState<number[]>([])
  const [preload, setPreload] = useState(0)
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
      if (!mobile)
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
  }, [mobile, position, scrollYProgress])

  const zoom = useTransform(
    scrollYProgress,
    [0, 0.2, 0.42, 0.62, 0.82, 1],
    [1, 1.28, 2.55, 4.9, 7.6, 10],
  )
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
  const playing = !paused && !menuOpen && !reduced && ready.length > 0
  // Keep the nearest decoded frame in view if the requested image is still loading.
  const background =
    !ready.length || ready.includes(active)
      ? active
      : ready.reduce((last, index) =>
          Math.abs(index - active) < Math.abs(last - active) ? index : last,
        )
  const scene = scenes[active]
  // A direct link to the gallery also moves the timeline to its end.
  // Don't download that last slide until the visitor returns to the hero.
  const inView = visible && scrollYProgress.get() < 1

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const preference = () => {
      setReduced(media.matches)
      if (!media.matches) show(sceneIndex.get())
    }
    const element = hero.current
    if (!element) return
    const menu = document.querySelector<HTMLDetailsElement>('#mobile-menu')
    const syncMenu = () => setMenuOpen(Boolean(menu?.open))
    syncMenu()
    menu?.addEventListener('toggle', syncMenu)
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
      menu?.removeEventListener('toggle', syncMenu)
      media.removeEventListener('change', preference)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [sceneIndex])

  useEffect(() => {
    if (!mobile || reduced || !hero.current) return
    const driver = mobileHero(hero.current, position, scenes.length, sceneMs)
    controller.current = driver
    return () => {
      driver.dispose()
      controller.current = null
    }
  }, [mobile, reduced, position])

  useEffect(() => {
    if (mobile) controller.current?.setPlaying(playing)
    else if (playing && hero.current) return autoScroll(hero.current)
  }, [mobile, playing])

  // Budget half a slide to decode the next photo. A gesture or a direct
  // selection can always request it earlier, even when autoplay is paused.
  const upcoming = useTransform(position, (value) => sceneAt(value + 0.5))
  useMotionValueEvent(upcoming, 'change', (index) => {
    if (visible && !reduced && !saveData()) setPreload(index)
  })

  function select(index: number) {
    show(index)
    const element = hero.current
    if (reduced || !element) return
    if (mobile) {
      if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'instant' })
      position.set(index)
      return
    }
    const { start, distance } = trackBounds(element)
    if (distance <= 0) return
    const top = Math.ceil(start + (distance * index) / scenes.length)
    window.scrollTo({ top, behavior: 'instant' })
  }

  // Next reassigns src when given onError during hydration. Capture later
  // errors instead and check even a completed frame before marking it ready.
  function settleFrame(idx: number, image: HTMLImageElement) {
    if (!image.naturalWidth) {
      if (!ready.length && idx + 1 < scenes.length) setPreload(idx + 1)
      image.style.visibility = 'hidden'
      return
    }
    image.style.visibility = ''
    setReady((old) => (old.includes(idx) ? old : [...old, idx]))
  }

  return (
    <section
      id={sectionIds.hero}
      ref={hero}
      className={styles.sequence}
      aria-labelledby="hero-title"
    >
      <div
        className={styles.hero}
        data-playing={playing && visible}
        style={ready.length ? undefined : poster}
      >
        <motion.div
          className={styles.backdrop}
          style={reduced ? {} : { y, scale: depth }}
        >
          {scenes.map(
            ({ photo, portrait }, idx) =>
              (idx === 0 ||
                ready.includes(idx) ||
                (idx === preload && (inView || !ready.length)) ||
                (idx === active && inView)) && (
                <picture key={photo}>
                  <source media="(max-aspect-ratio: 4/5)" srcSet={portrait} />
                  <Image
                    data-scene={idx + 1}
                    alt=""
                    src={photo}
                    fill
                    unoptimized
                    loading="eager"
                    fetchPriority={idx === 0 || idx === active ? 'high' : 'low'}
                    data-active={background === idx}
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
            <p key={active}>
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
                key={active}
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
                  mobileZoom={
                    mobile && !reduced && scene.title === 'AYDINLATMA'
                      ? zoom
                      : undefined
                  }
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
          <motion.div
            className={styles.rail}
            style={reduced ? {} : { opacity: rail, visibility: railVisibility }}
          >
            <div className={styles.controls} data-ready={ready.length > 0}>
              {scenes.map(({ title }, i) => (
                <button
                  type="button"
                  key={title}
                  data-umami-event="hero_select"
                  data-umami-event-location="hero"
                  data-umami-event-slide={title}
                  data-umami-event-previous={scene.title}
                  disabled={ready.length === 0}
                  aria-pressed={active === i}
                  aria-label={`${title.toLocaleLowerCase('tr')} görselini göster`}
                  onClick={() => select(i)}
                >
                  <span>
                    {active === i ? (
                      <motion.i style={{ scaleX: reduced ? 1 : fill }} />
                    ) : (
                      !reduced && i < active && <i />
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
                    if (paused && scrollYProgress.get() > 0) select(active)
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
