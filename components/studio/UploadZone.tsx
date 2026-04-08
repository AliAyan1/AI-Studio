'use client'

import * as React from 'react'
import { useDropzone } from 'react-dropzone'
import { ImageUp, X } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { cn } from '@/lib/utils'

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result as string
      resolve(result.split(',')[1] || '')
    }
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}

const MAX_BYTES = 10 * 1024 * 1024

export function UploadZone({
  file,
  onChange
}: {
  file: File | null
  onChange: (file: File | null, base64: string | null, mimeType: string | null) => void
}) {
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null)

  React.useEffect(() => {
    if (!file) {
      setPreviewUrl(null)
      return
    }
    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  const { getRootProps, getInputProps, isDragActive, isDragReject, fileRejections } = useDropzone({
    multiple: false,
    maxSize: MAX_BYTES,
    accept: {
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/webp': ['.webp']
    },
    onDrop: async (accepted) => {
      const f = accepted[0]
      if (!f) return
      const b64 = await fileToBase64(f)
      onChange(f, b64, f.type || null)
    }
  })

  const rejection = fileRejections?.[0]?.errors?.[0]?.message

  return (
    <Card className="p-5">
      <p className="text-[11px] font-medium tracking-[0.28em] text-accent uppercase">Upload</p>

      <div
        {...getRootProps()}
        className={cn(
          'transition-base mt-4 cursor-pointer rounded-xl border border-dashed p-5',
          isDragActive ? 'border-accent bg-accent/5' : 'border-border bg-surface-2 hover:border-border-light',
          isDragReject ? 'border-danger bg-danger/10' : ''
        )}
      >
        <input {...getInputProps()} />

        {!file ? (
          <div className="flex items-center gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-xl border border-border bg-black/20">
              <ImageUp className="h-5 w-5 text-accent" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-text">Drop product image here</p>
              <p className="mt-1 text-sm text-muted">or click to browse — PNG, JPG, WEBP (max 10MB)</p>
            </div>
          </div>
        ) : (
          <div className="flex items-start gap-4">
            <div className="relative h-20 w-20 overflow-hidden rounded-xl border border-border bg-black/20">
              {previewUrl ? <img src={previewUrl} alt="Upload preview" className="h-full w-full object-cover" /> : null}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-text">{file.name}</p>
              <p className="mt-1 text-sm text-muted">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
            </div>
            <button
              type="button"
              className="transition-base focus-ring rounded-xl border border-border bg-transparent p-2 text-muted hover:border-border-light hover:bg-surface-2 hover:text-text"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onChange(null, null, null)
              }}
              aria-label="Remove file"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {rejection ? <p className="mt-3 text-sm text-danger">{rejection}</p> : null}
    </Card>
  )
}

