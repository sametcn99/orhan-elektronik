'use client'
import { AnimatePresence, motion, useIsPresent } from 'motion/react'
import Image, { getImageProps } from 'next/image'
import {
  type KeyboardEvent,
  type PointerEvent,
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { track } from '@/components/track'
import { useQuietMotion } from '@/components/ui/Motion'
import {
  previewUrl,
  recoverPhoto,
  saveData,
} from '@/components/ui/photoPreview'
import type { Category } from '@/data/applications'
import archivePreviews from '@/data/archivePreviews.json'
import { GalleryFilter } from './GalleryFilter'
import styles from './GalleryViewer.module.css'

import { thumbnailSizes } from './galleryPreview'

const paths = {
  ArrowBackRounded: 'M20 12H4m7-7-7 7 7 7',
  ArrowForwardRounded: 'M4 12h16m-7-7 7 7-7 7',
  ZoomInRounded:
    'M15 15l6 6M16.5 10a6.5 6.5 0 1 1-13 0 6.5 6.5 0 1 1 13 0M7 10h6m-3-3v6',
  ZoomOutRounded:
    'M15 15l6 6M16.5 10a6.5 6.5 0 1 1-13 0 6.5 6.5 0 1 1 13 0M7 10h6',
  CloseRounded: 'M6 6l12 12M18 6 6 18',
}
function ControlIcon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}
type Point = { x: number; y: number }
const center = { x: 0, y: 0 }
const fitted = { ...center, zoom: 1 }
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y)
const midpoint = (a: Point, b: Point) => ({
  x: (a.x + b.x) / 2,
  y: (a.y + b.y) / 2,
})
const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max)

function relativePoint(event: {
  clientX: number
  clientY: number
  currentTarget: HTMLElement
}) {
  const box = event.currentTarget.getBoundingClientRect()
  return {
    x: event.clientX - box.left - box.width / 2,
    y: event.clientY - box.top - box.height / 2,
  }
}

const easing = [0.22, 1, 0.36, 1] as const
const disclosure = 'Yapay zekâ ile üretilmiş temsilî görsel'
type Props = {
  category: Category
  opener: HTMLButtonElement
  origin: string
  onClose: () => void
}

