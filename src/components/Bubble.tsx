import { useCallback, type CSSProperties } from 'react'
import { useViewportStore, type ViewportStore } from '@xyflow/react'
import { isOpen, type Bubble as BubbleData } from '../lib/bubbles'
import { useNavigate } from '../lib/navigation'

/** Long notes get smaller text, so that they always fit. */
function textSize({ title, text = '' }: BubbleData) {
  if (title.length > 60 || text.length > 110) return 'small'
  return title.length > 32 ? 'medium' : 'large'
}

/**
 * A bubble and, once it is large enough on screen, the bubbles inside it. The
 * same button is the whole face of a closed bubble and the header of an open
 * one, so keyboard focus survives zooming in.
 */
export function Bubble({ bubble, depth = 0 }: { bubble: BubbleData; depth?: number }) {
  const { title, text, path, hue, link, isStub, slot, children } = bubble
  const navigate = useNavigate()
  const open = useViewportStore(
    useCallback((view: ViewportStore) => isOpen(bubble, view), [bubble]),
  )

  return (
    <div
      className="bubble"
      data-open={open || undefined}
      data-depth={depth % 2 ? 'odd' : 'even'}
      data-size={textSize(bubble)}
      data-stub={isStub || undefined}
      style={
        {
          '--hue': hue,
          // React Flow positions the outermost bubble.
          transform: depth ? `translate(${slot.x}px, ${slot.y}px) scale(${slot.scale})` : undefined,
        } as CSSProperties
      }
    >
      <button
        className="bubble-face"
        aria-expanded={children.length > 0 ? open : undefined}
        onClick={() => navigate(link ?? path)}
      >
        <span className="bubble-title">
          {link && '↗ '}
          {title}
        </span>
        {text && <span className="bubble-text">{text}</span>}
        {isStub && !open && <span className="bubble-stub">Notes still to be written</span>}
        {!open && children.length > 0 && (
          <span className="bubble-peek" aria-hidden="true">
            {children.map(({ id }) => (
              <i key={id} />
            ))}
          </span>
        )}
      </button>
      {open && children.map((child) => <Bubble key={child.id} bubble={child} depth={depth + 1} />)}
    </div>
  )
}
