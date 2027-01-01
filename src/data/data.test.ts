import { describe, expect, it } from 'vitest'
import { areas, connections, maps, findArea, findTopic } from './index'

const duplicates = (values: string[]) =>
  values.filter((value, index) => values.indexOf(value) !== index)

describe('map data', () => {
  it('has unique map and area ids, and no overlapping areas', () => {
    expect(duplicates([...maps, ...areas].map(({ id }) => id))).toEqual([])
    expect(duplicates(areas.map(({ map, cell }) => `${map} ${cell.col},${cell.row}`))).toEqual([])
  })

  it('has unique topic ids within each area', () => {
    for (const area of areas) {
      expect(duplicates(area.topics.map((topic) => topic.id)), area.id).toEqual([])
    }
  })

  it('uses URL-safe ids', () => {
    for (const { id } of areas.flatMap((area) => [area, ...area.topics])) {
      expect(id).toMatch(/^[a-z0-9-]+$/)
    }
  })

  it('only links to related topics that exist', () => {
    const broken = areas
      .flatMap((area) => area.topics)
      .flatMap((topic) => topic.related ?? [])
      .filter((ref) => {
        const [areaId, topicId] = ref.split('/')
        return !findTopic(areaId, topicId)
      })
    expect(broken).toEqual([])
  })

  it('only connects areas that exist and are neighbours on the same map', () => {
    for (const { from, to } of connections) {
      const a = findArea(from)
      const b = findArea(to)
      if (!a || !b) throw new Error(`Unknown area in connection ${from} -> ${to}`)
      expect(a.map, `${from} -> ${to}`).toBe(b.map)
      const distance = Math.abs(a.cell.col - b.cell.col) + Math.abs(a.cell.row - b.cell.row)
      expect(distance, `${from} -> ${to}`).toBe(1)
    }
  })
})
