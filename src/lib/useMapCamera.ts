import { useCallback, useEffect, useRef } from 'react'
import { useReactFlow, useReactFlowStoreApi } from '@xyflow/react'
import { bubbleInView } from './bubbles'
import { bubblesOn, groupRect, mapRect } from './layout'
import { pathOf, replaceLocation, toHash, type MapLocation } from './location'

/** Points the viewport at the current location, and keeps that in step with the viewport. */
export function useMapCamera(location: MapLocation) {
  const { fitBounds, viewportInitialized } = useReactFlow()
  const { viewportStore } = useReactFlowStoreApi()
  const shownMap = useRef(location.map)
  /** The place the user moved to by hand, which the camera must not re-centre. */
  const followed = useRef<string>(undefined)
  /** Identifies the camera's latest move while it is running. */
  const flight = useRef<object>(undefined)

  const focus = useCallback(() => {
    const { map, group, trail } = location
    const bubble = trail.at(-1)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Panning between separate maps would be meaningless, so cut instead.
    const changedMap = shownMap.current !== map
    shownMap.current = map
    // With nothing inside to make room for, show more of the surroundings.
    const isLeaf = bubble?.children.length === 0
    const margin = isLeaf ? '14%' : '24px'

    const thisFlight = {}
    flight.current = thisFlight
    void fitBounds(bubble?.rect ?? (group ? groupRect(group) : mapRect(map)), {
      duration: reduceMotion || changedMap ? 0 : 800,
      // The bottom leaves room for the zoom controls.
      padding: { top: margin, left: margin, right: margin, bottom: isLeaf ? margin : '64px' },
    }).finally(() => {
      if (flight.current === thisFlight) flight.current = undefined
    })
  }, [location, fitBounds])

  useEffect(() => {
    if (!viewportInitialized) return
    const isFollowed = followed.current === pathOf(location)
    followed.current = undefined
    if (!isFollowed) focus()
  }, [viewportInitialized, location, focus])

  /** Navigate, or re-centre if we are already there but have panned away. */
  const navigate = useCallback(
    (path: string) => {
      if (path === pathOf(location)) focus()
      else window.location.hash = toHash(path)
    },
    [location, focus],
  )

  /** Zooming or panning by hand updates the location to whatever is now in view. */
  const follow = useCallback(() => {
    if (flight.current) return
    const bubble = bubbleInView(bubblesOn(location.map), viewportStore.getState())
    // Small moves around a group or a whole map don't leave it.
    if (!bubble && location.trail.length === 0) return
    const path = bubble?.path ?? location.map.id
    if (path === pathOf(location)) return
    followed.current = path
    replaceLocation(path)
  }, [location, viewportStore])

  return { navigate, follow }
}
