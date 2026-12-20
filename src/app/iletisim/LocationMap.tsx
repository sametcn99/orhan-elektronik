'use client'

import 'maplibre-gl/dist/maplibre-gl.css'
import type { Map as CityMap, LngLatBounds } from 'maplibre-gl'
import { motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { track, trackTime } from '@/components/track'
import { useQuietMotion } from '@/components/ui/Motion'
import styles from './contact.module.css'
import { drawJourney, frameRoute, getJourney } from './mapJourney'
import { mapStyle } from './mapStyle'
import {
  approximate,
  destination as center,
  describeRoute,
  type Point,
} from './routeData'

const zoom = 16

// MapLibre rebuilds its attribution links as sources change.
function trackAttribution(target: EventTarget) {
  if (!(target instanceof Element)) return
  const link = target.closest<HTMLAnchorElement>('.maplibregl-ctrl-attrib a')
  if (!link) return
  track('external_click', {
    location: 'map_credits',
    destination: link.hostname + link.pathname,
  })
}

export function LocationMap() {
  const host = useRef<HTMLDivElement>(null)
  const map = useRef<CityMap | null>(null)
  const [state, setState] = useState<'loading' | 'ready' | 'offline'>('loading')
  const [start, setStart] = useState<Point>()
  const [summary, setSummary] = useState('')
  const trip = useRef<LngLatBounds | null>(null)
  const quiet = useQuietMotion()

  useEffect(() => {
    if (!window.isSecureContext || !navigator.geolocation) return
    let active = true
    // Avoid two permission prompts during development's effect replay.
    const timer = window.setTimeout(() => {
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => {
          if (active) setStart(approximate([coords.longitude, coords.latitude]))
        },
        () => {}, // The business map is the default for all permission errors.
        { enableHighAccuracy: false, maximumAge: 60000, timeout: 10000 },
      )
    }, 0)
    return () => {
      window.clearTimeout(timer)
      active = false
    }
  }, [])

  useEffect(() => {
    const city = map.current
    if (!start || state !== 'ready' || !city) return
    const requested = performance.now()
    const controller = new AbortController()
    const { signal } = controller
    // Keep the shop in view through the initial fade and marker pulse.
    // Fetch in parallel so a slower directions response adds no extra wait.
    let introTimer: number
    const intro = new Promise<void>((resolve) => {
      introTimer = window.setTimeout(resolve, 1450)
    })
    async function plot(city: CityMap, origin: Point) {
      const [route] = await Promise.all([getJourney(origin, signal), intro])
      if (signal.aborted) return
      if (!route) {
        trackTime('contact_map', 'route_failed', requested)
        return
      }
      const { LngLatBounds } = await import('maplibre-gl')
      if (signal.aborted) return
      const bounds = new LngLatBounds()
      drawJourney(city, route, bounds)
      trip.current = bounds
      setSummary(describeRoute(route))
      trackTime('contact_map', 'route_ready', requested)
    }
    plot(city, start).catch(() => {
      if (!signal.aborted) trackTime('contact_map', 'route_failed', requested)
      // A failed or cancelled directions request leaves the map usable.
    })
    return () => {
      window.clearTimeout(introTimer)
      controller.abort()
    }
  }, [state, start])

  useEffect(() => {
    const container = host.current
    if (!container) return
    const began = performance.now()
    const timed = (phase: string) => trackTime('contact_map', phase, began)
    let disposed = false
    let ready = false
    const stop = () => {
      map.current?.remove()
      map.current = null
      trip.current = null
    }
    const offline = () => {
      if (disposed) return
      disposed = true
      window.clearTimeout(timeout)
      stop()
      timed('map_offline')
      setState('offline')
    }
    const timeout = window.setTimeout(offline, 15000)
    async function mount(element: HTMLDivElement) {
      const {
        Map: MapLibre,
        Marker,
        setWorkerCount,
        setWorkerUrl,
        getVersion,
      } = await import('maplibre-gl')
      if (disposed) return
      timed('map_library')
      setWorkerCount(1)
      setWorkerUrl(`/map-worker.js?v=${getVersion()}`)
      const city = new MapLibre({
        container: element,
        style: mapStyle,
        center,
        zoom,
        minZoom: 11,
        maxZoom: 19,
        attributionControl: { compact: false },
        cooperativeGestures: true,
        dragRotate: false,
        pitchWithRotate: false,
        locale: {
          'Map.Title': 'Orhan Elektrik, Çankaya',
          'CooperativeGesturesHandler.WindowsHelpText':
            'Yakınlaştırmak için Ctrl tuşuyla birlikte kaydırın',
          'CooperativeGesturesHandler.MacHelpText':
            'Yakınlaştırmak için ⌘ tuşuyla birlikte kaydırın',
          'CooperativeGesturesHandler.MobileHelpText':
            'Haritayı iki parmakla hareket ettirin',
        },
      })
      map.current = city
      city.touchZoomRotate.disableRotation()
      // Ignore the automatic route animation, resizing and tagged map buttons.
      let gestureStart = city.getZoom()
      city.on('movestart', () => {
        gestureStart = city.getZoom()
      })
      city.on('moveend', ({ originalEvent }) => {
        if (!originalEvent) return
        const delta = city.getZoom() - gestureStart
        track('map_interaction', {
          location: 'contact_map',
          action: delta === 0 ? 'pan' : delta > 0 ? 'zoom_in' : 'zoom_out',
          method: originalEvent.type,
        })
      })
      // Only the area to the right of the glass panel is unobstructed.
      const alignMap = () => {
        const visible = element.parentElement
        if (!visible) return
        const left = Math.max(0, element.clientWidth - visible.clientWidth)
        if (city.getPadding().left !== left) city.setPadding({ left })
        if (trip.current) frameRoute(city, trip.current)
      }
      alignMap()
      city.on('resize', alignMap)
      const pin = document.createElement('div')
      pin.className = styles.pin
      pin.setAttribute('aria-hidden', 'true')
      const name = document.createElement('span')
      name.textContent = 'Orhan Elektrik'
      pin.append(name)
      new Marker({ element: pin }).setLngLat(center).addTo(city)
      city.on('error', (event) => {
        // A missing glyph or a single failed tile must not discard a usable map.
        if (
          !ready &&
          'sourceId' in event &&
          event.sourceId === 'city' &&
          !('tile' in event)
        )
          offline()
      })
      city.on('webglcontextlost', offline)
      // Wait for real roads near the shop without blocking on peripheral glyphs.
      const reveal = () => {
        if (disposed || ready || !city.getLayer('streets')) return
        const { x, y } = city.project(center)
        if (
          !city.queryRenderedFeatures(
            [
              [x - 110, y - 110],
              [x + 110, y + 110],
            ],
            { layers: ['streets'] },
          ).length
        )
          return
        timed('map_first_streets')
        city.off('render', reveal)
        window.clearTimeout(timeout)
        ready = true
        setState('ready')
        window.requestAnimationFrame(() => {
          if (!disposed) timed('map_ready')
        })
      }
      city.on('render', reveal)
      city.once('idle', () => {
        if (disposed) return
        reveal()
        if (!ready) offline()
        else timed('map_idle')
      })
    }
    mount(container).catch(offline)
    return () => {
      disposed = true
      window.clearTimeout(timeout)
      stop()
    }
  }, [])
  function reset() {
    map.current?.easeTo({
      center,
      zoom,
      pitch: 0,
      bearing: 0,
      duration: quiet ? 0 : 450,
    })
  }
  return (
    <div
      className={styles.map}
      data-status={state}
      aria-busy={state === 'loading'}
    >
      {state !== 'offline' && (
        <div className={styles.skeleton} inert={state !== 'loading'}>
          <div className={styles.pin} aria-hidden="true">
            <span />
          </div>
          <div className={styles.controls} aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className={styles.credits}>
            <a
              data-umami-event="external_click"
              data-umami-event-location="map_credits"
              data-umami-event-destination="openfreemap.org/"
              href="https://openfreemap.org/"
            >
              OpenFreeMap
            </a>{' '}
            <a
              data-umami-event="external_click"
              data-umami-event-location="map_credits"
              data-umami-event-destination="openmaptiles.org/"
              href="https://openmaptiles.org/"
            >
              © OpenMapTiles
            </a>{' '}
            Data from{' '}
            <a
              data-umami-event="external_click"
              data-umami-event-location="map_credits"
              data-umami-event-destination="www.openstreetmap.org/copyright"
              href="https://www.openstreetmap.org/copyright"
            >
              OpenStreetMap
            </a>
          </div>
        </div>
      )}
      {state === 'offline' && (
        <p className={styles.offline}>Harita şu anda yüklenemiyor.</p>
      )}
      <div
        ref={host}
        onClickCapture={(event) => trackAttribution(event.target)}
        className={styles.canvas}
        aria-hidden={state !== 'ready'}
      />
      {state === 'ready' && summary && (
        <button
          type="button"
          data-umami-event="map_interaction"
          data-umami-event-location="contact_map"
          data-umami-event-action="route"
          data-umami-event-method="button"
          className={styles.journey}
          aria-label={`Araç rotasını göster, ${summary}`}
          onClick={() => {
            if (map.current && trip.current)
              frameRoute(map.current, trip.current, 470)
          }}
        >
          <svg
            viewBox="0 0 24 24"
            width="21"
            height="21"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 16v3m18-3v3M3 10l2-5h14l2 5m-18 0h18v6H3zM1 9l2 1m20-1-2 1M6 13h2m8 0h2" />
          </svg>
          {summary}
        </button>
      )}
      {state === 'ready' && (
        <motion.div
          className={styles.controls}
          initial={quiet ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <button
            type="button"
            data-umami-event="map_interaction"
            data-umami-event-location="contact_map"
            data-umami-event-action="zoom_in"
            data-umami-event-method="button"
            onClick={() => map.current?.zoomIn()}
            aria-label="Haritayı yakınlaştır"
          >
            +
          </button>
          <button
            type="button"
            data-umami-event="map_interaction"
            data-umami-event-location="contact_map"
            data-umami-event-action="zoom_out"
            data-umami-event-method="button"
            onClick={() => map.current?.zoomOut()}
            aria-label="Haritayı uzaklaştır"
          >
            −
          </button>
          <button
            type="button"
            data-umami-event="map_interaction"
            data-umami-event-location="contact_map"
            data-umami-event-action="recenter"
            data-umami-event-method="button"
            onClick={reset}
            aria-label="İşletmeye ortala"
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="7.8" />
              <circle cx="12" cy="12" r="2.7" />
              <path d="M12 1v4m0 14v4M1 12h4m14 0h4" />
            </svg>
          </button>
        </motion.div>
      )}
    </div>
  )
}
