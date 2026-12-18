/** ISO 8601 year-month, e.g. '2017-06'. */
type Month =
  | '01'
  | '02'
  | '03'
  | '04'
  | '05'
  | '06'
  | '07'
  | '08'
  | '09'
  | '10'
  | '11'
  | '12'

export type YearMonth = `${number}-${Month}`

export type WorkExperience = {
  /** Stable unique identifier. */
  id: string
  /** Employer name. */
  company: string
  /** Job title held. */
  title: string
  /** Company URL. */
  link: string
  /** First month in the role (ISO 8601 year-month). */
  start: YearMonth
  /** Last month in the role, or `null` for the current role. */
  end: YearMonth | null
  /** Optional accomplishments for this role. */
  highlights?: string[]
  /** Optional technologies used in this role. */
  stack?: string[]
}

/** Label shown in place of an end date for the current role. */
export const PRESENT_LABEL = 'Present'

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    id: 'work1',
    company: 'Brainrider on assignment at Meta',
    title: 'CMS Web Developer',
    link: 'https://www.brainrider.com',
    start: '2022-10',
    end: null,
  },
  {
    id: 'work2',
    company: 'Legacy Research Group',
    title: 'Web Developer & Designer',
    link: 'https://www.linkedin.com/company/legacy-research-group',
    start: '2021-08',
    end: '2022-07',
  },
  {
    id: 'work3',
    company: 'Consilience',
    title: 'Senior Email Developer',
    link: 'https://www.linkedin.com/company/theagoracompanies',
    start: '2017-06',
    end: '2021-08',
  },
]

const MONTH_NAMES = [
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
] as const

/** Splits 'YYYY-MM' into numeric year and 1-based month (no Date parsing, so no timezone drift). */
function parseYearMonth(ym: YearMonth): { year: number; month: number } {
  const [year, month] = ym.split('-').map(Number)
  return { year, month }
}

/** Formats a year-month as full month name and year, e.g. '2022-10' -> 'October 2022'. */
export function formatYearMonth(ym: YearMonth): string {
  const { year, month } = parseYearMonth(ym)
  return `${MONTH_NAMES[month - 1]} ${year}`
}

/**
 * Whole months from `start` to `end` (exclusive, so 2017-06 to 2021-08 is 50),
 * clamped to a minimum of 1. A `null` end uses the UTC year/month of `now`.
 *
 * Note: in this static export the current role's duration is computed at build
 * time, so it advances on each deploy.
 */
export function getDurationInMonths(
  start: YearMonth,
  end: YearMonth | null,
  now: Date = new Date(),
): number {
  const s = parseYearMonth(start)
  const e = end
    ? parseYearMonth(end)
    : { year: now.getUTCFullYear(), month: now.getUTCMonth() + 1 }
  const months = (e.year - s.year) * 12 + (e.month - s.month)
  return Math.max(1, months)
}

/** Formats a month count as e.g. '4 yrs 2 mos', '11 mos', '1 yr', '1 yr 1 mo'. */
export function formatDuration(months: number): string {
  const years = Math.floor(months / 12)
  const rest = months % 12
  const parts: string[] = []
  if (years > 0) parts.push(`${years} ${years === 1 ? 'yr' : 'yrs'}`)
  if (rest > 0) parts.push(`${rest} ${rest === 1 ? 'mo' : 'mos'}`)
  return parts.join(' ')
}
