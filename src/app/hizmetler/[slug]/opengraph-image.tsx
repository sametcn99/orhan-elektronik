import { socialImage } from '@/components/seo/SocialImage'
import { services } from '@/data/services'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Elektrik ve güvenlik hizmetleri | Orhan Elektrik Elektronik'

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }))
}
export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  return socialImage(
    services.find((service) => service.slug === slug)?.title ?? 'Hizmetlerimiz',
  )
}
