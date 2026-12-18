import type { MetadataRoute } from 'next'
import { WEBSITE_URL } from '@/lib/constants'
import { getPosts } from './writing/posts'

export const dynamic = 'force-static'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts()
  const url = (path: string) => `${WEBSITE_URL}${path}`

  return [
    { url: url('/'), priority: 1 },
    { url: url('/resume'), priority: 0.8 },
    { url: url('/colophon'), priority: 0.3 },
    // The writing index is only worth crawling once there is something on it.
    ...(posts.length > 0
      ? [
          { url: url('/writing'), priority: 0.6 },
          ...posts.map((post) => ({
            url: url(`/writing/${post.slug}`),
            lastModified: post.date,
            priority: 0.6,
          })),
        ]
      : []),
  ]
}
