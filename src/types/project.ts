import type { CourseCode } from '../data/site.ts'

export type ProjectCategory = 'personal' | 'coursework'
export type ProjectArea = 'ai' | 'games' | 'utilities'
export type ProjectGroup = 'featured' | ProjectArea | 'coursework'

export interface ProjectImage {
  src: string
  width: number
  height: number
  /** States what the image shows, not "screenshot" */
  alt: string
  caption?: string
}

export interface Project {
  /** URL segment: /projects/:slug */
  slug: string
  name: string
  category: ProjectCategory
  /** Map and Projects-deck grouping for personal non-featured projects */
  area?: ProjectArea
  /** McMaster course code, coursework only (e.g. "4AI3") */
  course?: CourseCode
  summary: string
  /** Detail page prose, written from the repo's README (brain/product/CONTENT.md → Project detail copy) */
  overview?: string
  tech: string[]
  /** Only set for public repositories */
  repoUrl?: string
  /** Latest GitHub release with downloadable builds */
  releaseUrl?: string
  /** Shown in "Selected work" on the home page instead of its regular section */
  featured?: boolean
  features?: string[]
  images?: ProjectImage[]
}
