import type { Area } from '../types'

export const edge: Area = {
  id: 'edge',
  title: 'Edge & CDN',
  tagline: 'Serving users from nearby',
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
  ],
}
