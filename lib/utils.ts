import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function toBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result as string
      resolve(result.split(',')[1] || '')
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export function ensureBase64DataUrl(str: string, mimeType = 'image/png'): string {
  if (!str) return ''
  if (str.startsWith('data:image')) return str
  if (str.startsWith('http')) return str
  return `data:${mimeType};base64,${str.replace(/\s/g, '')}`
}

export async function copyToClipboard(text: string) {
  await navigator.clipboard.writeText(text)
}

export function downloadBase64Image(base64: string, filename: string) {
  const url = ensureBase64DataUrl(base64)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
}

