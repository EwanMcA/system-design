import type { Area } from '../types'

export const edge: Area = {
  id: 'edge',
  title: 'Edge & traffic',
  tagline: 'Everything in front of your code',
  map: 'system',
  cell: { col: 0, row: 0 },
  hue: 200,
  topics: [
    {
      id: 'dns',
      title: 'DNS',
      summary: 'Turns names into addresses; also a coarse tool for routing and failover.',
    },
    {
      id: 'cdn-basics',
      title: 'CDN basics',
      summary: 'Points of presence cache content close to users and shield the origin.',
      related: ['edge/cache-control', 'caching/cache-layers'],
    },
    {
      id: 'push-vs-pull',
      title: 'Push vs pull CDN',
      summary: 'Upload content ahead of time, or fetch it on the first miss.',
    },
    {
      id: 'cache-control',
      title: 'Cache headers & purging',
      summary: 'TTLs, validators, versioned URLs and explicit invalidation.',
      related: ['caching/invalidation', 'caching/cache-layers'],
    },
    {
      id: 'edge-compute',
      title: 'Edge compute',
      summary: 'Running logic at the PoP, and the state problem that follows.',
    },
    {
      id: 'geo-routing',
      title: 'Geo routing',
      summary: 'Anycast and latency-based DNS to pick the closest location.',
    },
    {
      id: 'load-balancing',
      title: 'Load balancing',
      summary: 'L4 versus L7, algorithms, health checks and sticky sessions.',
    },
    {
      id: 'api-gateway',
      title: 'API gateway',
      summary: 'One front door for routing, auth, quotas and aggregation.',
    },
  ],
}
