import { approximate, destination, readRoute } from '@/app/iletisim/routeData'
import { SITE_URL } from '@/config/site'

const headers = { 'Cache-Control': 'private, no-store' }
const base = 'https://routing.openstreetmap.de/routed-car/route/v1/driving'
let nextRequest = 0

// Keep the visitor's IP and device headers out of requests to the router.
// The destination is fixed and the public OSRM server allows 1 request/s.
export async function POST(request: Request) {
  if (
    request.headers.get('sec-fetch-site') === 'cross-site' ||
    !request.headers.get('content-type')?.startsWith('application/json') ||
    Number(request.headers.get('content-length')) > 128
  ) {
    return new Response(null, { status: 400, headers })
  }
  const start = approximate(await request.json().catch(() => null))
  if (!start) return new Response(null, { status: 400, headers })
  if (Date.now() < nextRequest)
    return new Response(null, {
      status: 429,
      headers: { ...headers, 'Retry-After': '1' },
    })
  nextRequest = Date.now() + 1000
  const points = `${start.join(',')};${destination.join(',')}`
  try {
    const response = await fetch(
      `${base}/${points}?overview=full&geometries=geojson&steps=false&generate_hints=false`,
      {
        headers: {
          'User-Agent': `Orhan-Elektrik-Elektronik/1.0 (${SITE_URL})`,
        },
        cache: 'no-store',
        signal: AbortSignal.any([request.signal, AbortSignal.timeout(9500)]),
      },
    )
    if (response.ok) {
      const journey = readRoute(await response.json())
      if (journey) return Response.json(journey, { headers })
    }
  } catch {
    // Keep the business marker available even if the routing service is down.
  }
  return new Response(null, { status: 204, headers })
}
