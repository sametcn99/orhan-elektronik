import { sectionIds } from '@/data/constants'
import { HomeSectionLink } from './HomeSectionLink'
import styles from './Logo.module.css'

export function Logo({
  light = false,
  location,
}: {
  light?: boolean
  location: 'header' | 'footer'
}) {
  return (
    <HomeSectionLink
      section={sectionIds.hero}
      data-umami-event="navigation_click"
      data-umami-event-location={location}
      data-umami-event-destination="logo"
      aria-label="ORHAN ELEKTRİK ELEKTRONİK ana sayfa"
      className={styles.logo}
      data-light={light}
    >
      <svg
        width="44"
        height="44"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M46 24A22 22 0 1 0 24 46M7 29A18 18 0 1 1 13 38" />
        <circle cx="24" cy="24" r="12" />
        <circle cx="24" cy="24" r="8" />
        <circle cx="24" cy="24" r="4" />
      </svg>
      <span>
        ORHAN <small>ELEKTRİK ELEKTRONİK</small>
      </span>
    </HomeSectionLink>
  )
}
