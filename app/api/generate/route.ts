import { NextRequest, NextResponse } from 'next/server'
import { buildFinalPrompt } from '@/lib/promptEnhance'

const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL

export async function POST(req: NextRequest) {
  try {
    if (!N8N_WEBHOOK_URL) {
      return NextResponse.json({ error: 'N8N_WEBHOOK_URL is not set' }, { status: 500 })
    }

    const body = await req.json()
    const { product, image, imageType, style, customPrompt } = body ?? {}

    if (!product) {
      return NextResponse.json({ error: 'product is required' }, { status: 400 })
    }

    const { prompt: finalPrompt, source: promptSource } = await buildFinalPrompt({
      product,
      style,
      customPrompt
    })

    const n8nRes = await fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        product,
        prompt: finalPrompt,
        image,
        imageType
      })
    })

    if (!n8nRes.ok) {
      const errText = await n8nRes.text().catch(() => '')
      return NextResponse.json({ error: `n8n error: ${n8nRes.status}`, detail: errText }, { status: 502 })
    }

    const data = await n8nRes.json().catch(() => ({} as any))

    const imageBase64 = (data as any).image || (data as any).imageBase64 || (data as any).data || null

    if (!imageBase64) {
      return NextResponse.json({ error: 'No image in response', raw: data }, { status: 502 })
    }

    return NextResponse.json({
      success: true,
      image: imageBase64,
      prompt: finalPrompt,
      style,
      product,
      promptSource,
      raw: data
    })
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Unknown error' }, { status: 500 })
  }
}

