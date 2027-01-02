import { useEffect } from 'react'
import { ReactFlowProvider } from '@xyflow/react'
import { maps, systemMap } from './data'
import { SystemMap } from './components/SystemMap'
import { parentPathOf, useMapLocation } from './lib/location'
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
  const { navigate, follow } = useMapCamera(location)
  const { map, group, trail } = location

  // Escape steps out one level.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') navigate(parentPathOf(location))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [navigate, location])

  return (
    <NavigateContext value={navigate}>
      <header className="header">
        <h1>
          <button onClick={() => navigate(systemMap.id)}>The big map of system design</button>
        </h1>
        <nav className="tabs" aria-label="Maps">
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
        {(group || trail.length > 0) && (
          <nav className="breadcrumb" aria-label="Breadcrumb">
            {group && <button onClick={() => navigate(group.id)}>{group.title}</button>}
            {trail.map(({ path, title }) => (
              <button key={path} onClick={() => navigate(path)}>
                {title}
              </button>
            ))}
          </nav>
        )}
      </header>
      <SystemMap map={map} onMoveEnd={follow} />
    </NavigateContext>
  )
}
