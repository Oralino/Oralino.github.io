import { site } from '../../data/site.ts'

const NAV_ITEMS = [
  { id: 'featured', label: 'Featured', deckIndex: 0 },
  { id: 'ai', label: 'AI', deckIndex: 1 },
  { id: 'games', label: 'Game tools', deckIndex: 2 },
  { id: 'utilities', label: 'Utilities', deckIndex: 3 },
  { id: 'coursework', label: 'Coursework', deckIndex: 4 },
] as const

interface ProjectsHeaderProps {
  activeSectionId: string
  onScrollToTop: () => void
  onScrollToDeck: (index: number) => void
}

export default function ProjectsHeader({
  activeSectionId,
  onScrollToTop,
  onScrollToDeck,
}: ProjectsHeaderProps) {
  return (
    <header className="topbar">
      <a
        className="wordmark"
        href="#top"
        onClick={(e) => {
          e.preventDefault()
          onScrollToTop()
        }}
      >
        ■ {site.name}
      </a>
      <nav aria-label="Sections">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={activeSectionId === item.id ? 'active' : undefined}
            aria-current={activeSectionId === item.id ? 'location' : undefined}
            onClick={(e) => {
              e.preventDefault()
              onScrollToDeck(item.deckIndex)
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
