import { useEffect } from 'react'
import { ReactFlowProvider } from '@xyflow/react'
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
  const { area, topic } = location

  // Escape steps out one level: topic, then area, then the whole map.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') navigate(topic ? area?.id : undefined)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [navigate, area, topic])

  return (
    <NavigateContext value={navigate}>
      <header className="header">
        <h1>
          <button onClick={() => navigate()}>The big map of system design</button>
        </h1>
        {area && (
          <nav aria-label="Breadcrumb">
            <button onClick={() => navigate(area.id)}>{area.title}</button>
          </nav>
        )}
      </header>
      <SystemMap />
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
