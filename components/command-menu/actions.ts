export type SectionTarget = { id: string; heading: string }

export const SECTIONS = {
  projects: { id: 'projects', heading: 'Some Projects' },
  work: { id: 'work', heading: 'Work Experience' },
  contact: { id: 'contact', heading: 'Connect with me' },
} as const satisfies Record<string, SectionTarget>

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Section files carry no ids yet, so fall back to matching the heading text.
function findSection({ id, heading }: SectionTarget): HTMLElement | null {
  const byId = document.getElementById(id)
  if (byId) return byId
  const headings = document.querySelectorAll<HTMLElement>(
    'main h1, main h2, main h3',
  )
  return (
    Array.from(headings).find((h) => h.textContent?.trim() === heading) ?? null
  )
}

/** Scrolls to the section and returns the element that should receive focus. */
export function scrollToSection(target: SectionTarget): HTMLElement | null {
  const el = findSection(target)
  if (!el) {
    window.location.assign(`/#${target.id}`)
    return null
  }
  el.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  })
  return el
}

export function scrollToTop(): void {
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  })
}

export function focusWithoutScroll(el: HTMLElement): void {
  if (!el.hasAttribute('tabindex')) el.tabIndex = -1
  el.focus({ preventScroll: true })
}

export function openExternal(url: string): void {
  window.open(url, '_blank', 'noopener,noreferrer')
}
