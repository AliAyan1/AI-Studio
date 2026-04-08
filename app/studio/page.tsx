'use client'

import * as React from 'react'
import { toast } from 'sonner'
import { generateShot } from '@/lib/generate'
import type { GenerationPayload, GenerationResult, GenerationStatus, StylePreset } from '@/types'
import { Card } from '@/components/ui/Card'
import { UploadZone } from '@/components/studio/UploadZone'
import { CustomPromptField } from '@/components/studio/CustomPromptField'
import { StyleSelector } from '@/components/studio/StyleSelector'
import { GenerateButton } from '@/components/studio/GenerateButton'
import { ResultViewer } from '@/components/studio/ResultViewer'

type StudioState = {
  file: File | null
  imageBase64: string | null
  imageType: string | null
  customPrompt: string
  style: StylePreset
  status: GenerationStatus
  result: GenerationResult | null
  error: string | null
  lastPayload: GenerationPayload | null
}

type Action =
  | { type: 'setFile'; file: File | null; imageBase64: string | null; imageType: string | null }
  | { type: 'setCustomPrompt'; customPrompt: string }
  | { type: 'setStyle'; style: StylePreset }
  | { type: 'start'; payload: GenerationPayload }
  | { type: 'success'; result: GenerationResult }
  | { type: 'error'; error: string }
  | { type: 'resetStatus' }

const initialState: StudioState = {
  file: null,
  imageBase64: null,
  imageType: null,
  customPrompt: '',
  style: 'luxury',
  status: 'idle',
  result: null,
  error: null,
  lastPayload: null
}

function reducer(state: StudioState, action: Action): StudioState {
  switch (action.type) {
    case 'setFile':
      return {
        ...state,
        file: action.file,
        imageBase64: action.imageBase64,
        imageType: action.imageType,
        error: null
      }
    case 'setCustomPrompt':
      return { ...state, customPrompt: action.customPrompt }
    case 'setStyle':
      return { ...state, style: action.style }
    case 'start':
      return { ...state, status: 'loading', error: null, lastPayload: action.payload }
    case 'success':
      return { ...state, status: 'success', result: action.result, error: null }
    case 'error':
      return { ...state, status: 'error', error: action.error }
    case 'resetStatus':
      return { ...state, status: 'idle', error: null }
    default:
      return state
  }
}

export default function StudioPage() {
  const [state, dispatch] = React.useReducer(reducer, initialState)

  const hasImage = Boolean(state.imageBase64 && state.imageBase64.length > 0)
  const canGenerate = hasImage && state.status !== 'loading'

  async function onGenerate(payloadOverride?: GenerationPayload) {
    if (!hasImage || state.status === 'loading') return

    const payload: GenerationPayload =
      payloadOverride ??
      ({
        imageBase64: state.imageBase64!,
        style: state.style,
        customPrompt: state.customPrompt.trim() || undefined
      } satisfies GenerationPayload)

    try {
      dispatch({ type: 'start', payload })
      const res = await generateShot(payload)
      dispatch({ type: 'success', result: res })
      toast.success('Generated!')
      setTimeout(() => dispatch({ type: 'resetStatus' }), 900)
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Generation failed'
      dispatch({ type: 'error', error: msg })
      toast.error(msg)
    }
  }

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 py-10 lg:grid-cols-[480px_1fr]">
      <div className="space-y-4">
        <Card className="p-5">
          <p className="text-[11px] font-medium tracking-[0.28em] text-accent uppercase">Plaincode Studio</p>
          <h1 className="mt-2 font-[var(--font-bebas)] text-5xl tracking-[0.02em]" style={{ fontFamily: 'var(--font-bebas)' }}>
            GENERATE
            <span className="text-accent"> SHOTS</span>
          </h1>
          <p className="mt-2 text-sm text-muted">Upload your product photo, choose a style, then generate.</p>
        </Card>

        <UploadZone
          file={state.file}
          onChange={(file, imageBase64, imageType) => dispatch({ type: 'setFile', file, imageBase64, imageType })}
        />

        <StyleSelector value={state.style} onChange={(s) => dispatch({ type: 'setStyle', style: s })} />

        <CustomPromptField
          value={state.customPrompt}
          onChange={(v) => dispatch({ type: 'setCustomPrompt', customPrompt: v })}
        />

        <GenerateButton
          disabled={!canGenerate}
          status={state.status}
          onClick={() => onGenerate()}
        />

        {state.error ? (
          <Card className="border-danger/40 bg-danger/10 p-4">
            <p className="text-sm font-medium text-danger">Error</p>
            <p className="mt-1 text-sm text-text/90">{state.error}</p>
          </Card>
        ) : null}
      </div>

      <div className="min-h-[560px]">
        <ResultViewer
          status={state.status}
          result={state.result}
          error={state.error}
          onRegenerate={() => {
            if (state.lastPayload) onGenerate(state.lastPayload)
          }}
        />
      </div>
    </div>
  )
}
