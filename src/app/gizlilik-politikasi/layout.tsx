import type { Metadata } from 'next'
import { SITE_NAME, SITE_URL } from '@/config/site'

const title = `Gizlilik Politikası | ${SITE_NAME}`
const description =
  'Orhan Elektrik Elektronik gizlilik politikası. Kişisel verilerinizin nasıl toplandığı, kullanıldığı ve korunduğu hakkında bilgi edinin.'
const images = [{ url: `${SITE_URL}/opengraph-image`, alt: SITE_NAME }]
export const metadata: Metadata = {
  title: 'Gizlilik Politikası',
  description,
  alternates: {
    canonical: `${SITE_URL}/gizlilik-politikasi`,
  },
  openGraph: {
    title,
    description,
    images,
    url: `${SITE_URL}/gizlilik-politikasi`,
    type: 'website',
    locale: 'tr_TR',
    siteName: SITE_NAME,
  },
  twitter: { card: 'summary_large_image', title, description, images },
  robots: {
    index: true,
    follow: true,
  },
}

export default function GizlilikPolitikasiLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
