import { expect, test } from 'bun:test'
import { mapStyle } from '../src/app/iletisim/mapStyle'
import {
  approximate,
  describeRoute,
  destination,
  readRoute,
} from '../src/app/iletisim/routeData'

test('only a rounded, valid origin is used for driving directions', () => {
  expect(approximate([32.854137, 39.919929])).toEqual([32.854, 39.92])
  for (const invalid of [
    undefined,
    [],
    [0, null],
    [1, NaN],
    ['1', 23],
    [181, 0],
    [35, -93],
    [3, 2, 1],
  ]) {
    expect(approximate(invalid)).toBeUndefined()
  }
})

test('a failed or malformed response cannot turn into a line on the map', () => {
  const valid = {
    duration: 294.2,
    distance: 3721,
    geometry: {
      type: 'LineString',
      coordinates: [[32.854, 39.92], [32.86, 39.91], destination],
    },
  }
  const parse = (route) => readRoute({ code: 'Ok', routes: [route] })
  expect(parse(valid)?.coordinates).toEqual(valid.geometry.coordinates)
  expect(readRoute({ code: 'NoRoute', routes: [] })).toBeUndefined()
  expect(
    parse({
      ...valid,
      geometry: { type: 'LineString', coordinates: [destination, [999, 0]] },
    }),
  ).toBeUndefined()
  expect(parse({ ...valid, duration: -1 })).toBeUndefined()
  expect(parse({ ...valid, distance: 0 })).toBeUndefined()
  expect(describeRoute(parse(valid))).toBe('3,7 km · 5 dk')
  expect(describeRoute({ distance: 500, duration: 4 })).toBe('500 m · 1 dk')
  expect(describeRoute({ distance: 89700, duration: 3600 })).toBe(
    '89,7 km · 1 sa',
  )
})

test('the base map only draws the street network, without a highlighted road', () => {
  const lines = mapStyle.layers.filter((layer) => layer.type === 'line')
  expect(lines.map((layer) => layer.id)).toEqual(['streets'])
  expect(lines[0]['source-layer']).toBe('transportation')
})
