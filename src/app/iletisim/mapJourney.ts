import type { Map as CityMap, LngLatBounds } from 'maplibre-gl'
import { destination, type Journey, type Point } from './routeData'

export async function getJourney(
  start: Point,
  signal: AbortSignal,
): Promise<Journey | undefined> {
  const response = await fetch('/api/rota', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(start),
    signal,
    cache: 'no-store',
  })
  if (response.status === 200) return response.json()
}

export function frameRoute(city: CityMap, bounds: LngLatBounds, duration = 0) {
  const container = city.getContainer()
  const narrow = container.clientWidth - (city.getPadding().left ?? 0) < 480
  // Reserve room for the destination label on its side of the route,
  // plus the distance at the top and the zoom controls on the right.
  const middle = bounds.getCenter()
  const labelBelow = destination[1] < middle.lat
  const east = destination[0] >= middle.lng
  container.toggleAttribute('data-label-below', labelBelow)
  city.fitBounds(bounds, {
    maxZoom: 16,
    padding: {
      top: labelBelow ? 90 : 150,
      left: east ? 38 : 78,
      right: (narrow ? 82 : 116) + (east ? 58 : 0),
      bottom: labelBelow ? 125 : 65,
    },
    // MapLibre skips non-essential camera motion for reduced motion users.
    duration,
    linear: true,
  })
}

export function drawJourney(
  city: CityMap,
  route: Journey,
  bounds: LngLatBounds,
) {
  const { coordinates } = route
  bounds.extend(destination)
  for (const point of coordinates) bounds.extend(point)
  city.setMinZoom(1)
  city.addSource('drive', {
    type: 'geojson',
    data: { type: 'LineString', coordinates },
    attribution:
      '<a href="https://routing.openstreetmap.de/about.html" target="_blank" rel="noopener noreferrer">OSRM</a> · <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener noreferrer">Haritayı düzelt</a>',
  })
  city.addSource('origin', {
    type: 'geojson',
    data: { type: 'Point', coordinates: coordinates[0] },
  })
  for (const [id, width, color] of [
    ['route-edge', 9, '#102031'],
    ['route', 5, '#ffc273'],
  ] as const) {
    city.addLayer(
      {
        id,
        source: 'drive',
        type: 'line',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': color, 'line-width': width },
      },
      'street-names',
    )
  }
  city.addLayer({
    id: 'start-point',
    source: 'origin',
    type: 'circle',
    paint: {
      'circle-radius': 7,
      'circle-color': '#499eef',
      'circle-stroke-color': '#fffdf3',
      'circle-stroke-width': 3,
    },
  })
  frameRoute(city, bounds, 1450)
}
