import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

// Axe rules (impact serious/critical) that are known to fire today, keyed by
// colour scheme. They are logged as test annotations but do not fail the run.
// An allowlisted rule that stops firing is fine; remove its entry once fixed.
type Scheme = 'light' | 'dark'
const KNOWN_VIOLATIONS: Record<Scheme, Record<string, string>> = {
  light: {},
  dark: {},
}

const IMPACTS = new Set(['serious', 'critical'])

const PAGES = [
  '/',
  '/resume',
  '/writing',
  '/colophon',
  '/this-page-does-not-exist',
]

for (const path of PAGES)
  for (const scheme of ['light', 'dark'] as const satisfies Scheme[]) {
    test(`no serious/critical axe violations on ${path} (${scheme})`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme: scheme })
      await page.goto(path)
      await page.waitForLoadState('networkidle')
      // Entrance animations (opacity/blur) are not disabled by reducedMotion and
      // would make contrast results flaky: wait until nothing is animating and
      // the last top-level element in <main> is fully opaque.
      await page.waitForFunction(() => {
        const last = document.querySelector('main')?.lastElementChild
        const settled = document
          .getAnimations()
          .every((a) => a.playState !== 'running')
        return settled && !!last && getComputedStyle(last).opacity === '1'
      })

      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze()

      const known = KNOWN_VIOLATIONS[scheme]
      const blocking = violations.filter(
        (v) => v.impact && IMPACTS.has(v.impact),
      )
      const describe = (v: (typeof blocking)[number]) =>
        `${v.id} [${v.impact}] ${v.help} (${v.nodes.length} nodes)\n` +
        v.nodes.map((n) => `    ${n.target.join(' ')}`).join('\n')

      for (const v of blocking.filter((v) => v.id in known)) {
        test.info().annotations.push({
          type: 'known-a11y-violation',
          description: describe(v),
        })
      }

      const unexpected = blocking.filter((v) => !(v.id in known))
      expect(
        unexpected.map(describe),
        `New axe violations:\n${unexpected.map(describe).join('\n')}`,
      ).toEqual([])
    })
  }
