// Calm 8-colour overgrown-ruins palette: [BG, INK, RED, GOLD, BG2, LINE, MOSS, MOSS_DARK]
export const PAL = [
  '#e2dac4',
  '#26231e',
  '#a63a2b',
  '#b08538',
  '#d2c9b0',
  '#aba28b',
  '#7e876a',
  '#5d664f',
] as const

export function hexToRgb(h: string): [number, number, number] {
  return [
    parseInt(h.slice(1, 3), 16),
    parseInt(h.slice(3, 5), 16),
    parseInt(h.slice(5, 7), 16),
  ]
}

export const PAL_RGB: readonly [number, number, number][] = PAL.map(hexToRgb)

export function createRng(initialSeed = 7): () => number {
  let seed = initialSeed
  return () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
}

export function stripes(
  g: CanvasRenderingContext2D,
  fg: string,
  bg: string,
  gap = 3,
): CanvasPattern | string {
  const c = document.createElement('canvas')
  c.width = 1
  c.height = gap
  const x = c.getContext('2d')
  if (!x) return bg
  x.fillStyle = bg
  x.fillRect(0, 0, 1, gap)
  x.fillStyle = fg
  x.fillRect(0, 0, 1, 1)
  return g.createPattern(c, 'repeat') ?? bg
}

export function snapCanvas(
  g: CanvasRenderingContext2D,
  w: number,
  h: number,
): void {
  const d = g.getImageData(0, 0, w, h)
  const a = d.data
  for (let i = 0; i < a.length; i += 4) {
    let best = 0
    let bd = 1e9
    for (let k = 0; k < PAL_RGB.length; k++) {
      const c = PAL_RGB[k]
      const dd =
        (a[i] - c[0]) ** 2 + (a[i + 1] - c[1]) ** 2 + (a[i + 2] - c[2]) ** 2
      if (dd < bd) {
        bd = dd
        best = k
      }
    }
    const chosen = PAL_RGB[best]
    a[i] = chosen[0]
    a[i + 1] = chosen[1]
    a[i + 2] = chosen[2]
    a[i + 3] = 255
  }
  g.putImageData(d, 0, 0)
}

export function distToSeg(
  px: number,
  py: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
): number {
  const dx = x2 - x1
  const dy = y2 - y1
  const l2 = dx * dx + dy * dy
  if (!l2) return Math.hypot(px - x1, py - y1)
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / l2))
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy))
}

export interface DrawHelpers {
  BG: string
  INK: string
  RED: string
  GOLD: string
  BG2: string
  LINE: string
  MOSS: string
  MOSS_DARK: string
  rect: (x: number, y: number, w: number, h: number, c: string) => void
  box: (x: number, y: number, w: number, h: number, fill: string) => void
  disc: (cx: number, cy: number, r: number, fill: string) => void
  ell: (cx: number, cy: number, rx: number, ry: number, fill: string) => void
  text: (
    s: string,
    x: number,
    y: number,
    col: string,
    size?: number,
    align?: CanvasTextAlign,
  ) => void
  plaque: (s: string, cx: number, cy: number, accent?: string) => void
}

export function makeDrawHelpers(g: CanvasRenderingContext2D): DrawHelpers {
  const [BG, INK, RED, GOLD, BG2, LINE, MOSS, MOSS_DARK] = PAL
  const rect = (x: number, y: number, w: number, h: number, c: string) => {
    g.fillStyle = c
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h))
  }
  const box = (x: number, y: number, w: number, h: number, fill: string) => {
    rect(x, y, w, h, INK)
    rect(x + 1, y + 1, w - 2, h - 2, fill)
  }
  const disc = (cx: number, cy: number, r: number, fill: string) => {
    g.fillStyle = fill
    g.beginPath()
    g.arc(cx, cy, r, 0, Math.PI * 2)
    g.fill()
  }
  const ell = (
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    fill: string,
  ) => {
    g.fillStyle = fill
    g.beginPath()
    g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2)
    g.fill()
  }
  const text = (
    s: string,
    x: number,
    y: number,
    col: string,
    size = 8,
    align: CanvasTextAlign = 'left',
  ) => {
    g.font = `${size}px Silkscreen`
    g.textAlign = align
    g.textBaseline = 'middle'
    g.fillStyle = col
    g.fillText(s, Math.round(x), Math.round(y))
  }
  const plaque = (s: string, cx: number, cy: number, accent: string = GOLD) => {
    const w = s.length * 6 + 18
    box(cx - w / 2, cy - 7, w, 14, BG)
    rect(cx - w / 2 + 2, cy - 5, 4, 10, accent)
    text(s, cx + 2, cy + 1, INK, 8, 'center')
  }
  return {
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
  }
}
