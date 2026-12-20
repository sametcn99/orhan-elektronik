import { expect, test } from 'bun:test'
import { statSync } from 'node:fs'
import sharp from 'sharp'
import { getServiceDetails } from '../src/app/hizmetler/[slug]/serviceDetails'
import { categories, fullArchive } from '../src/data/applications'
import archive from '../src/data/archivePreviews.json'
import { brands } from '../src/data/brands'
import { instagramSelection, pathFor } from '../src/data/gallery'
import page from '../src/data/pagePreviews.json'
import { services } from '../src/data/services'

test('the page bundle excludes archive-only previews', () => {
  const used = new Set([
    '/hero/elektrik.webp',
    '/hero/elektrik-portrait.webp',
    ...services.flatMap((s) => [
      s.image,
      pathFor(getServiceDetails(s).galleryPhoto),
    ]),
    ...categories.map((category) => category.photos[0].src),
    ...instagramSelection.map(pathFor),
  ])
  expect(new Set(Object.keys(page))).toEqual(used)
  expect(new Set(Object.keys(archive))).toEqual(
    new Set(
      fullArchive.photos
        .map((photo) => photo.src)
        .filter((src) => !used.has(src)),
    ),
  )
})

test('all placeholders are tiny WebP images with the source aspect ratio', async () => {
  for (const [src, data] of Object.entries({ ...page, ...archive })) {
    const original = await sharp(`public${src}`).metadata()
    const thumb = await sharp(Buffer.from(data, 'base64')).metadata()
    expect(thumb.format).toBe('webp')
    expect(Math.max(thumb.width, thumb.height)).toBeLessThanOrEqual(16)
    const scale = 16 / Math.max(original.width, original.height)
    expect(Math.abs(thumb.width - original.width * scale)).toBeLessThanOrEqual(
      0.51,
    )
    expect(
      Math.abs(thumb.height - original.height * scale),
    ).toBeLessThanOrEqual(0.51)
  }
})

test('logo derivatives retain transparency and are lighter as a set', async () => {
  let bytes = 0
  let originals = 0
  for (const { slug, logo } of brands) {
    const path = `public/brands/ink/${slug}.webp`
    const meta = await sharp(path).metadata()
    expect(meta.hasAlpha).toBe(true)
    expect(meta.width).toBeLessThanOrEqual(384)
    bytes += statSync(path).size
    originals += statSync(`public${logo}`).size
  }
  expect(bytes).toBeLessThan(originals)
})
