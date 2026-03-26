import Link from 'next/link'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'

export function Header({ className }: { className?: string }) {
  return (
    <header className={cn('sticky top-0 z-50 border-b border-border/70 bg-black/20 backdrop-blur', className)}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="group flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-surface-2">
            <span className="font-[var(--font-bebas)] text-xl tracking-[0.06em]" style={{ fontFamily: 'var(--font-bebas)' }}>
              P
            </span>
          </div>
          <div className="leading-tight">
            <p className="font-[var(--font-bebas)] text-2xl tracking-[0.06em]" style={{ fontFamily: 'var(--font-bebas)' }}>
              Plaincode
            </p>
            <p className="text-xs text-muted">Luxury AI Product Studios</p>
          </div>
        </Link>

        <nav className="flex items-center gap-3">
          <Badge tone="muted">BETA</Badge>
          <Link className="transition-base text-sm text-muted hover:text-text" href="/studio">
            Studio
          </Link>
        </nav>
      </div>
    </header>
  )
}

