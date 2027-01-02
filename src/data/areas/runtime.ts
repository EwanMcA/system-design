import type { Area } from '../types'

export const runtime: Area = {
  id: 'runtime',
  title: 'Runtime & scaling',
  tagline: 'How it is run and grown',
  map: 'system',
  group: 'application',
  cell: { col: 1, row: 2 },
  hue: 85,
  topics: [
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
