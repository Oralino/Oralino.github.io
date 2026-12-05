import type { Project, ProjectGroup } from '../types/project.ts'
import { projectsByGroup } from '../lib/projects.ts'
import { pixelText, wrapName } from './font3x5.ts'
import {
  createRng,
  distToSeg,
  makeDrawHelpers,
  snapCanvas,
  stripes,
} from './palette.ts'
import type {
  AreaZone,
  Chimney,
  MapMarker,
  Pond,
  SceneData,
  Solid,
} from './types.ts'

const FEATURED_OFFSETS: readonly [number, number][] = [
  [-58, -22],
  [0, -44],
  [58, -22],
]

export function buildOverworld(allProjects: Project[]): SceneData {
  const W = 1320
  const H = 980
  const cx = 660
  const cy = 490
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const g = c.getContext('2d')
  if (!g) throw new Error('2D canvas context unavailable')
  g.imageSmoothingEnabled = false

  const {
    BG,
    INK,
    RED,
    GOLD,
    BG2,
    LINE,
    MOSS,
    MOSS_DARK,
    rect,
    box,
    disc,
    ell,
    text,
    plaque,
  } = makeDrawHelpers(g)

  const solids: Solid[] = []
  const markers: MapMarker[] = []
  const chimneys: Chimney[] = []
  const ponds: Pond[] = [
    { x: cx + 210, y: cy - 210, rx: 56, ry: 34 },
    { x: cx - 220, y: cy + 205, rx: 52, ry: 32 },
  ]
  const areas: Record<ProjectGroup, AreaZone> = {
    featured: { label: 'CENTRAL PLAZA', x: cx, y: cy, r: 96 },
    ai: { label: 'AI MONOLITH', x: cx, y: cy - 230, r: 95 },
    games: { label: 'GAME TOOLS CAMP', x: cx + 260, y: cy + 16, r: 96 },
    utilities: { label: 'UTILITIES FOUNDRY', x: cx - 260, y: cy + 16, r: 96 },
    coursework: { label: 'COURSEWORK LIBRARY', x: cx, y: cy + 215, r: 112 },
  }
  const rnd = createRng(7)

  // Calm sun-bleached concrete + overgrown moss meadows (zero 1-px Bayer dither)
  rect(0, 0, W, H, BG)
  const mossMeadows: readonly [number, number, number, number][] = [
    [cx - 260, cy - 220, 120, 86],
    [cx + 280, cy - 230, 130, 92],
    [cx - 260, cy + 240, 125, 88],
    [cx + 270, cy + 235, 130, 90],
    [cx - 460, cy, 110, 140],
    [cx + 460, cy, 110, 140],
  ]
  for (const [mx, my, rx, ry] of mossMeadows) {
    ell(mx, my, rx, ry, MOSS)
    ell(mx + 14, my + 10, rx * 0.65, ry * 0.62, MOSS_DARK)
    ell(mx - 12, my - 8, rx * 0.45, ry * 0.4, MOSS)
  }

  const pathPolys: readonly (readonly [number, number][])[] = [
    [
      [cx, cy],
      [cx, cy - 175],
    ],
    [
      [cx, cy],
      [cx + 168, cy],
      [cx + 168, cy + 46],
      [cx + 260, cy + 46],
    ],
    [
      [cx, cy],
      [cx - 168, cy],
      [cx - 168, cy + 46],
      [cx - 260, cy + 46],
    ],
    [
      [cx, cy],
      [cx, cy + 106],
    ],
    [
      [cx, cy + 106],
      [cx - 102, cy + 106],
      [cx - 102, cy + 244],
      [cx, cy + 244],
    ],
    [
      [cx, cy + 106],
      [cx + 102, cy + 106],
      [cx + 102, cy + 244],
      [cx, cy + 244],
    ],
    [
      [cx, cy - 175],
      [cx + 135, cy - 175],
      [cx + 175, cy - 190],
    ],
  ]
  const pathSegs: [number, number, number, number][] = []
  for (const poly of pathPolys) {
    for (let i = 0; i < poly.length - 1; i++) {
      pathSegs.push([poly[i][0], poly[i][1], poly[i + 1][0], poly[i + 1][1]])
    }
  }

  // Weathered concrete avenues with expansion joints & mossy edges
  const drawConcreteRoad = (pts: readonly [number, number][], w: number) => {
    g.lineCap = 'round'
    g.lineJoin = 'round'
    g.strokeStyle = INK
    g.lineWidth = w + 2
    g.beginPath()
    pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)))
    g.stroke()
    g.strokeStyle = BG2
    g.lineWidth = w
    g.stroke()
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i]
      const [x2, y2] = pts[i + 1]
      const horiz = Math.abs(x2 - x1) >= Math.abs(y2 - y1)
      const minX = Math.min(x1, x2)
      const maxX = Math.max(x1, x2)
      const minY = Math.min(y1, y2)
      const maxY = Math.max(y1, y2)
      if (horiz) {
        rect(minX, y1 - 1, maxX - minX, 1, LINE)
        for (let x = minX + 8; x < maxX - 4; x += 16) {
          rect(x, y1 - w / 2 + 2, 1, w - 4, LINE)
          if (x % 32 === 0) rect(x - 4, y1 + w / 2 - 2, 6, 2, MOSS)
        }
      } else {
        rect(x1 - 1, minY, 1, maxY - minY, LINE)
        for (let y = minY + 8; y < maxY - 4; y += 16) {
          rect(x1 - w / 2 + 2, y, w - 4, 1, LINE)
          if (y % 32 === 0) rect(x1 - w / 2, y - 3, 2, 5, MOSS)
        }
      }
    }
  }
  pathPolys.forEach((pts, idx) =>
    drawConcreteRoad(pts, idx === pathPolys.length - 1 ? 14 : 26),
  )

  // Cracked concrete forecourts in front of each building
  const drawForecourt = (fx: number, fy: number, fw: number, fh: number) => {
    box(fx - fw / 2, fy - fh / 2, fw, fh, BG2)
    for (let y = fy - fh / 2 + 12; y < fy + fh / 2 - 4; y += 12) {
      rect(fx - fw / 2 + 2, y, fw - 4, 1, LINE)
    }
    for (let x = fx - fw / 2 + 16; x < fx + fw / 2 - 4; x += 16) {
      rect(x, fy - fh / 2 + 2, 1, fh - 4, LINE)
    }
    rect(fx - fw / 2 + 4, fy + fh / 2 - 4, 10, 3, MOSS)
    rect(fx + fw / 2 - 14, fy - fh / 2 + 2, 9, 3, MOSS)
  }
  drawForecourt(cx, cy - 180, 114, 34)
  drawForecourt(cx + 260, cy + 44, 116, 38)
  drawForecourt(cx - 260, cy + 44, 116, 38)
  drawForecourt(cx, cy + 238, 124, 40)

  // Central Plaza: circular stone flagstones clipped cleanly inside the ring
  disc(cx, cy, 91, INK)
  disc(cx, cy, 89, BG2)
  disc(cx, cy, 82, LINE)
  disc(cx, cy, 80, BG2)
  g.save()
  g.beginPath()
  g.arc(cx, cy, 80, 0, Math.PI * 2)
  g.clip()
  for (let x = cx - 72; x <= cx + 72; x += 18) rect(x, cy - 80, 1, 160, LINE)
  for (let y = cy - 72; y <= cy + 72; y += 18) rect(cx - 80, y, 160, 1, LINE)
  g.restore()
  g.strokeStyle = INK
  g.lineWidth = 2
  g.beginPath()
  g.arc(cx, cy, 90, 0, Math.PI * 2)
  g.stroke()
  for (const [mx, my] of [
    [cx - 64, cy - 58],
    [cx + 58, cy - 60],
    [cx - 66, cy + 54],
    [cx + 60, cy + 56],
  ]) {
    rect(mx, my, 8, 4, MOSS)
    rect(mx + 2, my + 2, 4, 2, MOSS_DARK)
  }

  // Overgrown water basins
  for (const q of ponds) {
    ell(q.x, q.y, q.rx + 4, q.ry + 4, MOSS_DARK)
    ell(q.x, q.y, q.rx + 2, q.ry + 2, INK)
    ell(q.x, q.y, q.rx, q.ry, MOSS)
    ell(q.x, q.y, q.rx - 4, q.ry - 3, LINE)
    ell(q.x - q.rx * 0.2, q.y - q.ry * 0.2, q.rx * 0.45, q.ry * 0.3, BG2)
    solids.push({
      kind: 'ellipse',
      cx: q.x,
      cy: q.y,
      rx: q.rx + 2,
      ry: q.ry + 2,
    })
  }

  // Mossy ruined stone basin in the center of Central Plaza + lunar-tear blossom
  disc(cx, cy - 8, 12, INK)
  disc(cx, cy - 8, 10, BG2)
  disc(cx, cy - 8, 7, LINE)
  rect(cx - 12, cy - 10, 5, 4, MOSS)
  rect(cx + 8, cy - 6, 4, 4, MOSS_DARK)
  rect(cx - 10, cy - 12, 2, 2, BG)
  solids.push({ kind: 'circle', cx, cy: cy - 8, r: 12 })

  // 3 Featured notice boards with 7 px striped gold/red awnings
  const noticeBoard = (
    p: Project,
    x: number,
    y: number,
    big: boolean,
    awningCol = GOLD,
  ) => {
    const lines = wrapName(p.name)
    const w = Math.max(26, Math.max(...lines.map((l) => l.length)) * 4 + 7)
    const h = lines.length * 6 + 7
    const top = y - h - 2
    const aw = w + 8
    rect(x - aw / 2, top - 7, aw, 7, INK)
    g.fillStyle = stripes(g, INK, awningCol, 2)
    g.fillRect(Math.round(x - aw / 2 + 1), Math.round(top - 6), aw - 2, 5)
    rect(x - w / 2 + 3, y - 2, 2, 12, INK)
    rect(x + w / 2 - 5, y - 2, 2, 12, INK)
    box(x - w / 2 + 1, top + 1, w, h, INK)
    box(x - w / 2, top, w, h, BG)
    rect(x - w / 2 + 2, top + 2, w - 4, 1, big ? RED : GOLD)
    let ty = top + 5
    for (const l of lines) {
      pixelText(g, l, x, ty, INK)
      ty += 6
    }
    solids.push({
      kind: 'rect',
      x: x - aw / 2,
      y: top - 7,
      w: aw,
      h: y + 10 - (top - 7),
    })
    markers.push({ kind: 'project', project: p, x, y: y + 12, big, top })
  }
  projectsByGroup(allProjects, 'featured').forEach((p, i) => {
    const offset = FEATURED_OFFSETS[i]
    if (!offset) return
    const [dx, dy] = offset
    noticeBoard(p, cx + dx, cy + dy, true, i % 2 ? RED : GOLD)
  })

  // Access Terminal Kiosk (WELCOME)
  {
    const tx = cx
    const ty = cy + 46
    const tw = 64
    rect(tx - 3, ty, 6, 15, INK)
    rect(tx - 1, ty + 1, 2, 13, LINE)
    box(tx - tw / 2, ty - 13, tw, 15, INK)
    rect(tx - tw / 2 + 2, ty - 11, tw - 4, 11, BG)
    rect(tx - tw / 2 + 4, ty - 9, 4, 4, GOLD)
    text('WELCOME', tx + 3, ty - 5, INK, 7, 'center')
    solids.push({ kind: 'rect', x: tx - tw / 2, y: ty - 14, w: tw, h: 30 })
    markers.push({ kind: 'welcome', x: tx, y: ty + 18, top: ty - 15 })
  }

  // Shared window & double-door helpers
  const archWindow = (wx: number, wy: number, ww = 10, wh = 14) => {
    disc(wx + ww / 2, wy + ww / 2, ww / 2 + 1, INK)
    box(wx, wy + ww / 2, ww, wh - ww / 2, GOLD)
    disc(wx + ww / 2, wy + ww / 2, ww / 2 - 1, GOLD)
    rect(wx + ww / 2, wy + 2, 1, wh - 3, INK)
    rect(wx + 2, wy + wh / 2 + 1, ww - 4, 1, INK)
  }
  const doubleDoor = (dx: number, dy: number, matCol: string) => {
    box(dx - 13, dy - 22, 26, 22, INK)
    box(dx - 11, dy - 20, 10, 20, BG2)
    box(dx + 1, dy - 20, 10, 20, BG2)
    rect(dx - 4, dy - 11, 2, 2, INK)
    rect(dx + 2, dy - 11, 2, 2, INK)
    box(dx - 14, dy + 1, 28, 8, matCol)
    rect(dx - 12, dy + 3, 24, 4, BG)
  }

  // 1. NORTH — AI: Ivory Cage Monolith & Observatory
  {
    const bX = cx - 66
    const bY = cy - 288
    const bw = 132
    const bh = 92
    rect(bX + 5, bY + 20, bw, bh - 14, LINE)
    box(bX, bY + 30, 34, bh - 30, BG2)
    box(bX + bw - 34, bY + 30, 34, bh - 30, BG2)
    rect(bX - 1, bY + 26, 36, 5, INK)
    rect(bX + bw - 35, bY + 26, 36, 5, INK)
    box(cx - 34, bY + 20, 68, bh - 20, BG)
    disc(cx, bY + 24, 30, INK)
    disc(cx, bY + 24, 28, BG)
    disc(cx - 5, bY + 18, 16, BG2)
    rect(cx - 34, bY + 22, 68, 5, INK)
    rect(cx - 32, bY + 23, 64, 3, GOLD)
    for (const sx of [cx - 22, cx + 20]) {
      rect(sx, bY - 14, 3, 22, INK)
      rect(sx + 1, bY - 12, 1, 18, BG)
      rect(sx, bY - 15, 3, 3, GOLD)
    }
    for (const wx of [bX + 10, bX + 20, bX + bw - 24, bX + bw - 14]) {
      rect(wx, bY + 42, 4, 26, INK)
      rect(wx + 1, bY + 44, 2, 22, LINE)
    }
    rect(bX + 2, bY + bh - 6, 16, 6, MOSS)
    rect(bX + bw - 18, bY + bh - 5, 16, 5, MOSS_DARK)
    doubleDoor(cx, bY + bh, RED)
    plaque('AI', cx, bY + 40, RED)
    solids.push({ kind: 'rect', x: bX - 2, y: bY + 20, w: bw + 4, h: bh - 20 })
    markers.push({
      kind: 'enter',
      enter: 'ai',
      label: 'AI',
      x: cx,
      y: bY + bh + 10,
      top: bY + 32,
      big: true,
      returnX: cx,
      returnY: bY + bh + 16,
    })
  }

  // 2. EAST — GAME TOOLS: Overgrown Resistance Camp Pavilion
  {
    const gx = cx + 260
    const gy = cy + 26
    const bX = gx - 68
    const bY = gy - 94
    const bw = 136
    const bh = 94
    rect(bX + 5, bY + 18, bw, bh - 12, LINE)
    for (const tx of [bX - 4, bX + bw - 22]) {
      box(tx, bY + 16, 26, bh - 16, BG2)
      rect(tx + 4, bY + 18, 18, 4, LINE)
      rect(tx + 12, bY - 14, 2, 30, INK)
      rect(tx + 14, bY - 14, 10, 5, RED)
      rect(tx + 11, bY - 15, 4, 2, GOLD)
    }
    box(bX + 18, bY + 28, bw - 36, bh - 28, BG)
    rect(bX + 16, bY + 12, bw - 32, 18, INK)
    g.fillStyle = stripes(g, INK, LINE, 3)
    g.fillRect(bX + 18, bY + 14, bw - 36, 14)
    rect(bX + 16, bY + 54, bw - 32, 9, INK)
    for (let ax = bX + 18; ax < bX + bw - 22; ax += 8) {
      rect(ax, bY + 55, 4, 7, ((ax / 8) | 0) % 2 ? RED : GOLD)
    }
    box(bX + 24, bY + 68, 18, 14, GOLD)
    rect(bX + 32, bY + 69, 2, 12, INK)
    rect(bX + 25, bY + 74, 16, 2, INK)
    box(bX + bw - 42, bY + 68, 18, 14, GOLD)
    rect(bX + bw - 34, bY + 69, 2, 12, INK)
    rect(bX + bw - 41, bY + 74, 16, 2, INK)
    box(gx - 12, bY + 34, 24, 14, INK)
    rect(gx - 10, bY + 36, 20, 10, BG2)
    rect(gx - 6, bY + 40, 6, 2, RED)
    rect(gx - 4, bY + 38, 2, 6, RED)
    rect(gx + 3, bY + 39, 2, 2, GOLD)
    rect(gx + 6, bY + 41, 2, 2, GOLD)
    rect(bX - 2, bY + bh - 8, 14, 8, MOSS)
    rect(bX + bw - 12, bY + bh - 6, 14, 6, MOSS_DARK)
    doubleDoor(gx, gy, GOLD)
    plaque('GAME TOOLS', gx, bY + 21, GOLD)
    solids.push({ kind: 'rect', x: bX - 4, y: bY + 16, w: bw + 8, h: bh - 16 })
    markers.push({
      kind: 'enter',
      enter: 'games',
      label: 'GAME TOOLS',
      x: gx,
      y: gy + 10,
      top: bY + 13,
      big: true,
      returnX: gx,
      returnY: gy + 16,
    })
  }

  // 3. WEST — UTILITIES: Abandoned Machine Factory & Foundry
  {
    const ux = cx - 260
    const uy = cy + 26
    const bX = ux - 66
    const bY = uy - 92
    const bw = 132
    const bh = 92
    rect(bX + 5, bY + 18, bw, bh - 12, LINE)
    for (const chx of [bX + 20, bX + bw - 30]) {
      box(chx, bY - 14, 10, 32, LINE)
      rect(chx - 1, bY - 14, 12, 4, INK)
      rect(chx + 1, bY - 13, 8, 2, RED)
      chimneys.push({ x: chx + 5, y: bY - 16 })
    }
    for (let i = 0; i < 3; i++) {
      const sx = bX + i * 44
      g.fillStyle = INK
      g.beginPath()
      g.moveTo(sx - 1, bY + 30)
      g.lineTo(sx + 22, bY + 8)
      g.lineTo(sx + 45, bY + 30)
      g.closePath()
      g.fill()
      g.fillStyle = i % 2 ? LINE : RED
      g.beginPath()
      g.moveTo(sx + 2, bY + 28)
      g.lineTo(sx + 22, bY + 11)
      g.lineTo(sx + 42, bY + 28)
      g.closePath()
      g.fill()
    }
    box(bX, bY + 30, bw, bh - 30, BG2)
    rect(bX + 2, bY + 54, bw - 4, 2, INK)
    for (const wx of [bX + 10, bX + bw - 38]) {
      box(wx, bY + 62, 28, 16, GOLD)
      rect(wx + 9, bY + 63, 1, 14, INK)
      rect(wx + 18, bY + 63, 1, 14, INK)
      rect(wx + 1, bY + 70, 26, 1, INK)
    }
    disc(ux, bY + 44, 9, INK)
    disc(ux, bY + 44, 7, GOLD)
    disc(ux, bY + 44, 3, INK)
    rect(ux - 11, bY + 43, 22, 2, INK)
    rect(ux - 1, bY + 33, 2, 22, INK)
    rect(bX + 2, bY + bh - 6, 18, 6, MOSS)
    rect(bX + bw - 16, bY + bh - 6, 14, 6, MOSS_DARK)
    doubleDoor(ux, uy, RED)
    plaque('UTILITIES', ux, bY + 24, GOLD)
    solids.push({ kind: 'rect', x: bX - 2, y: bY + 18, w: bw + 4, h: bh - 18 })
    markers.push({
      kind: 'enter',
      enter: 'utilities',
      label: 'UTILITIES',
      x: ux,
      y: uy + 10,
      top: bY + 16,
      big: true,
      returnX: ux,
      returnY: uy + 16,
    })
  }

  // 4. SOUTH — COURSEWORK: Ancient Overgrown Library & Clocktower
  {
    const bX = cx - 74
    const bY = cy + 122
    const bw = 148
    const bh = 94
    rect(bX + 5, bY + 18, bw, bh - 12, LINE)
    box(bX, bY + 24, bw, bh - 24, BG)
    rect(bX - 2, bY + 12, bw + 4, 14, INK)
    g.fillStyle = stripes(g, INK, LINE, 2)
    g.fillRect(bX, bY + 14, bw, 10)
    box(cx - 22, bY - 12, 44, 38, BG2)
    g.fillStyle = INK
    g.beginPath()
    g.moveTo(cx - 25, bY - 10)
    g.lineTo(cx, bY - 30)
    g.lineTo(cx + 25, bY - 10)
    g.closePath()
    g.fill()
    g.fillStyle = MOSS_DARK
    g.beginPath()
    g.moveTo(cx - 21, bY - 12)
    g.lineTo(cx, bY - 27)
    g.lineTo(cx + 21, bY - 12)
    g.closePath()
    g.fill()
    rect(cx - 1, bY - 40, 2, 12, INK)
    rect(cx + 1, bY - 40, 9, 5, RED)
    disc(cx, bY + 4, 8, INK)
    disc(cx, bY + 4, 6, BG)
    rect(cx, bY, 1, 5, INK)
    rect(cx, bY + 4, 4, 1, RED)
    for (const wx of [bX + 10, bX + 28, bX + bw - 38, bX + bw - 20]) {
      archWindow(wx, bY + 44, 10, 16)
    }
    rect(bX + 4, bY + 24, 8, 22, MOSS)
    rect(bX + 6, bY + 44, 5, 18, MOSS_DARK)
    rect(bX + bw - 14, bY + 62, 10, 28, MOSS)
    rect(cx - 20, bY + 8, 6, 16, MOSS)
    doubleDoor(cx, bY + bh, GOLD)
    plaque('COURSEWORK', cx, bY + 32, RED)
    solids.push({ kind: 'rect', x: bX - 2, y: bY + 18, w: bw + 4, h: bh - 18 })
    markers.push({
      kind: 'enter',
      enter: 'coursework',
      label: 'COURSEWORK',
      x: cx,
      y: bY + bh + 10,
      top: bY + 24,
      big: true,
      returnX: cx,
      returnY: bY + bh + 16,
    })
  }

  // Keep ruins, trees, tufts & lampposts off plazas, paths, buildings, and basins
  const areaList = Object.values(areas)
  const clear = (x: number, y: number, pad: number): boolean => {
    if (x < 22 || y < 22 || x > W - 22 || y > H - 22) return false
    for (const a of areaList) {
      if (Math.hypot(x - a.x, y - a.y) < a.r + pad + 8) return false
    }
    for (const [x1, y1, x2, y2] of pathSegs) {
      if (distToSeg(x, y, x1, y1, x2, y2) < 16 + pad) return false
    }
    for (const q of ponds) {
      if (
        Math.hypot(
          (x - q.x) / (q.rx + 12 + pad),
          (y - q.y) / (q.ry + 12 + pad),
        ) < 1
      ) {
        return false
      }
    }
    for (const s of solids) {
      if (
        s.kind === 'rect' &&
        x > s.x - pad - 12 &&
        x < s.x + s.w + pad + 12 &&
        y > s.y - pad - 36 &&
        y < s.y + s.h + pad + 26
      ) {
        return false
      }
    }
    return true
  }

  // Broken classical pillars & weathered concrete blocks
  const ruinPillar = (rx: number, ry: number) => {
    if (!clear(rx, ry, 10)) return
    ell(rx + 2, ry + 7, 9, 4, LINE)
    box(rx - 6, ry - 8, 12, 14, BG2)
    rect(rx - 4, ry - 6, 2, 10, LINE)
    rect(rx + 2, ry - 6, 2, 10, LINE)
    rect(rx - 7, ry - 9, 14, 3, INK)
    rect(rx - 5, ry - 8, 10, 2, BG)
    rect(rx + 1, ry + 2, 6, 4, MOSS)
    solids.push({ kind: 'circle', cx: rx, cy: ry + 2, r: 6 })
  }
  for (const [rx, ry] of [
    [cx - 210, cy - 160],
    [cx + 150, cy - 125],
    [cx - 175, cy + 120],
    [cx + 225, cy + 160],
    [cx - 320, cy - 130],
    [cx + 310, cy - 115],
  ]) {
    ruinPillar(rx, ry)
  }

  // Sparse mossy tufts & pale lunar-tear blossoms
  for (let i = 0; i < 240; i++) {
    const gx = 28 + rnd() * (W - 56)
    const gy = 28 + rnd() * (H - 56)
    if (!clear(gx, gy, 4)) continue
    if (i % 5 === 0) {
      rect(gx, gy, 2, 2, BG)
      rect(gx + 1, gy + 2, 1, 2, MOSS_DARK)
    } else {
      rect(gx, gy, 1, 2, MOSS_DARK)
      rect(gx + 2, gy - 1, 1, 3, MOSS)
      rect(gx + 4, gy, 1, 2, MOSS_DARK)
    }
  }

  // Weathered iron lampposts framing avenues
  const lamp = (lx: number, ly: number) => {
    rect(lx - 1, ly - 10, 2, 12, INK)
    rect(lx - 3, ly - 14, 6, 5, INK)
    rect(lx - 2, ly - 13, 4, 3, GOLD)
    solids.push({ kind: 'circle', cx: lx, cy: ly, r: 2 })
  }
  for (const [lx, ly] of [
    [cx - 22, cy - 110],
    [cx + 22, cy - 110],
    [cx + 120, cy - 20],
    [cx - 120, cy - 20],
    [cx - 120, cy + 170],
    [cx + 120, cy + 170],
  ]) {
    lamp(lx, ly)
  }

  // Overgrown olive-sage trees (zero 1-px dither)
  const tree = (x: number, y: number, r = 9) => {
    ell(x + 2, y + r + 2, r, r * 0.42, LINE)
    rect(x - 1, y + r - 4, 3, 7, INK)
    disc(x, y, r + 1, INK)
    disc(x, y, r, MOSS_DARK)
    disc(x - 1, y - 1, r * 0.78, MOSS)
    disc(x - r * 0.3, y - r * 0.35, r * 0.4, BG2)
    solids.push({ kind: 'circle', cx: x, cy: y + r - 1, r: 3 })
  }
  for (let i = 0; i < 310; i++) {
    const tx = 26 + rnd() * (W - 52)
    const ty = 26 + rnd() * (H - 52)
    if (clear(tx, ty, 8)) tree(tx, ty, 7 + Math.floor(rnd() * 4))
  }
  for (let x = 8; x < W - 8; x += 16) {
    tree(x + rnd() * 4, 10 + rnd() * 4, 9)
    tree(x + rnd() * 4, H - 12 - rnd() * 4, 9)
  }
  for (let y = 24; y < H - 24; y += 16) {
    tree(10 + rnd() * 4, y, 9)
    tree(W - 12 - rnd() * 4, y, 9)
  }

  snapCanvas(g, W, H)

  return {
    id: 'overworld',
    title: 'CENTRAL PLAZA',
    canvas: c,
    w: W,
    h: H,
    bgColor: BG,
    solids,
    markers,
    areas,
    ponds,
    chimneys,
    spawn: { x: cx + 40, y: cy + 28 },
    returns: {
      ai: { x: cx, y: cy - 180 },
      games: { x: cx + 260, y: cy + 42 },
      utilities: { x: cx - 260, y: cy + 42 },
      coursework: { x: cx, y: cy + 232 },
    },
  }
}
