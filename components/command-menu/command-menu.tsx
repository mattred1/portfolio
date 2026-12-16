'use client'

import * as Dialog from '@radix-ui/react-dialog'
import { Command } from 'cmdk'
import {
  ArrowUpIcon,
  BriefcaseIcon,
  CheckIcon,
  CopyIcon,
  FileTextIcon,
  FolderIcon,
  LinkIcon,
  MailIcon,
  MonitorIcon,
  MoonIcon,
  SearchIcon,
  SendIcon,
  SunIcon,
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useRef, useState, type RefObject } from 'react'
import { EMAIL, RESUME, SOCIAL_LINKS } from '@/data/contact'
import {
  SECTIONS,
  type SectionTarget,
  focusWithoutScroll,
  openExternal,
  scrollToSection,
  scrollToTop,
} from './actions'

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  returnFocusRef: RefObject<HTMLElement | null>
}

const THEMES = [
  { id: 'light', label: 'Light', icon: SunIcon },
  { id: 'dark', label: 'Dark', icon: MoonIcon },
  { id: 'system', label: 'System', icon: MonitorIcon },
] as const

const SECTION_ITEMS = [
  { target: SECTIONS.projects, label: 'Projects', icon: FolderIcon },
  { target: SECTIONS.work, label: 'Work', icon: BriefcaseIcon },
  { target: SECTIONS.contact, label: 'Contact', icon: SendIcon },
]

const ITEM_CLASS =
  'flex cursor-default items-center gap-3 rounded-lg px-3 py-2 text-sm text-zinc-700 select-none data-[selected=true]:bg-zinc-100 data-[selected=true]:text-zinc-950 dark:text-zinc-300 dark:data-[selected=true]:bg-zinc-800 dark:data-[selected=true]:text-zinc-50'
const HEADING_CLASS =
  '[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-zinc-500 dark:[&_[cmdk-group-heading]]:text-zinc-400'

// Animation runs only when motion is allowed; Radix waits for animationend before unmounting.
const STYLES = `
@media (prefers-reduced-motion: no-preference) {
  .cmdk-overlay[data-state='open'] { animation: cmdk-fade-in 150ms ease-out; }
  .cmdk-overlay[data-state='closed'] { animation: cmdk-fade-out 120ms ease-in; }
  .cmdk-content[data-state='open'] { animation: cmdk-pop-in 160ms cubic-bezier(0.16, 1, 0.3, 1); }
  .cmdk-content[data-state='closed'] { animation: cmdk-pop-out 120ms ease-in; }
}
@keyframes cmdk-fade-in { from { opacity: 0 } }
@keyframes cmdk-fade-out { to { opacity: 0 } }
@keyframes cmdk-pop-in { from { opacity: 0; transform: scale(0.97) } }
@keyframes cmdk-pop-out { to { opacity: 0; transform: scale(0.97) } }
`

