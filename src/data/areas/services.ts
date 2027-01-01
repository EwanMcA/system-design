import type { Area } from '../types'

export const services: Area = {
  id: 'services',
  title: 'Services & compute',
  tagline: 'Where the logic runs',
  map: 'system',
  cell: { col: 3, row: 0 },
  hue: 110,
  topics: [
    {
      id: 'load-balancing',
      title: 'Load balancing',
      summary: 'L4 versus L7, algorithms, health checks and sticky sessions.',
    },
    {
      id: 'monolith-microservices',
      title: 'Monolith vs microservices',
      summary: 'Independent deployment and scaling, paid for in distribution.',
    },
    {
      id: 'scaling',
      title: 'Vertical & horizontal scaling',
      summary: 'Bigger machines or more of them, and why statelessness helps.',
    },
    {
      id: 'service-discovery',
      title: 'Service discovery',
      summary: 'How instances find each other as they come and go.',
    },
    {
      id: 'autoscaling',
      title: 'Autoscaling',
      summary: 'Scaling signals, warm-up time and protecting what is downstream.',
    },
    {
      id: 'serverless',
      title: 'Containers & serverless',
      summary: 'Control versus operational effort, and the cost of cold starts.',
    },
  ],
}
