import { getImageProps } from 'next/image'
import type { Category } from '@/data/applications'

export const thumbnailSizes = (count: number) =>
  count === 1 ? '80vw' : '(max-width: 650px) 45vw, 28vw'
export const saveData = () =>
  !!(navigator as Navigator & { connection?: { saveData?: boolean } })
    .connection?.saveData
export function prepareArchive({ photos }: Category) {
  if (saveData()) return
  for (const { src, width, height } of photos.slice(0, 2)) {
    const { props } = getImageProps({
      src,
      width,
      height,
      alt: '',
      sizes: thumbnailSizes(photos.length),
    })
    const image = new Image()
    image.fetchPriority = 'low'
    image.sizes = props.sizes || ''
    image.srcset = props.srcSet || ''
    image.src = props.src
  }
}
