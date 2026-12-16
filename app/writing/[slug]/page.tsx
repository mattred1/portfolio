import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { formatDate, getPost, getStaticSlugParams } from '../posts'

export const dynamicParams = false

export const generateStaticParams = getStaticSlugParams

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return {}
  const url = `/writing/${post.slug}`
  const image = {
    url: `${url}/og.png`,
    width: 1200,
    height: 630,
    alt: post.title,
  }
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url,
      publishedTime: post.date,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [image.url],
    },
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()
  const { Content } = post

  return (
    <main>
      <Link
        href="/writing"
        className="text-sm text-zinc-500 hover:underline dark:text-zinc-400"
      >
        &larr; Writing
      </Link>
      {/* The site header already holds the page's h1, so the post title is an
          h2 and the post body's own headings start at h3. */}
      <article>
        <header>
          <h2 className="font-display mt-4 text-2xl font-medium">
            {post.title}
          </h2>
          <p className="mb-8 text-sm text-zinc-500 dark:text-zinc-400">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {' · '}
            {post.readingMinutes} min read
          </p>
        </header>
        {/* Lighter comment colour keeps contrast >= 4.5:1 on the dark pre */}
        <div className="prose prose-zinc dark:prose-invert [--sh-comment:#9aa5ce]">
          <Content />
        </div>
      </article>
    </main>
  )
}
