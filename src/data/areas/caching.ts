import type { Area } from '../types'

export const caching: Area = {
  id: 'caching',
  title: 'Caching',
  tagline: 'Trading freshness for speed',
  map: 'system',
  group: 'data',
  cell: { col: 2, row: 0 },
  hue: 30,
  topics: [
    {
      id: 'cache-layers',
      title: 'Cache layers',
      summary: 'Browser, CDN, in-process, distributed and database caches.',
      related: ['edge/cdn-basics', 'edge/cache-control', 'caching/caching-strategies'],
    },
    {
      id: 'caching-strategies',
      title: 'Caching strategies',
      summary: 'Cache-aside, read-through, write-through and write-behind.',
      concepts: [
        {
          title: 'Cache-aside',
          text: 'The application checks the cache, loads from the database on a miss, then fills the cache. Writes update the database and delete the cached key.',
        },
        {
          title: 'Read-through',
          text: 'The same flow, but the cache itself loads from the database on a miss.',
        },
        {
          title: 'Write-through',
          text: 'Each write goes to the cache and the database before it is acknowledged.',
        },
        {
          title: 'Write-behind',
          text: 'Writes are acknowledged once in the cache and flushed to the database later.',
        },
      ],
      tradeoffs: [
        {
          option: 'Cache-aside',
          pros: ['Only caches what is requested', 'Can keep serving from the database if the cache is down'],
          cons: ['Every first read is a miss', 'Races between reads and writes can leave stale entries'],
        },
        {
          option: 'Write-through',
          pros: ['Cache is warm for recently written data', 'Cache and database stay closely aligned'],
          cons: ['Slower writes', 'Caches data that may never be read'],
        },
        {
          option: 'Write-behind',
          pros: ['Fast writes', 'Batches and coalesces database load'],
          cons: ['Can lose acknowledged writes if the cache fails', 'The database lags behind the cache'],
        },
      ],
      interviewTips: [
        'Default to cache-aside with a TTL, then say what would make you change it.',
        'State how stale the data may be before you pick a strategy.',
        'Say what happens when the cache is empty or down: can the database take the full load?',
      ],
      related: ['caching/invalidation', 'caching/stampede', 'databases/replication'],
    },
    {
      id: 'eviction',
      title: 'Eviction policies',
      summary: 'LRU, LFU and TTL: what goes when memory runs out.',
    },
    {
      id: 'invalidation',
      title: 'Invalidation',
      summary: 'Keeping cached copies acceptably close to the truth.',
    },
    {
      id: 'stampede',
      title: 'Stampedes & hot keys',
      summary: 'Many misses at once, or one key too popular for its node.',
    },
  ],
}
