import data from './lighthouse.json'

type Score = number | null

type LighthouseData = {
  measuredAt: string | null
  url: string | null
  scores: {
    performance: Score
    accessibility: Score
    bestPractices: Score
    seo: Score
  }
}

const lighthouse: LighthouseData = data

const CATEGORIES: { key: keyof LighthouseData['scores']; label: string }[] = [
  { key: 'performance', label: 'Performance' },
  { key: 'accessibility', label: 'Accessibility' },
  { key: 'bestPractices', label: 'Best practices' },
  { key: 'seo', label: 'SEO' },
]

function rating(score: number) {
  if (score >= 90) return { word: 'good', dot: 'bg-emerald-600' }
  if (score >= 50) return { word: 'needs improvement', dot: 'bg-amber-500' }
  return { word: 'poor', dot: 'bg-red-600' }
}

export function LighthouseScores() {
  const { scores, measuredAt, url } = lighthouse
  const measured = CATEGORIES.some(({ key }) => scores[key] !== null)

  return (
    <div>
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {CATEGORIES.map(({ key, label }) => {
          const score = scores[key]
          const r = score === null ? null : rating(score)
          return (
            <div
              key={key}
              className="rounded-md bg-zinc-100 px-4 py-3 dark:bg-zinc-800"
            >
              <dt className="text-sm text-zinc-600 dark:text-zinc-400">
                {label}
              </dt>
              <dd className="mt-1 flex items-center gap-2 text-2xl font-semibold text-black tabular-nums dark:text-white">
                {r && (
                  <span
                    aria-hidden
                    className={`size-2 rounded-full ${r.dot}`}
                  />
                )}
                <span aria-hidden={score === null || undefined}>
                  {score ?? '—'}
                </span>
                {score === null ? (
                  <span className="sr-only">not measured</span>
                ) : (
                  <span className="sr-only">out of 100, {r?.word}</span>
                )}
              </dd>
            </div>
          )
        })}
      </dl>
      {measured ? (
        (measuredAt || url) && (
          <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
            {measuredAt && <>Measured {measuredAt}. </>}
            {url && <>Page: {url}</>}
          </p>
        )
      ) : (
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
          Not measured yet. Scores come from app/colophon/lighthouse.json.
        </p>
      )}
    </div>
  )
}
