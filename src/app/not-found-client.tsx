import Link from 'next/link'
import { Reveal } from '@/components/ui/Motion'
import styles from './status.module.css'

export default function MissingPage() {
  return (
    <div className={styles.state}>
      <svg
        viewBox="0 0 720 208"
        fill="none"
        aria-hidden="true"
        className={styles.cable}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <g stroke="currentColor" strokeWidth="9">
          <path d="M6 146c79 0 97-110 39-110-60 0-30 149 117 110 33-9 57-41 95-41" />
          <path d="M714 62c-79 0-97 110-39 110 60 0 30-149-117-110-33 9-57 41-95 41" />
          <path d="M326 90h28m-28 30h28" stroke="var(--copper)" />
        </g>
        <path
          d="M249 94h22c10-21 24-25 47-25h8v72h-8c-23 0-37-4-47-25h-22zM471 94h-18c-7-17-21-24-42-24h-15v70h15c21 0 35-7 42-24h18z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="5"
        />
        <path d="M311 79v52m100-52v52" stroke="var(--amber)" strokeWidth="4" />
      </svg>
      <Reveal as="h1">Sayfa bulunamadı</Reveal>
      <p>Bu sayfa taşınmış veya kaldırılmış olabilir.</p>
      <nav className={styles.actions} aria-label="Siteye dönüş">
        <Link
          data-umami-event="navigation_click"
          data-umami-event-location="not_found"
          data-umami-event-destination="home"
          href="/"
        >
          Ana sayfa
        </Link>
        <Link
          data-umami-event="navigation_click"
          data-umami-event-location="not_found"
          data-umami-event-destination="services"
          href="/hizmetler"
        >
          Hizmetlerimiz
        </Link>
      </nav>
    </div>
  )
}
