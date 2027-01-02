import { describe, expect, it } from 'vitest'
import { flatten } from '../lib/bubbles'
import { bubbleFor, footprint, facingHandles } from '../lib/layout'
import { areas, connections, findArea, findGroup, findTopic, groups, maps } from './index'

const duplicates = (values: string[]) =>
  values.filter((value, index) => values.indexOf(value) !== index)

const isWithin = (value: number, range: number[]) =>
  value >= range[0] && value <= range[range.length - 1]

describe('map data', () => {
  it('has unique map, group and area ids, and no overlapping areas', () => {
    expect(duplicates([...maps, ...groups, ...areas].map(({ id }) => id))).toEqual([])
    expect(duplicates(areas.map(({ map, cell }) => `${map} ${cell.col},${cell.row}`))).toEqual([])
  })

  it('gives every bubble its own path', () => {
    const paths = areas.flatMap((area) => flatten(bubbleFor(area))).map(({ path }) => path)
    expect(duplicates(paths)).toEqual([])
    for (const path of paths) expect(path).toMatch(/^[a-z0-9-]+(\/[a-z0-9-]+)*$/)
  })

  it('uses URL-safe ids', () => {
    for (const { id } of [...groups, ...areas.flatMap((area) => [area, ...area.topics])]) {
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

  it('only nests areas in groups on the same map, and has no empty groups', () => {
    for (const area of areas.filter(({ group }) => group)) {
      expect(findGroup(area.group!)?.map, area.id).toBe(area.map)
    }
    for (const { id } of groups) {
      expect(areas.some(({ group }) => group === id), id).toBe(true)
    }
  })

  it('keeps other areas out of each group frame', () => {
    for (const group of groups) {
      const { cols, rows } = footprint(group.id)
      const intruders = areas.filter(
        ({ map, cell, group: parent }) =>
          map === group.map &&
          parent !== group.id &&
          isWithin(cell.col, cols) &&
          isWithin(cell.row, rows),
      )
      expect(intruders.map(({ id }) => id), group.id).toEqual([])
    }
  })

  it('only connects places on the same map with a clear line between them', () => {
    for (const { from, to } of connections) {
      const name = `${from} -> ${to}`
      const map = (findArea(from) ?? findGroup(from))?.map
      expect(map, name).toBeDefined()
      expect((findArea(to) ?? findGroup(to))?.map, name).toBe(map)

      expect(facingHandles(from, to), name).toBeDefined()
    }
  })
})
