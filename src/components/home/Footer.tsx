'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { HomeSectionLink } from '@/components/ui/HomeSectionLink'
import { IntentLink } from '@/components/ui/IntentLink'
import { Logo } from '@/components/ui/Logo'
import { SOCIAL_LINKS } from '@/config/site'
import { sectionIds } from '@/data/constants'
import { ContactSection } from './ContactSection'
import styles from './Footer.module.css'

export function Footer() {
  const pathname = usePathname()
  return (
    <footer className={styles.footer}>
      <div className="site-width">
        {pathname !== '/iletisim' && <ContactSection />}
        <div className={styles.links}>
          <Logo light location="footer" />
          <nav aria-label="Alt menü">
            <Link
              data-umami-event="navigation_click"
              data-umami-event-location="footer"
              data-umami-event-destination="services"
              href="/hizmetler"
            >
              Hizmetlerimiz
            </Link>
            <HomeSectionLink
              data-umami-event="navigation_click"
              data-umami-event-location="footer"
              data-umami-event-destination="gallery"
              section={sectionIds.gallery}
            >
              Galeri
            </HomeSectionLink>
            <IntentLink
              data-umami-event="navigation_click"
              data-umami-event-location="footer"
              data-umami-event-destination="contact"
              href="/iletisim"
            >
              İletişim
            </IntentLink>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="social_click"
              data-umami-event-location="footer_instagram"
              data-umami-event-platform="instagram"
            >
              Instagram <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Orhan Elektrik Elektronik</span>
          <Link
            data-umami-event="navigation_click"
            data-umami-event-location="footer"
            data-umami-event-destination="privacy"
            href="/gizlilik-politikasi"
          >
            Gizlilik politikası
          </Link>
          <a
            href="https://sametcc.me"
            target="_blank"
            rel="noopener noreferrer"
            data-umami-event="external_click"
            data-umami-event-location="footer_developer"
            data-umami-event-destination="sametcc.me"
          >
            sametcc.me
          </a>
        </div>
      </div>
    </footer>
  )
}