export default function CommandMenu({
  open,
  onOpenChange,
  returnFocusRef,
}: Props) {
  const { theme, setTheme } = useTheme()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  // Applied in onCloseAutoFocus, once the dialog has closed.
  const focusTarget = useRef<HTMLElement | null>(null)
  const pendingStatus = useRef('')
  const statusTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [wasOpen, setWasOpen] = useState(open)

  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) setSearch('')
  }

  useEffect(() => () => clearTimeout(statusTimer.current), [])

  const announce = (message: string) => {
    setStatus(message)
    clearTimeout(statusTimer.current)
    statusTimer.current = setTimeout(() => setStatus(''), 2500)
  }

  const onCloseAutoFocus = (event: Event) => {
    event.preventDefault()
    const target = focusTarget.current ?? returnFocusRef.current
    focusTarget.current = null
    if (target?.isConnected) focusWithoutScroll(target)
    if (pendingStatus.current) {
      announce(pendingStatus.current)
      pendingStatus.current = ''
    }
  }

  const run = (action: () => void) => {
    onOpenChange(false)
    action()
  }

  const goTo = (target: SectionTarget) =>
    run(() => {
      focusTarget.current = scrollToSection(target)
    })

  const copyEmail = async () => {
    onOpenChange(false)
    try {
      await navigator.clipboard.writeText(EMAIL)
      pendingStatus.current = 'Email copied'
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <>
      <style>{STYLES}</style>
      <Dialog.Root open={open} onOpenChange={onOpenChange}>
        <Dialog.Portal>
          <Dialog.Overlay className="cmdk-overlay fixed inset-0 z-50 bg-zinc-950/40 backdrop-blur-sm" />
          <Dialog.Content
            aria-describedby={undefined}
            onCloseAutoFocus={onCloseAutoFocus}
            className="cmdk-content fixed inset-x-0 top-[15vh] z-50 mx-auto w-[calc(100%-2rem)] max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-zinc-200/50 dark:bg-zinc-900 dark:ring-zinc-800/50"
          >
            <Dialog.Title className="sr-only">Command menu</Dialog.Title>
            <Command label="Search actions" loop vimBindings={false}>
              <div className="flex items-center gap-3 border-b border-zinc-200/60 px-4 dark:border-zinc-800">
                <SearchIcon
                  className="h-4 w-4 shrink-0 text-zinc-500"
                  aria-hidden
                />
                <Command.Input
                  value={search}
                  onValueChange={setSearch}
                  placeholder="Search actions"
                  className="h-12 w-full bg-transparent text-sm text-zinc-950 outline-hidden placeholder:text-zinc-500 dark:text-zinc-50 dark:placeholder:text-zinc-400"
                />
              </div>
              <Command.List
                label="Actions"
                className="max-h-[min(60vh,24rem)] overflow-y-auto overscroll-contain p-2"
              >
                <Command.Empty className="px-3 py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
                  No matching actions.
                </Command.Empty>

                <Command.Group heading="Navigate" className={HEADING_CLASS}>
                  {SECTION_ITEMS.map(({ target, label, icon: Icon }) => (
                    <Command.Item
                      key={target.id}
                      value={`Go to ${label}`}
                      keywords={[label, 'section', 'jump']}
                      onSelect={() => goTo(target)}
                      className={ITEM_CLASS}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden />
                      Go to {label}
                    </Command.Item>
                  ))}
                  <Command.Item
                    value="Back to top"
                    keywords={['top', 'scroll', 'start']}
                    onSelect={() => run(scrollToTop)}
                    className={ITEM_CLASS}
                  >
                    <ArrowUpIcon className="h-4 w-4 shrink-0" aria-hidden />
                    Back to top
                  </Command.Item>
                </Command.Group>

                <Command.Group heading="Contact" className={HEADING_CLASS}>
                  <Command.Item
                    value="Copy email"
                    keywords={['address', 'clipboard', EMAIL]}
                    onSelect={copyEmail}
                    className={ITEM_CLASS}
                  >
                    <CopyIcon className="h-4 w-4 shrink-0" aria-hidden />
                    Copy email
                  </Command.Item>
                  <Command.Item
                    value="Send email"
                    keywords={['mail', 'write', 'message']}
                    onSelect={() =>
                      run(() => (window.location.href = `mailto:${EMAIL}`))
                    }
                    className={ITEM_CLASS}
                  >
                    <MailIcon className="h-4 w-4 shrink-0" aria-hidden />
                    Send email
                  </Command.Item>
                  <Command.Item
                    value="Open resume"
                    keywords={['cv', 'resume', 'pdf']}
                    onSelect={() => run(() => openExternal(RESUME))}
                    className={ITEM_CLASS}
                  >
                    <FileTextIcon className="h-4 w-4 shrink-0" aria-hidden />
                    Open resume
                  </Command.Item>
                </Command.Group>

                <Command.Group heading="Social" className={HEADING_CLASS}>
                  {SOCIAL_LINKS.map(({ label, link }) => (
                    <Command.Item
                      key={link}
                      value={label}
                      keywords={['social', 'profile']}
                      onSelect={() => run(() => openExternal(link))}
                      className={ITEM_CLASS}
                    >
                      <LinkIcon className="h-4 w-4 shrink-0" aria-hidden />
                      {label}
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Theme" className={HEADING_CLASS}>
                  {THEMES.map(({ id, label, icon: Icon }) => (
                    <Command.Item
                      key={id}
                      value={`${label} theme`}
                      keywords={['theme', 'appearance', 'mode']}
                      onSelect={() => run(() => setTheme(id))}
                      className={ITEM_CLASS}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden />
                      {label}
                      {theme === id && (
                        <>
                          <CheckIcon className="ml-auto h-4 w-4" aria-hidden />
                          <span className="sr-only">(current)</span>
                        </>
                      )}
                    </Command.Item>
                  ))}
                </Command.Group>
              </Command.List>
              <div
                className="hidden items-center gap-4 border-t border-zinc-200/60 px-4 py-2 text-xs text-zinc-500 sm:flex dark:border-zinc-800 dark:text-zinc-400"
                aria-hidden
              >
                <span>
                  <Kbd>↑</Kbd> <Kbd>↓</Kbd> navigate
                </span>
                <span>
                  <Kbd>↵</Kbd> select
                </span>
                <span>
                  <Kbd>esc</Kbd> close
                </span>
              </div>
            </Command>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 empty:hidden"
      >
        {status && (
          <span className="rounded-full bg-zinc-950 px-4 py-2 text-sm text-zinc-50 shadow-lg dark:bg-zinc-100 dark:text-zinc-950">
            {status}
          </span>
        )}
      </div>
    </>
  )
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-sans text-[11px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
      {children}
    </kbd>
  )
}
