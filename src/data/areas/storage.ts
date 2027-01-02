import type { Area } from '../types'

export const storage: Area = {
  id: 'storage',
  title: 'Storage & search',
  tagline: 'Blobs, files and finding things',
  map: 'system',
  group: 'data',
  cell: { col: 3, row: 1 },
  hue: 60,
  topics: [
    {
      id: 'object-storage',
      title: 'Object storage',
      summary: 'Cheap, durable blobs addressed by key; the home for media.',
    },
    {
      id: 'block-file-object',
      title: 'Block, file & object',
      summary: 'Three storage interfaces and the workloads they fit.',
    },
    {
      id: 'presigned-urls',
      title: 'Presigned uploads',
      summary: 'Letting clients transfer large files without proxying them.',
    },
    {
      id: 'full-text-search',
      title: 'Full-text search',
      summary: 'Inverted indexes, relevance and keeping the index in sync.',
    },
    {
      id: 'warehouse-lake',
      title: 'Warehouse & data lake',
      summary: 'Columnar analytics, kept apart from the transactional path.',
    },
  ],
}
