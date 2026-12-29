import { makeRandom } from '../Components/Holiday/seededRandom.mjs'

const attempts = 30
const steps = 500
const labelHeight = 18

/**
 * Places a topic map's nodes inside a `width` × `height` board: linked topics
 * pull together, and boxes holding each circle and the label beneath it push
 * apart. Runs from several seeded starts and keeps the tidiest, so the same
 * papers always give the same picture. Run it on the server; the result is
 * plain data.
 */
export const layoutTopicMap = (buckets, links, { width, height, radiusBase, radiusScale, fontSize, gap }) => {
  const nodes = buckets.map(({ name, count }) => {
    const radius = radiusBase + radiusScale * Math.sqrt(count)
    return { radius, half: Math.max(radius, name.length * fontSize * 0.29) + gap / 2 }
  })
  const top = index => nodes[index].radius + gap / 2
  const bottom = index => nodes[index].radius + labelHeight + gap / 2

  const overlap = (points, a, b) => {
    const x = nodes[a].half + nodes[b].half - Math.abs(points[a].x - points[b].x)
    const y = points[a].y < points[b].y
      ? points[a].y + bottom(a) - (points[b].y - top(b))
      : points[b].y + bottom(b) - (points[a].y - top(a))
    return x > 0 && y > 0 ? { x, y } : null
  }

  let best = null

  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    const random = makeRandom(attempt)
    const points = nodes.map(() => ({ x: random() * width, y: random() * height }))

    for (let step = 0; step < steps; step += 1) {
      const heat = 1 - step / steps

      for (const { source, target, shared } of links) {
        const pull = Math.min(shared, 10) * 0.0008 * heat
        const dx = (points[target].x - points[source].x) * pull
        const dy = (points[target].y - points[source].y) * pull
        points[source].x += dx
        points[source].y += dy
        points[target].x -= dx
        points[target].y -= dy
      }

      for (let a = 0; a < nodes.length; a += 1) {
        for (let b = 0; b < a; b += 1) {
          const dx = points[a].x - points[b].x || 0.01
          const dy = points[a].y - points[b].y || 0.01
          // Repulsion is stretched to the board's shape so the map fills it.
          const spread = (heat * 2600) / (dx * dx + dy * dy + 100)
          points[a].x += (dx * spread * width) / (width + height) / 10
          points[b].x -= (dx * spread * width) / (width + height) / 10
          points[a].y += (dy * spread * height) / (width + height) / 10
          points[b].y -= (dy * spread * height) / (width + height) / 10

          const hit = overlap(points, a, b)
          if (!hit) continue
          const axis = hit.x < hit.y ? 'x' : 'y'
          const push = (hit[axis] / 2) * (points[a][axis] < points[b][axis] ? -1 : 1)
          points[a][axis] += push
          points[b][axis] -= push
        }
      }

      points.forEach((point, index) => {
        point.x = Math.min(width - nodes[index].half, Math.max(nodes[index].half, point.x))
        point.y = Math.min(height - bottom(index), Math.max(top(index), point.y))
      })
    }

    let score = 0
    for (let a = 0; a < nodes.length; a += 1) {
      for (let b = 0; b < a; b += 1) {
        const hit = overlap(points, a, b)
        if (hit) score += Math.min(hit.x, hit.y) * 1000
      }
    }
    for (const { source, target, shared } of links) {
      score += shared * Math.hypot(points[source].x - points[target].x, points[source].y - points[target].y)
    }

    if (!best || score < best.score) best = { score, points }
  }

  return best.points.map((point, index) => ({
    x: Math.round(point.x),
    y: Math.round(point.y),
    radius: Math.round(nodes[index].radius * 10) / 10,
  }))
}
