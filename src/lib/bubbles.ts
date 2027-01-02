import type { Rect, ViewportStore, XYPosition } from '@xyflow/react'
import { findArea, findTopic } from '../data'
import type { Area, Note, Topic } from '../data/types'

// Every bubble is laid out at this size, then scaled down into a slot in its
// parent. So one set of styles works at every depth, and depth is unlimited.
export const BUBBLE_WIDTH = 600
export const BUBBLE_HEIGHT = 400
/** Title and summary of an open bubble. Keep in step with index.css. */
const HEADER = 96
const PADDING = 24
const GAP = 20
/** Keeps children small enough to be closed while their parent fills the screen. */
const MAX_CHILD_SCALE = 0.5
/** A bubble opens once it covers this much of the viewport, either way. */
const OPEN_AT = 0.55

/** Where a bubble sits inside its parent, in the parent's own units. */
export interface Slot {
  x: number
  y: number
  scale: number
}

interface Content {
  /** Unique among its siblings. Used in the URL. */
  id: string
  title: string
  text?: string
  /** Only set where it differs from the parent's. */
  hue?: number
  /** Path of the bubble that clicking this one jumps to, instead of zooming in. */
  link?: string
  /** Has no notes yet. */
  isStub?: boolean
  children?: Content[]
}

export interface Bubble extends Omit<Content, 'children'> {
  /** Ids from the area down, as in the URL: `caching/eviction`. */
  path: string
  slot: Slot
  /** Position on the map, in the map's units. */
  rect: Rect
  children: Bubble[]
}

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** Notes without a title of their own are numbered, as their text is too long for a URL. */
function noteContent(note: Note, index: number): Content {
  if (typeof note === 'string') return { id: String(index + 1), title: note }
  const { title, text, notes } = note
  return { id: slugify(title), title, text, children: notes?.map(noteContent) }
}

function relatedContent(ref: string): Content {
  const [areaId, topicId] = ref.split('/')
  const topic = findTopic(areaId, topicId)
  return {
    id: ref.replace('/', '-'),
    title: topic?.title ?? ref,
    text: topic?.summary,
    hue: findArea(areaId)?.hue,
    link: ref,
  }
}

function topicContent({ id, title, summary, ...notes }: Topic): Content {
  const { concepts, tradeoffs, interviewTips, related } = notes
  const sections: (Content | undefined)[] = [
    concepts && { id: 'concepts', title: 'Concepts', children: concepts.map(noteContent) },
    tradeoffs && {
      id: 'trade-offs',
      title: 'Trade-offs',
      children: tradeoffs.map(({ option, pros, cons }) => ({
        id: slugify(option),
        title: option,
        children: [
          { id: 'pros', title: 'Pros', hue: 150, children: pros.map(noteContent) },
          { id: 'cons', title: 'Cons', hue: 25, children: cons.map(noteContent) },
        ],
      })),
    },
    interviewTips && {
      id: 'interview',
      title: 'In an interview',
      children: interviewTips.map(noteContent),
    },
    related && { id: 'related', title: 'Related', children: related.map(relatedContent) },
  ]
  return {
    id,
    title,
    text: summary,
    isStub: !concepts && !tradeoffs && !interviewTips,
    children: sections.filter((section) => section !== undefined),
  }
}

/** Packs bubbles below the header in whichever grid lets them be largest. */
export function layoutSlots(count: number): Slot[] {
  const width = BUBBLE_WIDTH - PADDING * 2
  const height = BUBBLE_HEIGHT - HEADER - PADDING
  let cols = 1
  let scale = 0
  for (let tryCols = 1; tryCols <= count; tryCols++) {
    const rows = Math.ceil(count / tryCols)
    const fit = Math.min(
      (width - GAP * (tryCols - 1)) / tryCols / BUBBLE_WIDTH,
      (height - GAP * (rows - 1)) / rows / BUBBLE_HEIGHT,
      MAX_CHILD_SCALE,
    )
    if (fit > scale) [cols, scale] = [tryCols, fit]
  }

  const rows = Math.ceil(count / cols)
  const stepX = BUBBLE_WIDTH * scale + GAP
  const stepY = BUBBLE_HEIGHT * scale + GAP
  const top = HEADER + (height - (rows * stepY - GAP)) / 2
  return Array.from({ length: count }, (_, index) => {
    const row = Math.floor(index / cols)
    // Centre the last row, which may not be full.
    const inRow = Math.min(cols, count - row * cols)
    const left = (BUBBLE_WIDTH - (inRow * stepX - GAP)) / 2
    return { x: left + (index % cols) * stepX, y: top + row * stepY, scale }
  })
}

function placeBubble(content: Content, slot: Slot, parent?: Bubble): Bubble {
  const origin = parent?.rect ?? { x: 0, y: 0, width: BUBBLE_WIDTH }
  const parentScale = origin.width / BUBBLE_WIDTH
  const scale = parentScale * slot.scale
  const bubble: Bubble = {
    ...content,
    path: parent ? `${parent.path}/${content.id}` : content.id,
    slot,
    rect: {
      x: origin.x + slot.x * parentScale,
      y: origin.y + slot.y * parentScale,
      width: BUBBLE_WIDTH * scale,
      height: BUBBLE_HEIGHT * scale,
    },
    children: [],
  }
  const children = content.children ?? []
  const slots = layoutSlots(children.length)
  bubble.children = children.map((child, index) => placeBubble(child, slots[index], bubble))
  return bubble
}

/** The bubble for an area, and everything nested in it. */
export function areaBubble(area: Area, { x, y }: XYPosition): Bubble {
  const { id, title, tagline, hue, topics } = area
  return placeBubble(
    { id, title, text: tagline, hue, children: topics.map(topicContent) },
    { x, y, scale: 1 },
  )
}

/** Every bubble in a tree, outermost first. */
export const flatten = (bubble: Bubble): Bubble[] => [bubble, ...bubble.children.flatMap(flatten)]

export type View = Pick<ViewportStore, 'transform' | 'width' | 'height'>

/**
 * Semantic zoom: whether a bubble is big enough on screen to show what is
 * inside. Relative to the viewport, so it works on phones and big monitors.
 */
export const isLarge = ({ width, height }: Rect, { transform: [, , zoom], ...view }: View) =>
  (width * zoom) / view.width > OPEN_AT || (height * zoom) / view.height > OPEN_AT

/** Within half a screen of the viewport. Anything further isn't worth rendering. */
function isNearby(rect: Rect, { transform: [x, y, zoom], width, height }: View) {
  const left = rect.x * zoom + x
  const top = rect.y * zoom + y
  return (
    left < width * 1.5 &&
    left + rect.width * zoom > width * -0.5 &&
    top < height * 1.5 &&
    top + rect.height * zoom > height * -0.5
  )
}

export const isOpen = ({ rect, children }: Bubble, view: View) =>
  children.length > 0 && isLarge(rect, view) && isNearby(rect, view)

/** The innermost large bubble in the middle of the viewport. */
export function bubbleInView(bubbles: Bubble[], view: View): Bubble | undefined {
  const { transform, width, height } = view
  const [x, y, zoom] = transform
  const centreX = (width / 2 - x) / zoom
  const centreY = (height / 2 - y) / zoom
  const hit = bubbles.find(
    ({ rect }) =>
      isLarge(rect, view) &&
      centreX >= rect.x &&
      centreX <= rect.x + rect.width &&
      centreY >= rect.y &&
      centreY <= rect.y + rect.height,
  )
  return hit && (bubbleInView(hit.children, view) ?? hit)
}
