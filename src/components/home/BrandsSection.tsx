import Image from 'next/image'
import { Reveal } from '@/components/ui/Motion'
import { brands } from '@/data/brands'
import { sectionIds } from '@/data/constants'
import styles from './BrandsSection.module.css'

// Compensate for the different amounts of blank space inside the logo files.
const logoWidths: Record<string, string> = {
  hikvision: '128%',
  knx: '68%',
  panasonic: '120%',
  tiandy: '105%',
  viko: '78%',
  audio: '86%',
}

export default function BrandsSection() {
  return (
    <section
      id={sectionIds.brands}
      aria-label="Kullandığımız markalar"
      className={styles.brands}
    >
      <Reveal as="ul" className={`site-width ${styles.row}`}>
        {brands.map(({ slug, name }) => (
          <li key={slug}>
            <span style={{ width: logoWidths[slug] }}>
              <Image
                src={`/brands/ink/${slug}.webp`}
                alt={name}
                fill
                fetchPriority="low"
                unoptimized
              />
            </span>
          </li>
        ))}
      </Reveal>
    </section>
  )
}
