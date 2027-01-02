import type { Area } from '../types'

export const reliability: Area = {
  id: 'reliability',
  title: 'Reliability',
  tagline: 'Staying up when parts fail',
  map: 'concepts',
  cell: { col: 1, row: 0 },
  hue: 15,
  topics: [
    {
      id: 'slos',
      title: 'SLIs, SLOs & SLAs',
      summary: 'Defining good enough, and spending the error budget.',
    },
    {
      id: 'redundancy',
      title: 'Redundancy & failover',
      summary: 'Active-active, active-passive and single points of failure.',
    },
    {
      id: 'retries',
      title: 'Timeouts & retries',
      summary: 'Backoff with jitter, and avoiding retry storms.',
    },
    {
      id: 'circuit-breakers',
      title: 'Circuit breakers & bulkheads',
      summary: 'Containing a failing dependency before it spreads.',
    },
    {
      id: 'load-shedding',
      title: 'Backpressure & shedding',
      summary: 'Refusing some work so the rest still succeeds.',
    },
    {
      id: 'disaster-recovery',
      title: 'Disaster recovery',
      summary: 'RPO, RTO, backups and multi-region strategies.',
    },
  ],
}
