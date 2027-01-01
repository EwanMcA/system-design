import { useEffect } from 'react'
import { ReactFlowProvider } from '@xyflow/react'
import { maps, systemMap } from './data'
import { SystemMap } from './components/SystemMap'
import { TopicPanel } from './components/TopicPanel'
import { useMapLocation } from './lib/location'
import { NavigateContext } from './lib/navigation'
import { useMapCamera } from './lib/useMapCamera'

export default function App() {
  return (
    <ReactFlowProvider>
      <MapApp />
    </ReactFlowProvider>
  )
}

function MapApp() {
  const location = useMapLocation()
  const navigate = useMapCamera(location)
  const { map, area, topic } = location

  // Escape steps out one level: topic, then area, then the whole map.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') navigate(area && topic ? area.id : map.id)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [navigate, map, area, topic])

  return (
    <NavigateContext value={navigate}>
      <header className="header">
        <h1>
          <button onClick={() => navigate(systemMap.id)}>The big map of system design</button>
        </h1>
        <nav aria-label="Maps">
          {maps.map(({ id, title }) => (
            <button
              key={id}
              aria-current={id === map.id ? 'page' : undefined}
              onClick={() => navigate(id)}
            >
              {title}
            </button>
          ))}
        </nav>
        {area && (
          <button className="header-area" onClick={() => navigate(area.id)}>
            {area.title}
          </button>
        )}
      </header>
      <SystemMap map={map} isTopicOpen={Boolean(topic)} />
      {area && topic && (
        <TopicPanel
          key={`${area.id}/${topic.id}`}
          area={area}
          topic={topic}
          onClose={() => navigate(area.id)}
        />
      )}
    </NavigateContext>
  )
}
