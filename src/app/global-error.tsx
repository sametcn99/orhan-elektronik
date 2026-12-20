'use client'

import { Umami } from '@/components/Umami'
import { Reveal } from '@/components/ui/Motion'
import { SITE_NAME } from '@/config/site'
import styles from './status.module.css'

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="tr">
      <head>
        <title>{`Site yüklenemedi | ${SITE_NAME}`}</title>
      </head>
      <body className={styles.global}>
        <Umami />
        <main className={styles.state}>
          <Reveal as="h1">Site yüklenemedi</Reveal>
          <div className={styles.actions}>
            <button
              data-umami-event="error_retry"
              data-umami-event-location="global_error"
              type="button"
              onClick={reset}
            >
              Tekrar dene
            </button>
            <a
              data-umami-event="navigation_click"
              data-umami-event-location="global_error"
              data-umami-event-destination="home"
              href="/"
            >
              Ana sayfa
            </a>
          </div>
        </main>
      </body>
    </html>
  )
}
