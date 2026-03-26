import Link from 'next/link'

export function Footer() {
  return (
    <footer className="relative z-[1] border-t border-border/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-[var(--font-bebas)] text-2xl tracking-[0.06em]" style={{ fontFamily: 'var(--font-bebas)' }}>
            Plaincode
          </p>
          <p className="mt-1 text-sm text-muted">Luxury AI Product Studios</p>
          <p className="mt-3 text-xs text-muted">© {new Date().getFullYear()} Plaincode. All rights reserved.</p>
        </div>
        <div className="flex items-center gap-6">
          <Link className="transition-base text-sm text-muted hover:text-text" href="#">
            Privacy
          </Link>
          <Link className="transition-base text-sm text-muted hover:text-text" href="#">
            Terms
          </Link>
          <Link className="transition-base text-sm text-muted hover:text-text" href="#">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  )
}

