'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { track } from '@/components/track'
import { HomeSectionLink } from '@/components/ui/HomeSectionLink'
import { IntentLink } from '@/components/ui/IntentLink'
import { Logo } from '@/components/ui/Logo'
import { contactInfo, sectionIds } from '@/data/constants'
import { services } from '@/data/serviceCards'
import styles from './Header.module.css'

type MenuLocation = 'header' | 'mobile_menu'

const shortcutCount = 3
function menuOrder(index: number) {
  return { '--menu-index': index } as CSSProperties
}

export function Header() {
  const pathname = usePathname()
  const home = pathname === '/'
  const [atTop, setAtTop] = useState(true)
  const [phoneVisible, setPhoneVisible] = useState(false)
  const menu = useRef<HTMLDetailsElement>(null)
  const menuBody = useRef<HTMLDivElement>(null)
  const catalog = useRef<HTMLDetailsElement>(null)
  const [expanded, setExpanded] = useState(false)
  const menuTimer = useRef<number | undefined>(undefined)
  const overHero = home && atTop && !expanded

  function syncExpanded() {
    setExpanded(Boolean(menu.current?.open || catalog.current?.open))
  }

  function cancelTimer() {
    window.clearTimeout(menuTimer.current)
  }

  function revealCatalog() {
    cancelTimer()
    menuTimer.current = window.setTimeout(() => {
      if (!catalog.current || catalog.current.open) return
      catalog.current.open = true
      track('menu_toggle', {
        location: 'header',
        menu: 'services',
        action: 'open',
        method: 'hover',
      })
      syncExpanded()
    }, 100)
  }

  function dismissCatalog() {
    cancelTimer()
    menuTimer.current = window.setTimeout(() => {
      const panel = catalog.current
      if (panel && !panel.querySelector('a:focus-visible')) panel.open = false
    }, 160)
  }

  useLayoutEffect(() => {
    if (!expanded || !menu.current?.open) return
    if (menuBody.current) menuBody.current.scrollTop = 0
    const background = document.querySelectorAll<HTMLElement>(
      'body > :is(main, footer, .skip-to-content):not([inert])',
    )
    for (const element of background) element.inert = true
    return () => {
      for (const element of background) element.inert = false
    }
  }, [expanded])

  useEffect(() => {
    function close() {
      window.clearTimeout(menuTimer.current)
      if (menu.current) menu.current.open = false
      if (catalog.current) catalog.current.open = false
      setExpanded(false)
    }
    function onKey(e: KeyboardEvent) {
      if (e.key !== 'Escape') return
      window.clearTimeout(menuTimer.current)
      const active = catalog.current?.open ? catalog.current : menu.current
      if (active?.open) {
        const mobile = active === menu.current
        track('menu_toggle', {
          location: mobile ? 'mobile_menu' : 'header',
          menu: mobile ? 'main' : 'services',
          method: 'escape',
          action: 'close',
        })
        active.open = false
        active.querySelector('summary')?.focus()
      }
    }
    function outside(e: Event) {
      const target = e.target as Node
      if (
        menu.current?.open &&
        !menu.current.closest('header')?.contains(target)
      )
        menu.current.open = false
      if (catalog.current?.open && !catalog.current.contains(target))
        catalog.current.open = false
    }
    function chosen(e: MouseEvent) {
      if (e.target instanceof Element && e.target.closest('a')) close()
    }
    const hero = document.getElementById(sectionIds.hero)?.firstElementChild
    function sync() {
      setAtTop(
        hero ? hero.getBoundingClientRect().top >= -32 : window.scrollY < 32,
      )
    }
    const compact = window.matchMedia(
      '(max-width: 1024px), (max-width: 1440px) and (pointer: coarse)',
    )
    compact.addEventListener('change', close)
    close()
    sync()
    setPhoneVisible(false)
    const observer = new IntersectionObserver(
      (entries) => setPhoneVisible(entries[0].isIntersecting),
      { rootMargin: '-72px 0px 0px' },
    )
    const directNumber = document.querySelector('[data-contact-phone]')
    if (directNumber) observer.observe(directNumber)
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    document.addEventListener('keydown', onKey)
    document.addEventListener('focusin', outside)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('click', chosen)
    return () => {
      window.clearTimeout(menuTimer.current)
      compact.removeEventListener('change', close)
      observer.disconnect()
      window.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('click', chosen)
    }
  }, [pathname])

  const servicesLink = (location: MenuLocation) => (
    <Link
      href="/hizmetler"
      style={location === 'mobile_menu' ? menuOrder(0) : undefined}
      data-umami-event="navigation_click"
      data-umami-event-location={location}
      data-umami-event-destination="services"
      aria-current={pathname === '/hizmetler' ? 'page' : undefined}
    >
      Hizmetlerimiz
    </Link>
  )
  const navigation = (location: MenuLocation) => (
    <>
      <HomeSectionLink
        style={location === 'mobile_menu' ? menuOrder(1) : undefined}
        data-umami-event="navigation_click"
        data-umami-event-location={location}
        data-umami-event-destination="gallery"
        section={sectionIds.gallery}
      >
        Galeri
      </HomeSectionLink>
      <IntentLink
        href="/iletisim"
        style={location === 'mobile_menu' ? menuOrder(2) : undefined}
        data-umami-event="navigation_click"
        data-umami-event-location={location}
        data-umami-event-destination="contact"
        aria-current={pathname === '/iletisim' ? 'page' : undefined}
      >
        İletişim
      </IntentLink>
    </>
  )
  const allServices = (location: MenuLocation) =>
    services.map(({ slug, cardTitle }, index) => (
      <IntentLink
        key={slug}
        style={menuOrder(
          location === 'mobile_menu' ? shortcutCount + index : index,
        )}
        data-umami-event="service_click"
        data-umami-event-location={location}
        data-umami-event-service={slug}
        data-umami-event-position={index + 1}
        href={`/hizmetler/${slug}`}
        aria-current={pathname === `/hizmetler/${slug}` ? 'page' : undefined}
      >
        {cardTitle}
      </IntentLink>
    ))
  return (
    <header
      className={styles.header}
      data-home={home}
      data-transparent={overHero}
    >
      <div className={`site-width ${styles.bar}`}>
        <Logo location="header" light={overHero} />
        <nav className={styles.desktop} aria-label="Ana menü">
          <div
            className={styles.services}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') revealCatalog()
            }}
            onPointerDown={cancelTimer}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') dismissCatalog()
            }}
          >
            {servicesLink('header')}
            <details
              ref={catalog}
              className={styles.catalog}
              style={{ '--menu-last': services.length - 1 } as CSSProperties}
              onToggle={syncExpanded}
            >
              <summary
                data-umami-event="menu_toggle"
                data-umami-event-location="header"
                data-umami-event-menu="services"
                data-umami-event-action={expanded ? 'close' : 'open'}
                data-umami-event-method="button"
                aria-label="Hizmet listesini aç veya kapat"
              >
                <svg
                  viewBox="0 0 20 20"
                  width="16"
                  height="16"
                  aria-hidden="true"
                >
                  <path
                    d="m5 8 5 5 5-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  />
                </svg>
              </summary>
              <div className={styles.sheet}>{allServices('header')}</div>
            </details>
          </div>
          {navigation('header')}
        </nav>
        {pathname !== '/iletisim' && (
          <a
            className={styles.tel}
            href={contactInfo.tel}
            aria-label={`Telefonla ara ${contactInfo.phone}`}
            data-hidden={phoneVisible}
            data-umami-event="call_click"
            data-umami-event-location="header"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.7"
            >
              <path d="M4 3h3a2 2 0 0 1 2 1.6l.7 3.2a2 2 0 0 1-.6 1.9l-1.3 1.1a15.4 15.4 0 0 0 5.5 5.5l1.1-1.3a2 2 0 0 1 1.9-.6l3.1.7a2 2 0 0 1 1.6 2v3A1.9 1.9 0 0 1 19 22C10.2 21 3 13.7 2 5a1.9 1.9 0 0 1 2-2Z" />
            </svg>
            <span>{contactInfo.phone}</span>
          </a>
        )}
        <details
          id="mobile-menu"
          ref={menu}
          className={styles.mobile}
          style={
            {
              '--menu-last': shortcutCount + services.length - 1,
            } as CSSProperties
          }
          onToggle={syncExpanded}
        >
          <summary
            data-umami-event="menu_toggle"
            data-umami-event-location="mobile_menu"
            data-umami-event-menu="main"
            data-umami-event-action={expanded ? 'close' : 'open'}
            data-umami-event-method="button"
            aria-label="Menüyü aç veya kapat"
          >
            <span />
          </summary>
          <nav aria-label="Mobil menü" className={styles.fullscreen}>
            <div ref={menuBody} className={styles.menuBody}>
              <div className={styles.shortcuts}>
                {servicesLink('mobile_menu')}
                {navigation('mobile_menu')}
              </div>
              <div className={styles.mobileServices}>
                {allServices('mobile_menu')}
              </div>
            </div>
          </nav>
        </details>
      </div>
    </header>
  )
}
