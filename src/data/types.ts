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

export interface Area {
  /** Unique across the map. Used in the URL, so changing it breaks links. */
  id: string
  title: string
  tagline: string
  /** Position on the map grid, zero-based. */
  cell: { col: number; row: number }
  /** OKLCH hue (0-360) that the area's colours are derived from. */
  hue: number
  topics: Topic[]
}

/** An arrow on the map between two neighbouring areas. */
export interface Connection {
  from: string
  to: string
  label: string
}
