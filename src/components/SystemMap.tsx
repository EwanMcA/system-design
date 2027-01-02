import { useMemo } from 'react'
import {
  Background,
  BackgroundVariant,
  ConnectionMode,
  Controls,
  ReactFlow,
  type NodeTypes,
} from '@xyflow/react'
import type { AreaMap } from '../data/types'
import { mapElements, maxZoom } from '../lib/layout'
import { AreaNode } from './AreaNode'
import { GroupNode } from './GroupNode'

const nodeTypes: NodeTypes = { area: AreaNode, frame: GroupNode }

interface Props {
  map: AreaMap
  /** Called when the viewport comes to rest. */
  onMoveEnd: () => void
}

export function SystemMap({ map, onMoveEnd }: Props) {
  const { nodes, edges } = useMemo(() => mapElements(map), [map])

  return (
    <main className="map">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        connectionMode={ConnectionMode.Loose}
        minZoom={0.05}
        maxZoom={maxZoom}
        nodesDraggable={false}
        nodesConnectable={false}
        nodesFocusable={false}
        edgesFocusable={false}
        elementsSelectable={false}
        zoomOnDoubleClick={false}
        onMoveEnd={onMoveEnd}
      >
        <Background variant={BackgroundVariant.Dots} gap={40} size={2} />
        <Controls orientation="horizontal" showInteractive={false} showFitView={false} />
      </ReactFlow>
    </main>
  )
}
