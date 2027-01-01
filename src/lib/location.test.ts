import { expect, it } from 'vitest'
import { parseHash, toHash } from './location'

const ids = (hash: string) => {
  const { area, topic } = parseHash(hash)
  return [area?.id, topic?.id]
}

it('round-trips areas and topics', () => {
  expect(ids(toHash())).toEqual([undefined, undefined])
  expect(ids(toHash('caching'))).toEqual(['caching', undefined])
  expect(ids(toHash('caching', 'eviction'))).toEqual(['caching', 'eviction'])
})

it('falls back to the nearest level that exists', () => {
  expect(ids('')).toEqual([undefined, undefined])
  expect(ids('#/nope/eviction')).toEqual([undefined, undefined])
  expect(ids('#/caching/nope')).toEqual(['caching', undefined])
})
