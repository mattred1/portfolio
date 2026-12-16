'use client'
import { AnimatedBackground } from '@/components/ui/animated-background'
import { switchTheme, THEME_TRANSITION_ATTR } from '@/lib/theme-transition'
import { MonitorIcon, MoonIcon, SunIcon } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

const THEMES_OPTIONS = [
  {
    label: 'Light',
    id: 'light',
    icon: <SunIcon className="h-4 w-4" aria-hidden="true" />,
  },
  {
    label: 'Dark',
    id: 'dark',
    icon: <MoonIcon className="h-4 w-4" aria-hidden="true" />,
  },
  {
    label: 'System',
    id: 'system',
    icon: <MonitorIcon className="h-4 w-4" aria-hidden="true" />,
  },
]

const THEME_COLORS = { light: '#ffffff', dark: '#09090b' }

// Disable the default crossfade only while a theme transition is running.
const TRANSITION_CSS = `html[${THEME_TRANSITION_ATTR}]::view-transition-old(root),html[${THEME_TRANSITION_ATTR}]::view-transition-new(root){animation:none;mix-blend-mode:normal}`

export function ThemeSwitch() {
  const [mounted, setMounted] = useState(false)
  const { theme, resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  // Keep <meta name="theme-color"> in sync with the chosen (not OS) theme.
  useEffect(() => {
    if (!resolvedTheme) return
    const color =
      resolvedTheme === 'dark' ? THEME_COLORS.dark : THEME_COLORS.light
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((meta) => meta.setAttribute('content', color))
  }, [resolvedTheme])

  if (!mounted) {
    return (
      <div
        className="inline-flex h-7 w-[84px] align-middle"
        aria-hidden="true"
      />
    )
  }

  return (
    <div role="group" aria-label="Theme" className="inline-flex">
      {/* switchTheme (lib/theme-transition.ts) relies on this CSS being rendered. */}
      <style href="theme-transition" precedence="default">
        {TRANSITION_CSS}
      </style>
      <AnimatedBackground
        className="pointer-events-none rounded-lg bg-zinc-100 dark:bg-zinc-800"
        defaultValue={theme}
        transition={{
          type: 'spring',
          bounce: 0,
          duration: 0.2,
        }}
        enableHover={false}
        onValueChange={(id, event) => {
          if (id) switchTheme(setTheme, id, event?.currentTarget)
        }}
      >
        {THEMES_OPTIONS.map((option) => (
          <button
            key={option.id}
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-zinc-500 transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 data-[checked=true]:text-zinc-950 dark:text-zinc-400 dark:focus-visible:outline-zinc-50 dark:data-[checked=true]:text-zinc-50"
            type="button"
            aria-label={`Switch to ${option.label} theme`}
            aria-pressed={theme === option.id}
            data-id={option.id}
          >
            {option.icon}
          </button>
        ))}
      </AnimatedBackground>
    </div>
  )
}
