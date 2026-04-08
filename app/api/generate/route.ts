import { NextRequest, NextResponse } from 'next/server'

const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL

const ALLOWED_STYLES = new Set(['luxury', 'minimal', 'nature', 'neon'])

export async function POST(req: NextRequest) {
  try {
    if (!N8N_WEBHOOK_URL) {
      return NextResponse.json({ error: 'N8N_WEBHOOK_URL is not set' }, { status: 500 })
    }

    const body = await req.json()
    const { imageBase64, style, customPrompt } = body ?? {}

    if (!imageBase64 || typeof imageBase64 !== 'string' || imageBase64.trim().length === 0) {
      return NextResponse.json({ error: 'imageBase64 is required' }, { status: 400 })
    }

    const styleValue = typeof style === 'string' && ALLOWED_STYLES.has(style) ? style : 'luxury'
    const promptText =
      typeof customPrompt === 'string' && customPrompt.trim().length > 0 ? customPrompt.trim() : undefined

    const n8nBody: Record<string, string> = {
      imageBase64: imageBase64.replace(/\s/g, ''),
      style: styleValue
    }
    if (promptText) n8nBody.customPrompt = promptText

    const n8nRes = await fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(n8nBody)
    })

    if (!n8nRes.ok) {
      const errText = await n8nRes.text().catch(() => '')
      return NextResponse.json({ error: `n8n error: ${n8nRes.status}`, detail: errText }, { status: 502 })
    }

    const data = await n8nRes.json().catch(() => ({} as Record<string, unknown>))

    const outImage =
      (data as { image?: string }).image ||
      (data as { imageBase64?: string }).imageBase64 ||
      (data as { data?: string }).data ||
      null

    if (!outImage) {
      return NextResponse.json({ error: 'No image in response', raw: data }, { status: 502 })
    }

    return NextResponse.json({
      success: true,
      image: outImage,
      style: styleValue,
      customPrompt: promptText ?? '',
      raw: data
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
