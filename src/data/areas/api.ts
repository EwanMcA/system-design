import type { Area } from '../types'

export const api: Area = {
  id: 'api',
  title: 'API layer',
  tagline: 'The contract with clients',
  map: 'system',
  cell: { col: 1, row: 0 },
  hue: 145,
  topics: [
    {
      id: 'api-styles',
      title: 'REST, GraphQL, gRPC',
      summary: 'Resource, query and procedure styles, and who each one suits.',
    },
    {
      id: 'api-gateway',
      title: 'API gateway',
      summary: 'One front door for routing, auth, quotas and aggregation.',
    },
    {
      id: 'rate-limiting',
      title: 'Rate limiting',
      summary: 'Token bucket, sliding window and friends, enforced across nodes.',
    },
    {
      id: 'pagination',
      title: 'Pagination',
      summary: 'Offset versus cursor, and behaviour when the data shifts.',
    },
    {
      id: 'idempotency',
      title: 'Idempotency keys',
      summary: 'Making retries of non-idempotent operations safe.',
    },
    {
      id: 'versioning',
      title: 'Versioning',
      summary: 'Evolving a contract without breaking existing clients.',
    },
    {
      id: 'realtime-transports',
      title: 'Real-time transports',
      summary: 'Long polling, server-sent events and WebSockets.',
    },
  ],
}
