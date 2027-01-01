import { useCallback, useEffect } from 'react'
import { useReactFlow } from '@xyflow/react'
import { findArea } from '../data'
import { areaRect, mapRect } from './layout'
import { toHash, type MapLocation } from './location'

// Keep in step with the detail panel's size in index.css.
const NARROW_SCREEN = '(max-width: 720px)'
const PANEL_WIDTH = 440
const PANEL_HEIGHT_NARROW = 0.55
// Leaves room for the zoom controls.
const BOTTOM_PADDING = 64

/** Keeps the viewport pointed at the current location. */
export function useMapCamera({ area, topic }: MapLocation) {
  const { fitBounds, viewportInitialized } = useReactFlow()
  const areaId = area?.id
  const isPanelOpen = Boolean(topic)

  const focus = useCallback(() => {
    const target = areaId ? findArea(areaId) : undefined
    const narrow = window.matchMedia(NARROW_SCREEN).matches
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    void fitBounds(target ? areaRect(target) : mapRect, {
      duration: reduceMotion ? 0 : 600,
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
  }, [areaId, isPanelOpen, fitBounds])

  useEffect(() => {
    if (viewportInitialized) focus()
  }, [viewportInitialized, focus])

  /** Navigate, or re-centre if we are already there but have panned away. */
  return useCallback(
    (nextAreaId?: string, nextTopicId?: string) => {
      const next = toHash(nextAreaId, nextTopicId)
      if (next === toHash(areaId, topic?.id)) focus()
      else window.location.hash = next
    },
    [areaId, topic?.id, focus],
  )
}
