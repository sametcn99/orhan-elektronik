import { DirectionsLink } from '@/components/ui/DirectionsLink'
import { businessInfo } from '@/config/site'
import { contactInfo, sectionIds } from '@/data/constants'
import styles from './Footer.module.css'

export function ContactSection() {
  const { streetAddress, addressLocality, addressRegion } = businessInfo.address
  return (
    <section
      className={styles.contact}
      id={sectionIds.contact}
      aria-label="İletişim"
    >
      <div className={styles.channels}>
        <a
          className={styles.phone}
          href={contactInfo.tel}
          data-contact-phone=""
          data-umami-event="call_click"
          data-umami-event-location="footer"
        >
          {contactInfo.phone}
        </a>
        <a
          href={contactInfo.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.whatsapp}
          data-umami-event="social_click"
          data-umami-event-platform="whatsapp"
          data-umami-event-location="footer_whatsapp"
        >
          WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </div>
      <DirectionsLink
        className={styles.address}
        aria-label={`${contactInfo.address} adresini haritada aç`}
        data-umami-event="address_click"
        data-umami-event-location="footer"
      >
        {streetAddress}
        <br />
        {addressLocality}, {addressRegion} <span aria-hidden="true">↗</span>
      </DirectionsLink>
    </section>
  )
}
