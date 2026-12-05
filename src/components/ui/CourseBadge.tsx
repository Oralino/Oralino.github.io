export default function CourseBadge({ code }: { code: string }) {
  return (
    <span
      aria-label={`Course ${code}`}
      className="inline-flex h-6 items-center rounded-none border border-accent px-2 font-mono text-xs font-bold tracking-[0.12em] text-accent"
    >
      {code}
    </span>
  )
}
