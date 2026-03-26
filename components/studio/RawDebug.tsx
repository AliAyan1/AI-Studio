'use client'

import * as React from 'react'
import { ChevronDown } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { cn } from '@/lib/utils'

export function RawDebug({ data }: { data: unknown }) {
  const [open, setOpen] = React.useState(false)

  if (process.env.NODE_ENV !== 'development') return null

  return (
    <Card className="mt-4 overflow-hidden p-0">
      <button
        type="button"
        onClick={() => setOpen((s) => !s)}
        className="transition-base flex w-full items-center justify-between border-b border-border bg-surface px-4 py-3 text-left"
      >
        <span className="text-sm font-medium text-text">Raw API Response</span>
        <ChevronDown className={cn('h-4 w-4 text-muted transition-transform', open ? 'rotate-180' : 'rotate-0')} />
      </button>
      {open ? (
        <pre className="max-h-[320px] overflow-auto bg-black/30 p-4 text-xs text-text/90">
          {JSON.stringify(data, null, 2)}
        </pre>
      ) : null}
    </Card>
  )
}

