import { useMemo, useSyncExternalStore } from 'react'
import { findArea, findGroup, findMap, findTopic, systemMap } from '../data'
import type { Area, AreaMap, Group, Topic } from '../data/types'

/** What we are looking at. The most specific field present is the target. */
export interface MapLocation {
  map: AreaMap
  /** Also set for an area that is nested in a group. */
  group?: Group
  area?: Area
  topic?: Topic
}

// The location lives in the URL hash so every area and topic is linkable and
// the back button works, with no server-side routing needed on GitHub Pages.

/** Unknown ids fall back to the nearest level that does exist. */
export function parseHash(hash: string): MapLocation {
  const [id, topicId] = hash.replace(/^#\/?/, '').split('/')
  const area = findArea(id)
  const topic = area && topicId ? findTopic(area.id, topicId) : undefined
  const group = findGroup(area ? (area.group ?? '') : id)
  const map = findMap(area?.map ?? group?.map ?? id) ?? systemMap
  return { map, group, area, topic }
}

/** Takes a map, group or area id. The system map is the home page, so it gets `#/`. */
export function toHash(id: string, topicId?: string): string {
  if (id === systemMap.id) return '#/'
  return '#/' + [id, topicId].filter(Boolean).join('/')
}

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

export function useMapLocation(): MapLocation {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  return useMemo(() => parseHash(hash), [hash])
}
