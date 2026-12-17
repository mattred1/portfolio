import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { formatDate, getPosts } from './posts'

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Writing by Matt Redinger.',
  alternates: {
    canonical: '/writing',
    types: { 'application/rss+xml': '/feed.xml' },
  },
}

export default async function WritingPage() {
  const posts = await getPosts()

  return (
    <main>
      <PageHeader title="Writing" />
      {posts.length === 0 ? (
        <p className="text-zinc-600 dark:text-zinc-400">No posts yet.</p>
      ) : (
        <ul className="flex flex-col gap-6">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/writing/${post.slug}`}
                className="font-display text-lg text-zinc-900 hover:underline dark:text-zinc-100"
              >
                {post.title}
              </Link>
              {post.draft && (
                <span className="ml-2 rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                  Draft
                </span>
              )}
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                {' · '}
                {post.readingMinutes} min read
              </p>
              <p className="mt-1 text-zinc-600 dark:text-zinc-400">
                {post.description}
              </p>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
