import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import { Link } from 'react-router'
import { projects } from '../../data/projects.ts'
import { projectsByGroup } from '../../lib/projects.ts'
import { buildInterior } from '../../map/interiors.ts'
import { buildOverworld } from '../../map/overworld.ts'
import { PAL } from '../../map/palette.ts'
import { findPath } from '../../map/pathfind.ts'
import { drawCompanion, drawSprite } from '../../map/sprite.ts'
import { stampPortraitThumb } from '../../map/thumbnails.ts'
import type {
  DialogTarget,
  Direction,
  InteriorId,
  MapMarker,
  PendingThumb,
  Point,
  SceneData,
  SceneId,
} from '../../map/types.ts'
import MapDialog from './MapDialog.tsx'
import './map.css'

const CLICK_MOVE_KEY = 'mapClickMove'

function readClickMove(): boolean {
  try {
    return localStorage.getItem(CLICK_MOVE_KEY) === 'on'
  } catch {
    return false // storage blocked: default off
  }
}

const INTERIOR_IDS: readonly InteriorId[] = [
  'ai',
  'games',
  'utilities',
  'coursework',
]

function formatPrompt(marker: MapMarker): string {
  if (marker.kind === 'welcome') return 'READ  WELCOME'
  if (marker.kind === 'enter') return `ENTER  ${marker.label}`
  if (marker.kind === 'exit') return 'EXIT  CENTRAL PLAZA'
  return `VIEW  ${marker.project.name.toUpperCase()}`
}

/* Touch screens: the action button carries the verb and a plain caption above it names
   the target, so no separate dark box looks like a second button (used by the frame loop) */
type TouchAction = { verb: string; name: string }

function formatTouchAction(marker: MapMarker): TouchAction {
  if (marker.kind === 'enter') return { verb: 'ENTER', name: marker.label }
  if (marker.kind === 'exit') return { verb: 'EXIT', name: 'Central Plaza' }
  if (marker.kind === 'project') {
    return { verb: 'VIEW', name: marker.project.name }
  }
  return { verb: 'READ', name: 'Welcome' }
}

function hudForScene(
  sceneId: SceneId,
  title: string,
): { area: string; count: string } {
  if (sceneId === 'overworld') {
    return {
      area: 'CENTRAL PLAZA',
      count: `${projects.length} PROJECTS`,
    }
  }
  const n = projectsByGroup(projects, sceneId).length
  return {
    area: title,
    count: `${n} PROJECT${n === 1 ? '' : 'S'}`,
  }
}

