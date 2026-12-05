import type { ReactNode } from 'react'

export interface SpecItem {
  label: string
  value: ReactNode
}

/** Labelled rows: mono label + value. Used in the project detail aside. */
export default function SpecList({ items }: { items: SpecItem[] }) {
  return (
    <dl className="divide-y divide-border rounded-[2px] border border-t-[3px] border-border-strong bg-surface">
      {items.map(({ label, value }) => (
        <div
          key={label}
          className="grid grid-cols-[5.75rem_1fr] items-baseline gap-x-3 px-4 py-3"
        >
          <dt className="font-mono text-xs font-bold tracking-[0.12em] text-muted uppercase">
            {label}
          </dt>
          <dd className="min-w-0 text-sm text-text">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
