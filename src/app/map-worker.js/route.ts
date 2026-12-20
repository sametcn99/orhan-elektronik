import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

// The worker must match the installed MapLibre release. Its default relative
// path is lost when Next bundles the client module into a hashed chunk.
export const dynamic = 'force-static'

export async function GET() {
  const source = await readFile(
    join(process.cwd(), 'node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs'),
    'utf8',
  )
  return new Response(source, {
    headers: { 'Content-Type': 'text/javascript; charset=utf-8' },
  })
}
