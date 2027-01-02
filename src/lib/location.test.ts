import { expect, it } from 'vitest'
import { parentPathOf, parseHash, pathOf, toHash } from './location'

const ids = (hash: string) => {
  const { map, trail } = parseHash(hash)
  return [map.id, ...trail.map(({ id }) => id)]
}

it('round-trips maps, areas and topics', () => {
  expect(ids(toHash('system'))).toEqual(['system'])
  expect(ids(toHash('concepts'))).toEqual(['concepts'])
  expect(ids(toHash('caching'))).toEqual(['system', 'caching'])
  expect(ids(toHash('caching/eviction'))).toEqual(['system', 'caching', 'eviction'])
  expect(ids(toHash('security/ddos'))).toEqual(['concepts', 'security', 'ddos'])
  const deep = 'caching/caching-strategies/trade-offs/cache-aside/pros/1'
  expect(ids(toHash(deep))).toEqual(['system', ...deep.split('/')])
  expect(pathOf(parseHash(toHash(deep)))).toBe(deep)
})

it('resolves groups, and the group an area is nested in', () => {
  expect(ids(toHash('application'))).toEqual(['system'])
  expect(parseHash(toHash('application')).group?.id).toBe('application')
  expect(parseHash(toHash('api/pagination')).group?.id).toBe('application')
  expect(parseHash(toHash('edge')).group).toBeUndefined()
})

it('falls back to the nearest level that exists', () => {
  expect(ids('')).toEqual(['system'])
  expect(ids('#/nope/eviction')).toEqual(['system'])
  expect(ids('#/reliability/nope')).toEqual(['concepts', 'reliability'])
})

it('steps out one level at a time', () => {
  const path: string[] = []
  for (let at = 'caching/caching-strategies/concepts'; at !== 'system'; ) {
    at = parentPathOf(parseHash(toHash(at)))
    path.push(at)
  }
  expect(path).toEqual(['caching/caching-strategies', 'caching', 'data', 'system'])
})
