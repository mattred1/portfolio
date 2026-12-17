import { expect, test, type Page } from '@playwright/test'

test('home page loads with exactly one h1', async ({ page }) => {
  const response = await page.goto('/')
  expect(response?.ok()).toBe(true)
  await expect(page.locator('h1')).toHaveCount(1)
})

// The theme control renders only after mount and its design is in flux, so
// match by role + accessible name: a button/radio/menuitemradio named
// "dark" (or "light"). If no such control exists, fall back to a single
// toggle named /theme/.
async function themeControl(page: Page, mode: 'dark' | 'light') {
  const named = page
    .getByRole('button', { name: new RegExp(mode, 'i') })
    .or(page.getByRole('radio', { name: new RegExp(mode, 'i') }))
    .or(page.getByRole('menuitemradio', { name: new RegExp(mode, 'i') }))
  const toggle = page
    .getByRole('switch', { name: /theme/i })
    .or(page.getByRole('button', { name: /theme/i }))
  // Wait for the control to mount (either shape) before choosing.
  await named.or(toggle).first().waitFor()
  return ((await named.count()) > 0 ? named : toggle).first()
}

test('theme control toggles the dark class on <html>', async ({ page }) => {
  await page.goto('/')
  const html = page.locator('html')
  await expect(html).not.toHaveClass(/\bdark\b/)

  await (await themeControl(page, 'dark')).click()
  await expect(html).toHaveClass(/\bdark\b/)

  await (await themeControl(page, 'light')).click()
  await expect(html).not.toHaveClass(/\bdark\b/)
})

async function openFirstDialog(page: Page) {
  await page.goto('/')
  // Prefer the project screenshot trigger by name (item C); fall back to the
  // original morphing-dialog trigger. Not a .or(): the command menu button
  // also has aria-haspopup="dialog" and may come first in the DOM.
  const named = page.getByRole('button', { name: /enlarge screenshot/i })
  const trigger = (
    (await named.count()) > 0
      ? named
      : page.locator('[aria-haspopup="dialog"]').filter({ visible: true })
  ).first()
  await trigger.scrollIntoViewIfNeeded()
  await trigger.click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  return dialog
}

test('project dialog closes with Escape', async ({ page }) => {
  const dialog = await openFirstDialog(page)
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
})

test('project dialog closes with the close button', async ({ page }) => {
  const dialog = await openFirstDialog(page)
  // The close button may live outside the role=dialog element.
  await page.getByRole('button', { name: /close/i }).click()
  await expect(dialog).toBeHidden()
})

// Every page except home uses the compact breadcrumb header: the site name
// links home and the page's own title is its only h1.
const SUBPAGES = [
  ['/resume', 'Resume'],
  ['/writing', 'Writing'],
  ['/colophon', 'Colophon'],
  ['/this-page-does-not-exist', '404'],
] as const

for (const [path, title] of SUBPAGES) {
  test(`${path} has a breadcrumb home and one h1 "${title}"`, async ({
    page,
  }) => {
    await page.goto(path)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('h1')).toHaveText(title)
    const crumbs = page.getByRole('navigation', { name: 'Breadcrumb' })
    await expect(
      crumbs.getByRole('link', { name: 'Matt Redinger' }),
    ).toHaveAttribute('href', '/')
  })
}
