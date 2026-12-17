import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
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
      {/* The post title is the page's h1 (in the breadcrumb), so the post
          body's own headings start at h2. */}
      <article>
        <PageHeader
          title={post.title}
          trail={[{ href: '/writing', label: 'Writing' }]}
        />
        <header>
          <p className="-mt-6 mb-8 text-sm text-zinc-500 dark:text-zinc-400">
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
