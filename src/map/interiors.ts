import type { Project } from '../types/project.ts'
import { projectsByGroup } from '../lib/projects.ts'
import { pixelText, wrapName } from './font3x5.ts'
import { makeDrawHelpers, snapCanvas } from './palette.ts'
import type {
  InteriorId,
  MapMarker,
  PendingThumb,
  SceneData,
  Solid,
} from './types.ts'

type FloorStyle = 'stone' | 'planks' | 'parquet'

interface RoomConfig {
  title: string
  w: number
  h: number
  floor: FloorStyle
  wallH: number
}

const ROOMS: Record<InteriorId, RoomConfig> = {
  ai: { title: 'AI', w: 280, h: 218, floor: 'stone', wallH: 100 },
  games: { title: 'GAME TOOLS', w: 388, h: 224, floor: 'planks', wallH: 100 },
  utilities: { title: 'UTILITIES', w: 296, h: 218, floor: 'stone', wallH: 100 },
  coursework: {
    title: 'COURSEWORK',
    w: 348,
    h: 300,
    floor: 'parquet',
    wallH: 102,
  },
}

interface PortraitOptions {
  fw?: number
  fh?: number
  frameCol?: string
  big?: boolean
  markerY?: number
}

export function buildInterior(
  zoneKey: InteriorId,
  allProjects: Project[],
  pendingThumbs: PendingThumb[],
): SceneData {
  const cfg = ROOMS[zoneKey]
  const W = cfg.w
  const H = cfg.h
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const g = c.getContext('2d')
  if (!g) throw new Error('2D canvas context unavailable')
  g.imageSmoothingEnabled = false

  const { BG, INK, RED, GOLD, BG2, LINE, MOSS, rect, box, disc, text } =
    makeDrawHelpers(g)

  const solids: Solid[] = []
  const markers: MapMarker[] = []

  // Outer room frame + clean tiled/planked floor (no 1-px noise)
  rect(0, 0, W, H, INK)
  rect(8, 8, W - 16, H - 16, BG)
  if (cfg.floor === 'stone') {
    for (let y = cfg.wallH; y < H - 8; y += 16) {
      for (let x = 8; x < W - 8; x += 16) {
        rect(x, y, 16, 16, ((x >> 4) + (y >> 4)) & 1 ? BG2 : BG)
        rect(x, y, 16, 1, LINE)
        rect(x, y, 1, 16, LINE)
      }
    }
  } else if (cfg.floor === 'planks') {
    for (let y = cfg.wallH; y < H - 8; y += 8) {
      rect(8, y, W - 16, 8, (y >> 3) & 1 ? BG2 : BG)
      rect(8, y, W - 16, 1, LINE)
      for (let x = 8 + ((y >> 3) & 1 ? 12 : 0); x < W - 8; x += 24) {
        rect(x, y, 1, 8, LINE)
      }
    }
  } else {
    for (let y = cfg.wallH; y < H - 8; y += 12) {
      for (let x = 8; x < W - 8; x += 20) {
        rect(x, y, 20, 12, (((x / 20) | 0) + ((y / 12) | 0)) & 1 ? BG2 : BG)
        rect(x, y, 20, 1, LINE)
        rect(x, y, 1, 12, LINE)
      }
    }
  }

  // Room wall backdrop & perimeter solids
  box(8, 8, W - 16, cfg.wallH - 8, BG2)
  rect(10, cfg.wallH - 30, W - 20, 28, BG)
  rect(10, cfg.wallH - 31, W - 20, 2, INK)
  rect(10, 10, W - 20, 2, LINE)
  solids.push({ kind: 'rect', x: 0, y: 0, w: W, h: cfg.wallH - 2 })
  solids.push({ kind: 'rect', x: 0, y: 0, w: 12, h: H })
  solids.push({ kind: 'rect', x: W - 12, y: 0, w: 12, h: H })
  const exitX = Math.round(W / 2)
  const exitW = 36
  solids.push({
    kind: 'rect',
    x: 0,
    y: H - 12,
    w: exitX - exitW / 2,
    h: 12,
  })
  solids.push({
    kind: 'rect',
    x: exitX + exitW / 2,
    y: H - 12,
    w: W - (exitX + exitW / 2),
    h: 12,
  })

  // Carpet runner + exit doorway mat
  const rugCol = zoneKey === 'games' || zoneKey === 'coursework' ? RED : GOLD
  box(exitX - 18, cfg.wallH + 14, 36, H - cfg.wallH - 24, rugCol)
  rect(exitX - 15, cfg.wallH + 17, 30, H - cfg.wallH - 30, BG2)
  rect(exitX - 18, H - 12, 36, 12, BG)
  box(exitX - 16, H - 14, 32, 8, RED)
  text('EXIT', exitX, H - 10, BG, 6, 'center')
  markers.push({ kind: 'exit', x: exitX, y: H - 18, top: H - 24 })

  // Framed wall portrait + fallback pixel painting + brass nameplate
  const wallPortrait = (
    p: Project,
    px: number,
    wallY: number,
    opts: PortraitOptions = {},
  ) => {
    const fw = opts.fw ?? 38
    const fh = opts.fh ?? 26
    const frameCol = opts.frameCol ?? GOLD
    const ox = Math.round(px - (fw + 6) / 2)
    const oy = wallY
    rect(px - 8, oy - 4, 16, 2, INK)
    rect(px - 6, oy - 3, 12, 1, GOLD)
    rect(ox + 1, oy + 1, fw + 6, fh + 6, INK)
    box(ox, oy, fw + 6, fh + 6, frameCol)
    const fx = ox + 3
    const fy = oy + 3
    box(fx - 1, fy - 1, fw + 2, fh + 2, BG)
    rect(fx + 2, fy + 2, fw - 4, 4, frameCol)
    rect(fx + 2, fy + 8, Math.floor(fw * 0.55), 3, LINE)
    rect(fx + 2, fy + 13, Math.floor(fw * 0.8), 2, BG2)
    rect(
      fx + 2,
      fy + 17,
      Math.floor(fw * 0.45),
      fh - 20,
      frameCol === GOLD ? RED : GOLD,
    )
    rect(fx + fw - 12, fy + 10, 8, 8, INK)
    const thumbSrc = p.images?.[0]?.src
    if (thumbSrc) {
      pendingThumbs.push({ room: zoneKey, src: thumbSrc, fx, fy, fw, fh })
    }

    const lines = wrapName(p.name, 11)
    const head = p.course ?? null
    const pw = Math.max(
      30,
      Math.max(...lines.map((l) => l.length), head ? head.length : 0) * 4 + 6,
    )
    const ph = lines.length * 6 + 4 + (head ? 7 : 0)
    const py = oy + fh + 8
    box(px - pw / 2, py, pw, ph, BG)
    rect(px - pw / 2 + 1, py + 1, pw - 2, 1, head ? RED : frameCol)
    let ty = py + 3
    if (head) {
      pixelText(g, head, px, ty, RED)
      ty += 7
    }
    for (const l of lines) {
      pixelText(g, l, px, ty, INK)
      ty += 6
    }
    markers.push({
      kind: 'project',
      project: p,
      x: px,
      y: opts.markerY ?? cfg.wallH + 4,
      top: oy - 6,
      big: Boolean(opts.big),
      frontOnly: true,
    })
  }

  const list = projectsByGroup(allProjects, zoneKey)
  if (zoneKey === 'ai') {
    for (const wx of [26, W - 62]) {
      box(wx, 26, 36, 40, INK)
      rect(wx + 2, 28, 32, 36, LINE)
      rect(wx + 12, 28, 1, 36, BG2)
      rect(wx + 24, 28, 1, 36, BG2)
    }
    for (const sx of [68, W - 96]) {
      box(sx, 28, 28, 56, INK)
      rect(sx + 2, 30, 24, 52, BG2)
      for (let sy = 40; sy <= 72; sy += 14) {
        rect(sx + 2, sy, 24, 2, INK)
        rect(sx + 5, sy - 6, 3, 2, GOLD)
        rect(sx + 10, sy - 6, 12, 2, LINE)
      }
    }
    if (list[0]) {
      wallPortrait(list[0], exitX, 30, {
        fw: 64,
        fh: 40,
        frameCol: RED,
        big: true,
        markerY: cfg.wallH + 4,
      })
    }
    box(20, 124, 38, 24, BG2)
    box(24, 128, 14, 10, BG)
    rect(22, 142, 12, 4, MOSS)
    solids.push({ kind: 'rect', x: 20, y: 124, w: 38, h: 24 })
    box(W - 50, 124, 24, 24, BG2)
    disc(W - 38, 133, 8, INK)
    disc(W - 38, 133, 6, GOLD)
    solids.push({ kind: 'rect', x: W - 50, y: 124, w: 24, h: 24 })
  } else if (zoneKey === 'games') {
    rect(10, 11, W - 20, 6, INK)
    for (let ax = 12; ax < W - 18; ax += 10) {
      rect(ax, 12, 5, 4, ((ax / 10) | 0) % 2 ? RED : GOLD)
    }
    list.forEach((p, i) =>
      wallPortrait(p, 62 + i * 66, 30, {
        fw: 38,
        fh: 26,
        frameCol: i % 2 ? RED : GOLD,
        markerY: cfg.wallH + 4,
      }),
    )
    for (const ay of [118, 148]) {
      box(18, ay, 18, 24, RED)
      box(20, ay + 3, 14, 10, INK)
      rect(22, ay + 5, 10, 6, GOLD)
      solids.push({ kind: 'rect', x: 18, y: ay, w: 18, h: 24 })
    }
    box(W - 44, 122, 26, 40, GOLD)
    box(W - 40, 128, 18, 12, BG)
    box(W - 36, 146, 10, 10, RED)
    solids.push({ kind: 'rect', x: W - 44, y: 122, w: 26, h: 40 })
  } else if (zoneKey === 'utilities') {
    for (let gx = 20; gx < W - 20; gx += 24) {
      disc(gx, 13, 2, INK)
      rect(gx, 13, 1, 1, GOLD)
    }
    list.forEach((p, i) =>
      wallPortrait(p, i === 0 ? 100 : 196, 30, {
        fw: 44,
        fh: 28,
        frameCol: i % 2 ? RED : GOLD,
        markerY: cfg.wallH + 4,
      }),
    )
    box(18, 122, 40, 26, GOLD)
    rect(24, 128, 10, 4, INK)
    rect(38, 126, 12, 8, LINE)
    solids.push({ kind: 'rect', x: 18, y: 122, w: 40, h: 26 })
    box(W - 58, 122, 40, 26, BG2)
    box(W - 52, 126, 28, 16, BG)
    rect(W - 48, 130, 18, 2, RED)
    solids.push({ kind: 'rect', x: W - 58, y: 122, w: 40, h: 26 })
  } else {
    for (const bx of [34, W - 34]) {
      rect(bx - 1, 16, 2, 24, INK)
      rect(bx + 1, 18, 12, 8, RED)
      rect(bx + 3, 20, 6, 4, GOLD)
    }
    list.slice(0, 4).forEach((p, i) =>
      wallPortrait(p, 75 + i * 66, 28, {
        fw: 38,
        fh: 24,
        frameCol: i % 2 ? RED : GOLD,
        markerY: cfg.wallH + 4,
      }),
    )
    const px = 46
    const py = 140
    const pw = 256
    const ph = 78
    box(px, py, pw, ph, BG2)
    rect(px + 2, py + 36, pw - 4, 38, BG)
    rect(px + 2, py + 35, pw - 4, 2, INK)
    rect(px + 2, py + 2, pw - 4, 2, GOLD)
    solids.push({ kind: 'rect', x: px, y: py, w: pw, h: ph - 2 })
    list.slice(4, 8).forEach((p, i) =>
      wallPortrait(p, 75 + i * 66, py + 8, {
        fw: 38,
        fh: 24,
        frameCol: (i + 1) % 2 ? RED : GOLD,
        markerY: py + ph + 8,
      }),
    )
    box(16, 246, 34, 22, GOLD)
    rect(20, 250, 14, 10, BG)
    rect(12, 104, 8, 4, MOSS)
    solids.push({ kind: 'rect', x: 16, y: 246, w: 34, h: 22 })
    box(W - 50, 246, 34, 22, GOLD)
    rect(W - 46, 250, 14, 10, BG)
    rect(W - 22, 104, 8, 4, MOSS)
    solids.push({ kind: 'rect', x: W - 50, y: 246, w: 34, h: 22 })
  }

  snapCanvas(g, W, H)

  return {
    id: zoneKey,
    title: cfg.title,
    canvas: c,
    w: W,
    h: H,
    bgColor: INK,
    solids,
    markers,
    areas: {},
    ponds: [],
    chimneys: [],
    spawn: { x: exitX, y: H - 36 },
    exitZone: { x: exitX, halfW: 18, triggerY: H - 14 },
  }
}
