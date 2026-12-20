'use client'

import { useInView } from 'motion/react'
import Image, { type ImageProps } from 'next/image'
import { useRef } from 'react'

// The browser's lazy-load threshold can include the entire unmeasured service
// row before hydration. Request the photos as their section approaches instead.
export function useSectionPhotos() {
  const section = useRef<HTMLElement>(null)
  const near = useInView(section, { once: true, margin: '0px 0px 620px 0px' })
  return { section, near }
}

export function SectionPhoto({
  near = true,
  ...props
}: ImageProps & { near?: boolean }) {
  const image = <Image {...props} />
  return near ? image : <noscript>{image}</noscript>
}
