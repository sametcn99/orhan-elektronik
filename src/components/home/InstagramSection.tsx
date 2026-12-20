'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useQuietMotion } from '@/components/ui/Motion'
import { SectionPhoto, useSectionPhotos } from '@/components/ui/SectionPhoto'
import { SOCIAL_LINKS } from '@/config/site'
import { sectionIds } from '@/data/constants'
import { descriptions, instagramSelection, pathFor } from '@/data/gallery'
import styles from './InstagramSection.module.css'

export function InstagramSection() {
  const { section, near } = useSectionPhotos()
  const reduced = useQuietMotion()
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ['start end', 'end start'],
  })
  const rise = useTransform(scrollYProgress, [0, 1], ['12%', '-12%'])
  const fall = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])
  return (
    <section
      ref={section}
      aria-labelledby="instagram-title"
      id={sectionIds.instagram}
      className={styles.section}
    >
      <a
        className={styles.feature}
        href={SOCIAL_LINKS.instagram}
        target="_blank"
        rel="noopener noreferrer"
        data-umami-event="social_click"
        data-umami-event-platform="instagram"
        data-umami-event-location="homepage_instagram"
      >
        <div className={styles.copy}>
          <div className={styles.icon} aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
              <circle cx="12" cy="12" r="4.4" />
              <circle
                cx="17.6"
                cy="6.4"
                r="1.25"
                fill="currentColor"
                stroke="none"
              />
            </svg>
          </div>
          <h2 id="instagram-title">
            Instagram’da <em>takip edin</em>
          </h2>
          <span className={styles.profile}>
            @orhan.elektrik.elektronik
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M5 19 19 5M5 5h14v14" />
            </svg>
          </span>
        </div>
        <div className={styles.photos} aria-hidden="true">
          {instagramSelection.map((id, i) => {
            return (
              <motion.div
                className={styles.print}
                key={id}
                style={reduced ? {} : { y: i % 2 ? rise : fall }}
                initial={false}
                whileInView={
                  reduced
                    ? undefined
                    : {
                        x: [i < 3 ? 78 : -78, 0],
                        opacity: [0.45, 1],
                        scale: [0.9, 1],
                      }
                }
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.92,
                  delay: (i % 3) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <SectionPhoto
                  near={near}
                  src={pathFor(id)}
                  alt={descriptions[id]}
                  fill
                  sizes="(max-width: 760px) 31vw, (max-width: 1920px) 18vw, 346px"
                />
              </motion.div>
            )
          })}
        </div>
      </a>
    </section>
  )
}
