export function SpecList({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return <dl className={className}>{children}</dl>
}

export function SpecRow({
  term,
  children,
}: {
  term: string
  children: React.ReactNode
}) {
  return (
    <div className="border-t border-zinc-100 py-3 last:border-b sm:grid sm:grid-cols-[8.5rem_1fr] sm:gap-4 dark:border-zinc-800">
      <dt className="text-sm text-zinc-600 sm:pt-0.5 dark:text-zinc-400">
        {term}
      </dt>
      <dd className="mt-1 text-zinc-600 sm:mt-0 dark:text-zinc-400">
        {children}
      </dd>
    </div>
  )
}