export default function MapView() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const joyRef = useRef<HTMLDivElement>(null)
  const knobRef = useRef<HTMLDivElement>(null)
  const joyVecRef = useRef<Point>({ x: 0, y: 0 })
  const dialogOpenRef = useRef(false)
  const interactTriggerRef = useRef<(() => void) | null>(null)

  const [hudInfo, setHudInfo] = useState<{ area: string; count: string }>(() =>
    hudForScene('overworld', 'CENTRAL PLAZA'),
  )
  const [banner, setBanner] = useState<{ label: string; visible: boolean }>({
    label: '',
    visible: false,
  })
  const [fading, setFading] = useState(false)
  const [promptText, setPromptText] = useState('')
  const [touchAction, setTouchAction] = useState<TouchAction | null>(null)
  const [dialogTarget, setDialogTarget] = useState<DialogTarget | null>(null)
  // Desktop click-to-move toggle (off by default, remembered per browser). The game loop
  // reads the ref so toggling never restarts the canvas effect.
  const [clickMove, setClickMove] = useState(readClickMove)
  const clickMoveRef = useRef(clickMove)
  useEffect(() => {
    clickMoveRef.current = clickMove
    try {
      localStorage.setItem(CLICK_MOVE_KEY, clickMove ? 'on' : 'off')
    } catch {
      // storage blocked: the toggle still works for this visit
    }
  }, [clickMove])

  const closeDialog = useCallback(() => {
    dialogOpenRef.current = false
    setDialogTarget(null)
    canvasRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const vg = canvas.getContext('2d')
    if (!vg) return

    let cancelled = false
    let rafId = 0
    let areaTimer: number | undefined
    let fadeTimer1: number | undefined
    let fadeTimer2: number | undefined

    const reduceMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reduceMotion = reduceMotionMq.matches
    const onReduceMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches
    }
    reduceMotionMq.addEventListener('change', onReduceMotionChange)

    let scale = 3
    let vw = 0
    let vh = 0
    const resize = () => {
      scale = window.innerWidth < 600 ? 2 : 3
      vw = Math.ceil(window.innerWidth / scale)
      vh = Math.ceil(window.innerHeight / scale)
      canvas.width = vw
      canvas.height = vh
      canvas.style.width = `${vw * scale}px`
      canvas.style.height = `${vh * scale}px`
      vg.imageSmoothingEnabled = false
    }
    window.addEventListener('resize', resize)
    resize()

    const scenes: Partial<Record<SceneId, SceneData>> = {}
    const buildAllScenes = () => {
      const pendingThumbs: PendingThumb[] = []
      scenes.overworld = buildOverworld(projects)
      for (const id of INTERIOR_IDS) {
        scenes[id] = buildInterior(id, projects, pendingThumbs)
      }
      for (const t of pendingThumbs) {
        const sc = scenes[t.room]
        const ctx = sc?.canvas.getContext('2d')
        if (ctx) {
          void stampPortraitThumb(ctx, t.src, t.fx, t.fy, t.fw, t.fh)
        }
      }
    }

    const player: { x: number; y: number; dir: Direction; t: number } = {
      x: 700,
      y: 516,
      dir: 'up',
      t: 0,
    }
    const cam: Point = { x: player.x, y: player.y }
    const companion: Point = { x: player.x + 11, y: player.y - 16 }
    let activeScene: SceneId = 'overworld'
    let returnPos: Point | null = null
    let transitioning = false
    const keys = new Set<string>()
    let near: MapMarker | null = null
    let currentArea: string | null = null
    let lastPrompt = ''
    let lastTouchAction = ''
    // Click-to-move state: waypoints still to walk, the marker to open on arrival, the
    // camera offset of the last frame (to turn a click into map coordinates) and how long
    // the walk has made no progress (to give up when something blocks it).
    let path: Point[] = []
    let pathAction: MapMarker | null = null
    let lastCamX = 0
    let lastCamY = 0
    let stuckFor = 0
    const clearPath = () => {
      path = []
      pathAction = null
      stuckFor = 0
    }

    const showBanner = (label: string) => {
      setBanner({ label, visible: true })
      window.clearTimeout(areaTimer)
      areaTimer = window.setTimeout(() => {
        setBanner((prev) => ({ ...prev, visible: false }))
      }, 1800)
    }

    const transitionToScene = (
      targetId: SceneId,
      spawnX: number,
      spawnY: number,
      dir: Direction = 'up',
      bannerLabel: string | null = null,
    ) => {
      if (transitioning) return
      keys.clear()
      clearPath()
      transitioning = true
      const swap = () => {
        activeScene = targetId
        player.x = spawnX
        cam.x = spawnX
        player.y = spawnY
        cam.y = spawnY
        companion.x = spawnX + (dir === 'right' ? -11 : 11)
        companion.y = spawnY - 16
        player.dir = dir
        player.t = 0
        currentArea = null
        near = null
        const sc = scenes[targetId]
        if (sc) setHudInfo(hudForScene(targetId, sc.title))
        if (bannerLabel) showBanner(bannerLabel)
      }
      if (reduceMotion) {
        swap()
        transitioning = false
        return
      }
      setFading(true)
      fadeTimer1 = window.setTimeout(() => {
        swap()
        fadeTimer2 = window.setTimeout(() => {
          setFading(false)
          transitioning = false
        }, 60)
      }, 160)
    }

    const interact = (m: MapMarker | null) => {
      if (!m || transitioning || dialogOpenRef.current) return
      if (m.kind === 'enter') {
        const target = scenes[m.enter]
        if (!target) return
        returnPos = { x: m.returnX, y: m.returnY }
        transitionToScene(
          m.enter,
          target.spawn.x,
          target.spawn.y,
          'up',
          target.title,
        )
      } else if (m.kind === 'exit') {
        const overworld = scenes.overworld
        if (!overworld) return
        const rp =
          returnPos ??
          (activeScene !== 'overworld'
            ? overworld.returns?.[activeScene]
            : undefined) ??
          overworld.spawn
        transitionToScene('overworld', rp.x, rp.y, 'down', 'CENTRAL PLAZA')
      } else if (m.kind === 'welcome') {
        dialogOpenRef.current = true
        keys.clear()
        clearPath()
        setDialogTarget({ kind: 'welcome' })
      } else {
        dialogOpenRef.current = true
        keys.clear()
        clearPath()
        setDialogTarget({ kind: 'project', project: m.project })
      }
    }

    interactTriggerRef.current = () => interact(near)

    const onKeyDown = (e: KeyboardEvent) => {
      if (transitioning || dialogOpenRef.current) return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const k = e.key.toLowerCase()
      if (
        k === 'w' ||
        k === 'a' ||
        k === 's' ||
        k === 'd' ||
        k === 'arrowup' ||
        k === 'arrowdown' ||
        k === 'arrowleft' ||
        k === 'arrowright' ||
        k === 'shift'
      ) {
        keys.add(k)
        if (k.startsWith('arrow')) e.preventDefault()
      }
      if (k === 'f' && near) {
        e.preventDefault()
        interact(near)
      } else if (k === 'enter' && near) {
        const tag = (e.target as HTMLElement | null)?.tagName
        if (tag !== 'A' && tag !== 'BUTTON') {
          e.preventDefault()
          interact(near)
        }
      }
    }
    const onKeyUp = (e: KeyboardEvent) => {
      keys.delete(e.key.toLowerCase())
    }
    const onBlur = () => {
      keys.clear()
      joyVecRef.current.x = 0
      joyVecRef.current.y = 0
      if (knobRef.current) knobRef.current.style.transform = ''
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', onBlur)

    const blocked = (x: number, y: number): boolean => {
      const sc = scenes[activeScene]
      if (!sc) return true
      if (activeScene === 'overworld') {
        if (x < 24 || y < 24 || x > sc.w - 24 || y > sc.h - 20) return true
      } else if (x < 14 || y < 14 || x > sc.w - 14 || y > sc.h - 6) {
        return true
      }
      for (const s of sc.solids) {
        if (s.kind === 'rect') {
          if (
            x > s.x - 4 &&
            x < s.x + s.w + 4 &&
            y > s.y - 2 &&
            y < s.y + s.h + 2
          ) {
            return true
          }
        } else if (s.kind === 'ellipse') {
          if (((x - s.cx) / s.rx) ** 2 + ((y - s.cy) / s.ry) ** 2 < 1) {
            return true
          }
        } else if (Math.hypot(x - s.cx, y - s.cy) < s.r + 4) {
          return true
        }
      }
      return false
    }

    // Click-to-move (desktop, when the toggle is on): turn the click into map coordinates,
    // snap to a marker if one was clicked (walk up and open it), then path around solids.
    // The marker (board, sign, door, portrait) drawn under a map point, if any: the box
    // runs from the marker's top to just below its base. Shared by click and hover.
    const markerAt = (sc: SceneData, wx: number, wy: number) => {
      let hit: MapMarker | null = null
      let bestD = Infinity
      for (const m of sc.markers) {
        const half = m.big ? 40 : 26
        if (Math.abs(wx - m.x) > half || wy < m.top - 8 || wy > m.y + 12)
          continue
        const d = Math.hypot(wx - m.x, wy - (m.top + m.y) / 2)
        if (d < bestD) {
          bestD = d
          hit = m
        }
      }
      return hit
    }

    // Last mouse position over the canvas (CSS px), so each frame can re-test hover even
    // when the camera moves under a still mouse; overMarker is the class currently applied.
    const pointer = { x: 0, y: 0, inside: false }
    let overMarker = false
    const onCanvasPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.inside = true
    }
    const onCanvasPointerLeave = () => {
      pointer.inside = false
    }

    const onCanvasPointerDown = (e: PointerEvent) => {
      if (!clickMoveRef.current || e.button !== 0 || e.pointerType === 'touch')
        return
      if (transitioning || dialogOpenRef.current) return
      const sc = scenes[activeScene]
      if (!sc) return
      const rect = canvas.getBoundingClientRect()
      const wx = lastCamX + (e.clientX - rect.left) / scale
      const wy = lastCamY + (e.clientY - rect.top) / scale
      const target = markerAt(sc, wx, wy)
      // preventDefault skips the browser's own focus change, so focus the canvas here:
      // otherwise a previously clicked button (the toggle) keeps Enter
      e.preventDefault()
      canvas.focus({ preventScroll: true })
      if (target && target === near) {
        clearPath()
        interact(target)
        return
      }
      const dest = target ? { x: target.x, y: target.y + 4 } : { x: wx, y: wy }
      const found = findPath(player, dest, sc.w, sc.h, blocked)
      if (!found) return
      path = found
      pathAction = target
      stuckFor = 0
    }
    canvas.addEventListener('pointerdown', onCanvasPointerDown)
    canvas.addEventListener('pointermove', onCanvasPointerMove)
    canvas.addEventListener('pointerleave', onCanvasPointerLeave)

    let last = performance.now()
    const frame = (now: number) => {
      if (cancelled) return
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now

      const sc = scenes[activeScene]
      if (sc) {
        let dx = 0
        let dy = 0
        if (!dialogOpenRef.current && !transitioning) {
          if (keys.has('w') || keys.has('arrowup')) dy -= 1
          if (keys.has('s') || keys.has('arrowdown')) dy += 1
          if (keys.has('a') || keys.has('arrowleft')) dx -= 1
          if (keys.has('d') || keys.has('arrowright')) dx += 1
          dx += joyVecRef.current.x
          dy += joyVecRef.current.y
        }
        // Keyboard or joystick input always wins over a click-to-move walk.
        let arrivedAt: MapMarker | null = null
        if (Math.hypot(dx, dy) > 0.1) {
          if (path.length) clearPath()
        } else if (path.length && !dialogOpenRef.current && !transitioning) {
          while (
            path.length &&
            Math.hypot(path[0].x - player.x, path[0].y - player.y) < 1.5
          ) {
            path.shift()
          }
          if (path.length) {
            const wp = path[0]
            const d = Math.hypot(wp.x - player.x, wp.y - player.y)
            const step = (keys.has('shift') ? 120 : 72) * dt
            // Unit direction, scaled down on the last step so it lands on the waypoint
            const k = d > step ? 1 / d : 1 / step
            dx = (wp.x - player.x) * k
            dy = (wp.y - player.y) * k
          } else {
            arrivedAt = pathAction
            clearPath()
          }
        }
        const len = Math.hypot(dx, dy)
        const prevX = player.x
        const prevY = player.y
        if (len > 0.1) {
          const sp = ((keys.has('shift') ? 120 : 72) * dt) / Math.max(1, len)
          const nx = player.x + dx * sp
          const ny = player.y + dy * sp
          if (!blocked(nx, player.y)) player.x = nx
          if (!blocked(player.x, ny)) player.y = ny
          player.dir =
            Math.abs(dx) > Math.abs(dy)
              ? dx > 0
                ? 'right'
                : 'left'
              : dy > 0
                ? 'down'
                : 'up'
          player.t += dt * (keys.has('shift') ? 10 : 7)
          if (path.length) {
            stuckFor =
              Math.hypot(player.x - prevX, player.y - prevY) < 0.01
                ? stuckFor + dt
                : 0
            if (stuckFor > 0.5) clearPath()
          }
        } else {
          player.t = 0
        }
        const walkFrame = len > 0.1 ? (Math.floor(player.t) % 2) + 1 : 0

        if (
          sc.exitZone &&
          !transitioning &&
          !dialogOpenRef.current &&
          player.y >= sc.exitZone.triggerY &&
          Math.abs(player.x - sc.exitZone.x) <= sc.exitZone.halfW
        ) {
          const overworld = scenes.overworld
          if (overworld) {
            const rp =
              returnPos ??
              (activeScene !== 'overworld'
                ? overworld.returns?.[activeScene]
                : undefined) ??
              overworld.spawn
            transitionToScene('overworld', rp.x, rp.y, 'down', 'CENTRAL PLAZA')
          }
        }

        const compTX = player.x + (player.dir === 'right' ? -11 : 11)
        const compTY = player.y - 16
        companion.x += (compTX - companion.x) * Math.min(1, dt * 4.5)
        companion.y += (compTY - companion.y) * Math.min(1, dt * 4.5)

        cam.x += (player.x - cam.x) * Math.min(1, dt * 8)
        cam.y += (player.y - cam.y) * Math.min(1, dt * 8)
        const camX =
          sc.w <= vw
            ? Math.round((sc.w - vw) / 2)
            : Math.round(Math.min(Math.max(cam.x - vw / 2, 0), sc.w - vw))
        const camY =
          sc.h <= vh
            ? Math.round((sc.h - vh) / 2)
            : Math.round(Math.min(Math.max(cam.y - vh / 2, 0), sc.h - vh))

        lastCamX = camX
        lastCamY = camY

        // Click-to-move hover: hand cursor over a marker, crosshair elsewhere
        const hovering =
          clickMoveRef.current &&
          pointer.inside &&
          !dialogOpenRef.current &&
          !transitioning &&
          markerAt(sc, camX + pointer.x / scale, camY + pointer.y / scale) !==
            null
        if (hovering !== overMarker) {
          overMarker = hovering
          canvas.classList.toggle('over-marker', hovering)
        }

        vg.fillStyle = sc.bgColor
        vg.fillRect(0, 0, vw, vh)
        vg.drawImage(sc.canvas, -camX, -camY)
        vg.save()
        vg.translate(-camX, -camY)

        const T = now / 1000
        if (!reduceMotion) {
          for (const q of sc.ponds) {
            for (let i = 0; i < 4; i++) {
              const yy = Math.round(q.y - q.ry * 0.45 + i * q.ry * 0.28)
              const xx = Math.round(
                q.x - q.rx * 0.45 + ((T * 10 + i * 27) % (q.rx * 0.9)),
              )
              vg.fillStyle = PAL[0]
              vg.fillRect(xx, yy, 6, 1)
            }
          }
          for (const ch of sc.chimneys) {
            for (let i = 0; i < 3; i++) {
              const age = (T * 0.6 + i * 0.33) % 1
              vg.fillStyle = age < 0.5 ? PAL[5] : PAL[0]
              vg.fillRect(
                Math.round(ch.x - 1 + Math.sin(T * 2 + i) * 2),
                Math.round(ch.y - age * 14),
                3,
                2,
              )
            }
          }
          if (activeScene === 'overworld') {
            for (let i = 0; i < 26; i++) {
              const mx = ((i * 197 + T * 5) % sc.w) + Math.sin(T * 0.7 + i) * 4
              const my = ((i * 131 + T * 3) % sc.h) + Math.cos(T * 0.6 + i) * 3
              vg.fillStyle = PAL[0]
              vg.fillRect(Math.round(mx), Math.round(my), 1, 1)
            }
          }
        }

        near = null
        let best = 24
        for (const m of sc.markers) {
          if (m.frontOnly && player.y < m.y - 16) continue
          const d = Math.hypot(m.x - player.x, m.y - player.y)
          if (d < best) {
            best = d
            near = m
          }
        }

        for (const m of sc.markers) {
          if (!(m === near || m.big)) continue
          const offset =
            m.kind === 'project' ? (activeScene === 'overworld' ? 14 : 6) : 7
          const ay = Math.round(
            m.top - offset + (reduceMotion ? 0 : Math.sin(T * 6) * 2),
          )
          vg.fillStyle = m === near ? PAL[2] : PAL[3]
          for (let r = 0; r < 4; r++) {
            vg.fillRect(Math.round(m.x) - 3 + r, ay + r, 7 - r * 2, 1)
          }
        }

        // Click-to-move destination: a small red X (a clicked marker shows its own arrow)
        if (path.length && !pathAction) {
          const end = path[path.length - 1]
          const ex = Math.round(end.x)
          const ey = Math.round(end.y)
          vg.fillStyle = PAL[2]
          for (let i = -2; i <= 2; i++) {
            vg.fillRect(ex + i, ey + i, 1, 1)
            vg.fillRect(ex + i, ey - i, 1, 1)
          }
        }

        drawSprite(
          vg,
          Math.round(player.x),
          Math.round(player.y),
          player.dir,
          walkFrame,
        )
        drawCompanion(
          vg,
          companion.x,
          companion.y,
          reduceMotion ? 0 : Math.sin(T * 4.2) * 1.8,
          near !== null,
        )
        vg.restore()

        // Open the clicked marker on arrival if it is within interact range, even when a
        // different marker happens to be the nearest one (same range and facing rules as `near`)
        if (
          arrivedAt &&
          Math.hypot(arrivedAt.x - player.x, arrivedAt.y - player.y) < 24 &&
          !(arrivedAt.frontOnly && player.y < arrivedAt.y - 16)
        ) {
          interact(arrivedAt)
        }

        const nextPrompt = near ? formatPrompt(near) : ''
        if (nextPrompt !== lastPrompt) {
          lastPrompt = nextPrompt
          setPromptText(nextPrompt)
        }
        const nextTouch = near ? formatTouchAction(near) : null
        const nextTouchKey = nextTouch
          ? `${nextTouch.verb} ${nextTouch.name}`
          : ''
        if (nextTouchKey !== lastTouchAction) {
          lastTouchAction = nextTouchKey
          setTouchAction(nextTouch)
        }

        if (activeScene === 'overworld') {
          let foundKey: string | null = null
          for (const [k, zone] of Object.entries(sc.areas)) {
            if (
              zone &&
              Math.hypot(player.x - zone.x, player.y - zone.y) < zone.r
            ) {
              foundKey = k
            }
          }
          if (foundKey && foundKey !== currentArea) {
            const zone = sc.areas[foundKey as keyof typeof sc.areas]
            if (zone) showBanner(zone.label)
          }
          if (foundKey) {
            currentArea = foundKey
          } else if (currentArea) {
            const prevZone = sc.areas[currentArea as keyof typeof sc.areas]
            if (
              prevZone &&
              Math.hypot(player.x - prevZone.x, player.y - prevZone.y) >
                prevZone.r + 40
            ) {
              currentArea = null
            }
          }
        }
      }

      rafId = requestAnimationFrame(frame)
    }

    const start = () => {
      if (cancelled) return
      buildAllScenes()
      const overworld = scenes.overworld!
      player.x = overworld.spawn.x
      player.y = overworld.spawn.y
      cam.x = player.x
      cam.y = player.y
      companion.x = player.x + 11
      companion.y = player.y - 16
      last = performance.now()
      rafId = requestAnimationFrame(frame)
    }

    if (typeof document.fonts?.load === 'function') {
      void document.fonts.load('8px Silkscreen').finally(start)
    } else {
      start()
    }

    return () => {
      cancelled = true
      interactTriggerRef.current = null
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', onBlur)
      canvas.removeEventListener('pointerdown', onCanvasPointerDown)
      canvas.removeEventListener('pointermove', onCanvasPointerMove)
      canvas.removeEventListener('pointerleave', onCanvasPointerLeave)
      reduceMotionMq.removeEventListener('change', onReduceMotionChange)
      window.clearTimeout(areaTimer)
      window.clearTimeout(fadeTimer1)
      window.clearTimeout(fadeTimer2)
    }
  }, [])

  const updateJoystick = (e: ReactPointerEvent<HTMLDivElement>) => {
    const joyEl = joyRef.current
    const knobEl = knobRef.current
    if (!joyEl || !knobEl) return
    const r = joyEl.getBoundingClientRect()
    let dx = e.clientX - r.left - r.width / 2
    let dy = e.clientY - r.top - r.height / 2
    const l = Math.hypot(dx, dy)
    const max = r.width / 2 - 18
    if (l > max) {
      dx *= max / l
      dy *= max / l
    }
    knobEl.style.transform = `translate(${dx}px, ${dy}px)`
    joyVecRef.current.x = dx / max
    joyVecRef.current.y = dy / max
  }

  const resetJoystick = () => {
    joyVecRef.current.x = 0
    joyVecRef.current.y = 0
    if (knobRef.current) knobRef.current.style.transform = ''
  }

  return (
    <>
      <div
        className={clickMove ? 'map-stage click-move' : 'map-stage'}
        data-theme="paper"
      >
        <canvas
          ref={canvasRef}
          tabIndex={-1}
          role="img"
          aria-label="Interactive pixel map of Oralino's projects. Use the arrow keys or WASD to walk, or use the skip link to open the project list."
        />
        <div
          className={fading ? 'map-fade on' : 'map-fade'}
          aria-hidden="true"
        />
      </div>
      <div className="map-ui" data-theme="paper">
        <div className="hud title">
          <h1 className="hud-h1">■ ORALINO</h1>
          <small>
            <span>{hudInfo.area}</span>
            <span>{hudInfo.count}</span>
          </small>
        </div>
        <Link className="hud skip" to="/projects">
          Skip the map: open the project list
        </Link>
        <div
          className={banner.visible ? 'hud area show' : 'hud area'}
          aria-live="polite"
        >
          {banner.label ? `■ ${banner.label}` : ''}
        </div>
        <div className="hud hint">
          <span>
            <b>WASD</b> move
          </span>
          <span>
            <b>SHIFT</b> run
          </span>
          <span>
            <b>F</b> interact
          </span>
          <span>
            <b>ESC</b> close
          </span>
          <button
            type="button"
            className="hint-toggle"
            aria-pressed={clickMove}
            onClick={() => setClickMove((v) => !v)}
          >
            <b>CLICK</b> move {clickMove ? 'on' : 'off'}
          </button>
        </div>
        <div
          className={
            promptText && !dialogTarget ? 'hud prompt show' : 'hud prompt'
          }
          aria-hidden="true"
        >
          {promptText && <span className="prompt-key">[F] </span>}
          {promptText}
        </div>
        {/* One always-present live region for the interact prompt: the visual prompt is
            display:none when hidden, which can swallow announcements */}
        <div className="sr-only" role="status">
          {promptText && !dialogTarget ? promptText : ''}
        </div>
        <div
          className={
            touchAction && !dialogTarget ? 'touch-read show' : 'touch-read'
          }
        >
          <span className="touch-caption" aria-hidden="true">
            {touchAction?.name}
          </span>
          <button
            type="button"
            className="pbtn primary"
            aria-label={
              touchAction ? `${touchAction.verb} ${touchAction.name}` : 'READ'
            }
            onClick={() => interactTriggerRef.current?.()}
          >
            {touchAction?.verb ?? 'READ'}
          </button>
        </div>
        <div
          ref={joyRef}
          className="joystick"
          aria-hidden="true"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId)
            updateJoystick(e)
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) {
              updateJoystick(e)
            }
          }}
          onPointerUp={resetJoystick}
          onPointerCancel={resetJoystick}
        >
          <div ref={knobRef} className="knob" />
        </div>
        <MapDialog
          target={dialogTarget}
          projectCount={projects.length}
          onClose={closeDialog}
        />
      </div>
    </>
  )
}
