import { dirname } from 'path'
import { fileURLToPath } from 'url'
import createMDX from '@next/mdx'
import remarkFrontmatter from 'remark-frontmatter'
import remarkMdxFrontmatter from 'remark-mdx-frontmatter'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Tell Next to output a static site
  output: 'export',
  // GitHub Pages doesn’t support Next’s default image optimizer
  images: {
    unoptimized: true,
  },
  // Pin the workspace root to this project (a stray lockfile in a parent dir confuses detection)
  outputFileTracingRoot: dirname(fileURLToPath(import.meta.url)),
  reactStrictMode: true,
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
}

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter],
  },
})

export default withMDX(nextConfig)
