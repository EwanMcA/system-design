import { networking } from './areas/networking'
import { edge } from './areas/edge'
import { api } from './areas/api'
import { services } from './areas/services'
import { storage } from './areas/storage'
import { databases } from './areas/databases'
import { caching } from './areas/caching'
import { messaging } from './areas/messaging'
import { distributed } from './areas/distributed'
import { reliability } from './areas/reliability'
import { observability } from './areas/observability'
import { security } from './areas/security'
import type { Area, AreaMap, Connection, Topic } from './types'

/** The path a request takes, and the ideas that apply all along it. */
export const systemMap: AreaMap = { id: 'system', title: 'System' }
export const conceptsMap: AreaMap = { id: 'concepts', title: 'Concepts' }

/** In tab order. */
export const maps: AreaMap[] = [systemMap, conceptsMap]

export const areas: Area[] = [
  networking,
  edge,
  api,
  services,
  storage,
  databases,
  caching,
  messaging,
  distributed,
  reliability,
  observability,
  security,
]

/** The path of a typical request. Kept to grid neighbours so arrows stay short. */
export const connections: Connection[] = [
  { from: 'networking', to: 'edge', label: 'connect' },
  { from: 'edge', to: 'api', label: 'requests' },
  { from: 'api', to: 'services', label: 'route' },
  { from: 'services', to: 'messaging', label: 'async work' },
  { from: 'api', to: 'caching', label: 'hot reads' },
  { from: 'caching', to: 'databases', label: 'on a miss' },
  { from: 'databases', to: 'storage', label: 'blobs, index' },
]

export function findMap(mapId: string): AreaMap | undefined {
  return maps.find((map) => map.id === mapId)
}

export function findArea(areaId: string): Area | undefined {
  return areas.find((area) => area.id === areaId)
}

export function findTopic(areaId: string, topicId: string): Topic | undefined {
  return findArea(areaId)?.topics.find((topic) => topic.id === topicId)
}
