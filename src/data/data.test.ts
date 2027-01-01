import { describe, expect, it } from 'vitest'
import { areas, connections, findArea, findTopic } from './index'

const duplicates = (values: string[]) =>
  values.filter((value, index) => values.indexOf(value) !== index)

describe('map data', () => {
  it('has unique area ids and grid cells', () => {
    expect(duplicates(areas.map((area) => area.id))).toEqual([])
    expect(duplicates(areas.map(({ cell }) => `${cell.col},${cell.row}`))).toEqual([])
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

  it('only connects neighbouring areas that exist', () => {
    for (const { from, to } of connections) {
      const a = findArea(from)
      const b = findArea(to)
      if (!a || !b) throw new Error(`Unknown area in connection ${from} -> ${to}`)
      const distance = Math.abs(a.cell.col - b.cell.col) + Math.abs(a.cell.row - b.cell.row)
      expect(distance, `${from} -> ${to}`).toBe(1)
    }
  })
})
