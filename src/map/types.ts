import type { Project, ProjectGroup } from '../types/project.ts'

export type SceneId = 'overworld' | 'ai' | 'games' | 'utilities' | 'coursework'
export type InteriorId = Exclude<SceneId, 'overworld'>
export type Direction = 'up' | 'down' | 'left' | 'right'

export interface Point {
  x: number
  y: number
}

export type Solid =
  | { kind: 'rect'; x: number; y: number; w: number; h: number }
  | { kind: 'ellipse'; cx: number; cy: number; rx: number; ry: number }
  | { kind: 'circle'; cx: number; cy: number; r: number }

export interface AreaZone {
  label: string
  x: number
  y: number
  r: number
}

export interface Pond {
  x: number
  y: number
  rx: number
  ry: number
}

export interface Chimney {
  x: number
  y: number
}

export interface ExitZone {
  x: number
  halfW: number
  triggerY: number
}

export type MapMarker =
  | {
      kind: 'welcome'
      x: number
      y: number
      top: number
      big?: boolean
      frontOnly?: boolean
    }
  | {
      kind: 'project'
      project: Project
      x: number
      y: number
      top: number
      big?: boolean
      frontOnly?: boolean
    }
  | {
      kind: 'enter'
      enter: InteriorId
      label: string
      x: number
      y: number
      top: number
      big: boolean
      returnX: number
      returnY: number
      frontOnly?: boolean
    }
  | {
      kind: 'exit'
      x: number
      y: number
      top: number
      big?: boolean
      frontOnly?: boolean
    }

export interface PendingThumb {
  room: InteriorId
  src: string
  fx: number
  fy: number
  fw: number
  fh: number
}

export interface SceneData {
  id: SceneId
  title: string
  canvas: HTMLCanvasElement
  w: number
  h: number
  bgColor: string
  solids: Solid[]
  markers: MapMarker[]
  areas: Partial<Record<ProjectGroup, AreaZone>>
  ponds: Pond[]
  chimneys: Chimney[]
  spawn: Point
  returns?: Record<InteriorId, Point>
  exitZone?: ExitZone
}

export type DialogTarget =
  { kind: 'welcome' } | { kind: 'project'; project: Project }
