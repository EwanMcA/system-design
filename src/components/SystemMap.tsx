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
import { AREA_HEIGHT, AREA_WIDTH, edges, nodes } from '../lib/layout'
import { AreaNode } from './AreaNode'

const nodeTypes: NodeTypes = { area: AreaNode }

/**
 * Semantic zoom: show topics once a single area fills a good part of the
 * screen. Relative to the viewport, so it works on phones and big monitors.
 */
const selectZoomLevel = ({ transform: [, , zoom], width, height }: ViewportStore) =>
  (AREA_WIDTH * zoom) / width > 0.4 || (AREA_HEIGHT * zoom) / height > 0.5 ? 'detail' : 'overview'

export function SystemMap() {
  const zoomLevel = useViewportStore(selectZoomLevel)

  return (
    <main className="map" data-zoom={zoomLevel}>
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
