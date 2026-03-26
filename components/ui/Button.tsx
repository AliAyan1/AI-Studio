'use client'

import * as React from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'ghost' | 'danger'
type Size = 'md' | 'lg'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
  asChild?: boolean
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  asChild,
  ...props
}: ButtonProps) {
  const v: Variant = variant
  const base =
    'transition-base focus-ring inline-flex items-center justify-center rounded-xl border px-4 py-3 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50'
  const sizeCls = size === 'lg' ? 'h-12 px-5 text-base' : 'h-11'
  const variants: Record<Variant, string> = {
    primary:
      'border-accent bg-accent text-black hover:brightness-[0.96] active:brightness-[0.92]',
    ghost:
      'border-border bg-transparent text-text hover:border-border-light hover:bg-surface-2',
    danger:
      'border-danger/50 bg-danger text-black hover:brightness-[0.96] active:brightness-[0.92]'
  }

  if (asChild) {
    // Minimal "asChild" support for <Link> usage.
    const child = (props as any).children as React.ReactElement | undefined
    if (child && React.isValidElement(child) && (child.type === Link || (child.props as any)?.href)) {
      const { children, ...rest } = props as any
      return React.cloneElement(child as any, {
        ...rest,
        className: cn(base, sizeCls, variants[v], className, (child.props as any).className)
      })
    }
  }

  return <button className={cn(base, sizeCls, variants[v], className)} {...props} />
}

