import { businessInfo } from '@/config/site'

export type Point = [longitude: number, latitude: number]
export const destination: Point = [
  Number(businessInfo.geo.longitude),
  Number(businessInfo.geo.latitude),
]

export type Journey = {
  coordinates: Point[]
  distance: number
  duration: number
}

function isPoint(point: unknown): point is Point {
  return (
    Array.isArray(point) &&
    point.length === 2 &&
    Number.isFinite(point[0]) &&
    Math.abs(point[0]) <= 180 &&
    Number.isFinite(point[1]) &&
    Math.abs(point[1]) <= 90
  )
}

// Round on the device. Only the approximate starting point leaves the browser.
export function approximate(point: unknown): Point | undefined {
  if (!isPoint(point)) return
  return [Number(point[0].toFixed(3)), Number(point[1].toFixed(3))]
}

export function readRoute(data: unknown): Journey | undefined {
  if (
    !data ||
    typeof data !== 'object' ||
    !('code' in data) ||
    data.code !== 'Ok' ||
    !('routes' in data) ||
    !Array.isArray(data.routes)
  )
    return
  const route = data.routes[0]
  const coordinates = route?.geometry?.coordinates
  if (
    route?.geometry?.type !== 'LineString' ||
    !Array.isArray(coordinates) ||
    coordinates.length < 2 ||
    !coordinates.every(isPoint) ||
    !Number.isFinite(route.distance) ||
    route.distance <= 0 ||
    !Number.isFinite(route.duration) ||
    route.duration < 0
  )
    return

  return { coordinates, distance: route.distance, duration: route.duration }
}

export function describeRoute({ distance, duration }: Journey) {
  const length =
    distance < 1000
      ? `${Math.round(distance)} m`
      : `${(distance / 1000).toLocaleString('tr-TR', { maximumFractionDigits: 1 })} km`
  const minutes = Math.max(1, Math.round(duration / 60))
  const time = [
    minutes >= 60 && `${Math.floor(minutes / 60)} sa`,
    minutes % 60 && `${minutes % 60} dk`,
  ]
    .filter(Boolean)
    .join(' ')
  return `${length} · ${time}`
}
