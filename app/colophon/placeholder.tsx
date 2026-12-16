import { cn } from '@/lib/utils'

export function Placeholder({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      data-placeholder
      className={cn(
        'text-zinc-500 italic underline decoration-zinc-300 decoration-dashed underline-offset-4 dark:decoration-zinc-600',
        className,
      )}
    >
      {children}
    </span>
  )
}
