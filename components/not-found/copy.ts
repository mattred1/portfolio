// TODO(Matt): placeholder copy — rewrite before launch.

export const NOT_FOUND_COPY = {
  title: 'Page not found',
  heading: '404',
  line: 'This page rolled off the table.',
  dieLabel: 'Roll the d20',
  hint: 'Roll to see what happens.',
  rolled: (n: number) => `You rolled ${n}.`,
  critFail: 'Critical fail. Oof.',
  low: 'Not your best roll.',
  high: 'Nice roll.',
  critSuccess: 'Critical success!',
  navLabel: 'Site',
  linkHome: 'Home',
  linkProjects: 'Projects',
  linkWork: 'Work',
  linkContact: 'Contact',
} as const

export function tierMessage(n: number): string {
  if (n === 1) return NOT_FOUND_COPY.critFail
  if (n === 20) return NOT_FOUND_COPY.critSuccess
  return n <= 10 ? NOT_FOUND_COPY.low : NOT_FOUND_COPY.high
}