export default function GalleryViewer({
  category,
  opener,
  origin,
  onClose,
}: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const thumbnail = useRef<HTMLButtonElement>(null)
  const stage = useRef<HTMLButtonElement>(null)
  const archive = useRef<HTMLDivElement>(null)
  const scroll = useRef(0)
  const [collection, setCollection] = useState(category)
  const { photos, title, slug } = collection
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const [showAll, setShowAll] = useState(true)
  const [view, setView] = useState(fitted)
  const fingers = useRef(new Map<number, Point>())
  const start = useRef<Point | null>(null)
  const dragged = useRef(false)
  const photo = photos[index]
  const reduced = useQuietMotion()
  const present = useIsPresent()
  const wheel = useRef(-Infinity)
  const gesture = useRef<'pan' | 'pinch' | null>(null)

  // Reuse the decoded thumbnail, even with caching disabled. Using its
  // currentSrc as a CSS background could trigger a second network request.
  const selectedImage = useRef<HTMLImageElement | null>(null)
  const copyPreview = useCallback((canvas: HTMLCanvasElement | null) => {
    if (!canvas) return
    const image = selectedImage.current
    selectedImage.current = null
    if (!image?.complete || !image.naturalWidth) return
    const context = canvas.getContext('2d')
    if (!context) return
    const scale = Math.min(
      1,
      640 / Math.max(image.naturalWidth, image.naturalHeight),
    )
    canvas.width = Math.round(image.naturalWidth * scale)
    canvas.height = Math.round(image.naturalHeight * scale)
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    canvas.style.backgroundImage = 'none'
  }, [])
  const [failed, setFailed] = useState(false)
  const poster = previewUrl(photo.src, archivePreviews)
  function trackPhoto(action: string, method: string) {
    track('gallery_view', {
      location: 'gallery_viewer',
      category: slug,
      photo: String(photo.id),
      action,
      method,
    })
  }

  useLayoutEffect(() => {
    const modal = dialog.current
    if (!modal) return
    const root = document.documentElement
    const { overflow, scrollbarGutter } = root.style
    if (root.clientWidth < window.innerWidth)
      root.style.scrollbarGutter = 'stable'
    root.style.overflow = 'hidden'
    modal.showModal()
    const reset = () => setView(fitted)
    window.addEventListener('resize', reset)
    return () => {
      window.removeEventListener('resize', reset)
      modal.close()
      root.style.overflow = overflow
      root.style.scrollbarGutter = scrollbarGutter
      opener.focus({ preventScroll: true })
    }
  }, [opener])

  useLayoutEffect(() => {
    if (showAll) {
      if (archive.current) archive.current.scrollTop = scroll.current
      const selected = thumbnail.current
      if (selected) {
        selected.focus({ preventScroll: true })
        selected.scrollIntoView({ block: 'nearest', behavior: 'instant' })
      }
    } else close.current?.focus({ preventScroll: true })
  }, [showAll])

  function closeLayer() {
    if (showAll) onClose()
    else setShowAll(true)
  }

  function changeCategory(collection: Category) {
    scroll.current = 0
    if (archive.current) archive.current.scrollTop = 0
    setCollection(collection)
    setIndex(0)
  }

  function select(next: number, method?: 'keyboard' | 'swipe') {
    const target = (next + photos.length) % photos.length
    if (method) {
      track('gallery_navigate', {
        location: 'gallery_viewer',
        category: slug,
        photo: String(photo.id),
        destination: String(photos[target].id),
        method,
        action: next > index ? 'next' : next < index ? 'previous' : 'current',
      })
    }
    if (archive.current) scroll.current = archive.current.scrollTop
    fingers.current.clear()
    start.current = null
    setView(fitted)
    setFailed(false)
    setDirection(showAll || reduced ? 0 : Math.sign(next - index))
    setIndex(target)
    setShowAll(false)
  }
  // Keep the point under the fingers fixed, even with a letterboxed photo.
  function adjust(factor: number, from = center, to = from) {
    const img = stage.current?.querySelector<HTMLImageElement>(
      'span:last-child img',
    )
    if (!img?.naturalWidth) return
    const {
      clientWidth: width,
      clientHeight: height,
      naturalWidth,
      naturalHeight,
    } = img
    const fit = Math.min(width / naturalWidth, height / naturalHeight)
    setView((prev) => {
      const zoom = clamp(prev.zoom * factor, 1, 4)
      if (zoom === 1) return fitted
      const limitX = Math.max(0, (naturalWidth * fit * zoom - width) / 2)
      const limitY = Math.max(0, (naturalHeight * fit * zoom - height) / 2)
      return {
        zoom,
        x: clamp(
          to.x + ((prev.x - from.x) * zoom) / prev.zoom,
          -limitX,
          limitX,
        ),
        y: clamp(
          to.y + ((prev.y - from.y) * zoom) / prev.zoom,
          -limitY,
          limitY,
        ),
      }
    })
  }

  function pointerDown(event: PointerEvent<HTMLButtonElement>) {
    const active = fingers.current
    if (event.button !== 0 || active.size >= 2) return
    event.currentTarget.setPointerCapture(event.pointerId)
    if (active.size === 0) gesture.current = null
    const point = relativePoint(event)
    active.set(event.pointerId, point)
    start.current = active.size === 1 ? point : null
    dragged.current = active.size > 1
  }

  function pointerMove(event: PointerEvent<HTMLButtonElement>) {
    const active = fingers.current
    const prev = active.get(event.pointerId)
    if (!prev) return
    const next = relativePoint(event)
    active.set(event.pointerId, next)
    if (active.size === 2) {
      gesture.current = 'pinch'
      const [a, b] = active.values()
      const other = a === next ? b : a
      adjust(
        distance(other, next) / Math.max(1, distance(other, prev)),
        midpoint(other, prev),
        midpoint(other, next),
      )
    } else {
      if (start.current && distance(start.current, next) > 6)
        dragged.current = true
      if (view.zoom > 1) {
        if (dragged.current && !gesture.current) gesture.current = 'pan'
        adjust(1, prev, next)
      }
    }
  }

  function pointerUp(event: PointerEvent<HTMLButtonElement>) {
    if (!fingers.current.delete(event.pointerId)) return
    if (!fingers.current.size && gesture.current) {
      trackPhoto(gesture.current, 'gesture')
      gesture.current = null
    }
    if (!start.current) return
    const point = relativePoint(event)
    const dx = point.x - start.current.x
    const dy = point.y - start.current.y
    start.current = null
    if (
      photos.length > 1 &&
      view.zoom === 1 &&
      Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.4)
    ) {
      dragged.current = true
      select(index + (dx < 0 ? 1 : -1), 'swipe')
    }
  }

  function handleKey(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || showAll) return
    if (
      photos.length === 1 &&
      !event.shiftKey &&
      ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)
    )
      return
    const step = 72
    if (event.shiftKey && view.zoom > 1 && event.key.startsWith('Arrow')) {
      const x =
        event.key === 'ArrowLeft'
          ? step
          : event.key === 'ArrowRight'
            ? -step
            : 0
      const y =
        event.key === 'ArrowUp' ? step : event.key === 'ArrowDown' ? -step : 0
      if (!event.repeat) trackPhoto('pan', 'keyboard')
      adjust(1, center, { x, y })
    } else {
      switch (event.key) {
        case 'ArrowLeft':
          select(index - 1, 'keyboard')
          break
        case 'ArrowRight':
          select(index + 1, 'keyboard')
          break
        case 'Home':
          select(0, 'keyboard')
          break
        case 'End':
          select(photos.length - 1, 'keyboard')
          break
        case '+':
        case '=':
          if (!event.repeat) trackPhoto('zoom_in', 'keyboard')
          adjust(1.5)
          break
        case '-':
          if (!event.repeat) trackPhoto('zoom_out', 'keyboard')
          adjust(1 / 1.5)
          break
        case '0':
          if (!event.repeat) trackPhoto('reset', 'keyboard')
          setView(fitted)
          break
        default:
          return
      }
    }
    event.preventDefault()
  }

  const folded = `inset(${origin} round 14px)`
  const duration = reduced ? 0 : 0.34
  return (
    <dialog
      ref={dialog}
      aria-label="Uygulama fotoğrafları"
      className={styles.dialog}
      onCancel={(e) => {
        e.preventDefault()
        track(
          'gallery_close',
          showAll
            ? { location: 'gallery', category: slug, method: 'escape' }
            : {
                location: 'gallery_viewer',
                category: slug,
                photo: String(photo.id),
                method: 'escape',
              },
        )
        closeLayer()
      }}
      onKeyDown={handleKey}
    >
      <motion.div
        className={styles.viewer}
        initial={reduced ? false : { opacity: 0.2, clipPath: folded }}
        animate={{ opacity: 1, clipPath: 'inset(0px 0px 0px 0px round 0px)' }}
        exit={
          reduced
            ? { opacity: 0 }
            : {
                clipPath: folded,
                opacity: 0,
                transition: { duration: 0.26, ease: [0.65, 0, 0.74, 0] },
              }
        }
        transition={{ duration, ease: easing }}
        style={{ pointerEvents: present ? 'auto' : 'none' }}
      >
        <div
          className={styles.ambience}
          aria-hidden="true"
          style={{
            backgroundImage: poster ? `url("${poster}")` : undefined,
          }}
        />
        <div className={styles.toolbar}>
          {showAll ? (
            <GalleryFilter value={collection} onChange={changeCategory} />
          ) : (
            <span className={styles.category}>{title}</span>
          )}
          {!showAll && (
            <div className={styles.zoom}>
              <button
                type="button"
                disabled={view.zoom <= 1}
                data-umami-event="gallery_view"
                data-umami-event-location="gallery_viewer"
                data-umami-event-category={slug}
                data-umami-event-photo={photo.id}
                data-umami-event-method="button"
                data-umami-event-action="zoom_out"
                onClick={() => adjust(1 / 1.5)}
                aria-label="Uzaklaştır"
              >
                <ControlIcon name="ZoomOutRounded" />
              </button>
              <button
                type="button"
                disabled={view.zoom >= 4}
                data-umami-event="gallery_view"
                data-umami-event-location="gallery_viewer"
                data-umami-event-category={slug}
                data-umami-event-photo={photo.id}
                data-umami-event-method="button"
                data-umami-event-action="zoom_in"
                onClick={() => adjust(1.5)}
                aria-label="Yakınlaştır"
              >
                <ControlIcon name="ZoomInRounded" />
              </button>
            </div>
          )}
          <button
            ref={close}
            data-umami-event="gallery_close"
            data-umami-event-location={showAll ? 'gallery' : 'gallery_viewer'}
            data-umami-event-category={slug}
            data-umami-event-photo={showAll ? undefined : photo.id}
            data-umami-event-method="button"
            type="button"
            onClick={closeLayer}
            aria-label={
              showAll
                ? 'Galeriyi kapat'
                : 'Fotoğrafı kapat ve küçük resimlere dön'
            }
          >
            <ControlIcon name="CloseRounded" />
          </button>
        </div>

        {showAll ? (
          <div className={styles.archive} ref={archive}>
            <motion.div
              key={slug}
              className={styles.mosaic}
              data-size={Math.min(photos.length, 4)}
              initial={reduced ? false : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration, ease: easing }}
            >
              {photos.map((item, i) => (
                <button
                  type="button"
                  key={item.id}
                  style={{
                    backgroundImage: `url("${previewUrl(item.src, archivePreviews)}")`,
                  }}
                  ref={index === i ? thumbnail : undefined}
                  onClick={(event) => {
                    selectedImage.current =
                      event.currentTarget.querySelector('img')
                    select(i)
                  }}
                  data-photo={item.id}
                  data-umami-event="gallery_photo_open"
                  data-umami-event-location="gallery"
                  data-umami-event-category={slug}
                  data-umami-event-photo={item.id}
                  data-umami-event-position={i + 1}
                  data-umami-event-kind={
                    item.representative ? 'illustration' : 'original'
                  }
                >
                  {/* Use the same Next srcset without mounting a hydration effect for every thumbnail. */}
                  {/* biome-ignore lint/performance/noImgElement: getImageProps provides responsive Next images. */}
                  <img
                    {...getImageProps({
                      src: item.src,
                      width: item.width,
                      height: item.height,
                      alt: item.alt,
                      sizes: thumbnailSizes(photos.length),
                    }).props}
                    alt={item.alt}
                    onLoad={(e) => {
                      e.currentTarget.dataset.decoded = ''
                    }}
                    onError={(e) => recoverPhoto(e.currentTarget, item.src)}
                  />
                  {item.representative && (
                    <span className={styles.tag}>Temsilî görsel</span>
                  )}
                </button>
              ))}
            </motion.div>
          </div>
        ) : (
          <>
            <button
              type="button"
              ref={stage}
              className={styles.stage}
              aria-label={
                view.zoom > 1 ? 'Fotoğrafı ekrana sığdır' : 'Fotoğrafı büyüt'
              }
              aria-describedby="gallery-help"
              aria-pressed={view.zoom > 1}
              onPointerDown={pointerDown}
              onPointerMove={pointerMove}
              onPointerUp={pointerUp}
              onLostPointerCapture={(event) =>
                fingers.current.delete(event.pointerId)
              }
              onClick={(event) => {
                // Pointer drags also emit a click. Only count a real tap here.
                if (event.detail && dragged.current) return
                trackPhoto(
                  view.zoom > 1 ? 'reset' : 'zoom_in',
                  event.detail ? 'tap' : 'keyboard',
                )
                if (view.zoom > 1) setView(fitted)
                else adjust(2, event.detail ? relativePoint(event) : center)
              }}
              onWheel={(event) => {
                if (event.ctrlKey || !event.deltaY) return
                if (event.deltaY > 0 ? view.zoom <= 1 : view.zoom >= 4) return
                // One measurement for a continuous wheel gesture.
                const now = performance.now()
                if (now - wheel.current > 350)
                  trackPhoto(event.deltaY < 0 ? 'zoom_in' : 'zoom_out', 'wheel')
                wheel.current = now
                adjust(event.deltaY < 0 ? 1.15 : 1 / 1.15, relativePoint(event))
              }}
            >
              <AnimatePresence initial={false} custom={direction}>
                <motion.span
                  key={photo.id}
                  className={styles.slide}
                  initial={{ opacity: 0, x: direction * 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  variants={{
                    leaving: (d: number) => ({ x: -d * 32, opacity: 0 }),
                  }}
                  exit="leaving"
                  transition={{ duration: reduced ? 0 : 0.24, ease: easing }}
                >
                  <canvas
                    className={styles.proof}
                    inert
                    ref={copyPreview}
                    style={{ backgroundImage: `url("${poster}")` }}
                  />
                  {!failed && (
                    <Image
                      src={photo.src}
                      fetchPriority="high"
                      onErrorCapture={(e) => {
                        if (!e.currentTarget.parentElement?.nextElementSibling)
                          setFailed(true)
                      }}
                      alt={photo.alt}
                      onLoad={(e) => {
                        if (
                          !e.currentTarget.isConnected ||
                          e.currentTarget.parentElement?.nextElementSibling
                        )
                          return
                        e.currentTarget.dataset.decoded = ''
                        if (photos.length > 1 && !saveData()) {
                          const next = new window.Image()
                          next.fetchPriority = 'low'
                          next.src = photos[(index + 1) % photos.length].src
                        }
                      }}
                      unoptimized
                      fill
                      loading="eager"
                      draggable={false}
                      style={{
                        transform:
                          'translate(' +
                          view.x +
                          'px,' +
                          view.y +
                          'px) scale(' +
                          view.zoom +
                          ')',
                      }}
                    />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
            {failed && (
              <button
                type="button"
                className={styles.retry}
                data-umami-event="gallery_retry"
                data-umami-event-photo={photo.id}
                onClick={() => setFailed(false)}
              >
                Fotoğraf yüklenemedi. Tekrar dene
              </button>
            )}
            <div className={styles.navigation}>
              {photos.length > 1 && (
                <button
                  type="button"
                  data-umami-event="gallery_navigate"
                  data-umami-event-location="gallery_viewer"
                  data-umami-event-category={slug}
                  data-umami-event-photo={photo.id}
                  data-umami-event-method="button"
                  data-umami-event-action="previous"
                  data-umami-event-destination={
                    photos[(index - 1 + photos.length) % photos.length].id
                  }
                  onClick={() => select(index - 1)}
                  aria-label="Önceki fotoğraf"
                  aria-keyshortcuts="ArrowLeft"
                >
                  <ControlIcon name="ArrowBackRounded" />
                </button>
              )}
              <p aria-live="polite" aria-atomic="true">
                {photo.alt}
                {photo.representative && (
                  <span className={styles.source}>{disclosure}</span>
                )}
                <span className="sr-only">
                  . {index + 1} / {photos.length}
                </span>
              </p>
              {photos.length > 1 && (
                <button
                  type="button"
                  data-umami-event="gallery_navigate"
                  data-umami-event-location="gallery_viewer"
                  data-umami-event-category={slug}
                  data-umami-event-photo={photo.id}
                  data-umami-event-method="button"
                  data-umami-event-action="next"
                  data-umami-event-destination={
                    photos[(index + 1 + photos.length) % photos.length].id
                  }
                  onClick={() => select(index + 1)}
                  aria-label="Sonraki fotoğraf"
                  aria-keyshortcuts="ArrowRight"
                >
                  <ControlIcon name="ArrowForwardRounded" />
                </button>
              )}
            </div>
            <p id="gallery-help" className="sr-only">
              {photos.length > 1 && 'Sağ ve sol oklarla fotoğraf değiştirin. '}
              Artı ve eksiyle yakınlığı ayarlayın. Büyütülen fotoğrafta Shift ve
              ok tuşlarıyla gezinin. Sıfırla ekrana sığdırın.
            </p>
          </>
        )}
      </motion.div>
    </dialog>
  )
}
