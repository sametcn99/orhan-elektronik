import pagePreviews from '@/data/pagePreviews.json'

// The viewer passes its own lazy-loaded map for photos not used on pages.
export function previewUrl(src: string, extra?: Record<string, string>) {
  const page: Record<string, string> = pagePreviews
  const data = page[src] ?? extra?.[src]
  return data ? `data:image/webp;base64,${data}` : undefined
}

// If resizing fails, fall back once to the local source. Keep the low-res
// background if the original is unavailable, too.
export function recoverPhoto(image: HTMLImageElement, src: string) {
  if (image.getAttribute('src') === src) {
    image.style.visibility = 'hidden'
    return
  }
  image.removeAttribute('srcset')
  image.src = src
}

export function saveData() {
  const { connection } = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string }
  }
  return Boolean(
    connection?.saveData || connection?.effectiveType?.includes('2g'),
  )
}
