import { edge } from './areas/edge'
import { api } from './areas/api'
import { businessLogic } from './areas/business-logic'
import { storage } from './areas/storage'
import { databases } from './areas/databases'
import { caching } from './areas/caching'
import { messaging } from './areas/messaging'
import { distributed } from './areas/distributed'
import { reliability } from './areas/reliability'
import { observability } from './areas/observability'
import { runtime } from './areas/runtime'
import { security } from './areas/security'
import type { Area, AreaMap, Connection, Group, Topic } from './types'

/** The path a request takes, and the ideas that apply all along it. */
export const systemMap: AreaMap = { id: 'system', title: 'System' }
export const conceptsMap: AreaMap = { id: 'concepts', title: 'Concepts' }

/** In tab order. */
export const maps: AreaMap[] = [systemMap, conceptsMap]

export const groups: Group[] = [
  {
    id: 'application',
    title: 'Application',
    tagline: 'Usually one deployable',
    map: 'system',
    hue: 125,
  },
  { id: 'data', title: 'Data stores', tagline: 'Where state lives', map: 'system', hue: 265 },
]

export const areas: Area[] = [
  edge,
  api,
  businessLogic,
  runtime,
  storage,
  databases,
  caching,
  messaging,
  distributed,
  reliability,
  observability,
  security,
]

export const connections: Connection[] = [
  { from: 'edge', to: 'application', label: 'requests' },
  { from: 'api', to: 'business-logic', label: 'calls' },
  { from: 'application', to: 'messaging', label: 'async work' },
  { from: 'application', to: 'caching', label: 'hot reads' },
  { from: 'caching', to: 'databases', label: 'on a miss' },
  { from: 'application', to: 'databases', label: 'read, write' },
  { from: 'application', to: 'storage', label: 'files, search' },
]

export function findMap(mapId: string): AreaMap | undefined {
  return maps.find((map) => map.id === mapId)
}

export function findGroup(groupId: string): Group | undefined {
  return groups.find((group) => group.id === groupId)
}

export function findArea(areaId: string): Area | undefined {
  return areas.find((area) => area.id === areaId)
}

export function findTopic(areaId: string, topicId: string): Topic | undefined {
  return findArea(areaId)?.topics.find((topic) => topic.id === topicId)
}
