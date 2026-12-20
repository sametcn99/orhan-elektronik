import type { Metadata } from 'next'
import { ContactPageJsonLd } from '@/components/seo/JsonLd'
import { SITE_NAME, SITE_URL } from '@/config/site'
import { contactInfo } from '@/data/constants'
import desktop from '../../../public/ankara-map-skeleton.webp'
import mobile from '../../../public/ankara-map-skeleton-mobile.webp'

const description = `${SITE_NAME} iletişim bilgileri. Çankaya, Ankara’daki işletmemize ${contactInfo.phone} numarasından telefonla veya WhatsApp üzerinden ulaşabilirsiniz.`

export const metadata: Metadata = {
  title: 'İletişim',
  description,
  keywords: [
    'Orhan Elektrik iletişim',
    'Ankara elektrikçi telefon',
    'Ankara elektrik hizmet telefonu',
    'elektrik acil yardım Ankara',
    'Çankaya elektrikçi',
  ],
  alternates: {
    canonical: `${SITE_URL}/iletisim`,
  },
  openGraph: {
    title: `İletişim | ${SITE_NAME}`,
    description,
    url: `${SITE_URL}/iletisim`,
    type: 'website',
    locale: 'tr_TR',
    siteName: SITE_NAME,
  },
  twitter: {
    card: 'summary_large_image',
    title: `İletişim | ${SITE_NAME}`,
    description,
  },
}

export default function IletisimLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <link
        rel="preconnect"
        href="https://tiles.openfreemap.org"
        crossOrigin="anonymous"
      />
      <link
        rel="preload"
        as="fetch"
        href="https://tiles.openfreemap.org/planet"
        crossOrigin="anonymous"
      />
      <link
        rel="preload"
        as="image"
        href={mobile.src}
        media="(max-width: 830px) and (min-height: 541px) and (max-height: 980px), (max-width: 559px) and (max-height: 980px)"
      />
      <link
        rel="preload"
        as="image"
        href={desktop.src}
        media="(width > 830px), (height > 980px), (height < 541px) and (width > 559px)"
      />
      <ContactPageJsonLd />
      {children}
    </>
  )
}
