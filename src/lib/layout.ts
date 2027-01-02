import type { CSSProperties } from 'react'
import { MarkerType, Position, type Edge, type Node, type Rect } from '@xyflow/react'
import { areas, connections, findArea, findGroup, groups } from '../data'
import type { Area, AreaMap, Connection, Group } from '../data/types'
import { areaBubble, BUBBLE_HEIGHT, BUBBLE_WIDTH, flatten, type Bubble } from './bubbles'

const AREA_WIDTH = BUBBLE_WIDTH
const AREA_HEIGHT = BUBBLE_HEIGHT
const GAP_X = 300
const GAP_Y = 100
const GROUP_PADDING = 32
// Keep in step with .group-header in index.css.
const GROUP_HEADER = 120

/** Somewhere an arrow can attach: one side of a node, at one grid row or column. */
export interface HandleSpec {
  id: string
  side: Position
  style: CSSProperties
}

export type AreaNode = Node<{ bubble: Bubble; handles: HandleSpec[] }, 'area'>
export type GroupNode = Node<{ group: Group; handles: HandleSpec[] }, 'frame'>

const cellX = (col: number) => col * (AREA_WIDTH + GAP_X)
const cellY = (row: number) => row * (AREA_HEIGHT + GAP_Y)

const bubbles = new Map(
  areas.map((area) => [
    area.id,
    areaBubble(area, { x: cellX(area.cell.col), y: cellY(area.cell.row) }),
  ]),
)

export const bubbleFor = ({ id }: Area): Bubble => bubbles.get(id)!

/** The outermost bubbles of a map. */
export const bubblesOn = ({ id }: AreaMap): Bubble[] =>
  areas.filter(({ map }) => map === id).map(bubbleFor)

const smallestWidth = Math.min(
  ...[...bubbles.values()].flatMap(flatten).map(({ rect }) => rect.width),
)
/** Lets the deepest bubble fill a very large screen. */
export const maxZoom = 4000 / smallestWidth

const areaRect = (area: Area): Rect => bubbleFor(area).rect

function boundsOf(rects: Rect[]): Rect {
  const x = Math.min(...rects.map((rect) => rect.x))
  const y = Math.min(...rects.map((rect) => rect.y))
  return {
    x,
    y,
    width: Math.max(...rects.map((rect) => rect.x + rect.width)) - x,
    height: Math.max(...rects.map((rect) => rect.y + rect.height)) - y,
  }
}

/** A group is a frame around its areas, with room for a header. */
export function groupRect({ id }: Group): Rect {
  const inner = boundsOf(areas.filter((area) => area.group === id).map(areaRect))
  return {
    x: inner.x - GROUP_PADDING,
    y: inner.y - GROUP_HEADER,
    width: inner.width + GROUP_PADDING * 2,
    height: inner.height + GROUP_HEADER + GROUP_PADDING,
  }
}

/** The bounds of a whole map. */
export function mapRect({ id }: AreaMap): Rect {
  return boundsOf([
    ...areas.filter((area) => area.map === id).map(areaRect),
    ...groups.filter((group) => group.map === id).map(groupRect),
  ])
}

const unique = (values: number[]) => [...new Set(values)].sort((a, b) => a - b)

/** The grid rows and columns that an area or group covers. */
export function footprint(id: string): { cols: number[]; rows: number[] } {
  const area = findArea(id)
  const members = area ? [area] : areas.filter(({ group }) => group === id)
  return {
    cols: unique(members.map(({ cell }) => cell.col)),
    rows: unique(members.map(({ cell }) => cell.row)),
  }
}

/** Handles sit level with cell centres, so arrows between cells are straight. */
function handlesFor(id: string, rect: Rect): HandleSpec[] {
  const { cols, rows } = footprint(id)
  return [
    ...rows.flatMap((row) =>
      [Position.Left, Position.Right].map((side) => ({
        id: `${side}-${row}`,
        side,
        style: { top: cellY(row) + AREA_HEIGHT / 2 - rect.y },
      })),
    ),
    ...cols.flatMap((col) =>
      [Position.Top, Position.Bottom].map((side) => ({
        id: `${side}-${col}`,
        side,
        style: { left: cellX(col) + AREA_WIDTH / 2 - rect.x },
      })),
    ),
  ]
}

const place = ({ x, y, width, height }: Rect) => ({ position: { x, y }, width, height })

function toAreaNode(area: Area): AreaNode {
  const bubble = bubbleFor(area)
  return {
    id: area.id,
    type: 'area',
    ...place(bubble.rect),
    data: { bubble, handles: handlesFor(area.id, bubble.rect) },
  }
}

function toGroupNode(group: Group): GroupNode {
  const rect = groupRect(group)
  return {
    id: group.id,
    type: 'frame', // React Flow has its own built-in 'group' type.
    ...place(rect),
    // Behind the arrows between its own areas.
    zIndex: -1,
    data: { group, handles: handlesFor(group.id, rect) },
  }
}

/** Whether no area sits between two places along a shared row or column. */
function isClear(from: string, to: string, along: 'col' | 'row', line: number): boolean {
  const ends = [from, to].map((id) => footprint(id)[`${along}s`])
  const [near, far] = ends[0][0] < ends[1][0] ? ends : [ends[1], ends[0]]
  const map = (findArea(from) ?? findGroup(from))?.map
  return !areas.some(
    (area) =>
      area.map === map &&
      area.cell[along === 'col' ? 'row' : 'col'] === line &&
      area.cell[along] > near[near.length - 1] &&
      area.cell[along] < far[0],
  )
}

/** The handles that face each other along the first clear shared row or column. */
export function facingHandles(from: string, to: string): [string, string] | undefined {
  const a = footprint(from)
  const b = footprint(to)
  const row = a.rows.find((line) => b.rows.includes(line) && isClear(from, to, 'col', line))
  if (row !== undefined) {
    return a.cols[0] < b.cols[0]
      ? [`${Position.Right}-${row}`, `${Position.Left}-${row}`]
      : [`${Position.Left}-${row}`, `${Position.Right}-${row}`]
  }
  const col = a.cols.find((line) => b.cols.includes(line) && isClear(from, to, 'row', line))
  if (col !== undefined) {
    return a.rows[0] < b.rows[0]
      ? [`${Position.Bottom}-${col}`, `${Position.Top}-${col}`]
      : [`${Position.Top}-${col}`, `${Position.Bottom}-${col}`]
  }
  return undefined
}

function toEdge({ from, to, label }: Connection): Edge[] {
  const handles = facingHandles(from, to)
  if (!handles) return []
  return [
    {
      id: `${from}-${to}`,
      source: from,
      target: to,
      sourceHandle: handles[0],
      targetHandle: handles[1],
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

export function mapElements({ id }: AreaMap): { nodes: (AreaNode | GroupNode)[]; edges: Edge[] } {
  const nodes = [
    ...groups.filter((group) => group.map === id).map(toGroupNode),
    ...areas.filter((area) => area.map === id).map(toAreaNode),
  ]
  const ids = new Set(nodes.map((node) => node.id))
  return { nodes, edges: connections.filter(({ from }) => ids.has(from)).flatMap(toEdge) }
}
