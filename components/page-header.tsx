import Link from 'next/link'
import type { ReactNode } from 'react'
import { SITE_NAME } from '@/lib/constants'

export type Crumb = { href: string; label: string }

type PageHeaderProps = {
  /** The page's own title; rendered as the page's only h1. */
  title: ReactNode
  /** Links between the site name and the title, e.g. Writing for a post. */
  trail?: Crumb[]
  /** Page actions shown beside the title on wider screens, below it on phones. */
  actions?: ReactNode
}

const linkClass =
  'rounded-sm text-zinc-500 transition-colors hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 motion-reduce:transition-none dark:text-zinc-500 dark:hover:text-zinc-100 dark:focus-visible:outline-zinc-100'

function Separator() {
  return (
    <span aria-hidden="true" className="mx-2 text-zinc-300 dark:text-zinc-700">
      /
    </span>
  )
}

/**
 * Compact header for every page except home: "Matt Redinger / … / Title".
 * The ancestors are a Breadcrumb nav; the current page is the h1, so it is
 * not repeated as a link.
 */
export function PageHeader({ title, trail = [], actions }: PageHeaderProps) {
  const crumbs: Crumb[] = [{ href: '/', label: SITE_NAME }, ...trail]

  return (
    <header className="mb-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
      <div className="font-display min-w-0 text-3xl leading-tight font-bold text-balance">
        <nav aria-label="Breadcrumb" className="inline">
          <ol className="inline">
            {crumbs.map((crumb) => (
              <li key={crumb.href} className="inline">
                <Link href={crumb.href} className={linkClass}>
                  {crumb.label}
                </Link>
                <Separator />
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="inline text-black dark:text-white">{title}</h1>
      </div>
      {actions}
    </header>
  )
}
