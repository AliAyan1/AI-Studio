export type StylePreset = 'cinematic' | 'white-studio' | 'lifestyle' | 'luxury' | 'gradient'

export interface GenerationPayload {
  product: string
  image?: string // base64 (no data: prefix)
  imageType?: string // e.g. image/png
  style: StylePreset
  customPrompt?: string
}

export interface GenerationResult {
  success: boolean
  image: string // base64 string
  prompt: string
  style: StylePreset
  product: string
  generationTime?: number
  raw?: unknown
}

export type GenerationStatus = 'idle' | 'loading' | 'success' | 'error'

export interface StylePresetItem {
  id: StylePreset
  label: string
  suffix: string
  description: string
}

