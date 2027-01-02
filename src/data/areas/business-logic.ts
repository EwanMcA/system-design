import type { Area } from '../types'

export const businessLogic: Area = {
  id: 'business-logic',
  title: 'Business logic',
  tagline: 'Where the work is done',
  map: 'system',
  group: 'application',
  cell: { col: 1, row: 1 },
  hue: 110,
  topics: [
    {
      id: 'domain-boundaries',
      title: 'Domain boundaries',
      summary: 'Which module owns which data and rules, and how they interact.',
    },
    {
      id: 'concurrency-control',
      title: 'Concurrency control',
      summary: 'Optimistic or pessimistic locking, to stop double bookings.',
    },
    {
      id: 'state-machines',
      title: 'State machines',
      summary: 'Explicit states and transitions for orders, payments and the like.',
    },
    {
      id: 'background-jobs',
      title: 'Background jobs',
      summary: 'Moving slow or scheduled work out of the request path.',
    },
  ],
}
