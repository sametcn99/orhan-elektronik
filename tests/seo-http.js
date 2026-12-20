// Run after next build. Use the actual production HTTP server and HTML without hydration.
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { createServer } from 'node:net'
import { getServiceDetails } from '../src/app/hizmetler/[slug]/serviceDetails'
import { SITE_URL } from '../src/config/site'
import { services } from '../src/data/services'

const socket = createServer().listen(0, '127.0.0.1')
await once(socket, 'listening')
const { port } = socket.address()
socket.close()
await once(socket, 'close')
const base = `http://127.0.0.1:${port}`
const server = Bun.spawn(
  [
    'node',
    'node_modules/next/dist/bin/next',
    'start',
    '--hostname',
    '127.0.0.1',
    '-p',
    String(port),
  ],
  { stdout: 'ignore', stderr: 'inherit' },
)
const get = (path) => fetch(base + path, { redirect: 'manual' })
const paths = [
  '/',
  '/iletisim',
  '/gizlilik-politikasi',
  '/hizmetler',
  ...services.map((s) => `/hizmetler/${s.slug}`),
]
const seen = new Map()
const links = new Set()
const images = new Set()
const titles = new Set()
const descriptions = new Set()

async function check(path) {
  const response = await get(path)
  assert.equal(response.status, 200, path)
  const html = await response.text()
  const ids = new Set()
  const meta = new Map()
  const canonical = []
  const schemas = []
  let h1 = 0
  const parser = new HTMLRewriter()
  function each(selector, element) {
    parser.on(selector, { element })
  }
  each('[id]', (e) => {
    const id = e.getAttribute('id')
    assert(!ids.has(id), `${path} duplicate #${id}`)
    ids.add(id)
  })
  each('h1', () => {
    h1++
  })
  each('link[rel=canonical]', (e) => {
    canonical.push(e.getAttribute('href'))
  })
  each('meta', (e) => {
    meta.set(
      e.getAttribute('name') || e.getAttribute('property'),
      e.getAttribute('content'),
    )
  })
  each('a[href]', (e) => {
    const url = new URL(e.getAttribute('href'), SITE_URL + path)
    if (url.origin === SITE_URL) links.add(url.pathname + url.hash)
  })
  each('img', (e) => {
    assert(e.hasAttribute('alt'), path)
  })
  await parser.transform(new Response(html)).text()
  for (const match of html.matchAll(
    /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
  ))
    schemas.push(JSON.parse(match[1]))
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1]
  assert(title && !titles.has(title), path)
  titles.add(title)
  const desc = meta.get('description')
  assert(desc && !descriptions.has(desc), path)
  descriptions.add(desc)
  assert.equal(h1, 1, path)
  assert.deepEqual(
    canonical.map((v) => new URL(v).href),
    [SITE_URL + path],
  )
  assert(!/noindex|nofollow/.test(meta.get('robots')), path)
  for (const key of ['og:image', 'twitter:image']) {
    const url = new URL(meta.get(key))
    assert.equal(url.origin, SITE_URL)
    images.add(url.pathname + url.search)
  }
  const schema = (type) => schemas.find((s) => s['@type'] === type)
  assert(
    schemas.some((s) => s['@id'] === `${SITE_URL}#business`),
    path,
  )
  if (path !== '/')
    assert.equal(
      schema('BreadcrumbList')?.['@id'],
      `${SITE_URL + path}#breadcrumb`,
      path,
    )
  if (path.startsWith('/hizmetler/')) {
    const service = services.find((s) => path.endsWith(`/${s.slug}`))
    const data = schema('Service')
    const detail = getServiceDetails(service)
    assert.equal(data.serviceType, service.title)
    assert.equal(data.provider['@id'], `${SITE_URL}#business`)
    assert.deepEqual(
      data.areaServed.map((a) => a.name),
      ['Ankara', 'Türkiye'],
    )
    assert.equal(title, detail.seoTitle)
    assert.equal(desc, detail.seoDescription)
    const faq = schema('FAQPage').mainEntity
    assert.equal(faq.length, detail.faqs.length)
    for (const q of faq) {
      assert(
        html.includes(q.name) && html.includes(q.acceptedAnswer.text),
        path,
      )
    }
  }
  seen.set(path, ids)
}
try {
  for (let n = 0; n < 100; n++) {
    if (server.exitCode !== null) throw new Error('Next start failed')
    if (
      await get('/robots.txt').then(
        (r) => r.ok,
        () => false,
      )
    )
      break
    await Bun.sleep(100)
  }
  const xml = await (await get('/sitemap.xml')).text()
  const sitemap = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (m) => new URL(m[1]).href,
  )
  assert.deepEqual(sitemap.sort(), paths.map((p) => SITE_URL + p).sort())
  for (const path of paths) await check(path)
  for (const href of links) {
    const [path, hash] = href.split('#')
    assert(
      seen.has(path) && (!hash || seen.get(path).has(decodeURIComponent(hash))),
      href,
    )
  }
  for (const path of images) {
    const response = await get(path)
    assert.equal(response.status, 200, path)
    assert(response.headers.get('content-type').startsWith('image/'), path)
    await response.arrayBuffer()
  }
  for (const path of ['/olmayan-sayfa', '/hizmetler/olmayan-hizmet']) {
    const response = await get(path)
    assert.equal(response.status, 404)
    assert.match(await response.text(), /<meta[^>]+name="robots"[^>]+noindex/)
  }
  assert.equal((await get('/iletisim/')).status, 308)
  console.log(
    'Verified',
    paths.length,
    'routes,',
    links.size,
    'internal destinations,',
    images.size,
    'social images and error pages.',
  )
} finally {
  server.kill()
  await server.exited
}
