import type { WorkExperience } from '@/data/work'

// Accepts today's shape (display strings: 'October 2022', 'Present') and the
// structured shape from the data refactor ('2017-06', end: null), plus optional
// highlights/stack, so this page compiles and renders either way.
type JobInput = Omit<WorkExperience, 'start' | 'end'> & {
  start: string
  end: string | null
  highlights?: string[]
  stack?: string[]
}

export type ResumeJob = {
  id: string
  title: string
  company: string
  link: string
  start: { label: string; dateTime?: string }
  end: { label: string; dateTime?: string }
  highlights: string[]
  stack: string[]
}

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

const pad = (n: number) => String(n).padStart(2, '0')

function toDate(value: string | null): ResumeJob['start'] {
  if (value === null || value === 'Present') return { label: 'Present' }

  // Built from parts (no `new Date('2017-06')`, which is UTC and can shift months)
  const iso = /^(\d{4})-(\d{2})$/.exec(value)
  if (iso) {
    const month = Number(iso[2])
    if (month >= 1 && month <= 12) {
      return {
        label: `${MONTHS[month - 1]} ${iso[1]}`,
        dateTime: `${iso[1]}-${iso[2]}`,
      }
    }
  }

  const display = /^([A-Za-z]+) (\d{4})$/.exec(value)
  const index = display
    ? MONTHS.findIndex((m) => m.toLowerCase() === display[1].toLowerCase())
    : -1
  return {
    label: value,
    dateTime:
      display && index >= 0 ? `${display[2]}-${pad(index + 1)}` : undefined,
  }
}

export function toResumeJob(job: JobInput): ResumeJob {
  return {
    id: job.id,
    title: job.title,
    company: job.company,
    link: job.link,
    start: toDate(job.start),
    end: toDate(job.end),
    highlights: job.highlights ?? [],
    stack: job.stack ?? [],
  }
}
