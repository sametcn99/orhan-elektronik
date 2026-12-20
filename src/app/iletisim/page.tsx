import { BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import { DirectionsLink } from '@/components/ui/DirectionsLink'
import { Reveal } from '@/components/ui/Motion'
import { businessInfo } from '@/config/site'
import { contactInfo } from '@/data/constants'
import styles from './contact.module.css'
import { LocationMap } from './LocationMap'

function OutsideLinkMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      width="20"
      height="20"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 16 16 4M5 4h11v11" />
    </svg>
  )
}

export default function ContactPage() {
  const hours = businessInfo.openingHoursSpecification[0]
  return (
    <>
      <BreadcrumbJsonLd
        path="/iletisim"
        items={[{ name: 'İletişim', href: '/iletisim' }]}
      />
      <section className={styles.contact} aria-labelledby="contact-heading">
        <Reveal className={styles.copy}>
          <h1 id="contact-heading">İletişim</h1>
          <div className={styles.channels}>
            <a
              className={styles.phone}
              href={contactInfo.tel}
              data-umami-event="call_click"
              data-umami-event-location="contact_page"
            >
              {contactInfo.phone}
            </a>
            <a
              className={styles.message}
              href={contactInfo.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="social_click"
              data-umami-event-platform="whatsapp"
              data-umami-event-location="contact_page_whatsapp"
            >
              WhatsApp <OutsideLinkMark />
            </a>
          </div>

          <dl className={styles.details}>
            <div>
              <dt>Çalışma saatleri</dt>
              <dd>
                Pazartesi – Cumartesi{' '}
                <span>
                  <time dateTime={hours.opens}>{hours.opens}</time> –{' '}
                  <time dateTime={hours.closes}>{hours.closes}</time>
                </span>
              </dd>
            </div>
            <div>
              <dt>Adres</dt>
              <dd>
                <DirectionsLink
                  className={styles.address}
                  data-umami-event="address_click"
                  data-umami-event-location="contact_page"
                >
                  {businessInfo.address.streetAddress}
                  <br />
                  {businessInfo.address.addressLocality},{' '}
                  {businessInfo.address.addressRegion}
                </DirectionsLink>
              </dd>
            </div>
          </dl>
          <div className={styles.directions}>
            <DirectionsLink
              data-umami-event="address_click"
              data-umami-event-location="directions"
            >
              Yol tarifi al <OutsideLinkMark />
            </DirectionsLink>
            <DirectionsLink
              alternate
              data-umami-event="address_click"
              data-umami-event-location="other_directions"
            />
          </div>
        </Reveal>
        <LocationMap />
      </section>
    </>
  )
}
