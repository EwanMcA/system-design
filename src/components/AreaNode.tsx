import type { CSSProperties } from 'react'
import { Handle, Position, type NodeProps } from '@xyflow/react'
import { useNavigate } from '../lib/navigation'
import type { AreaNode as AreaNodeType } from '../lib/layout'

const SIDES = [Position.Top, Position.Right, Position.Bottom, Position.Left]

/**
 * One area of the map. Both zoom levels are always rendered; the `data-zoom`
 * attribute on the map decides which one CSS shows.
 */
export function AreaNode({ data: { area } }: NodeProps<AreaNodeType>) {
  const navigate = useNavigate()

  return (
    <section className="area" style={{ '--hue': area.hue } as CSSProperties}>
      <button className="area-overview" onClick={() => navigate(area.id)}>
        <span className="area-title">{area.title}</span>
        <span className="area-tagline">{area.tagline}</span>
      </button>

      <div className="area-detail">
        <h2>
          <button onClick={() => navigate(area.id)}>{area.title}</button>
        </h2>
        <p>{area.tagline}</p>
        <ul>
          {area.topics.map((topic) => (
            <li key={topic.id}>
              <button className="topic" onClick={() => navigate(area.id, topic.id)}>
                <strong>{topic.title}</strong>
                <span>{topic.summary}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {SIDES.map((side) => (
        <Handle key={side} id={side} type="source" position={side} isConnectable={false} />
      ))}
    </section>
  )
}
