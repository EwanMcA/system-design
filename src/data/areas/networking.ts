import type { Area } from '../types'

export const networking: Area = {
  id: 'networking',
  title: 'Networking',
  tagline: 'How requests find and reach you',
  map: 'system',
  cell: { col: 0, row: 0 },
  hue: 235,
  topics: [
    {
      id: 'dns',
      title: 'DNS',
      summary: 'Turns names into addresses; also a coarse tool for routing and failover.',
    },
    {
      id: 'tcp-udp',
      title: 'TCP vs UDP',
      summary: 'Reliable, ordered streams versus low-overhead datagrams.',
    },
    {
      id: 'http-versions',
      title: 'HTTP/1.1, 2 and 3',
      summary: 'Multiplexing, head-of-line blocking and the move to QUIC.',
    },
    {
      id: 'tls',
      title: 'TLS',
      summary: 'Encryption in transit, handshake cost and where to terminate.',
    },
    {
      id: 'realtime-transports',
      title: 'Real-time transports',
      summary: 'Long polling, server-sent events and WebSockets.',
    },
    {
      id: 'latency-numbers',
      title: 'Latency numbers',
      summary: 'Orders of magnitude for memory, disk and network, for estimates.',
    },
  ],
}
