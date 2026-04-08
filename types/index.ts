export type StylePreset = 'luxury' | 'minimal' | 'nature' | 'neon'

export interface GenerationPayload {
  imageBase64: string
  style: StylePreset
  customPrompt?: string
}

export interface GenerationResult {
  success: boolean
  image: string
  style?: StylePreset
  customPrompt?: string
  generationTime?: number
  raw?: unknown
}

export type GenerationStatus = 'idle' | 'loading' | 'success' | 'error'

export interface StylePresetItem {
  id: StylePreset
  label: string
  description: string
}
