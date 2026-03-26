import Link from 'next/link'
import { ArrowRight, Sparkles, Palette, Download } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { FadeUp, FadeDown } from '@/components/ui/Motion'

export default function HomePage() {
  return (
    <div className="relative">
      <div className="orbs">
        <div className="orb" style={{ left: '-140px', top: '-120px' }} />
        <div className="orb two" style={{ right: '-240px', top: '20%' }} />
        <div className="orb three" style={{ left: '20%', bottom: '-220px' }} />
      </div>

      <section className="relative z-[1] mx-auto flex min-h-[calc(100vh-160px)] max-w-6xl flex-col justify-center px-6 py-16">
        <FadeDown className="mb-6">
          <Badge>Luxury AI Product Studios</Badge>
        </FadeDown>

        <FadeUp className="max-w-4xl">
          <h1
            className="text-balance font-[var(--font-bebas)] text-[64px] leading-[0.92] tracking-[0.02em] text-text sm:text-[92px] lg:text-[120px]"
            style={{ fontFamily: 'var(--font-bebas)' }}
          >
            STUDIO-QUALITY
            <br />
            PRODUCT <span className="text-accent">SHOTS</span>
            <br />
            IN <span className="text-accent">SECONDS</span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base font-normal text-muted sm:text-lg">
            Upload your product. We generate the campaign.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="primary" size="lg">
              <Link href="/studio">
                START GENERATING <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </FadeUp>
      </section>

      <section className="relative z-[1] mx-auto max-w-6xl px-6 pb-6">
        <div className="grid grid-cols-1 gap-3 rounded-xl border border-border bg-surface p-4 sm:grid-cols-3 sm:gap-0">
          <Feature
            icon={<Sparkles className="h-5 w-5 text-accent" />}
            title="Instant Generation"
            desc="~12 seconds"
            divider
          />
          <Feature
            icon={<Palette className="h-5 w-5 text-accent" />}
            title="10+ Studio Styles"
            desc="Dark, White, Lifestyle"
            divider
          />
          <Feature
            icon={<Download className="h-5 w-5 text-accent" />}
            title="Download Ready"
            desc="PNG, 1024×1024"
          />
        </div>
      </section>

      <section className="relative z-[1] mx-auto max-w-6xl px-6 py-14">
        <FadeUp className="mb-8">
          <p className="text-[11px] font-medium tracking-[0.28em] text-accent uppercase">Workflow</p>
          <h2 className="mt-2 font-[var(--font-bebas)] text-5xl tracking-[0.02em]" style={{ fontFamily: 'var(--font-bebas)' }}>
            HOW IT WORKS
          </h2>
        </FadeUp>

        <div className="relative">
          <div className="pointer-events-none absolute left-0 right-0 top-[22px] hidden h-px border-t border-dashed border-border md:block" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Step n="①" title="Upload Product" desc="Drop your raw shot — we’ll prep it for generation." />
            <Step n="②" title="Choose Style" desc="Cinematic, white studio, lifestyle, luxury, gradient." />
            <Step n="③" title="Download Shot" desc="High-res result ready for listings and ads." />
          </div>
        </div>
      </section>

      <section className="relative z-[1] mx-auto max-w-6xl px-6 pb-20">
        <Card className="flex flex-col items-center justify-between gap-6 p-8 md:flex-row">
          <div>
            <p className="text-[11px] font-medium tracking-[0.28em] text-accent uppercase">Plaincode Studio</p>
            <h3 className="mt-2 font-[var(--font-bebas)] text-4xl tracking-[0.02em]" style={{ fontFamily: 'var(--font-bebas)' }}>
              Ready to transform your product photography?
            </h3>
          </div>
          <Button asChild variant="primary" size="lg">
            <Link href="/studio">
              START GENERATING <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </Card>
      </section>
    </div>
  )
}

function Feature({
  icon,
  title,
  desc,
  divider
}: {
  icon: React.ReactNode
  title: string
  desc: string
  divider?: boolean
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <div className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-surface-2">{icon}</div>
      <div className="flex-1">
        <p className="text-sm font-medium text-text">{title}</p>
        <p className="text-sm text-muted">{desc}</p>
      </div>
      {divider ? <div className="hidden h-10 w-px bg-border sm:block" /> : null}
    </div>
  )
}

function Step({ n, title, desc }: { n: string; title: string; desc: string }) {
  return (
    <Card className="p-6">
      <p className="text-2xl font-semibold text-accent">{n}</p>
      <p className="mt-3 text-lg font-medium text-text">{title}</p>
      <p className="mt-2 text-sm text-muted">{desc}</p>
    </Card>
  )
}

