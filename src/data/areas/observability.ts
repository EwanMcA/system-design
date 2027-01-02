import type { Area } from '../types'

export const observability: Area = {
  id: 'observability',
  title: 'Observability',
  tagline: 'Knowing what is going on',
  map: 'concepts',
  cell: { col: 0, row: 1 },
  hue: 175,
  topics: [
    {
      id: 'metrics',
      title: 'Metrics',
      summary: 'Cheap aggregates over time; percentiles over averages.',
    },
    {
      id: 'logging',
      title: 'Logging',
      summary: 'Structured events, sampling and retention cost.',
    },
    {
      id: 'tracing',
      title: 'Distributed tracing',
      summary: 'Following one request through many services.',
    },
    {
      id: 'alerting',
      title: 'Alerting',
      summary: 'Paging on symptoms that users feel, not on every cause.',
    },
    {
      id: 'deployments',
      title: 'Safe deployments',
      summary: 'Canary, blue-green and feature flags to limit blast radius.',
    },
  ],
}
