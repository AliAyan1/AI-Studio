import type { GenerationPayload, GenerationResult } from '@/types'

export async function generateShot(payload: GenerationPayload): Promise<GenerationResult> {
  const start = Date.now()

  const res = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })

  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    throw new Error((data as any)?.error || 'Generation failed')
  }

  return {
    ...(data as any),
    generationTime: Date.now() - start
  }
}

