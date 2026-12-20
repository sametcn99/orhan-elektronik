import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  BreadcrumbJsonLd,
  FAQJsonLd,
  ServiceJsonLd,
} from '@/components/seo/JsonLd'
import { HomeSectionLink } from '@/components/ui/HomeSectionLink'
import { Reveal } from '@/components/ui/Motion'
import { SITE_NAME, SITE_URL } from '@/config/site'
import { descriptions, pathFor } from '@/data/gallery'
import { services } from '@/data/services'
import styles from '../services.module.css'
import { FaqItem } from './FaqItem'
import { RelatedServices } from './RelatedServices'
import { getServiceDetails } from './serviceDetails'

type ServiceDetailPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)

  if (!service) {
    notFound()
  }

  const url = `${SITE_URL}/hizmetler/${service.slug}`
  const { seoTitle: title, seoDescription: description } =
    getServiceDetails(service)

  return {
    title: { absolute: title },
    description,
    keywords: [
      service.title,
      `${service.title} Ankara`,
      ...service.highlights,
      'Ankara elektrik',
      'profesyonel hizmet',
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
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)

  if (!service) {
    notFound()
  }

  const { imageAlt, galleryPhoto, related, faqs } = getServiceDetails(service)

  return (
    <div className={`site-width ${styles.detail}`}>
      <BreadcrumbJsonLd
        path={`/hizmetler/${service.slug}`}
        items={[
          { name: 'Hizmetlerimiz', href: '/hizmetler' },
          { name: service.title },
        ]}
      />
      <ServiceJsonLd
        title={service.title}
        description={service.description}
        slug={service.slug}
        highlights={service.highlights}
      />
      <FAQJsonLd faqs={faqs} />

      <Reveal className={styles.feature} key={service.slug}>
        <header className={styles.overview}>
          <Link
            data-umami-event="navigation_click"
            data-umami-event-location="service_detail"
            data-umami-event-destination="services"
            data-umami-event-service={service.slug}
            href="/hizmetler"
            className="text-link"
          >
            <span aria-hidden="true">←</span> Hizmetlerimiz
          </Link>
          <h1 className={styles.title}>{service.title}</h1>
          <p className={styles.lead}>{service.description}</p>
        </header>
        <div className={styles.photo}>
          <Image
            src={service.image}
            alt={imageAlt}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 900px) 92vw, (max-width: 1650px) 50vw, 800px"
            unoptimized={
              service.image.startsWith('/services/') &&
              service.image.endsWith('.webp')
            }
          />
        </div>
        <ul className={styles.highlights}>
          {service.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </Reveal>

      <section>
        <h2 className={styles.heading}>Hizmet kapsamı</h2>
        <div className={styles.scope}>
          {service.subServices.map((sub) => (
            <Reveal as="article" key={sub.title}>
              <h3>{sub.title}</h3>
              <p>{sub.description}</p>
              <ul>
                {sub.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.faq}>
        <HomeSectionLink
          section="galeri"
          data-umami-event="navigation_click"
          data-umami-event-service={service.slug}
          data-umami-event-destination="gallery"
          data-umami-event-location="service_detail"
          aria-label={`${descriptions[galleryPhoto]} · Uygulamalarımızı gör`}
          className={styles.installation}
        >
          <Image
            src={pathFor(galleryPhoto)}
            alt={descriptions[galleryPhoto]}
            fill
            sizes="(max-width: 900px) 90vw, 36vw"
          />
        </HomeSectionLink>
        <div>
          <h2 className={styles.heading}>Sıkça sorulan sorular</h2>
          {faqs.map(({ question, answer }) => (
            <FaqItem key={question} question={question} service={service.slug}>
              <div className={styles.answer}>
                <p>{answer}</p>
              </div>
            </FaqItem>
          ))}
        </div>
      </section>

      <RelatedServices slugs={related} />
    </div>
  )
}
