'use client'

import { AnimatePresence, motion } from 'motion/react'
import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import { useQuietMotion } from '@/components/ui/Motion'
import { SectionPhoto, useSectionPhotos } from '@/components/ui/SectionPhoto'
import { type Category, categories, fullArchive } from '@/data/applications'
import { sectionIds } from '@/data/constants'
import styles from './GallerySection.module.css'
import { prepareArchive, saveData } from './galleryPreview'

const loadViewer = () => import('./GalleryViewer')
const GalleryViewer = dynamic(loadViewer, {
  loading: () => (
    <div
      className={styles.pending}
      role="status"
      aria-label="Galeri yükleniyor"
      aria-busy="true"
    />
  ),
})
function warm(category: Category) {
  if (saveData()) return
  void loadViewer().catch(() => {})
  prepareArchive(category)
}

type Selection = {
  category: Category
  opener: HTMLButtonElement
  origin: string
}

export function GallerySection() {
  const { section, near } = useSectionPhotos()
  const quiet = useQuietMotion()
  const [selection, setSelection] = useState<Selection | null>(null)

  useEffect(() => {
    if (near) warm(fullArchive)
  }, [near])
  function open(category: Category, opener: HTMLButtonElement) {
    const box = opener.getBoundingClientRect()
    const origin = [
      box.top,
      window.innerWidth - box.right,
      window.innerHeight - box.bottom,
      box.left,
    ]
      .map((n) => `${Math.max(0, n)}px`)
      .join(' ')
    setSelection({ category, opener, origin })
  }
  return (
    <section
      ref={section}
      className={styles.gallery}
      id={sectionIds.gallery}
      aria-labelledby="gallery-title"
    >
      <div className="site-width">
        <div className={styles.heading}>
          <h2 id="gallery-title" className="section-title">
            Uygulamalarımız
          </h2>
          <button
            type="button"
            className="text-link"
            aria-haspopup="dialog"
            data-umami-event="gallery_open"
            data-umami-event-location="home_gallery"
            data-umami-event-category={fullArchive.slug}
            data-umami-event-source="archive"
            onClick={(e) => open(fullArchive, e.currentTarget)}
          >
            {fullArchive.title}
            <svg
              width="17"
              height="17"
              viewBox="0 0 18 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M2 2h5v5H2zm9 0h5v5h-5zM2 11h5v5H2zm9 0h5v5h-5z" />
            </svg>
          </button>
        </div>
        <div className={styles.selection}>
          {categories.map((category, i) => {
            const photo = category.photos[0]
            return (
              <motion.button
                key={category.slug}
                type="button"
                data-category={category.slug}
                data-umami-event="gallery_open"
                data-umami-event-location="home_gallery"
                data-umami-event-category={category.slug}
                data-umami-event-source="cover"
                data-umami-event-position={i + 1}
                className={styles.preview}
                aria-haspopup="dialog"
                onFocus={() => warm(category)}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') warm(category)
                }}
                onClick={(e) => open(category, e.currentTarget)}
                initial={false}
                whileInView={
                  quiet ? undefined : { y: [16, 0], opacity: [0.72, 1] }
                }
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.48,
                  delay: (i % 5) * 0.042,
                  ease: 'easeOut',
                }}
              >
                <SectionPhoto
                  near={near}
                  fill
                  src={photo.src}
                  alt=""
                  sizes="(max-width: 620px) 45vw, (max-width: 1020px) 32vw, 23vw"
                />
                <span className={styles.label}>{category.title}</span>
                {photo.representative && (
                  <span className={styles.tag}>Temsilî görsel</span>
                )}
              </motion.button>
            )
          })}
        </div>
      </div>
      <AnimatePresence>
        {selection && (
          <GalleryViewer {...selection} onClose={() => setSelection(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
