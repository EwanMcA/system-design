import type { CSSProperties } from 'react'
import type { NodeProps } from '@xyflow/react'
import { useNavigate } from '../lib/navigation'
import type { GroupNode as GroupNodeType } from '../lib/layout'
import { MapHandles } from './MapHandles'

/** The frame around a group. Its areas are separate nodes drawn on top. */
export function GroupNode({ data: { group, handles } }: NodeProps<GroupNodeType>) {
  const navigate = useNavigate()

  return (
    <section className="group" style={{ '--hue': group.hue } as CSSProperties}>
      <button className="group-header" onClick={() => navigate(group.id)}>
        <strong>{group.title}</strong>
        <span>{group.tagline}</span>
      </button>
      <MapHandles handles={handles} />
    </section>
  )
}
