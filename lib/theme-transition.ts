import { flushSync } from 'react-dom'

export const THEME_TRANSITION_ATTR = 'data-theme-transition'

let seq = 0
// Theme requested but not yet applied (the transition callback runs later).
let pendingTheme: string | null = null

const isDarkTheme = (theme: string) =>
  theme === 'system'
    ? window.matchMedia('(prefers-color-scheme: dark)').matches
    : theme === 'dark'

/**
 * Switches theme, revealing the new theme as a circle expanding from `origin`
 * (or the viewport center) via the View Transitions API. Falls back to an
 * instant switch when unsupported, when reduced motion is requested, or when
 * the resolved theme would not change.
 */
export function switchTheme(
  setTheme: (theme: string) => void,
  nextTheme: string,
  origin?: Element | null,
) {
  const root = document.documentElement
  const currentIsDark =
    pendingTheme !== null
      ? isDarkTheme(pendingTheme)
      : root.classList.contains('dark')

  if (
    typeof document.startViewTransition !== 'function' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    isDarkTheme(nextTheme) === currentIsDark
  ) {
    // Instant switch; make any queued transition callback apply this theme.
    if (pendingTheme !== null) pendingTheme = nextTheme
    setTheme(nextTheme)
    return
  }

  const rect = origin?.getBoundingClientRect()
  const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2
  const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  )

  const id = ++seq
  pendingTheme = nextTheme
  root.setAttribute(THEME_TRANSITION_ATTR, '')
  const transition = document.startViewTransition(() => {
    const theme = pendingTheme ?? nextTheme
    pendingTheme = null
    // next-themes applies the class in an effect; flushSync commits it
    // before the callback returns so the "new" snapshot is correct.
    flushSync(() => setTheme(theme))
  })

  transition.ready
    .then(() =>
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 450,
          easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      ),
    )
    .catch(() => {})
  transition.finished
    .catch(() => {})
    .finally(() => {
      if (id === seq) root.removeAttribute(THEME_TRANSITION_ATTR)
    })
}
