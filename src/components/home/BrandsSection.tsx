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
      {/* Some logos have a white canvas and others are transparent. Keep
          both kinds of negative space when applying a single ink colour. */}
      <svg width="0" height="0" aria-hidden="true" className={styles.filters}>
        <defs>
          <filter id="brand-ink" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0
                      0 0 0 0 0
                      0 0 0 0 0
                      -1.65 -1.65 -1.65 0 4.95"
              result="ink"
            />
            <feComposite
              in="ink"
              in2="SourceAlpha"
              operator="in"
              result="mask"
            />
            <feFlood floodColor="#727477" />
            <feComposite in2="mask" operator="in" />
          </filter>
        </defs>
      </svg>
      <Reveal as="ul" className={`site-width ${styles.row}`}>
        {brands.map(({ slug, name, logo }) => (
          <li key={slug}>
            <span style={{ width: logoWidths[slug] }}>
              <Image
                src={logo}
                alt={name}
                fill
                style={{ filter: 'url(#brand-ink)' }}
                unoptimized
              />
            </span>
          </li>
        ))}
      </Reveal>
    </section>
  )
}
