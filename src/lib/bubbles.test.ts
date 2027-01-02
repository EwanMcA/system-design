import { expect, it } from 'vitest'
import { areas } from '../data'
import {
  BUBBLE_HEIGHT,
  BUBBLE_WIDTH,
  bubbleInView,
  flatten,
  isOpen,
  layoutSlots,
  type Bubble,
  type View,
} from './bubbles'
import { bubbleFor } from './layout'

const caching = bubbleFor(areas.find(({ id }) => id === 'caching')!)
const bubbles = flatten(caching)

/** The viewport with a bubble centred and filling it, as the camera leaves it. */
function viewOf({ rect }: Bubble, width: number, height: number): View {
  const zoom = Math.min((width * 0.9) / rect.width, (height * 0.88) / rect.height)
  return {
    transform: [
      width / 2 - (rect.x + rect.width / 2) * zoom,
      height / 2 - (rect.y + rect.height / 2) * zoom,
      zoom,
    ],
    width,
    height,
  }
}

it('keeps bubbles inside their parent and apart from each other', () => {
  for (let count = 1; count <= 12; count++) {
    const slots = layoutSlots(count)
    expect(slots).toHaveLength(count)
    slots.forEach((a, index) => {
      const width = BUBBLE_WIDTH * a.scale
      const height = BUBBLE_HEIGHT * a.scale
      expect(Math.min(a.x, a.y)).toBeGreaterThan(0)
      expect(a.x + width).toBeLessThan(BUBBLE_WIDTH)
      expect(a.y + height).toBeLessThan(BUBBLE_HEIGHT)
      for (const b of slots.slice(index + 1)) {
        expect(b.x >= a.x + width || b.y >= a.y + height).toBe(true)
      }
    })
  }
})

it.each([
  ['a desktop', 1440, 840],
  ['a phone', 390, 760],
])('opens the bubble in view, but not those inside it, on %s', (_, width, height) => {
  for (const bubble of bubbles) {
    const view = viewOf(bubble, width, height)
    expect(isOpen(bubble, view), bubble.path).toBe(bubble.children.length > 0)
    expect(bubble.children.some((child) => isOpen(child, view)), bubble.path).toBe(false)
    expect(bubbleInView([caching], view)?.path).toBe(bubble.path)
  }
})

it('leaves bubbles closed when they are far outside the viewport', () => {
  const databases = bubbleFor(areas.find(({ id }) => id === 'databases')!)
  const view = viewOf(caching.children[0].children[0], 1440, 840)
  expect(isOpen(caching, view)).toBe(true)
  expect(isOpen(databases, view)).toBe(false)
})
