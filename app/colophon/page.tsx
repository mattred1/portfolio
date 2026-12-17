import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { AnimatedMain, AnimatedSection } from '@/components/sections/animated'
import { Swatches } from './color'
import { LighthouseScores } from './lighthouse-scores'
import { Placeholder } from './placeholder'
import { SpecList, SpecRow } from './spec-list'
import { getDomain, getStack, type Dependency } from './stack'
import { TypeSpecimen } from './typography'

export const metadata: Metadata = {
  title: 'Colophon | Matt Redinger',
  description: 'How this site is built.',
  alternates: { canonical: '/colophon' },
}

const SOURCE_URL = 'https://github.com/mattred1/portfolio'

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display mb-5 text-xl font-bold">{children}</h2>
}

function DependencyGroup({
  title,
  items,
}: {
  title: string
  items: Dependency[]
}) {
  return (
    <div className="mt-4">
      <h3 className="mb-2 text-sm font-semibold text-black dark:text-white">
        {title} ({items.length})
      </h3>
      <ul className="columns-1 gap-8 text-sm text-zinc-600 sm:columns-2 dark:text-zinc-400">
        {items.map((d) => (
          <li key={d.name} className="flex justify-between gap-4 py-0.5">
            <span className="break-all">{d.name}</span>
            <span className="text-zinc-600 tabular-nums dark:text-zinc-400">
              {d.version}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Colophon() {
  const stack = getStack()
  const domain = getDomain()

  return (
    <AnimatedMain>
      <AnimatedSection>
        <PageHeader title="Colophon" />
        <p className="max-w-prose">
          <Placeholder>Placeholder: a short intro to this page.</Placeholder>
        </p>
      </AnimatedSection>

      <AnimatedSection>
        <Heading>Stack</Heading>
        <SpecList>
          {stack.core.map((entry) => (
            <SpecRow key={entry.term} term={entry.term}>
              {entry.label}{' '}
              <span className="tabular-nums">{entry.version}</span>
              <span className="block text-sm text-zinc-600 dark:text-zinc-400">
                {entry.role}
                {entry.dev ? ', development dependency' : ''}
              </span>
            </SpecRow>
          ))}
        </SpecList>
        <details className="mt-4">
          <summary className="cursor-pointer text-zinc-600 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 dark:text-zinc-300">
            All dependencies ({stack.total})
          </summary>
          <DependencyGroup title="Runtime" items={stack.runtime} />
          <DependencyGroup title="Development" items={stack.development} />
        </details>
      </AnimatedSection>

      <AnimatedSection>
        <Heading>Hosting and deploy</Heading>
        <SpecList>
          <SpecRow term="Output">
            Static HTML export (
            <code className="text-[0.875em]">output: &apos;export&apos;</code>)
          </SpecRow>
          <SpecRow term="Host">GitHub Pages</SpecRow>
          {domain && <SpecRow term="Domain">{domain}</SpecRow>}
          <SpecRow term="Deploys">
            GitHub Actions on every push to{' '}
            <code className="text-[0.875em]">main</code>
          </SpecRow>
          <SpecRow term="Images">
            Unoptimised; GitHub Pages has no image optimiser
          </SpecRow>
        </SpecList>
      </AnimatedSection>

      <AnimatedSection>
        <Heading>Typography</Heading>
        <TypeSpecimen />
      </AnimatedSection>

      <AnimatedSection>
        <Heading>Color</Heading>
        <Swatches />
        <SpecList className="mt-6">
          <SpecRow term="Themes">
            Light, dark, or follow system (next-themes)
          </SpecRow>
        </SpecList>
      </AnimatedSection>

      <AnimatedSection>
        <Heading>Motion and accessibility</Heading>
        <SpecList>
          <SpecRow term="Reduced motion">
            Honours{' '}
            <code className="text-[0.875em]">prefers-reduced-motion</code>{' '}
            (Motion{' '}
            <code className="text-[0.875em]">
              reducedMotion=&quot;user&quot;
            </code>
            )
          </SpecRow>
          <SpecRow term="Theme">
            Follows system preference, with a manual switch in the footer
          </SpecRow>
          <SpecRow term="Motion">
            <Placeholder>Placeholder: motion principles.</Placeholder>
          </SpecRow>
          <SpecRow term="Accessibility">
            <Placeholder>Placeholder: accessibility principles.</Placeholder>
          </SpecRow>
        </SpecList>
      </AnimatedSection>

      <AnimatedSection>
        <Heading>Performance</Heading>
        <LighthouseScores />
        <SpecList className="mt-6">
          <SpecRow term="Rendering">
            Pre-rendered at build, no server runtime
          </SpecRow>
          <SpecRow term="Budgets">
            <Placeholder>Placeholder: performance budgets.</Placeholder>
          </SpecRow>
        </SpecList>
      </AnimatedSection>

      <AnimatedSection>
        <Heading>Source</Heading>
        <p className="text-zinc-600 dark:text-zinc-400">
          <a
            className="underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 dark:text-zinc-300"
            href={SOURCE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            mattred1/portfolio on GitHub
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </AnimatedSection>
    </AnimatedMain>
  )
}
