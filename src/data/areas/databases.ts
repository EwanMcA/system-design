import type { Area } from '../types'

export const databases: Area = {
  id: 'databases',
  title: 'Databases',
  tagline: 'The source of truth',
  map: 'system',
  group: 'data',
  cell: { col: 2, row: 1 },
  hue: 265,
  topics: [
    {
      id: 'sql-vs-nosql',
      title: 'SQL vs NoSQL',
      summary: 'Relational, key-value, document, wide-column and graph models.',
    },
    {
      id: 'indexing',
      title: 'Indexing',
      summary: 'B-trees, LSM trees and trading write cost for read speed.',
    },
    {
      id: 'replication',
      title: 'Replication',
      summary: 'Copies of data for availability and read scale.',
      concepts: [
        {
          title: 'Single-leader',
          text: 'All writes go to one node and are streamed to read replicas.',
        },
        {
          title: 'Multi-leader',
          text: 'Several nodes accept writes, so conflicts must be detected and resolved.',
        },
        {
          title: 'Leaderless',
          text: 'Clients write to and read from several nodes. With N replicas, choosing W + R > N makes read and write sets overlap.',
        },
        {
          title: 'Replication lag',
          text: 'An asynchronous replica can return old data, which breaks read-your-own-writes unless you route around it.',
        },
      ],
      tradeoffs: [
        {
          option: 'Synchronous',
          pros: ['An acknowledged write survives losing the leader'],
          cons: ['Higher write latency', 'A slow or failed replica can stall writes'],
        },
        {
          option: 'Asynchronous',
          pros: ['Fast writes', 'Replicas can be far away or briefly offline'],
          cons: ['Failover can lose recent writes', 'Reads from replicas may be stale'],
        },
      ],
      interviewTips: [
        'Replicas scale reads, not writes. If writes are the bottleneck, talk about sharding.',
        'Name the reads that cannot tolerate lag, and send those to the leader.',
        'Explain how failover works: who decides, and how you avoid two leaders.',
      ],
      related: ['databases/sharding', 'distributed/cap-pacelc', 'distributed/consensus'],
    },
    {
      id: 'sharding',
      title: 'Sharding',
      summary: 'Splitting data across nodes; the shard key decides everything.',
    },
    {
      id: 'transactions',
      title: 'Transactions & isolation',
      summary: 'ACID, isolation levels and the anomalies each one allows.',
    },
    {
      id: 'denormalization',
      title: 'Denormalization',
      summary: 'Duplicating data so that reads avoid expensive joins.',
    },
  ],
}
