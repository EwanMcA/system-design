import type { Area } from '../types'

export const distributed: Area = {
  id: 'distributed',
  title: 'Distributed systems',
  tagline: 'Theory underneath it all',
  map: 'concepts',
  cell: { col: 0, row: 0 },
  hue: 300,
  topics: [
    {
      id: 'cap-pacelc',
      title: 'CAP & PACELC',
      summary: 'What you give up in a partition, and in normal running.',
    },
    {
      id: 'consistency-models',
      title: 'Consistency models',
      summary: 'From linearizable to eventual, and what clients observe.',
    },
    {
      id: 'consensus',
      title: 'Consensus',
      summary: 'Raft, Paxos and agreeing on a leader or a log.',
    },
    {
      id: 'consistent-hashing',
      title: 'Consistent hashing',
      summary: 'Adding or removing nodes while moving few keys.',
    },
    {
      id: 'distributed-transactions',
      title: 'Sagas & 2PC',
      summary: 'Changing several systems with or without atomic commit.',
    },
    {
      id: 'unique-ids',
      title: 'Unique IDs & clocks',
      summary: 'Snowflake, UUIDs, clock skew and logical time.',
    },
    {
      id: 'latency-numbers',
      title: 'Latency numbers',
      summary: 'Orders of magnitude for memory, disk and network, for estimates.',
    },
  ],
}
