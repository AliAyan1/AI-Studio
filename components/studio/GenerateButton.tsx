'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { Zap, Check } from 'lucide-react'
import type { GenerationStatus } from '@/types'
import { Spinner } from '@/components/ui/Spinner'
import { cn } from '@/lib/utils'

export function GenerateButton({
  status,
  disabled,
  onClick
}: {
  status: GenerationStatus
  disabled?: boolean
  onClick: () => void
}) {
  const label =
    status === 'loading' ? 'GENERATING... ~12s' : status === 'success' ? 'GENERATED!' : 'GENERATE SHOT'

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      type="button"
      onClick={onClick}
      disabled={disabled || status === 'loading'}
      className={cn(
        'focus-ring transition-base flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-accent bg-accent px-5 text-[22px] text-black disabled:cursor-not-allowed disabled:opacity-60',
        'font-[var(--font-bebas)] tracking-[0.06em]'
      )}
      style={{ fontFamily: 'var(--font-bebas)' }}
    >
      {status === 'loading' ? <Spinner className="h-4 w-4 border-black/25 border-t-black/80" /> : null}
      {status === 'success' ? <Check className="h-5 w-5" /> : status === 'loading' ? null : <Zap className="h-5 w-5" />}
      <span>{label}</span>
    </motion.button>
  )
}

