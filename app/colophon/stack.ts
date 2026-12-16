import 'server-only'
import { readFileSync } from 'node:fs'
import path from 'node:path'

type PackageJson = {
  dependencies?: Record<string, string>
  devDependencies?: Record<string, string>
}

type PackageLock = {
  packages?: Record<string, { version?: string } | undefined>
}

export type Dependency = {
  name: string
  version: string
  dev: boolean
}

export type StackEntry = {
  term: string
  label: string
  role: string
  version: string
  dev: boolean
}

const CURATED: { term: string; pkg: string; label: string; role: string }[] = [
  {
    term: 'Framework',
    pkg: 'next',
    label: 'Next.js',
    role: 'App Router, static export',
  },
  { term: 'UI', pkg: 'react', label: 'React', role: 'Component library' },
  {
    term: 'Language',
    pkg: 'typescript',
    label: 'TypeScript',
    role: 'Typed JavaScript',
  },
  {
    term: 'Styling',
    pkg: 'tailwindcss',
    label: 'Tailwind CSS',
    role: 'Utility-first CSS',
  },
  {
    term: 'Animation',
    pkg: 'motion',
    label: 'Motion',
    role: 'Page-load reveal',
  },
  {
    term: 'Theming',
    pkg: 'next-themes',
    label: 'next-themes',
    role: 'Light and dark themes',
  },
  { term: 'Icons', pkg: 'lucide-react', label: 'Lucide', role: 'Icon set' },
  {
    term: 'Content',
    pkg: '@mdx-js/react',
    label: 'MDX',
    role: 'Markdown with components',
  },
]

function readJson<T>(file: string): T | null {
  try {
    return JSON.parse(readFileSync(path.join(process.cwd(), file), 'utf8')) as T
  } catch {
    return null
  }
}

function sortByName(a: Dependency, b: Dependency) {
  return a.name.localeCompare(b.name)
}

export function getStack() {
  const pkg = readJson<PackageJson>('package.json') ?? {}
  const lock = readJson<PackageLock>('package-lock.json')

  const resolve = (name: string, range: string) =>
    lock?.packages?.[`node_modules/${name}`]?.version ?? range

  const runtime: Dependency[] = Object.entries(pkg.dependencies ?? {})
    .map(([name, range]) => ({
      name,
      version: resolve(name, range),
      dev: false,
    }))
    .sort(sortByName)
  const development: Dependency[] = Object.entries(pkg.devDependencies ?? {})
    .map(([name, range]) => ({
      name,
      version: resolve(name, range),
      dev: true,
    }))
    .sort(sortByName)

  const all = [...runtime, ...development]
  const core: StackEntry[] = CURATED.flatMap((item) => {
    const dep = all.find((d) => d.name === item.pkg)
    return dep
      ? [
          {
            term: item.term,
            label: item.label,
            role: item.role,
            version: dep.version,
            dev: dep.dev,
          },
        ]
      : []
  })

  return { core, runtime, development, total: all.length }
}

export function getDomain(): string | null {
  try {
    const value = readFileSync(path.join(process.cwd(), 'CNAME'), 'utf8').trim()
    return value || null
  } catch {
    return null
  }
}
