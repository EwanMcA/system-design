import type { Area } from '../types'

export const messaging: Area = {
  id: 'messaging',
  title: 'Messaging & streaming',
  tagline: 'Decoupling work in time',
  map: 'system',
  cell: { col: 0, row: 1 },
  hue: 345,
  topics: [
    {
      id: 'queues-vs-streams',
      title: 'Queues vs streams',
      summary: 'Work handed out once, or a log that many consumers replay.',
    },
    {
      id: 'pub-sub',
      title: 'Pub/sub',
      summary: 'Fan-out of events to subscribers the publisher does not know.',
    },
    {
      id: 'delivery-semantics',
      title: 'Delivery semantics',
      summary: 'At most once, at least once, and what exactly-once really means.',
    },
    {
      id: 'ordering',
      title: 'Ordering & partitioning',
      summary: 'Order within a partition, parallelism across them.',
    },
    {
      id: 'dead-letter',
      title: 'Retries & dead letters',
      summary: 'Handling poison messages without blocking the rest.',
    },
    {
      id: 'outbox-cdc',
      title: 'Outbox & CDC',
      summary: 'Publishing events reliably alongside a database write.',
    },
  ],
}
