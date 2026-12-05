const chip =
  'inline-flex min-h-6 max-w-full items-center break-words rounded-none border border-border bg-bg px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-muted'

interface TechListProps {
  tech: string[]
  /** Show at most this many chips, then "+N" */
  max?: number
}

export default function TechList({ tech, max = tech.length }: TechListProps) {
  const shown = tech.slice(0, max)
  const hidden = tech.length - shown.length
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
      {shown.map((item) => (
        <li key={item} className={chip}>
          {item}
        </li>
      ))}
      {hidden > 0 && (
        <li className={chip}>
          +{hidden}
          <span className="sr-only"> more</span>
        </li>
      )}
    </ul>
  )
}
