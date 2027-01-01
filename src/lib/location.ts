import { useMemo, useSyncExternalStore } from 'react'
import { findArea, findTopic } from '../data'
import type { Area, Topic } from '../data/types'

/** What the map is looking at. No area means the whole map. */
export interface MapLocation {
  area?: Area
  topic?: Topic
}

// The location lives in the URL hash so every area and topic is linkable and
// the back button works, with no server-side routing needed on GitHub Pages.

/** Unknown ids fall back to the nearest level that does exist. */
export function parseHash(hash: string): MapLocation {
  const [areaId, topicId] = hash.replace(/^#\/?/, '').split('/')
  const area = findArea(areaId)
  const topic = area && topicId ? findTopic(area.id, topicId) : undefined
  return { area, topic }
}

export function toHash(areaId?: string, topicId?: string): string {
  return '#/' + [areaId, topicId].filter(Boolean).join('/')
}

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

export function useMapLocation(): MapLocation {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  return useMemo(() => parseHash(hash), [hash])
}
