import type { ReactNode } from 'react'
import Icon, { type IconName } from './Icon.tsx'

const base =
  'inline-flex h-10 items-center gap-2.5 rounded-none border px-5 font-mono text-xs font-bold uppercase tracking-[0.12em] transition-colors duration-150 ease-out focus-ring'

const variants = {
  primary:
    'border-border-strong border-l-[5px] border-l-accent bg-border-strong text-bg hover:border-accent hover:bg-accent hover:text-[#e2dac4]',
  secondary:
    'border-border-strong border-l-[5px] border-l-border-strong bg-bg text-text hover:bg-border-strong hover:text-bg',
}

interface ButtonLinkProps {
  href: string
  variant?: keyof typeof variants
  icon?: IconName
  children: ReactNode
}

/** External link styled as a button; ends with the external-arrow icon (brain/design/DESIGN.md → Buttons). */
export default function ButtonLink({
  href,
  variant = 'primary',
  icon,
  children,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`${base} ${variants[variant]}`}
    >
      {icon && <Icon name={icon} />}
      {children}
      <Icon name="arrowUpRight" className="size-3.5" />
    </a>
  )
}
