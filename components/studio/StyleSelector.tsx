'use client'

import { cn } from '@/lib/utils'
import type { StylePreset, StylePresetItem } from '@/types'
import { Card } from '@/components/ui/Card'

const PRESETS: StylePresetItem[] = [
  {
    id: 'cinematic',
    label: 'Cinematic Dark',
    suffix: 'cinematic lighting, dark studio, dramatic shadows, 4k',
    description: 'Dramatic shadows + premium studio vibe'
  },
  {
    id: 'white-studio',
    label: 'Clean White',
    suffix: 'white studio background, soft box lighting, minimal, professional',
    description: 'Ecommerce-ready, clean & minimal'
  },
  {
    id: 'lifestyle',
    label: 'Lifestyle',
    suffix: 'lifestyle photography, natural light, editorial, magazine',
    description: 'Natural light, editorial mood'
  },
  {
    id: 'luxury',
    label: 'Luxury',
    suffix: 'gold accents, marble surface, ultra premium, high end',
    description: 'High-end, campaign-level look'
  },
  {
    id: 'gradient',
    label: 'Gradient',
    suffix: 'gradient background, vibrant colors, modern product photo',
    description: 'Bold colors + modern backdrop'
  }
]

export function StyleSelector({
  value,
  onChange
}: {
  value: StylePreset
  onChange: (s: StylePreset) => void
}) {
  return (
    <Card className="p-5">
      <p className="text-[11px] font-medium tracking-[0.28em] text-accent uppercase">Studio Style</p>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {PRESETS.map((p) => {
          const active = p.id === value
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onChange(p.id)}
              className={cn(
                'transition-base focus-ring rounded-xl border p-4 text-left',
                active
                  ? 'border-accent/60 bg-accent/10'
                  : 'border-border bg-surface-2 hover:border-border-light'
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-text">{p.label}</p>
                  <p className="mt-1 text-xs text-muted">{p.description}</p>
                </div>
                <div
                  className={cn(
                    'mt-0.5 h-4 w-4 rounded-full border',
                    active ? 'border-accent bg-accent' : 'border-border bg-black'
                  )}
                  aria-hidden
                />
              </div>
            </button>
          )
        })}
      </div>
    </Card>
  )
}

