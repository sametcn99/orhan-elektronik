import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/config/site'
import { services } from '../data/services'

export default function sitemap(): MetadataRoute.Sitemap {
  const servicePages = services.map((service) => ({
    url: `${SITE_URL}/hizmetler/${service.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  return [
    {
      url: SITE_URL,
      changeFrequency: 'weekly',
      priority: 1,
      images: [`${SITE_URL}/opengraph-image`],
    },
    {
      url: `${SITE_URL}/hizmetler`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/iletisim`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/gizlilik-politikasi`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    ...servicePages,
  ]
}
