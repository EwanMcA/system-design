import type { Area } from '../types'

export const security: Area = {
  id: 'security',
  title: 'Security',
  tagline: 'Keeping the wrong people out',
  map: 'concepts',
  cell: { col: 1, row: 1 },
  hue: 325,
  topics: [
    {
      id: 'authn-authz',
      title: 'AuthN vs AuthZ',
      summary: 'Who you are, versus what you are allowed to do.',
    },
    {
      id: 'sessions-tokens',
      title: 'Sessions vs tokens',
      summary: 'Server-side state or self-contained JWTs, and revocation.',
    },
    {
      id: 'oauth-oidc',
      title: 'OAuth 2.0 & OIDC',
      summary: 'Delegated access, and identity layered on top.',
    },
    {
      id: 'encryption',
      title: 'Encryption & secrets',
      summary: 'At rest, in transit, and managing the keys.',
    },
    {
      id: 'ddos',
      title: 'DDoS & abuse',
      summary: 'Absorbing and filtering hostile traffic at the edge.',
    },
    {
      id: 'multi-tenancy',
      title: 'Tenant isolation',
      summary: 'Shared or separate resources for each customer.',
    },
  ],
}
