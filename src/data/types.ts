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
  /** Shares the URL's first segment with group and area ids, so must differ. */
  id: 'system' | 'concepts'
  title: string
}

/** An outer bubble. It is drawn as a frame around the areas that name it. */
export interface Group {
  /** Unique across all maps. Used in the URL, so changing it breaks links. */
  id: string
  title: string
  tagline: string
  map: AreaMap['id']
  /** OKLCH hue (0-360) that the group's colours are derived from. */
  hue: number
}

export interface Area {
  /** Unique across all maps. Used in the URL, so changing it breaks links. */
  id: string
  title: string
  tagline: string
  map: AreaMap['id']
  /** Id of the group this area is nested in. */
  group?: string
  /** Position on that map's grid, zero-based. */
  cell: { col: number; row: number }
  /** OKLCH hue (0-360) that the area's colours are derived from. */
  hue: number
  topics: Topic[]
}

/**
 * An arrow between two areas or groups on the same map. They must share a row
 * or column with nothing in between. If several would do, the first is used.
 */
export interface Connection {
  /** Area or group id. */
  from: string
  /** Area or group id. */
  to: string
  label: string
}
