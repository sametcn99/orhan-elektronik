'use client'

import { type FocusEvent, useLayoutEffect, useRef, useState } from 'react'
import { useSectionPhotos } from '@/components/ui/SectionPhoto'
import { HEADER_HEIGHT, sectionIds } from '@/data/constants'
import { services } from '@/data/serviceCards'
import { ServiceCard } from '../ui/ServiceCard'
import styles from './ServicesSection.module.css'
import { bindServiceSwipe } from './serviceSwipe'

// Keep the catalog independent of the order used to lead into the gallery.
const order = [
  'bakim-ve-tamir',
  'garantili-servis',
  'guvenlik-sistemleri',
  'interkom-ve-diafon',
  'uydu-ve-iptv',
  'yapisal-kablolama-ve-altyapi',
  'elektrik-panolar-ve-salt',
  'akilli-bina-otomasyonu-knx',
  'enerji-verimliligi-danismanlik',
  'anahtar-priz-ve-aydinlatma',
]
const orderedServices = [...services].sort(
  (a, b) => order.indexOf(a.slug) - order.indexOf(b.slug),
)

export function ServicesSection() {
  // On touch screens the section sits immediately under the first frame.
  // Wait until the visitor actually starts leaving the hero.
  const { section, near } = useSectionPhotos('-1px')
  const stage = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const travel = useRef(0)

  const [inRange, setInRange] = useState<Set<number>>(() => new Set([0, 1]))
  useLayoutEffect(() => {
    const root = section.current
    const panel = stage.current
    const row = track.current
    if (!root || !panel || !row) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const singleCard = window.matchMedia('(max-width: 680px)')
    let unbindSwipe: (() => void) | undefined
    let lastOffset = -1
    let inset = 0
    let frame = 0
    let disposed = false
    function render() {
      frame = 0
      if (!travel.current || !root || !row) return
      const offset = Math.min(
        travel.current,
        Math.max(0, HEADER_HEIGHT - root.getBoundingClientRect().top),
      )
      if (offset === lastOffset) return
      lastOffset = offset
      row.style.transform = `translate3d(${-offset}px,0,0)`
      // Only fade an edge once a card actually extends beyond the screen.
      root.toggleAttribute('data-clip-left', offset > inset)
      root.toggleAttribute('data-clip-right', travel.current - offset > inset)
    }

    const measure = () => {
      if (disposed) return
      // Use a flowing grid for short windows, zoom, and reduced motion.
      const enabled = !motion.matches && window.innerHeight >= 540
      root.toggleAttribute('data-sticky', enabled)
      const last = row.lastElementChild
      const distance =
        enabled && last
          ? last.getBoundingClientRect().right -
            row.getBoundingClientRect().right
          : 0
      if (
        distance <= 0 ||
        panel.offsetHeight > window.innerHeight - HEADER_HEIGHT + 1
      ) {
        root.removeAttribute('data-sticky')
        root.removeAttribute('data-clip-left')
        root.removeAttribute('data-clip-right')
        root.style.removeProperty('height')
        row.style.removeProperty('transform')
        lastOffset = -1
        unbindSwipe?.()
        unbindSwipe = undefined
        travel.current = 0
        return
      }
      inset = (panel.clientWidth - row.clientWidth) / 2
      lastOffset = -1
      if (
        distance !== travel.current ||
        singleCard.matches !== Boolean(unbindSwipe)
      ) {
        unbindSwipe?.()
        unbindSwipe = singleCard.matches
          ? bindServiceSwipe(root, row, distance)
          : undefined
      }
      travel.current = distance
      // Sticky ends when the last image reaches the right content margin.
      root.style.height = `${panel.offsetHeight + distance}px`
      render()
    }
    const onScroll = () => {
      if (travel.current && !frame) frame = requestAnimationFrame(render)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(panel)
    observer.observe(row)
    measure()
    // Hydration changes the height of the service list. Align deep links only
    // after the scroll distance is known, including a return from a detail.
    const restore = requestAnimationFrame(() => {
      const { orhanService, ...state } = window.history.state ?? {}
      const cards = Array.from(row.querySelectorAll('a'))
      const selected = cards.find((a) => a.dataset.service === orhanService)
      if (selected) {
        window.history.replaceState(state, '')
        if (travel.current) {
          window.scrollBy({
            top:
              root.getBoundingClientRect().top -
              HEADER_HEIGHT +
              Math.min(travel.current, selected.offsetLeft),
            behavior: 'instant',
          })
          render()
        } else {
          selected.scrollIntoView({ block: 'center', behavior: 'instant' })
        }
        selected.focus({ preventScroll: true })
        return
      }
      const anchor = window.location.hash.slice(1)
      if (Object.values(sectionIds).includes(anchor)) {
        document.getElementById(anchor)?.scrollIntoView()
      }
    })
    const cards = Array.from(row.children)
    const preload = new IntersectionObserver(
      (entries) => {
        const indexes = entries
          .filter((e) => e.isIntersecting)
          .map((e) => cards.indexOf(e.target))
        if (!indexes.length) return
        setInRange((previous) => new Set([...previous, ...indexes]))
        for (const index of indexes) preload.unobserve(cards[index])
      },
      { root: panel, rootMargin: '0px 50%' },
    )
    for (const card of cards) preload.observe(card)
    const visibility = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.toggleAttribute(
            'data-peek',
            entry.intersectionRatio < 0.35,
          )
        }
      },
      { threshold: 0.35 },
    )
    for (const card of row.children) visibility.observe(card)
    document.fonts.ready.then(measure)
    motion.addEventListener('change', measure)
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      disposed = true
      unbindSwipe?.()
      observer.disconnect()
      preload.disconnect()
      visibility.disconnect()
      cancelAnimationFrame(restore)
      motion.removeEventListener('change', measure)
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [section])

  function revealFocusedCard(event: FocusEvent<HTMLAnchorElement>) {
    const card = event.target
    const root = section.current
    const row = track.current
    if (!root || !row || !card.matches(':focus-visible')) return
    // Focus can scroll the document before the next transform is painted.
    requestAnimationFrame(() => {
      if (!travel.current || document.activeElement !== card) return
      const shift = HEADER_HEIGHT - root.getBoundingClientRect().top
      const left = card.offsetLeft
      if (
        shift < 0 ||
        shift > travel.current ||
        left < shift - 1 ||
        left + card.offsetWidth > shift + row.clientWidth + 1
      ) {
        window.scrollBy({
          top: Math.min(travel.current, left) - shift,
          behavior: 'instant',
        })
      }
    })
  }

  return (
    <section
      className={styles.services}
      ref={section}
      id={sectionIds.services}
      aria-labelledby="service-heading"
    >
      <div className={styles.stage} ref={stage}>
        <div className="site-width">
          <h2 id="service-heading" className="section-title">
            Profesyonel Elektrik Çözümleri
          </h2>
          <div className={styles.track} ref={track}>
            {orderedServices.map((service, index) => (
              <ServiceCard
                key={service.slug}
                service={service}
                location="home_services"
                position={index + 1}
                near={near && inRange.has(index)}
                onFocus={revealFocusedCard}
                onNavigate={() => {
                  window.history.replaceState(
                    {
                      ...window.history.state,
                      orhanService: service.slug,
                    },
                    '',
                    window.location.pathname + window.location.search,
                  )
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
