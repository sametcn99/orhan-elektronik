import type { StyleSpecification } from 'maplibre-gl'

export const mapStyle: StyleSpecification = {
  version: 8,
  glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
  sources: {
    city: { type: 'vector', url: 'https://tiles.openfreemap.org/planet' },
  },
  layers: [
    {
      id: 'land',
      type: 'background',
      paint: { 'background-color': '#101f30' },
    },
    {
      id: 'parks',
      source: 'city',
      'source-layer': 'park',
      type: 'fill',
      paint: { 'fill-color': '#1a383f' },
    },
    {
      id: 'water',
      source: 'city',
      'source-layer': 'water',
      type: 'fill',
      paint: { 'fill-color': '#081522' },
    },
    {
      id: 'buildings',
      source: 'city',
      'source-layer': 'building',
      type: 'fill',
      minzoom: 13,
      paint: {
        'fill-color': '#203346',
        'fill-outline-color': '#32465a',
        'fill-opacity': 0.86,
      },
    },
    {
      id: 'streets',
      source: 'city',
      'source-layer': 'transportation',
      type: 'line',
      filter: [
        '!',
        [
          'in',
          ['get', 'class'],
          ['literal', ['path', 'track', 'rail', 'transit']],
        ],
      ],
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: {
        'line-color': [
          'match',
          ['get', 'class'],
          ['motorway', 'trunk', 'primary', 'secondary'],
          '#637284',
          '#405369',
        ],
        'line-width': [
          'interpolate',
          ['exponential', 1.5],
          ['zoom'],
          11,
          1,
          15,
          4,
          18,
          18,
        ],
      },
    },
    {
      id: 'towns',
      source: 'city',
      'source-layer': 'place',
      type: 'symbol',
      maxzoom: 13,
      filter: ['in', ['get', 'class'], ['literal', ['city', 'town', 'suburb']]],
      layout: {
        'text-field': ['coalesce', ['get', 'name:tr'], ['get', 'name']],
        'text-font': ['Noto Sans Regular'],
        'text-size': ['match', ['get', 'class'], 'city', 15, 12],
        'text-padding': 9,
      },
      paint: {
        'text-color': '#f3eee4',
        'text-halo-color': '#0e1e31',
        'text-halo-width': 1.6,
      },
    },
    {
      id: 'street-names',
      minzoom: 12,
      source: 'city',
      'source-layer': 'transportation_name',
      type: 'symbol',
      layout: {
        'symbol-placement': 'line',
        'text-field': ['get', 'name'],
        'text-font': ['Noto Sans Regular'],
        'text-size': ['interpolate', ['linear'], ['zoom'], 12, 11, 17, 14],
        'text-letter-spacing': 0.02,
        'text-padding': 6,
        'text-max-angle': 28,
      },
      paint: {
        'text-color': '#dce2e8',
        'text-halo-color': '#122032',
        'text-halo-width': 1.6,
      },
    },
  ],
}
