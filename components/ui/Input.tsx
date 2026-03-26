'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'focus-ring transition-base h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-text placeholder:text-muted/80 hover:border-border-light',
        className
      )}
      {...props}
    />
  )
}

export function Textarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        'focus-ring transition-base min-h-[104px] w-full resize-y rounded-xl border border-border bg-surface-2 px-3 py-2 text-sm text-text placeholder:text-muted/80 hover:border-border-light',
        className
      )}
      {...props}
    />
  )
}

