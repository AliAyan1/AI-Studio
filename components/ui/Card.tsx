import { cn } from '@/lib/utils'

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-xl border border-border bg-surface shadow-soft transition-[border-color,background-color,transform] duration-200 ease-out',
        className
      )}
      {...props}
    />
  )
}

