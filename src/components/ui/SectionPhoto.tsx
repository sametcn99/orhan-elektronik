'use client'

import { useInView } from 'motion/react'
import Image, { type ImageProps } from 'next/image'
import { useRef } from 'react'
import { previewUrl, recoverPhoto } from './photoPreview'
import styles from './SectionPhoto.module.css'

export function useSectionPhotos(margin: `${number}px` = '480px') {
  const section = useRef<HTMLElement>(null)
  const near = useInView(section, {
    once: true,
    margin: `0px 0px ${margin} 0px`,
  })
  return { section, near }
}

type Props = ImageProps & { src: string; near?: boolean; defer?: boolean }

// Below the fold, keep the original crop and a small preview in the frame
// even before we insert an img. First-screen photos paint without JS.
export function SectionPhoto({
  near = true,
  defer = false,
  src,
  ...props
}: Props) {
  const frame = useRef<HTMLSpanElement>(null)
  const inRange = useInView(frame, { once: true, margin: '320px 0px' })
  const preview = previewUrl(src)
  const eager = props.loading === 'eager'
  const image = (
    <Image
      key={src}
      {...props}
      src={src}
      data-reveal={eager ? undefined : ''}
      onLoad={(event) => {
        const image = event.currentTarget
        if (image.naturalWidth) {
          image.style.visibility = ''
          image.dataset.decoded = ''
        } else recoverPhoto(image, src)
      }}
      onErrorCapture={(event) => recoverPhoto(event.currentTarget, src)}
    />
  )
  return (
    <span
      className={styles.frame}
      ref={defer ? frame : undefined}
      style={{ backgroundImage: preview ? `url("${preview}")` : undefined }}
    >
      {near && (!defer || inRange) ? image : <noscript>{image}</noscript>}
    </span>
  )
}
