'use client'

import * as React from 'react'
import Image from 'next/image'
import { toast } from 'sonner'
import { Download, Link2, RotateCcw, Camera } from 'lucide-react'
import type { GenerationResult, GenerationStatus } from '@/types'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { ensureBase64DataUrl, copyToClipboard, downloadBase64Image } from '@/lib/utils'
import { RawDebug } from '@/components/studio/RawDebug'

export function ResultViewer({
  status,
  result,
  error,
  onRegenerate
}: {
  status: GenerationStatus
  result: GenerationResult | null
  error: string | null
  onRegenerate: () => void
}) {
  const hasImage = Boolean(result?.image)

  return (
    <Card className="h-full p-5">
      <p className="text-[11px] font-medium tracking-[0.28em] text-accent uppercase">Result</p>

      <div className="mt-4">
        {!result && status !== 'loading' ? <EmptyState /> : null}

        {status === 'loading' ? <LoadingState /> : null}

        {hasImage ? (
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-xl border border-border bg-black/20">
              <div className="relative aspect-square w-full">
                <Image
                  src={ensureBase64DataUrl(result!.image, 'image/png')}
                  alt="Generated product shot"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                variant="primary"
                onClick={() =>
                  downloadBase64Image(result!.image, `plaincode-${result!.style ?? 'shot'}.png`)
                }
              >
                <Download className="mr-2 h-4 w-4" /> DOWNLOAD PNG
              </Button>
              <Button
                variant="ghost"
                onClick={async () => {
                  try {
                    const url = ensureBase64DataUrl(result!.image, 'image/png')
                    await copyToClipboard(url)
                    toast.success('Copied data URL')
                  } catch {
                    toast.error('Copy failed')
                  }
                }}
              >
                <Link2 className="mr-2 h-4 w-4" /> Copy Link
              </Button>
              <Button variant="ghost" onClick={onRegenerate}>
                <RotateCcw className="mr-2 h-4 w-4" /> Regenerate
              </Button>
            </div>

            <div className="rounded-xl border border-border bg-surface-2 p-4 text-sm">
              <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
                <Meta label="Style" value={result!.style ?? '—'} />
                <Meta
                  label="Custom prompt"
                  value={result!.customPrompt?.trim() ? result!.customPrompt : '—'}
                />
                <Meta
                  label="Time"
                  value={result!.generationTime ? `${(result!.generationTime / 1000).toFixed(1)}s` : '—'}
                />
              </div>
            </div>

            <RawDebug data={result?.raw} />
          </div>
        ) : null}

        {status === 'error' && error ? (
          <Card className="mt-4 border-danger/40 bg-danger/10 p-4">
            <p className="text-sm font-medium text-danger">Generation failed</p>
            <p className="mt-1 text-sm text-text/90">{error}</p>
            <div className="mt-3">
              <Button variant="ghost" onClick={onRegenerate}>
                Try Again
              </Button>
            </div>
          </Card>
        ) : null}
      </div>
    </Card>
  )
}

function EmptyState() {
  return (
    <div className="grid place-items-center rounded-xl border border-dashed border-border bg-black/10 px-6 py-16 text-center">
      <div className="grid h-12 w-12 place-items-center rounded-xl border border-border bg-surface-2">
        <Camera className="h-5 w-5 text-accent" />
      </div>
      <p className="mt-4 text-sm font-medium text-text">Your generated shot will appear here</p>
      <p className="mt-1 text-sm text-muted">Upload a product photo, pick a style, then generate.</p>
    </div>
  )
}

function LoadingState() {
  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-xl border border-border bg-surface-2">
        <div className="aspect-square w-full animate-pulse bg-gradient-to-br from-black/10 via-white/5 to-black/10" />
      </div>
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-muted">Generating your shot…</p>
        <div className="h-2 w-40 overflow-hidden rounded-full border border-border bg-black/20">
          <div className="h-full w-1/2 animate-pulse bg-accent/70" />
        </div>
      </div>
    </div>
  )
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] font-medium tracking-[0.28em] text-muted uppercase">{label}</p>
      <p className="mt-1 line-clamp-3 text-sm text-text">{value}</p>
    </div>
  )
}
