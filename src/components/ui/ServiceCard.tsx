'use client'

import { useLinkStatus } from 'next/link'
import type { FocusEventHandler } from 'react'
import { SectionPhoto } from '@/components/ui/SectionPhoto'
import type { Service } from '@/data/constants'
import { IntentLink } from './IntentLink'
import styles from './ServiceCard.module.css'

type CardProps = {
  service: Pick<Service, 'slug' | 'cardTitle' | 'image'>
  location: 'home_services' | 'catalog'
  position: number
  onFocus?: FocusEventHandler<HTMLAnchorElement>
  onNavigate?: () => void
  near?: boolean
}

function Pending() {
  const { pending } = useLinkStatus()
  return pending ? (
    <span className={styles.pending} role="status" aria-label="Yükleniyor" />
  ) : null
}

export function ServiceCard({
  service,
  onFocus,
  onNavigate,
  near,
  location,
  position,
}: CardProps) {
  const lead = location === 'catalog' && position === 1
  const wide = (position - 1) % 5 >= 3
  const sizes =
    location === 'catalog'
      ? '(max-width:620px) 89vw, (max-width:980px) 45vw, ' +
        (wide
          ? '(max-width:1655px) 43vw, 710px'
          : '(max-width:1655px) 29vw, 467px')
      : '(max-width:680px) 86vw, (max-width:1019px) 45vw, (max-width:1655px) 29vw, 467px'
  return (
    <IntentLink
      href={`/hizmetler/${service.slug}`}
      className={styles.card}
      onFocus={onFocus}
      onNavigate={onNavigate}
      data-service={service.slug}
      data-umami-event="service_click"
      data-umami-event-location={location}
      data-umami-event-service={service.slug}
      data-umami-event-position={position}
    >
      <div className={styles.cover}>
        <SectionPhoto
          near={near}
          defer={location === 'catalog' && !lead}
          alt=""
          src={service.image}
          fill
          loading={lead ? 'eager' : 'lazy'}
          fetchPriority={lead ? 'high' : 'low'}
          sizes={sizes}
        />
        <Pending />
      </div>
      <h3>{service.cardTitle}</h3>
    </IntentLink>
  )
}
