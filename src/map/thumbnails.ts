import { PAL_RGB } from './palette.ts'

const imgCache = new Map<string, Promise<HTMLImageElement>>()

export function loadImg(src: string): Promise<HTMLImageElement> {
  let promise = imgCache.get(src)
  if (!promise) {
    promise = new Promise((resolve, reject) => {
      const img = new Image()
      img.onload = () => resolve(img)
      img.onerror = reject
      img.src = src
    })
    imgCache.set(src, promise)
  }
  return promise
}

// Stamp a screenshot inside an interior wall portrait using the 8-colour ruins palette (zero 1-px dither flicker).
export async function stampPortraitThumb(
  g: CanvasRenderingContext2D,
  src: string,
  fx: number,
  fy: number,
  fw: number,
  fh: number,
): Promise<void> {
  try {
    const img = await loadImg(src)
    const sc = document.createElement('canvas')
    sc.width = fw
    sc.height = fh
    const sg = sc.getContext('2d')
    if (!sg) return
    sg.imageSmoothingEnabled = true
    const scale = Math.max(fw / img.width, fh / img.height)
    const sw = fw / scale
    const sh = fh / scale
    const sx = (img.width - sw) / 2
    sg.drawImage(img, sx, 0, sw, sh, 0, 0, fw, fh)

    const d = sg.getImageData(0, 0, fw, fh)
    const a = d.data
    const [BG, INK, RED, GOLD, BG2, LINE, MOSS, MOSS_DARK] = PAL_RGB
    const lum = new Float32Array(fw * fh)
    for (let j = 0; j < lum.length; j++) {
      lum[j] =
        (0.299 * a[j * 4] + 0.587 * a[j * 4 + 1] + 0.114 * a[j * 4 + 2]) / 255
    }
    const sorted = Float32Array.from(lum).sort()
    const lo = sorted[Math.floor(lum.length * 0.03)]
    const hi = Math.max(lo + 0.08, sorted[Math.floor(lum.length * 0.97)])

    for (let j = 0; j < lum.length; j++) {
      const i = j * 4
      const r = a[i]
      const gr = a[i + 1]
      const b = a[i + 2]
      const l = Math.min(1, Math.max(0, (lum[j] - lo) / (hi - lo)))
      let col: readonly [number, number, number]
      if (r - b > 42 && r > gr + 16) col = RED
      else if (gr > r + 16 && gr > b + 14) col = l > 0.48 ? MOSS : MOSS_DARK
      else if (r + gr - 2 * b > 52 && gr >= b + 16 && l > 0.25) col = GOLD
      else col = l < 0.24 ? INK : l < 0.5 ? LINE : l < 0.78 ? BG2 : BG
      a[i] = col[0]
      a[i + 1] = col[1]
      a[i + 2] = col[2]
      a[i + 3] = 255
    }
    sg.putImageData(d, 0, 0)
    g.drawImage(sc, fx, fy)
  } catch {
    // Fallback pixel artwork already painted in the portrait stays visible
  }
}
