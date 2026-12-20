import { IntentLink } from '@/components/ui/IntentLink'
import { services } from '@/data/services'
import styles from '../services.module.css'

const catalog = new Map(services.map((service) => [service.slug, service]))

export function RelatedServices({ slugs }: { slugs: string[] }) {
  return (
    <nav aria-labelledby="other-services" className={styles.related}>
      <h2 id="other-services" className={styles.heading}>
        İlgili hizmetler
      </h2>
      <ul>
        {slugs.map((slug, index) => {
          const service = catalog.get(slug)
          if (!service) return null
          return (
            <li key={service.slug}>
              <IntentLink
                data-umami-event="service_click"
                data-umami-event-location="related_services"
                data-umami-event-service={service.slug}
                data-umami-event-position={index + 1}
                href={`/hizmetler/${service.slug}`}
              >
                {service.cardTitle}
                <span aria-hidden="true">→</span>
              </IntentLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
