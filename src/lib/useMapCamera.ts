import { useCallback, useEffect, useRef } from 'react'
import { useReactFlow } from '@xyflow/react'
import { areaRect, groupRect, mapRect } from './layout'
import { toHash, type MapLocation } from './location'

// Keep in step with the detail panel's size in index.css.
const NARROW_SCREEN = '(max-width: 720px)'
const PANEL_WIDTH = 440
const PANEL_HEIGHT_NARROW = 0.55
// Leaves room for the zoom controls.
const BOTTOM_PADDING = 64

/** Keeps the viewport pointed at the current location. */
export function useMapCamera({ map, group, area, topic }: MapLocation) {
  const { fitBounds, viewportInitialized } = useReactFlow()
  const shownMap = useRef(map)
  const isPanelOpen = Boolean(topic)

  const focus = useCallback(() => {
    const narrow = window.matchMedia(NARROW_SCREEN).matches
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Panning between separate maps would be meaningless, so cut instead.
    const changedMap = shownMap.current !== map
    shownMap.current = map
    const target = area ? areaRect(area) : group ? groupRect(group) : mapRect(map)
    void fitBounds(target, {
      duration: reduceMotion || changedMap ? 0 : 600,
      padding: {
        top: '24px',
        left: '24px',
        right: isPanelOpen && !narrow ? `${PANEL_WIDTH + 24}px` : '24px',
        bottom:
          isPanelOpen && narrow
            ? `${window.innerHeight * PANEL_HEIGHT_NARROW + 16}px`
            : `${BOTTOM_PADDING}px`,
      },
    })
  }, [map, group, area, isPanelOpen, fitBounds])

  useEffect(() => {
    if (viewportInitialized) focus()
  }, [viewportInitialized, focus])

  /** Navigate, or re-centre if we are already there but have panned away. */
  return useCallback(
    (nextId: string, nextTopicId?: string) => {
      const next = toHash(nextId, nextTopicId)
      if (next === toHash(area?.id ?? group?.id ?? map.id, topic?.id)) focus()
      else window.location.hash = next
    },
    [map, group, area, topic, focus],
  )
}
