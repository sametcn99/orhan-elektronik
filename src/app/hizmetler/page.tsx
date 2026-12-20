import { BreadcrumbJsonLd, ServiceListJsonLd } from '@/components/seo/JsonLd'
import { Reveal } from '@/components/ui/Motion'
import { ServiceCard } from '@/components/ui/ServiceCard'
import { services } from '@/data/services'
import styles from './services.module.css'

export default function ServicesPage() {
  return (
    <div className={`site-width ${styles.catalog}`}>
      <BreadcrumbJsonLd path="/hizmetler" items={[{ name: 'Hizmetlerimiz' }]} />
      <ServiceListJsonLd />
      <Reveal as="header" className={styles.intro}>
        <h1 className={styles.title}>Hizmetlerimiz</h1>
        <p className={styles.lead}>
          Ankara’da evler ve iş yerleri için elektrik ve güvenlik sistemleri
          kuruyor, mevcut tesisatın bakım ve onarımını yapıyoruz.
        </p>
      </Reveal>

      <h2 className="sr-only">Elektrik ve elektronik hizmetleri</h2>
      <ul className={styles.grid}>
        {services.map((service, i) => (
          <Reveal as="li" key={service.slug} delay={0.03 * (i % 3)}>
            <ServiceCard
              service={service}
              location="catalog"
              position={i + 1}
            />
            <p>{service.summary || service.description}</p>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}
