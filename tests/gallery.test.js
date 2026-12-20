import { expect, test } from 'bun:test'
import { existsSync, readdirSync } from 'node:fs'
import { categories, fullArchive } from '../src/data/applications'
import { descriptions, instagramSelection, pathFor } from '../src/data/gallery'
import { services } from '../src/data/services'

test('each service has exactly one matching category with a usable cover', () => {
  expect(categories.map((c) => [c.slug, c.title])).toEqual(
    services.map((s) => [s.slug, s.cardTitle]),
  )
  expect(new Set(categories.map((c) => c.slug)).size).toBe(10)
  for (const category of categories) {
    const { photos } = category
    expect(photos.length).toBeGreaterThan(0)
    expect(new Set(photos.map((p) => p.id)).size).toBe(photos.length)
    for (const photo of photos) expect(fullArchive.photos).toContain(photo)
  }
})

test('every original stays accessible exactly once, with separate illustrative images', () => {
  const { photos } = fullArchive
  const originals = photos.filter((p) => !p.representative)
  const archive = readdirSync('public/gallery')
    .filter((file) => file.endsWith('.jpg'))
    .sort()
  expect(originals.map((p) => p.src).sort()).toEqual(
    archive.map((file) => `/gallery/${file}`),
  )
  expect(originals.length).toBeGreaterThanOrEqual(86)
  expect(new Set(photos.map((p) => p.src)).size).toBe(photos.length)
  for (const item of photos) {
    expect(item.representative).toBe(item.src.startsWith('/uygulamalar/'))
    expect(item.alt).toBeTruthy()
    expect(item.width * item.height).toBeGreaterThan(0)
    expect(existsSync(`public${item.src}`)).toBe(true)
  }
})

test('hero assets stay exclusive and Instagram only uses distinct archive photos', () => {
  const covers = categories.map((c) => c.photos[0].src)
  const others = [
    ...services.map((s) => s.image),
    ...fullArchive.photos.map((p) => p.src),
  ]
  for (const src of others) {
    expect(src.startsWith('/hero/')).toBe(false)
    expect(existsSync(`public${src}`)).toBe(true)
  }
  expect(new Set(instagramSelection).size).toBe(instagramSelection.length)
  for (const id of instagramSelection) {
    expect(descriptions[id]).toBeTruthy()
    expect(covers).not.toContain(pathFor(id))
  }
})
