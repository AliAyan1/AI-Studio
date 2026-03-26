import { cn } from '@/lib/utils'

export function Badge({
  children,
  className,
  tone = 'accent'
}: {
  children: React.ReactNode
  className?: string
  tone?: 'accent' | 'muted'
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-medium tracking-[0.28em] uppercase',
        tone === 'accent'
          ? 'border-accent/30 bg-accent/10 text-accent'
          : 'border-border bg-surface-2 text-muted',
        className
      )}
    >
      {children}
    </span>
  )
}

