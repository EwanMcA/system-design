import type { NodeProps } from '@xyflow/react'
import type { AreaNode as AreaNodeType } from '../lib/layout'
import { Bubble } from './Bubble'
import { MapHandles } from './MapHandles'

/** One area of the map. Everything inside it is nested bubbles. */
export function AreaNode({ data: { bubble, handles } }: NodeProps<AreaNodeType>) {
  return (
    <>
      <Bubble bubble={bubble} />
      <MapHandles handles={handles} />
    </>
  )
}
