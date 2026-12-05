import { PAL } from './palette.ts'
import type { Direction } from './types.ts'

type SpriteKey = 'down' | 'up' | 'side'

// 14x18 silver-haired dark-cloaked wanderer sprite
const SPR: Record<SpriteKey, readonly string[]> = {
  down: [
    '....kkkkkk....',
    '...khhhhhhk...',
    '..khhhhhhhhk..',
    '..khhsssshhk..',
    '..khskssskhk..',
    '..khsssssshk..',
    '...ksswwssk...',
    '..kcccrwccck..',
    '..kccwgwccck..',
    '.kccmmccmmcck.',
    '.kscmmccmmcsk.',
    '..kccmmmmcck..',
    '..kcwmmmmwck..',
    '..kcck..kcck..',
    '..kck....kck..',
    '..kck....kck..',
    '..kkk....kkk..',
    '..............',
  ],
  up: [
    '....kkkkkk....',
    '...khhhhhhk...',
    '..khhhhhhhhk..',
    '..khhhhhhhhk..',
    '..khhhhhhhhk..',
    '..khhhhhhhhk..',
    '...khhhhhhk...',
    '..kcccrrccck..',
    '..kccmmmmcck..',
    '.kccmmmmmmcck.',
    '.kccmmmmmmcck.',
    '..kccmmmmcck..',
    '..kcwmmmmwck..',
    '..kcck..kcck..',
    '..kck....kck..',
    '..kck....kck..',
    '..kkk....kkk..',
    '..............',
  ],
  side: [
    '....kkkkkk....',
    '...khhhhhhk...',
    '..khhhhhhhhk..',
    '..khhhssssk...',
    '..khhsssksk...',
    '..khhssssssk..',
    '...khswwssk...',
    '...kccrwcck...',
    '..kccmmgwck...',
    '..kccmmmmcck..',
    '..kccmsmmcck..',
    '..kccmmmmck...',
    '...kcwmmwck...',
    '...kcckkcck...',
    '...kck..kck...',
    '...kck..kck...',
    '...kkk..kkk...',
    '..............',
  ],
}

const STEP: Record<SpriteKey, readonly [readonly string[], readonly string[]]> =
  {
    down: [
      ['..kck....kkk..', '..kkk.........', '..............'],
      ['..kkk....kck..', '.........kkk..', '..............'],
    ],
    up: [
      ['..kck....kkk..', '..kkk.........', '..............'],
      ['..kkk....kck..', '.........kkk..', '..............'],
    ],
    side: [
      ['...kck..kkk...', '...kkk........', '..............'],
      ['...kkk..kck...', '........kkk...', '..............'],
    ],
  }

export function drawSprite(
  vg: CanvasRenderingContext2D,
  x: number,
  y: number,
  dir: Direction,
  frame: number,
): void {
  const [BG, INK, RED, GOLD, BG2] = PAL
  const colour: Record<string, string> = {
    k: INK,
    h: '#f4efe0',
    s: BG2,
    c: INK,
    m: '#423d35',
    w: BG,
    g: GOLD,
    r: RED,
  }
  const key: SpriteKey = dir === 'left' || dir === 'right' ? 'side' : dir
  const rows = [...SPR[key]]
  if (frame === 1 || frame === 2) {
    const st = STEP[key][frame - 1]
    rows[14] = st[0]
    rows[15] = st[1]
    rows[16] = st[2]
  }
  const flip = dir === 'left'
  vg.fillStyle = INK
  for (let i = -4; i <= 4; i += 2) vg.fillRect(x + i, y + 1, 1, 1)
  const bobOffset = frame === 1 ? 1 : 0
  for (let r = 0; r < 18; r++) {
    for (let c = 0; c < 14; c++) {
      const ch = rows[r][flip ? 13 - c : c]
      if (ch === '.') continue
      vg.fillStyle = colour[ch]
      vg.fillRect(x - 7 + c, y - 17 + r - bobOffset, 1, 1)
    }
  }
}

export function drawCompanion(
  vg: CanvasRenderingContext2D,
  x: number,
  y: number,
  bob: number,
  alert: boolean,
): void {
  const [BG, INK, RED, GOLD, , LINE] = PAL
  const cx = Math.round(x)
  const cy = Math.round(y + bob)
  vg.fillStyle = INK
  vg.fillRect(cx - 1, Math.round(y + 15), 3, 1)
  vg.fillStyle = INK
  vg.fillRect(cx - 2, cy - 3, 5, 6)
  vg.fillStyle = BG
  vg.fillRect(cx - 1, cy - 2, 3, 4)
  vg.fillStyle = LINE
  vg.fillRect(cx - 3, cy - 1, 1, 2)
  vg.fillRect(cx + 3, cy - 1, 1, 2)
  vg.fillStyle = alert ? RED : GOLD
  vg.fillRect(cx, cy - 1, 1, 2)
}
