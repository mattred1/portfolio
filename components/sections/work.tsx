import { Spotlight } from '@/components/ui/spotlight'
import {
  PRESENT_LABEL,
  WORK_EXPERIENCE,
  formatDuration,
  formatYearMonth,
  getDurationInMonths,
} from '@/data/work'
import { cn } from '@/lib/utils'
import { AnimatedSection } from './animated'

// Vertical offset of the dot: card border (1px) + padding (1rem) + half of the
// title's first line (0.75rem), minus half the dot's 9px size, plus 1px nudge.
const DOT_TOP = 'sm:top-[calc(1px+1.75rem-4.5px)]'

export function Work() {
  const last = WORK_EXPERIENCE.length - 1

  return (
    <AnimatedSection>
      <h2 className="font-display mb-5 text-xl font-bold">Work Experience</h2>
      <ol className="space-y-2 sm:space-y-3">
        {WORK_EXPERIENCE.map((job, index) => {
          const isCurrent = job.end === null
          const isFirst = index === 0
          const isLast = index === last
          const hasDetails = !!(job.highlights?.length || job.stack?.length)
          const duration = formatDuration(
            getDurationInMonths(job.start, job.end),
          )

          return (
            <li key={job.id} className="relative sm:pl-8">
              {/* Decorative rail segment: joins the neighbouring dots, and
                  stops at the first/last dot instead of overshooting. */}
              {WORK_EXPERIENCE.length > 1 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute left-[4px] hidden w-px bg-zinc-200 sm:block dark:bg-zinc-800',
                    isFirst
                      ? 'top-[29px] -bottom-3'
                      : isLast
                        ? '-top-3 h-[41px]'
                        : '-top-3 -bottom-3',
                  )}
                />
              )}
              <span
                aria-hidden="true"
                className={cn(
                  'absolute left-0 z-10 hidden size-[9px] rounded-full sm:block',
                  DOT_TOP,
                  isCurrent
                    ? 'bg-zinc-900 dark:bg-zinc-100'
                    : 'bg-white ring-1 ring-zinc-400 dark:bg-zinc-950 dark:ring-zinc-600',
                )}
              />
              <div className="relative overflow-hidden rounded-2xl bg-zinc-300/30 p-[1px] dark:bg-zinc-600/30">
                <Spotlight
                  className="from-zinc-900 via-zinc-800 to-zinc-700 blur-2xl dark:from-zinc-100 dark:via-zinc-200 dark:to-zinc-50"
                  size={64}
                />
                <div className="relative h-full w-full rounded-[15px] bg-white p-4 dark:bg-zinc-950">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:gap-4">
                    <div className="min-w-0">
                      <h3 className="font-normal dark:text-zinc-100">
                        {job.title}
                      </h3>
                      <p>
                        <a
                          href={job.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-sm text-zinc-500 underline-offset-4 outline-offset-2 hover:text-zinc-900 hover:underline focus-visible:outline-2 focus-visible:outline-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 dark:focus-visible:outline-zinc-100"
                        >
                          {job.company}
                        </a>
                      </p>
                    </div>
                    <p className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-sm sm:mt-0 sm:shrink-0 sm:flex-col sm:items-end sm:gap-y-0 sm:text-right">
                      <span className="whitespace-nowrap text-zinc-600 dark:text-zinc-300">
                        <time dateTime={job.start}>
                          {formatYearMonth(job.start)}
                        </time>
                        {' - '}
                        {job.end ? (
                          <time dateTime={job.end}>
                            {formatYearMonth(job.end)}
                          </time>
                        ) : (
                          PRESENT_LABEL
                        )}
                      </span>
                      <span className="whitespace-nowrap text-zinc-500 dark:text-zinc-400">
                        {duration}
                      </span>
                    </p>
                  </div>
                  {hasDetails && (
                    <details className="mt-3 text-sm">
                      <summary className="w-fit cursor-pointer rounded-sm text-zinc-600 outline-offset-2 focus-visible:outline-2 focus-visible:outline-zinc-900 dark:text-zinc-400 dark:focus-visible:outline-zinc-100">
                        Details
                      </summary>
                      {!!job.highlights?.length && (
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-zinc-600 dark:text-zinc-400">
                          {job.highlights.map((highlight) => (
                            <li key={highlight}>{highlight}</li>
                          ))}
                        </ul>
                      )}
                      {!!job.stack?.length && (
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {job.stack.map((tech) => (
                            <li
                              key={tech}
                              className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      )}
                    </details>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </AnimatedSection>
  )
}
