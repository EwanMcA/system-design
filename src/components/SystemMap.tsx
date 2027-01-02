import { useMemo } from 'react'
import {
  Background,
  BackgroundVariant,
  ConnectionMode,
  Controls,
  ReactFlow,
  useViewportStore,
  type NodeTypes,
  type ViewportStore,
} from '@xyflow/react'
import type { AreaMap } from '../data/types'
import { AREA_HEIGHT, AREA_WIDTH, mapElements } from '../lib/layout'
import { AreaNode } from './AreaNode'
import { GroupNode } from './GroupNode'

const nodeTypes: NodeTypes = { area: AreaNode, frame: GroupNode }

/**
 * Semantic zoom: show topics once a single area fills a good part of the
 * screen. Relative to the viewport, so it works on phones and big monitors.
 * In the overview of a two-column map, each area is just under 0.43 wide.
 */
const selectZoomLevel = ({ transform: [, , zoom], width, height }: ViewportStore) =>
  (AREA_WIDTH * zoom) / width > 0.44 || (AREA_HEIGHT * zoom) / height > 0.5 ? 'detail' : 'overview'

interface Props {
  map: AreaMap
  /** An open topic leaves little room for its area, but still needs its detail. */
  isTopicOpen: boolean
}

export function SystemMap({ map, isTopicOpen }: Props) {
  const zoomLevel = useViewportStore(selectZoomLevel)
  const { nodes, edges } = useMemo(() => mapElements(map), [map])

  return (
    <main className="map" data-zoom={isTopicOpen ? 'detail' : zoomLevel}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        connectionMode={ConnectionMode.Loose}
        minZoom={0.05}
        maxZoom={3}
        nodesDraggable={false}
        nodesConnectable={false}
        nodesFocusable={false}
        edgesFocusable={false}
        elementsSelectable={false}
        zoomOnDoubleClick={false}
      >
        <Background variant={BackgroundVariant.Dots} gap={40} size={2} />
        <Controls orientation="horizontal" showInteractive={false} showFitView={false} />
      </ReactFlow>
    </main>
  )
}
