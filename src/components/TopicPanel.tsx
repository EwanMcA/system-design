import { useEffect, useRef, type CSSProperties } from 'react'
import { findTopic } from '../data'
import type { Area, Topic } from '../data/types'
import { toHash } from '../lib/location'

interface Props {
  area: Area
  topic: Topic
  onClose: () => void
}

export function TopicPanel({ area, topic, onClose }: Props) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const { concepts, tradeoffs, interviewTips, related } = topic
  const isStub = !concepts && !tradeoffs && !interviewTips

  // Move focus in, so keyboard and screen reader users land on the new content.
  useEffect(() => headingRef.current?.focus({ preventScroll: true }), [])

  return (
    <aside className="panel" aria-label={topic.title} style={{ '--hue': area.hue } as CSSProperties}>
      <button className="panel-close" onClick={onClose} aria-label="Close">
        ×
      </button>
      <p className="panel-area">{area.title}</p>
      <h2 ref={headingRef} tabIndex={-1}>
        {topic.title}
      </h2>
      <p className="panel-summary">{topic.summary}</p>

      {isStub && <p className="panel-stub">Uncharted territory: notes still to be written.</p>}

      {concepts && (
        <section>
          <h3>Concepts</h3>
          <BulletList items={concepts} />
        </section>
      )}

      {tradeoffs && (
        <section>
          <h3>Trade-offs</h3>
          {tradeoffs.map(({ option, pros, cons }) => (
            <div key={option} className="tradeoff">
              <h4>{option}</h4>
              <h5>Pros</h5>
              <BulletList items={pros} />
              <h5>Cons</h5>
              <BulletList items={cons} />
            </div>
          ))}
        </section>
      )}

      {interviewTips && (
        <section>
          <h3>In an interview</h3>
          <BulletList items={interviewTips} />
        </section>
      )}

      {related && (
        <section>
          <h3>Related</h3>
          <ul>
            {related.map((ref) => {
              const [areaId, topicId] = ref.split('/')
              return (
                <li key={ref}>
                  <a href={toHash(areaId, topicId)}>{findTopic(areaId, topicId)?.title ?? ref}</a>
                </li>
              )
            })}
          </ul>
        </section>
      )}
    </aside>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
