/** A reference to a topic in any area, as `areaId/topicId`. */
export type TopicRef = `${string}/${string}`

export interface Tradeoff {
  option: string
  pros: string[]
  cons: string[]
}

export interface Topic {
  /** Unique within its area. Used in the URL, so changing it breaks links. */
  id: string
  title: string
  /** One line, shown on the map itself. */
  summary: string
  /** Everything below is optional and shown in the detail panel. */
  concepts?: string[]
  tradeoffs?: Tradeoff[]
  interviewTips?: string[]
  related?: TopicRef[]
}

/** One of the separate maps, shown as tabs. */
export interface AreaMap {
  /** Shares the URL's first segment with area ids, so must differ from them. */
  id: 'system' | 'concepts'
  title: string
}

export interface Area {
  /** Unique across all maps. Used in the URL, so changing it breaks links. */
  id: string
  title: string
  tagline: string
  map: AreaMap['id']
  /** Position on that map's grid, zero-based. */
  cell: { col: number; row: number }
  /** OKLCH hue (0-360) that the area's colours are derived from. */
  hue: number
  topics: Topic[]
}

/** An arrow between two neighbouring areas on the same map. */
export interface Connection {
  from: string
  to: string
  label: string
}
