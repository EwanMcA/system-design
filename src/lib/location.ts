import { useMemo, useSyncExternalStore } from 'react'
import { findArea, findGroup, findMap, systemMap } from '../data'
import type { AreaMap, Group } from '../data/types'
import type { Bubble } from './bubbles'
import { bubbleFor } from './layout'

/** What we are looking at. The most specific place present is the target. */
export interface MapLocation {
  map: AreaMap
  /** Also set for an area that is nested in a group. */
  group?: Group
  /** The area, then each bubble inside the last. Empty for a map or group. */
  trail: Bubble[]
}

// The location lives in the URL hash so every bubble is linkable and the back
// button works, with no server-side routing needed on GitHub Pages.

/** Unknown ids fall back to the nearest level that does exist. */
export function parseHash(hash: string): MapLocation {
  const [id, ...rest] = hash.replace(/^#\/?/, '').split('/')
  const area = findArea(id)
  const trail: Bubble[] = []
  let bubble = area && bubbleFor(area)
  while (bubble) {
    trail.push(bubble)
    const nextId = rest.shift()
    bubble = bubble.children.find((child) => child.id === nextId)
  }
  const group = findGroup(area ? (area.group ?? '') : id)
  const map = findMap(area?.map ?? group?.map ?? id) ?? systemMap
  return { map, group, trail }
}

/** The path of the place itself, as `navigate` takes it. */
export const pathOf = ({ map, group, trail }: MapLocation) =>
  trail.at(-1)?.path ?? group?.id ?? map.id

/** The path one level out: the parent bubble, then the group, then the map. */
export function parentPathOf({ map, group, trail }: MapLocation) {
  if (trail.length > 1) return trail[trail.length - 2].path
  return trail.length === 1 && group ? group.id : map.id
}

/** Takes a map, group or bubble path. The system map is the home page, so it gets `#/`. */
export const toHash = (path: string) => (path === systemMap.id ? '#/' : `#/${path}`)

const REPLACED = 'locationreplaced'

/** Updates the URL without a history entry, for when the user moves by hand. */
export function replaceLocation(path: string) {
  window.history.replaceState(window.history.state, '', toHash(path))
  // Browsers only announce changes that are navigations.
  window.dispatchEvent(new Event(REPLACED))
}

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  window.addEventListener(REPLACED, onChange)
  return () => {
    window.removeEventListener('hashchange', onChange)
    window.removeEventListener(REPLACED, onChange)
  }
}

export function useMapLocation(): MapLocation {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  return useMemo(() => parseHash(hash), [hash])
}
