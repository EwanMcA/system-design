import { MarkerType, Position, type Edge, type Node, type Rect } from '@xyflow/react'
import { areas, connections, findArea } from '../data'
import type { Area, AreaMap, Connection } from '../data/types'

export const AREA_WIDTH = 600
export const AREA_HEIGHT = 440
const GAP_X = 200
const GAP_Y = 140

export type AreaNode = Node<{ area: Area }, 'area'>

export function areaRect({ cell }: Area): Rect {
  return {
    x: cell.col * (AREA_WIDTH + GAP_X),
    y: cell.row * (AREA_HEIGHT + GAP_Y),
    width: AREA_WIDTH,
    height: AREA_HEIGHT,
  }
}

/** The bounds of a whole map. */
export function mapRect({ id }: AreaMap): Rect {
  const rects = areas.filter((area) => area.map === id).map(areaRect)
  return {
    x: 0,
    y: 0,
    width: Math.max(...rects.map(({ x }) => x)) + AREA_WIDTH,
    height: Math.max(...rects.map(({ y }) => y)) + AREA_HEIGHT,
  }
}

function toNode(area: Area): AreaNode {
  const { x, y, width, height } = areaRect(area)
  return { id: area.id, type: 'area', position: { x, y }, width, height, data: { area } }
}

/** The sides of two neighbouring areas that face each other. */
function facingSides(from: Area, to: Area): [Position, Position] {
  if (to.cell.col > from.cell.col) return [Position.Right, Position.Left]
  if (to.cell.col < from.cell.col) return [Position.Left, Position.Right]
  if (to.cell.row > from.cell.row) return [Position.Bottom, Position.Top]
  return [Position.Top, Position.Bottom]
}

function toEdge({ from, to, label }: Connection): Edge[] {
  const source = findArea(from)
  const target = findArea(to)
  if (!source || !target) return []
  const [sourceHandle, targetHandle] = facingSides(source, target)
  return [
    {
      id: `${from}-${to}`,
      source: from,
      target: to,
      sourceHandle,
      targetHandle,
      label,
      type: 'straight',
      markerEnd: {
        type: MarkerType.ArrowClosed,
        width: 16,
        height: 16,
        color: 'var(--ink-soft)',
      },
    },
  ]
}

export function mapElements({ id }: AreaMap): { nodes: AreaNode[]; edges: Edge[] } {
  return {
    nodes: areas.filter((area) => area.map === id).map(toNode),
    edges: connections.filter(({ from }) => findArea(from)?.map === id).flatMap(toEdge),
  }
}
