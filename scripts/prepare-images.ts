// Run bun run images:prepare after changing photos or brand files. Commit
// the outputs so neither Vercel nor visitors need to generate placeholders.
import { mkdir, writeFile } from 'node:fs/promises'
import sharp from 'sharp'
import { getServiceDetails } from '../src/app/hizmetler/[slug]/serviceDetails'
import { categories, fullArchive } from '../src/data/applications'
import { brands } from '../src/data/brands'
import { instagramSelection, pathFor } from '../src/data/gallery'
import { services } from '../src/data/services'

sharp.concurrency(1)
sharp.cache(false)
const pagePhotos = new Set([
  ...services.flatMap((service) => [
    service.image,
    pathFor(getServiceDetails(service).galleryPhoto),
  ]),
  ...categories.map((category) => category.photos[0].src),
  ...instagramSelection.map(pathFor),
  '/hero/elektrik.webp',
  '/hero/elektrik-portrait.webp',
])
const photos = new Set([
  ...pagePhotos,
  ...fullArchive.photos.map((photo) => photo.src),
])
const page: Record<string, string> = {}
const archive: Record<string, string> = {}
for (const src of Array.from(photos).sort()) {
  const thumb = await sharp(`public${src}`)
    .autoOrient()
    .resize({ width: 16, height: 16, fit: 'inside' })
    .blur(1)
    .webp({ quality: 45 })
    .toBuffer()
  // The rest of the archive ships only with the on-demand viewer.
  const previews = pagePhotos.has(src) ? page : archive
  previews[src] = thumb.toString('base64')
}

for (const [name, data] of Object.entries({ page, archive })) {
  await writeFile(
    `src/data/${name}Previews.json`,
    `${JSON.stringify(data, null, 2)}\n`,
  )
}

// Bake the original SVG ink filter into small transparent logos. Mask the
// white canvas before resizing to preserve the edges of the lettering.
await mkdir('public/brands/ink', { recursive: true })
for (const { slug, logo } of brands) {
  const { data, info } = await sharp(`public${logo}`)
    .toColourspace('srgb')
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  for (let i = 0; i < data.length; i += 4) {
    const ink = (1.65 * (765 - data[i] - data[i + 1] - data[i + 2])) / 255
    data[i + 3] = Math.round(data[i + 3] * Math.min(1, ink))
    data[i] = 0x72
    data[i + 1] = 0x74
    data[i + 2] = 0x77
  }
  const scaled = await sharp(data, { raw: info })
    .resize({ width: 384, withoutEnlargement: true })
    .raw()
    .toBuffer({ resolveWithObject: true })
  // Only alpha varies. Quantize it after resizing, not the original artwork.
  for (let i = 3; i < scaled.data.length; i += 4) {
    scaled.data[i] = Math.round(
      (Math.round((scaled.data[i] / 255) * 31) * 255) / 31,
    )
  }
  await sharp(scaled.data, { raw: scaled.info })
    .webp({ lossless: true })
    .toFile(`public/brands/ink/${slug}.webp`)
}
console.log(`${photos.size} small previews, ${brands.length} monochrome logos`)
