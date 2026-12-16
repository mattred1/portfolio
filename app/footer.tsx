import { ThemeSwitch } from '@/components/theme-switch'

const REPO_URL = 'https://github.com/mattred1/portfolio'

export function Footer() {
  const now = new Date()
  const sha = process.env.NEXT_PUBLIC_COMMIT_SHA

  return (
    <footer className="mt-24 border-t border-zinc-100 px-0 py-4 dark:border-zinc-800">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-wrap items-baseline gap-x-3 text-xs text-zinc-500 dark:text-zinc-400">
          <p>© {now.getFullYear()} Matt Redinger</p>
          {sha && (
            <p>
              <time dateTime={now.toISOString()}>
                {now.toISOString().slice(0, 10)}
              </time>
              {' · '}
              <a
                href={`${REPO_URL}/commit/${sha}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Commit ${sha.slice(0, 7)} on GitHub (opens in new tab)`}
                className="font-mono hover:text-zinc-700 dark:hover:text-zinc-300"
              >
                {sha.slice(0, 7)}
              </a>
            </p>
          )}
        </div>
        <div className="text-xs text-zinc-400">
          <ThemeSwitch />
        </div>
      </div>
    </footer>
  )
}
