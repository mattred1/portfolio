import { NOT_FOUND_COPY } from './copy'

export const NOT_FOUND_LINKS = [
  { label: NOT_FOUND_COPY.linkHome, href: '/' },
  { label: NOT_FOUND_COPY.linkProjects, href: '/#projects' },
  { label: NOT_FOUND_COPY.linkWork, href: '/#work' },
  { label: NOT_FOUND_COPY.linkContact, href: '/#contact' },
] as const
