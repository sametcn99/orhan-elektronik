'use client'

import { usePathname } from 'next/navigation'
import { use, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { trackTime } from '@/components/track'
import styles from './PageTransition.module.css'

type PageChange = { from: string; back: boolean; covered: Promise<void> }
type Destination = { path: string; traverse: boolean }

function entryIndex() {
  return window.navigation?.currentEntry?.index ?? history.state?.orhanIndex
}

function markEntry(): number {
  const index = entryIndex()
  if (typeof index === 'number') return index
  // Older browsers lack navigation.currentEntry. Preserve the router's state.
  const stamp = Date.now()
  history.replaceState({ ...history.state, orhanIndex: stamp }, '')
  return stamp
}

export function PageTransition() {
  const started = useRef<number | null>(null)
  const path = usePathname()
  const curtain = useRef<HTMLDivElement>(null)
  const [pageChange, setPageChange] = useState<PageChange | null>(null)
  // Fetch immediately. Hold only the new route's commit until the screen is covered,
  // including synchronous back/forward restores from the router cache.
  const covering = pageChange?.from === path
  if (pageChange && !covering) use(pageChange.covered)

  useLayoutEffect(() => {
    const element = curtain.current
    if (!element) return
    if (started.current !== null)
      trackTime('navigation', 'commit', started.current)
    const origin = markEntry()
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let fallback: number | undefined
    function reset() {
      window.clearTimeout(fallback)
      started.current = null
      setPageChange(null)
    }
    function begin(event: Event) {
      started.current = performance.now()
      const next = (event as CustomEvent<Destination>).detail
      if (!element || reduced.matches || next.path === path) {
        reset()
        return
      }
      // The service detail's back link is a normal push to its parent.
      const back = next.traverse
        ? (entryIndex() ?? -1) < origin
        : path.startsWith('/hizmetler/') && next.path === '/hizmetler'
      // The microtask sees the CSS transition created by the synchronous update.
      // A cancelled animation (e.g. reduced motion toggled) releases the route too.
      const covered = Promise.resolve().then(async () => {
        await Promise.allSettled(element.getAnimations().map((a) => a.finished))
      })
      flushSync(() => setPageChange({ from: path, back, covered }))
      // Don't leave a blank screen if a navigation never commits.
      window.clearTimeout(fallback)
      fallback = window.setTimeout(reset, 5000)
    }
    element.addEventListener('route-start', begin)
    window.addEventListener('pageshow', reset)
    return () => {
      window.clearTimeout(fallback)
      element.removeEventListener('route-start', begin)
      window.removeEventListener('pageshow', reset)
    }
  }, [path])

  return (
    <div
      id="route-curtain"
      ref={curtain}
      className={styles.curtain}
      onTransitionEnd={(event) => {
        if (
          event.propertyName === 'transform' &&
          !covering &&
          started.current !== null
        ) {
          trackTime(
            'navigation',
            pageChange?.back ? 'back_visible' : 'page_visible',
            started.current,
          )
          started.current = null
        }
      }}
      data-path={path}
      data-cover={covering}
      data-back={pageChange?.back}
      aria-hidden="true"
    />
  )
}
