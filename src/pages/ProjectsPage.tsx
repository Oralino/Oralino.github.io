import { useCallback, useEffect, useRef, useState } from 'react'
import FolioRail from '../components/projects/FolioRail.tsx'
import HeroCard from '../components/projects/HeroCard.tsx'
import ProjectDeck from '../components/projects/ProjectDeck.tsx'
import ProjectsFinale from '../components/projects/ProjectsFinale.tsx'
import ProjectsHeader from '../components/projects/ProjectsHeader.tsx'
import TechMarquee from '../components/projects/TechMarquee.tsx'
import '../components/projects/projects.css'
import { useDocumentTitle } from '../hooks/useDocumentTitle.ts'

const DECK_IDS = ['featured', 'ai', 'games', 'utilities', 'coursework'] as const
const DECK_COUNT = DECK_IDS.length

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function shouldStack(): boolean {
  return !prefersReducedMotion() && window.innerWidth > 900
}

export default function ProjectsPage() {
  useDocumentTitle('Projects')

  const deckTrackRef = useRef<HTMLDivElement | null>(null)
  const deckCardsRef = useRef<(HTMLElement | null)[]>([])
  const deckBarFillRef = useRef<HTMLElement | null>(null)
  const railRef = useRef<HTMLElement | null>(null)

  const [frontIdx, setFrontIdx] = useState(0)
  const [activeSectionId, setActiveSectionId] = useState<string>('featured')
  const [activeRailId, setActiveRailId] = useState<string>('top')
  const [isStacked, setIsStacked] = useState<boolean>(() => shouldStack())

  const frontIdxRef = useRef(0)
  const activeSectionRef = useRef<string>('featured')
  const activeRailRef = useRef<string>('top')
  const isStackedRef = useRef(isStacked)
  const deckPRef = useRef(0)

  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
  }, [])

  const scrollToDeck = useCallback((index: number) => {
    const reduceMotion = prefersReducedMotion()
    if (reduceMotion || window.innerWidth <= 900) {
      deckCardsRef.current[index]?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
      })
      return
    }
    const track = deckTrackRef.current
    if (!track) return
    const trackTop = track.getBoundingClientRect().top + window.scrollY
    const span = Math.max(1, track.offsetHeight - window.innerHeight)
    const targetY = trackTop - 64 + (index / (DECK_COUNT - 1)) * span
    window.scrollTo({ top: targetY, behavior: 'smooth' })
  }, [])

  const scrollToOutro = useCallback(() => {
    document.getElementById('outro')?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
  }, [])

  useEffect(() => {
    let rafId: number | null = null
    let lastTime = 0

    const updateDeck = (dt: number, snap: boolean): boolean => {
      const track = deckTrackRef.current
      if (!track) return true

      const stacked = shouldStack()
      if (stacked !== isStackedRef.current) {
        isStackedRef.current = stacked
        setIsStacked(stacked)
      }

      const tr = track.getBoundingClientRect()
      const span = Math.max(1, track.offsetHeight - window.innerHeight)
      const raw = Math.min(
        DECK_COUNT - 1,
        Math.max(0, ((64 - tr.top) / span) * (DECK_COUNT - 1)),
      )

      let settled = true

      if (!stacked) {
        deckPRef.current = raw
        for (const card of deckCardsRef.current) {
          if (!card) continue
          card.style.removeProperty('--tx')
          card.style.removeProperty('--op')
          card.style.removeProperty('--z')
          card.style.removeProperty('--veil')
        }
        // Determine active card from viewport position when unwrapped
        let closestIdx = 0
        let closestDist = Infinity
        deckCardsRef.current.forEach((card, index) => {
          if (!card) return
          const dist = Math.abs(card.getBoundingClientRect().top - 96)
          if (dist < closestDist) {
            closestDist = dist
            closestIdx = index
          }
        })
        if (closestIdx !== frontIdxRef.current) {
          frontIdxRef.current = closestIdx
          setFrontIdx(closestIdx)
        }
      } else {
        if (snap) {
          deckPRef.current = raw
        } else {
          deckPRef.current += (raw - deckPRef.current) * Math.min(1, dt * 11)
          const nearest = Math.round(raw)
          if (
            Math.abs(deckPRef.current - nearest) < 0.002 &&
            Math.abs(raw - nearest) < 0.002
          ) {
            deckPRef.current = nearest
          }
          settled = Math.abs(raw - deckPRef.current) < 0.0005
          if (settled) deckPRef.current = raw
        }

        const deckP = deckPRef.current
        const base = Math.min(DECK_COUNT - 2, Math.floor(deckP))
        const t = deckP - base
        const sinArc = Math.sin(t * Math.PI)
        const smoothT = t * t * (3 - 2 * t)
        const nextFrontIdx = t < 0.5 ? base : base + 1

        if (nextFrontIdx !== frontIdxRef.current) {
          frontIdxRef.current = nextFrontIdx
          setFrontIdx(nextFrontIdx)
        }

        deckCardsRef.current.forEach((card, i) => {
          if (!card) return
          if (i === base) {
            if (t === 0) {
              card.style.setProperty('--tx', 'none')
              card.style.setProperty('--op', '1')
              card.style.setProperty('--veil', '0')
              card.style.setProperty('--z', '30')
            } else {
              const x = (-sinArc * 44).toFixed(2)
              const y = (-sinArc * 112 - smoothT * 10).toFixed(2)
              const rot = (-sinArc * 2.6).toFixed(3)
              const sc = (1 - smoothT * 0.075).toFixed(4)
              card.style.setProperty(
                '--tx',
                `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg) scale(${sc})`,
              )
              card.style.setProperty('--z', t < 0.5 ? '30' : '12')
              card.style.setProperty('--op', '1')
              card.style.setProperty('--veil', (smoothT * 0.42).toFixed(3))
            }
          } else if (i === base + 1) {
            if (t === 1) {
              card.style.setProperty('--tx', 'none')
              card.style.setProperty('--op', '1')
              card.style.setProperty('--veil', '0')
              card.style.setProperty('--z', '30')
            } else {
              const x = (sinArc * 44).toFixed(2)
              const y = (14 * (1 - smoothT) + sinArc * 112).toFixed(2)
              const rot = (sinArc * 2.2).toFixed(3)
              const sc = (0.965 + smoothT * 0.035).toFixed(4)
              card.style.setProperty(
                '--tx',
                `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg) scale(${sc})`,
              )
              card.style.setProperty('--z', t < 0.5 ? '24' : '30')
              card.style.setProperty('--op', '1')
              card.style.setProperty(
                '--veil',
                (0.22 * (1 - smoothT)).toFixed(3),
              )
            }
          } else if (i > base + 1) {
            const d = i - base - smoothT
            const y = (d * 14).toFixed(2)
            const sc = Math.max(0.84, 1 - d * 0.035).toFixed(4)
            card.style.setProperty(
              '--tx',
              `translate3d(0, ${y}px, 0) scale(${sc})`,
            )
            card.style.setProperty('--z', String(25 - i))
            card.style.setProperty('--op', '1')
            card.style.setProperty(
              '--veil',
              Math.min(0.55, d * 0.16).toFixed(3),
            )
          } else {
            const b = base - i + smoothT
            const y = (-Math.min(26, b * 7)).toFixed(2)
            const sc = Math.max(0.84, 0.925 - b * 0.025).toFixed(4)
            card.style.setProperty(
              '--tx',
              `translate3d(0, ${y}px, 0) scale(${sc})`,
            )
            card.style.setProperty('--z', String(Math.max(1, 10 - (base - i))))
            card.style.setProperty('--op', '1')
            card.style.setProperty(
              '--veil',
              Math.min(0.65, 0.42 + b * 0.08).toFixed(3),
            )
          }
        })

        if (deckBarFillRef.current) {
          deckBarFillRef.current.style.setProperty(
            '--deck-prog',
            (deckP / (DECK_COUNT - 1)).toFixed(4),
          )
        }
      }

      const activeIdx = stacked
        ? Math.round(deckPRef.current)
        : frontIdxRef.current
      const nextSectionId = DECK_IDS[activeIdx] ?? 'featured'
      const nextRailId =
        tr.top > 184
          ? 'top'
          : tr.bottom <= window.innerHeight - 60
            ? 'outro'
            : nextSectionId

      if (nextSectionId !== activeSectionRef.current) {
        activeSectionRef.current = nextSectionId
        setActiveSectionId(nextSectionId)
      }
      if (nextRailId !== activeRailRef.current) {
        activeRailRef.current = nextRailId
        setActiveRailId(nextRailId)
      }

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      if (railRef.current) {
        railRef.current.style.setProperty(
          '--rail-prog',
          Math.min(1, Math.max(0, window.scrollY / maxScroll)).toFixed(4),
        )
      }

      return settled
    }

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000))
      lastTime = now
      const settled = updateDeck(dt, false)
      if (!settled) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        rafId = null
      }
    }

    const scheduleFrame = () => {
      if (rafId !== null) return
      lastTime = performance.now()
      rafId = window.requestAnimationFrame(tick)
    }

    const handleResize = () => {
      updateDeck(0, true)
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleMotionChange = () => {
      updateDeck(0, true)
    }

    updateDeck(0, true)
    window.addEventListener('scroll', scheduleFrame, { passive: true })
    window.addEventListener('resize', handleResize, { passive: true })
    motionQuery.addEventListener('change', handleMotionChange)

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', scheduleFrame)
      window.removeEventListener('resize', handleResize)
      motionQuery.removeEventListener('change', handleMotionChange)
    }
  }, [])

  return (
    <div className="projects-page">
      <ProjectsHeader
        activeSectionId={activeSectionId}
        onScrollToTop={scrollToTop}
        onScrollToDeck={scrollToDeck}
      />
      <HeroCard onScrollToDeck={scrollToDeck} />
      <TechMarquee />
      <ProjectDeck
        deckTrackRef={deckTrackRef}
        deckCardsRef={deckCardsRef}
        deckBarFillRef={deckBarFillRef}
        frontIdx={frontIdx}
        isStacked={isStacked}
      />
      <FolioRail
        railRef={railRef}
        activeRailId={activeRailId}
        onScrollToTop={scrollToTop}
        onScrollToDeck={scrollToDeck}
        onScrollToOutro={scrollToOutro}
      />
      <ProjectsFinale />
    </div>
  )
}
