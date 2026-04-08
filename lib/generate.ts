import type { GenerationPayload, GenerationResult } from '@/types'

export async function generateShot(payload: GenerationPayload): Promise<GenerationResult> {
  const start = Date.now()

  const body: Record<string, string> = {
    imageBase64: payload.imageBase64,
    style: payload.style
  }
  if (payload.customPrompt && payload.customPrompt.trim().length > 0) {
    body.customPrompt = payload.customPrompt.trim()
  }

  const res = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })

  const data = (await res.json().catch(() => ({}))) as GenerationResult & { error?: string }

  if (!res.ok) {
    throw new Error(data.error || 'Generation failed')
  }

  return {
    ...data,
    generationTime: Date.now() - start
  }
}
