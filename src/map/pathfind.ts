import type { Point } from './types.ts'

// Grid pathfinding for click-to-move (called by MapView when the visitor clicks the map).
// Works on a coarse grid over the scene and asks the scene's own `blocked` test, so it
// respects exactly the same collisions as keyboard movement; the result is smoothed
// into a few straight waypoints the walk loop can follow.

const CELL = 6
const MAX_EXPANSIONS = 40000
const SNAP_RADIUS = 8 // cells searched around a blocked goal for the nearest free spot

type Blocked = (x: number, y: number) => boolean

/** True when a straight walk from a to b never enters a blocked point (sampled every 2px). */
function clearLine(a: Point, b: Point, blocked: Blocked): boolean {
  const steps = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 2)
  for (let i = 1; i <= steps; i++) {
    const t = i / steps
    if (blocked(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t)) return false
  }
  return true
}

/**
 * Path from `start` to `goal` as waypoints (excluding the start), or null when the goal
 * can't be reached. A blocked goal is moved to the nearest free cell first.
 */
export function findPath(
  start: Point,
  goal: Point,
  width: number,
  height: number,
  blocked: Blocked,
): Point[] | null {
  if (clearLine(start, goal, blocked)) return [goal]

  const cols = Math.ceil(width / CELL)
  const rows = Math.ceil(height / CELL)
  const centre = (c: number, r: number): Point => ({
    x: c * CELL + CELL / 2,
    y: r * CELL + CELL / 2,
  })
  const freeCache = new Map<number, boolean>()
  const free = (c: number, r: number): boolean => {
    if (c < 0 || r < 0 || c >= cols || r >= rows) return false
    const k = r * cols + c
    let v = freeCache.get(k)
    if (v === undefined) {
      const p = centre(c, r)
      v = !blocked(p.x, p.y)
      freeCache.set(k, v)
    }
    return v
  }
  const cellOf = (p: Point) => ({
    c: Math.min(cols - 1, Math.max(0, Math.floor(p.x / CELL))),
    r: Math.min(rows - 1, Math.max(0, Math.floor(p.y / CELL))),
  })

  const s = cellOf(start)
  let g = cellOf(goal)
  let goalPoint = goal
  if (!free(g.c, g.r)) {
    let found: { c: number; r: number } | null = null
    let bestD = Infinity
    for (let dr = -SNAP_RADIUS; dr <= SNAP_RADIUS; dr++) {
      for (let dc = -SNAP_RADIUS; dc <= SNAP_RADIUS; dc++) {
        const d = dc * dc + dr * dr
        if (d < bestD && free(g.c + dc, g.r + dr)) {
          bestD = d
          found = { c: g.c + dc, r: g.r + dr }
        }
      }
    }
    if (!found) return null
    g = found
    goalPoint = centre(g.c, g.r)
  } else if (blocked(goal.x, goal.y)) {
    goalPoint = centre(g.c, g.r)
  }
  if (g.c === s.c && g.r === s.r) return [goalPoint]

  // A* with 8 neighbours; diagonal steps may not cut a blocked corner.
  const startK = s.r * cols + s.c
  const goalK = g.r * cols + g.c
  const gScore = new Map<number, number>([[startK, 0]])
  const cameFrom = new Map<number, number>()
  const h = (c: number, r: number) => {
    const dx = Math.abs(c - g.c)
    const dy = Math.abs(r - g.r)
    return dx + dy + (Math.SQRT2 - 2) * Math.min(dx, dy)
  }
  // Small binary heap of [f, key]
  const heap: [number, number][] = [[h(s.c, s.r), startK]]
  const push = (item: [number, number]) => {
    heap.push(item)
    let i = heap.length - 1
    while (i > 0) {
      const p = (i - 1) >> 1
      if (heap[p][0] <= heap[i][0]) break
      ;[heap[p], heap[i]] = [heap[i], heap[p]]
      i = p
    }
  }
  const pop = (): [number, number] => {
    const top = heap[0]
    const end = heap.pop()!
    if (heap.length > 0) {
      heap[0] = end
      let i = 0
      for (;;) {
        const l = i * 2 + 1
        const r = l + 1
        let m = i
        if (l < heap.length && heap[l][0] < heap[m][0]) m = l
        if (r < heap.length && heap[r][0] < heap[m][0]) m = r
        if (m === i) break
        ;[heap[m], heap[i]] = [heap[i], heap[m]]
        i = m
      }
    }
    return top
  }

  const closed = new Set<number>()
  let expansions = 0
  let reached = false
  while (heap.length > 0 && expansions < MAX_EXPANSIONS) {
    const [, k] = pop()
    if (closed.has(k)) continue
    if (k === goalK) {
      reached = true
      break
    }
    closed.add(k)
    expansions++
    const c = k % cols
    const r = (k - c) / cols
    const base = gScore.get(k)!
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (!dc && !dr) continue
        const nc = c + dc
        const nr = r + dr
        if (!free(nc, nr)) continue
        if (dc && dr && (!free(c + dc, r) || !free(c, r + dr))) continue
        const nk = nr * cols + nc
        if (closed.has(nk)) continue
        const cost = base + (dc && dr ? Math.SQRT2 : 1)
        if (cost < (gScore.get(nk) ?? Infinity)) {
          gScore.set(nk, cost)
          cameFrom.set(nk, k)
          push([cost + h(nc, nr), nk])
        }
      }
    }
  }
  if (!reached) return null

  const cells: Point[] = []
  for (let k: number | undefined = goalK; k !== undefined && k !== startK;) {
    const c = k % cols
    cells.push(centre(c, (k - c) / cols))
    k = cameFrom.get(k)
  }
  cells.reverse()
  cells[cells.length - 1] = goalPoint

  // Smooth: from each anchor, jump to the furthest waypoint still in straight sight.
  const out: Point[] = []
  let anchor = start
  let i = 0
  while (i < cells.length) {
    let j = cells.length - 1
    while (j > i && !clearLine(anchor, cells[j], blocked)) j--
    out.push(cells[j])
    anchor = cells[j]
    i = j + 1
  }
  return out
}
