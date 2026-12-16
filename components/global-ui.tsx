'use client'

import { CommandIcon } from 'lucide-react'
import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'

// Menu + cmdk live in their own chunk, fetched on first open or trigger intent.
const loadMenu = () => import('./command-menu/command-menu')
const warm = () => void loadMenu().catch(() => {})
const CommandMenu = lazy(() =>
  loadMenu().catch(() => ({ default: () => <></> })),
)

const subscribe = () => () => {}
const getIsMac = () => /Mac|iPhone|iPad/.test(navigator.platform)

export function GlobalUI() {
  const [loaded, setLoaded] = useState(false)
  const [open, setOpen] = useState(false)
  const isMac = useSyncExternalStore(subscribe, getIsMac, () => false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const returnFocusRef = useRef<HTMLElement | null>(null)
  const openRef = useRef(false)

  const toggle = useCallback(() => {
    const next = !openRef.current
    openRef.current = next
    if (next) {
      // Remember where focus was so it can go back there on close.
      const active = document.activeElement
      returnFocusRef.current =
        active instanceof HTMLElement && active !== document.body
          ? active
          : triggerRef.current
      setLoaded(true)
    }
    setOpen(next)
  }, [])

  const onOpenChange = useCallback((next: boolean) => {
    openRef.current = next
    setOpen(next)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.isComposing || e.altKey) return
      if (
        (e.metaKey || e.ctrlKey) &&
        (e.code === 'KeyK' || e.key?.toLowerCase() === 'k')
      ) {
        e.preventDefault()
        toggle()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [toggle])

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-keyshortcuts="Meta+K Control+K"
        onClick={toggle}
        onPointerEnter={warm}
        onFocus={warm}
        className="fixed top-4 right-4 z-40 inline-flex h-9 items-center gap-2 rounded-xl bg-white/80 px-2.5 text-zinc-600 ring-1 ring-zinc-200/50 backdrop-blur-sm transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:bg-zinc-900/80 dark:text-zinc-400 dark:ring-zinc-800/50 dark:hover:text-zinc-50 dark:focus-visible:outline-zinc-50"
      >
        <CommandIcon className="h-4 w-4" aria-hidden />
        <span className="sr-only">Open command menu</span>
        <kbd className="hidden font-sans text-xs sm:inline">
          {isMac ? '⌘K' : 'Ctrl K'}
        </kbd>
      </button>
      {loaded && (
        <Suspense fallback={null}>
          <CommandMenu
            open={open}
            onOpenChange={onOpenChange}
            returnFocusRef={returnFocusRef}
          />
        </Suspense>
      )}
    </>
  )
}
