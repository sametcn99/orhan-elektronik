import type { Metadata } from 'next'
import { SITE_NAME, SITE_URL } from '@/config/site'

const title = `Hizmetlerimiz | ${SITE_NAME}`
const description =
  'Ankara’da evler ve iş yerleri için elektrik tesisatı, kamera ve alarm kurulumu, akıllı bina otomasyonu, aydınlatma, bakım ve onarım hizmetleri.'
const url = `${SITE_URL}/hizmetler`

export const metadata: Metadata = {
  title: 'Hizmetlerimiz',
  description,
  keywords: [
    'Ankara Elektrik Hizmetleri',
    'CCTV Kamera Kurulumu Ankara',
    'Akıllı Bina Otomasyonu',
    'KNX Ankara',
    'Elektrik Bakım ve Tamir',
    'Uydu ve IPTV Çözümleri',
    'Yapısal Kablolama Ankara',
    'Elektrik Pano ve Şalt',
    'Güvenlik Sistemleri Ankara',
    'İnterkom ve Diafon',
    'Enerji Verimliliği Danışmanlık',
    'Anahtar Priz Aydınlatma',
  ],
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    type: 'website',
    locale: 'tr_TR',
    siteName: SITE_NAME,
  },
  twitter: { card: 'summary_large_image', title, description },
}

export default function HizmetlerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
