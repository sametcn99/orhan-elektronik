'use client'

import Link from 'next/link'
import { Reveal } from '@/components/ui/Motion'
import styles from './status.module.css'

export default function PageError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className={styles.state}>
      <Reveal as="h1">Sayfa yüklenemedi</Reveal>
      <div className={styles.actions}>
        <button
          data-umami-event="error_retry"
          data-umami-event-location="page_error"
          type="button"
          onClick={reset}
        >
          Tekrar dene
        </button>
        <Link
          data-umami-event="navigation_click"
          data-umami-event-location="page_error"
          data-umami-event-destination="home"
          href="/"
        >
          Ana sayfa
        </Link>
      </div>
    </div>
  )
}
