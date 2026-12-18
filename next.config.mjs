import { dirname } from 'path'
import { fileURLToPath } from 'url'
import createMDX from '@next/mdx'
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js'
import remarkFrontmatter from 'remark-frontmatter'
import remarkMdxFrontmatter from 'remark-mdx-frontmatter'

// The Keystatic editor (/keystatic) needs a server API route, which a static
// export can't contain. Its route files use the `.keystatic.tsx|ts` extension,
// and that extension is only registered while running the dev server, so
// production builds never see them and `output: 'export'` keeps working.
const BASE_PAGE_EXTENSIONS = ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx']

/** @param {string} phase @returns {import('next').NextConfig} */
const createConfig = (phase) => {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER
  return {
    // Tell Next to output a static site (not in dev: the Keystatic API route
    // is a dynamic route handler, which a static export rejects)
    ...(isDev ? {} : { output: 'export' }),
    // GitHub Pages doesn’t support Next’s default image optimizer
    images: {
      unoptimized: true,
    },
    // Pin the workspace root to this project (a stray lockfile in a parent dir confuses detection)
    outputFileTracingRoot: dirname(fileURLToPath(import.meta.url)),
    reactStrictMode: true,
    pageExtensions: isDev
      ? [...BASE_PAGE_EXTENSIONS, 'keystatic.ts', 'keystatic.tsx']
      : BASE_PAGE_EXTENSIONS,
  }
}

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter],
  },
})

export default (phase) => withMDX(createConfig(phase))
