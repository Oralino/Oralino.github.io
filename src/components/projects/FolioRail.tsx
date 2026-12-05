import type { RefObject } from 'react'

const RAIL_ITEMS = [
  { id: 'top', code: '00', label: 'Top', deckIndex: null },
  { id: 'featured', code: '01', label: 'Featured', deckIndex: 0 },
  { id: 'ai', code: '02', label: 'AI', deckIndex: 1 },
  { id: 'games', code: '03', label: 'Game tools', deckIndex: 2 },
  { id: 'utilities', code: '04', label: 'Utilities', deckIndex: 3 },
  { id: 'coursework', code: '05', label: 'Coursework', deckIndex: 4 },
  { id: 'outro', code: '06', label: 'Map', deckIndex: null },
] as const

interface FolioRailProps {
  railRef: RefObject<HTMLElement | null>
  activeRailId: string
  onScrollToTop: () => void
  onScrollToDeck: (index: number) => void
  onScrollToOutro: () => void
}

export default function FolioRail({
  railRef,
  activeRailId,
  onScrollToTop,
  onScrollToDeck,
  onScrollToOutro,
}: FolioRailProps) {
  return (
    <aside ref={railRef} className="folio-rail" aria-label="Page sections">
      {RAIL_ITEMS.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          title={item.label}
          aria-label={`${item.code} ${item.label}`}
          className={activeRailId === item.id ? 'active' : undefined}
          aria-current={activeRailId === item.id ? 'location' : undefined}
          onClick={(e) => {
            e.preventDefault()
            if (item.id === 'top') {
              onScrollToTop()
            } else if (item.id === 'outro') {
              onScrollToOutro()
            } else if (item.deckIndex !== null) {
              onScrollToDeck(item.deckIndex)
            }
          }}
        >
          {item.code}
        </a>
      ))}
    </aside>
  )
}
