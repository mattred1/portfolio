import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { AnimatedMain, AnimatedSection } from '@/components/sections/animated'
import { EMAIL, SOCIAL_LINKS } from '@/data/contact'
import { WORK_EXPERIENCE } from '@/data/work'
import { PrintButton } from './print-button'
import { toResumeJob, type ResumeJob } from './work-adapter'
import './resume.css'

export const metadata: Metadata = {
  title: { absolute: 'Matt Redinger — Resume' },
  description: 'Resume of Matt Redinger.',
  alternates: { canonical: '/resume' },
}

const WEBSITE = 'https://matthewredinger.com'

const prettyUrl = (url: string) =>
  url
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/$/, '')

const linkClass =
  'rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-zinc-100'

function DevPlaceholder({ name }: { name: string }) {
  if (process.env.NODE_ENV === 'production') return null
  return (
    <p className="rounded-lg border border-dashed border-zinc-400 p-3 text-sm text-zinc-500 dark:border-zinc-600 print:hidden">
      Placeholder (dev only): {name} — add data to fill this in
    </p>
  )
}

function JobDate({ date }: { date: ResumeJob['start'] }) {
  return date.dateTime ? (
    <time dateTime={date.dateTime}>{date.label}</time>
  ) : (
    <span>{date.label}</span>
  )
}

function Job({ job }: { job: ResumeJob }) {
  return (
    <li className="flex flex-col gap-1">
      <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="font-medium text-black dark:text-white">{job.title}</h3>
        <p className="resume-secondary text-zinc-500 tabular-nums dark:text-zinc-400">
          <JobDate date={job.start} /> – <JobDate date={job.end} />
        </p>
      </div>
      <p className="text-zinc-600 dark:text-zinc-400">
        <a
          className={linkClass}
          href={job.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          {job.company}
          <span className="sr-only"> (opens in new tab)</span>
        </a>
        <span className="resume-secondary ml-2 hidden text-xs print:inline">
          {prettyUrl(job.link)}
        </span>
      </p>
      {job.highlights.length > 0 && (
        <ul className="mt-1 list-disc space-y-1 pl-5 text-zinc-600 dark:text-zinc-400">
          {job.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {job.stack.length > 0 && (
        <p className="resume-secondary text-sm text-zinc-500 dark:text-zinc-400">
          {job.stack.join(', ')}
        </p>
      )}
    </li>
  )
}

function ContactItem({ label, href }: { label: string; href: string }) {
  const external = !href.startsWith('mailto:')
  const url = prettyUrl(href.replace(/^mailto:/, ''))
  return (
    <li>
      <a
        className={linkClass}
        href={href}
        {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      >
        {label}
        {external && <span className="sr-only"> (opens in new tab)</span>}
      </a>
      {url !== label && (
        <span className="resume-secondary ml-2 hidden text-xs print:inline">
          {url}
        </span>
      )}
    </li>
  )
}

export default function ResumePage() {
  const jobs = WORK_EXPERIENCE.map(toResumeJob)

  return (
    <AnimatedMain>
      <AnimatedSection>
        <PageHeader title="Resume" actions={<PrintButton />} />
        <div
          id="resume"
          className="space-y-10 text-zinc-600 dark:text-zinc-400"
        >
          <div className="hidden print:block">
            <p className="font-display text-[26pt] leading-tight font-bold">
              Matt Redinger
            </p>
          </div>

          <DevPlaceholder name="summary" />

          <section aria-labelledby="resume-contact" className="resume-contact">
            <h2
              id="resume-contact"
              className="font-display mb-3 text-xl font-bold text-black dark:text-white"
            >
              Contact
            </h2>
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              <ContactItem label={EMAIL} href={`mailto:${EMAIL}`} />
              <ContactItem label="matthewredinger.com" href={WEBSITE} />
              {SOCIAL_LINKS.map((social) => (
                <ContactItem
                  key={social.label}
                  label={social.label}
                  href={social.link}
                />
              ))}
            </ul>
          </section>

          <section aria-labelledby="resume-work">
            <h2
              id="resume-work"
              className="font-display mb-5 text-xl font-bold text-black dark:text-white"
            >
              Work Experience
            </h2>
            <ol className="space-y-6">
              {jobs.map((job) => (
                <Job key={job.id} job={job} />
              ))}
            </ol>
          </section>

          <DevPlaceholder name="skills" />
        </div>
      </AnimatedSection>
    </AnimatedMain>
  )
}
