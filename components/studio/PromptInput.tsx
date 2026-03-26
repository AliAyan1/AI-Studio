'use client'

import * as React from 'react'
import { ChevronDown } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Input, Textarea } from '@/components/ui/Input'
import { cn } from '@/lib/utils'

const MAX = 120

export function PromptInput({
  product,
  customPrompt,
  onProductChange,
  onCustomPromptChange
}: {
  product: string
  customPrompt: string
  onProductChange: (v: string) => void
  onCustomPromptChange: (v: string) => void
}) {
  const [advanced, setAdvanced] = React.useState(false)
  const count = product.length

  return (
    <Card className="p-5">
      <div className="flex items-end justify-between gap-4">
        <p className="text-[11px] font-medium tracking-[0.28em] text-accent uppercase">Product name / description</p>
        <p className={cn('text-xs', count > MAX ? 'text-danger' : 'text-muted')}>
          {count}/{MAX}
        </p>
      </div>

      <div className="mt-3 space-y-2">
        <Input
          value={product}
          onChange={(e) => onProductChange(e.target.value.slice(0, MAX))}
          placeholder="e.g. black leather sneaker, glass perfume bottle..."
          maxLength={MAX}
        />

        <button
          type="button"
          className="transition-base inline-flex items-center gap-2 text-sm text-muted hover:text-text"
          onClick={() => setAdvanced((s) => !s)}
        >
          <span className="text-accent">+</span> Advanced Prompt
          <ChevronDown className={cn('h-4 w-4 transition-transform duration-200', advanced ? 'rotate-180' : 'rotate-0')} />
        </button>

        {advanced ? (
          <div className="pt-1">
            <Textarea
              value={customPrompt}
              onChange={(e) => onCustomPromptChange(e.target.value)}
              placeholder="Optional: override the full prompt. Keep it concise and describe lighting, backdrop, mood..."
            />
            <p className="mt-2 text-xs text-muted">
              If provided, this prompt overrides Plaincode’s style prompt builder.
            </p>
          </div>
        ) : null}
      </div>
    </Card>
  )
}

