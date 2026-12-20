import type { Metadata } from 'next'
import BrandsSection from '@/components/home/BrandsSection'
import { GallerySection } from '@/components/home/GallerySection'
import { HeroSection } from '@/components/home/HeroSection'
import { InstagramSection } from '@/components/home/InstagramSection'
import { ServicesSection } from '@/components/home/ServicesSection'
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/config/site'

export const metadata: Metadata = {
  title: `${SITE_NAME} - Ankara Elektrik`,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    title: `${SITE_NAME} - Ankara Elektrik`,
    description: SITE_DESCRIPTION,
    url: `${SITE_URL}/`,
    type: 'website',
    locale: 'tr_TR',
    siteName: SITE_NAME,
  },
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <GallerySection />
      <InstagramSection />
      <BrandsSection />
    </>
  )
}
