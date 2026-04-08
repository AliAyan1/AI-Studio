'use client'

import { Card } from '@/components/ui/Card'
import { Textarea } from '@/components/ui/Input'

export function CustomPromptField({
  value,
  onChange
}: {
  value: string
  onChange: (v: string) => void
}) {
  return (
    <Card className="p-5">
      <p className="text-[11px] font-medium tracking-[0.28em] text-accent uppercase">Custom prompt</p>
      <p className="mt-1 text-xs text-muted">Optional — add extra direction for the scene.</p>
      <Textarea
        className="mt-3"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g. place it on marble with gold accents…"
        rows={4}
      />
    </Card>
  )
}
