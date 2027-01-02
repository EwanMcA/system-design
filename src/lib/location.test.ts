import { expect, it } from 'vitest'
import { parseHash, toHash } from './location'

const ids = (hash: string) => {
  const { map, area, topic } = parseHash(hash)
  return [map.id, area?.id, topic?.id]
}

it('round-trips maps, areas and topics', () => {
  expect(ids(toHash('system'))).toEqual(['system', undefined, undefined])
  expect(ids(toHash('concepts'))).toEqual(['concepts', undefined, undefined])
  expect(ids(toHash('caching'))).toEqual(['system', 'caching', undefined])
  expect(ids(toHash('caching', 'eviction'))).toEqual(['system', 'caching', 'eviction'])
  expect(ids(toHash('security', 'ddos'))).toEqual(['concepts', 'security', 'ddos'])
})

it('resolves groups, and the group an area is nested in', () => {
  expect(ids(toHash('application'))).toEqual(['system', undefined, undefined])
  expect(parseHash(toHash('application')).group?.id).toBe('application')
  expect(parseHash(toHash('api', 'pagination')).group?.id).toBe('application')
  expect(parseHash(toHash('caching')).group).toBeUndefined()
})

it('falls back to the nearest level that exists', () => {
  expect(ids('')).toEqual(['system', undefined, undefined])
  expect(ids('#/nope/eviction')).toEqual(['system', undefined, undefined])
  expect(ids('#/reliability/nope')).toEqual(['concepts', 'reliability', undefined])
})
