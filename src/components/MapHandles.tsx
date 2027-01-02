import { Handle } from '@xyflow/react'
import type { HandleSpec } from '../lib/layout'

/** Invisible points that arrows attach to. */
export function MapHandles({ handles }: { handles: HandleSpec[] }) {
  return handles.map(({ id, side, style }) => (
    <Handle key={id} id={id} type="source" position={side} style={style} isConnectable={false} />
  ))
}
