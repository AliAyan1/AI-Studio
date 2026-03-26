export type EnhancePromptInput = {
  product: string
  style: string
  customPrompt?: string | null
}

const STYLE_GUIDE: Record<string, { title: string; direction: string }> = {
  cinematic: {
    title: 'Cinematic Dark',
    direction:
      'dark studio, cinematic lighting, dramatic shadows, controlled specular highlights, premium commercial look'
  },
  'white-studio': {
    title: 'Clean White Studio',
    direction:
      'pure white seamless background, softbox lighting, minimal shadows, clean ecommerce, crisp edges, accurate color'
  },
  lifestyle: {
    title: 'Lifestyle Editorial',
    direction:
      'natural light, editorial styling, believable environment, shallow depth of field, magazine campaign vibe'
  },
  luxury: {
    title: 'Luxury Premium',
    direction:
      'high-end luxury brand aesthetic, marble or premium surface, subtle gold accents, immaculate styling, expensive mood'
  },
  gradient: {
    title: 'Modern Gradient',
    direction:
      'modern gradient backdrop, bold yet tasteful color, smooth background falloff, contemporary product campaign'
  }
}

function fallbackPrompt(product: string, style: string) {
  const guide = STYLE_GUIDE[style] || STYLE_GUIDE.cinematic
  return [
    `luxury product photography of ${product}`,
    guide.direction,
    'studio quality, ultra realistic, sharp focus, clean composition, centered product, 85mm lens, f/2.8',
    '4k, high detail, premium commercial lighting',
    'no text, no watermark, no logo overlay, no extra products'
  ].join(', ')
}

async function openAiEnhancePrompt(product: string, style: string) {
  const apiKey = process.env.OPENAI_API_KEY
  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini'
  if (!apiKey) return null

  const guide = STYLE_GUIDE[style] || STYLE_GUIDE.cinematic

  const system = [
    'You write prompts for Stable Diffusion XL product photography.',
    'Return ONLY the final prompt as plain text (no quotes, no markdown, no JSON).',
    'Make it cinematic studio-quality, photorealistic, commercial, and clean.',
    'Keep it under 600 characters.',
    'Avoid: brand names unless provided, watermarks, text, logos, extra objects, duplicate products, weird anatomy.',
    'Always describe: background, lighting, camera/lens, composition, realism cues.',
    'If the product is ambiguous, assume a premium e-commerce product shot.'
  ].join('\n')

  const user = [
    `Product: ${product}`,
    `Style: ${guide.title}`,
    `Style direction: ${guide.direction}`,
    'Output a single SDXL prompt optimized for product-only generation.'
  ].join('\n')

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 8000)

  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        temperature: 0.7,
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: user }
        ]
      }),
      signal: controller.signal
    })

    if (!res.ok) return null
    const data = (await res.json()) as any
    const text = (data?.choices?.[0]?.message?.content as string | undefined)?.trim()
    if (!text) return null
    // normalize
    return text.replace(/^["'`]+|["'`]+$/g, '').replace(/\s+/g, ' ').trim()
  } catch {
    return null
  } finally {
    clearTimeout(timeout)
  }
}

export async function buildFinalPrompt(input: EnhancePromptInput): Promise<{ prompt: string; source: 'custom' | 'openai' | 'fallback' }> {
  const product = input.product.trim()
  const style = input.style

  if (input.customPrompt && input.customPrompt.trim().length > 0) {
    return { prompt: input.customPrompt.trim(), source: 'custom' }
  }

  const enhanced = await openAiEnhancePrompt(product, style)
  if (enhanced) return { prompt: enhanced, source: 'openai' }

  return { prompt: fallbackPrompt(product, style), source: 'fallback' }
}

