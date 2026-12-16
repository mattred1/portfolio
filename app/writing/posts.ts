import { readdir, readFile } from 'fs/promises'
import path from 'path'
import type { ComponentType } from 'react'

const CONTENT_DIR = path.join(process.cwd(), 'content')
const WORDS_PER_MINUTE = 220

export type PostMeta = {
  slug: string
  title: string
  date: string
  description: string
  draft: boolean
  readingMinutes: number
}

export type Post = PostMeta & { Content: ComponentType }

function parseFrontmatter(slug: string, raw: unknown) {
  const file = `content/${slug}.mdx`
  if (typeof raw !== 'object' || raw === null) {
    throw new Error(`${file}: missing frontmatter`)
  }
  const fm = raw as Record<string, unknown>
  for (const key of ['title', 'date', 'description'] as const) {
    if (typeof fm[key] !== 'string' || fm[key].trim() === '') {
      throw new Error(
        `${file}: frontmatter "${key}" must be a non-empty string`,
      )
    }
  }
  if (typeof fm.draft !== 'boolean') {
    throw new Error(`${file}: frontmatter "draft" must be a boolean`)
  }
  const date = fm.date as string
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    Number.isNaN(Date.parse(`${date}T00:00:00Z`))
  ) {
    throw new Error(
      `${file}: frontmatter "date" must be a quoted "YYYY-MM-DD" string`,
    )
  }
  return {
    title: fm.title as string,
    date,
    description: fm.description as string,
    draft: fm.draft,
  }
}

function readingMinutes(raw: string): number {
  const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '')
  const words = body.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))
}

async function loadPost(slug: string): Promise<Post> {
  const [mod, raw] = await Promise.all([
    import(`../../content/${slug}.mdx`),
    readFile(path.join(CONTENT_DIR, `${slug}.mdx`), 'utf8'),
  ])
  return {
    slug,
    ...parseFrontmatter(slug, mod.frontmatter),
    readingMinutes: readingMinutes(raw),
    Content: mod.default,
  }
}

/**
 * The single source of truth for which posts exist. Drafts are excluded in
 * production builds and included in development. Newest first.
 */
export async function getPosts(): Promise<Post[]> {
  const files = await readdir(CONTENT_DIR)
  const slugs = files
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.slice(0, -'.mdx'.length))
  const posts = await Promise.all(slugs.map(loadPost))
  return posts
    .filter((p) => !(p.draft && process.env.NODE_ENV === 'production'))
    .sort((a, b) => b.date.localeCompare(a.date))
}

export async function getPost(slug: string): Promise<Post | undefined> {
  return (await getPosts()).find((p) => p.slug === slug)
}

export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

/**
 * Static params for the dynamic routes under /writing/[slug].
 *
 * `output: 'export'` makes `next build` fail ("missing generateStaticParams()")
 * when a dynamic route prerenders zero paths, which is exactly the situation
 * in production while every post is still a draft. Setting
 * `revalidate = 0` would skip that check but opts the route out of static
 * generation, so instead we emit one sentinel slug when there are no posts.
 * The routes treat the sentinel as "not found" (it is never a real post and
 * never appears in the index or feed), so no placeholder content is published.
 */
export const EMPTY_SLUG = '_none'

export async function getStaticSlugParams(): Promise<{ slug: string }[]> {
  const posts = await getPosts()
  return posts.length === 0
    ? [{ slug: EMPTY_SLUG }]
    : posts.map((p) => ({ slug: p.slug }))
}
