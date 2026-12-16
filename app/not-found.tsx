import Link from 'next/link'
import { D20 } from '@/components/not-found/d20-lazy'
import { NOT_FOUND_COPY } from '@/components/not-found/copy'
import { NOT_FOUND_LINKS } from '@/components/not-found/links'

export const metadata = { title: NOT_FOUND_COPY.title }

export default function NotFound() {
  return (
    <main className="mt-16">
      <h2 className="font-display text-6xl font-bold text-black dark:text-white">
        {NOT_FOUND_COPY.heading}
      </h2>
      <p className="mt-3 text-zinc-600 dark:text-zinc-400">
        {NOT_FOUND_COPY.line}
      </p>
      <D20 />
      <nav aria-label={NOT_FOUND_COPY.navLabel} className="mt-10">
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {NOT_FOUND_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="rounded-sm text-zinc-600 underline underline-offset-4 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:text-zinc-400 dark:hover:text-white dark:focus-visible:outline-zinc-100"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  )
}
