import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

async function loginDemo(page: Page) {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible({ timeout: 10_000 })
  await page.getByRole('button', { name: 'Try the demo' }).click()
  await expect(page.getByRole('heading', { name: 'Hi, demo' })).toBeVisible({ timeout: 10_000 })
}

async function openPlay(page: Page, game: 'General Knowledge' | 'Quick Time Choice' | 'Budget Testing') {
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Play' }).click()
  await expect(page.getByRole('heading', { name: 'Choose a game' })).toBeVisible()
  await page.getByRole('link', { name: new RegExp(game) }).click()
}

async function dismissIntro(page: Page) {
  const gotIt = page.getByRole('button', { name: 'Got it' })
  await gotIt.waitFor({ state: 'visible', timeout: 5_000 })
  await gotIt.click()
}

test('demo login, home state and profile focus', async ({ page }) => {
  await loginDemo(page)
  await expect(page.getByText('Lv 3').first()).toBeVisible()
  await expect(page.getByRole('button', { name: /Getting Started!, earned/ })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Streak' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'All games' })).toBeVisible()

  const profileTrigger = page.getByRole('button', { name: /Profile menu, level 3/ })
  await profileTrigger.click()
  await expect(page.getByRole('dialog', { name: 'Profile' })).toBeVisible()
  await expect(page.getByRole('switch', { name: /Available/ })).toBeChecked()

  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog', { name: 'Profile' })).toBeHidden()
  await expect(profileTrigger).toBeFocused()

  await profileTrigger.click()
  await page.getByRole('button', { name: /Settings/ }).click()
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible()

  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Home' }).click()
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Hi, demo' })).toBeVisible()
})

test('desktop profile menu opens as an anchored popover', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await loginDemo(page)
  const profileTrigger = page.getByRole('button', { name: /Profile menu, level 3/ })
  await profileTrigger.click()
  await expect(page.getByRole('dialog', { name: 'Profile menu' })).toBeVisible()
  await page.getByRole('button', { name: /Settings/ }).click()
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible()
})

test('theme choice persists across reload and supports arrow keys', async ({ page }) => {
  await loginDemo(page)
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Settings' }).click()
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible()

  const themeGroup = page.getByRole('group', { name: 'Theme' })
  await expect(themeGroup.getByRole('button', { name: 'System' })).toHaveAttribute('aria-pressed', 'true')

  await themeGroup.getByRole('button', { name: 'System' }).focus()
  await page.keyboard.press('ArrowRight')
  await expect(themeGroup.getByRole('button', { name: 'Light' })).toHaveAttribute('aria-pressed', 'true')
  await page.keyboard.press('End')
  await expect(themeGroup.getByRole('button', { name: 'Dark' })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByText('Dark theme is on.')).toBeVisible()

  const stored = await page.evaluate(() => {
    const prefs = JSON.parse(localStorage.getItem('coinquest:v1:prefs') ?? '{}')
    return prefs.theme as string
  })
  expect(stored).toBe('dark')

  await page.reload()
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible({ timeout: 10_000 })
  await expect(themeGroup.getByRole('button', { name: 'Dark' })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByText('Dark theme is on.')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('dark')
})

test('reduce motion switch persists and does not override the OS preference', async ({ page }) => {
  await loginDemo(page)
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Settings' }).click()
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible()

  const motionSwitch = page.getByRole('switch', { name: /Reduce motion/ })
  await expect(motionSwitch).toHaveAttribute('aria-checked', 'false')

  await motionSwitch.click()
  await expect(motionSwitch).toHaveAttribute('aria-checked', 'true')
  expect(await page.evaluate(() => document.documentElement.dataset.motion)).toBe('reduce')
  expect(
    await page.evaluate(() => getComputedStyle(document.querySelector('.settings__section')!).transitionDuration)
  ).toBe('1e-06s')

  await page.reload()
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible({ timeout: 10_000 })
  await expect(page.getByRole('switch', { name: /Reduce motion/ })).toHaveAttribute(
    'aria-checked',
    'true'
  )
  expect(await page.evaluate(() => document.documentElement.dataset.motion)).toBe('reduce')

  await page.getByRole('switch', { name: /Reduce motion/ }).click()
  expect(await page.evaluate(() => document.documentElement.dataset.motion)).toBe('default')

  await page.emulateMedia({ reducedMotion: 'reduce' })
  expect(await page.evaluate(() => document.documentElement.dataset.motion)).toBe('default')
  expect(
    await page.evaluate(() => getComputedStyle(document.querySelector('.settings__section')!).transitionDuration)
  ).toBe('1e-06s')
})

test('primary navigation reaches every destination', async ({ page }) => {
  await loginDemo(page)
  const nav = page.getByRole('navigation', { name: 'Primary' })

  await nav.getByRole('link', { name: 'Play' }).click()
  await expect(page.getByRole('heading', { name: 'Choose a game' })).toBeVisible()

  await nav.getByRole('link', { name: 'Budget' }).click()
  await expect(page.getByRole('heading', { name: 'Level 13 · Getting Around' })).toBeVisible()

  await nav.getByRole('link', { name: 'Settings' }).click()
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible()

  await nav.getByRole('link', { name: 'Home' }).click()
  await expect(page.getByRole('heading', { name: 'Hi, demo' })).toBeVisible()
})

test('general knowledge run completes and persists XP', async ({ page }) => {
  await loginDemo(page)
  const before = await page.evaluate(() => {
    const data = JSON.parse(localStorage.getItem('coinquest:v1:data') ?? '{}')
    return data.accounts[0].progress.xp as number
  })

  await openPlay(page, 'General Knowledge')
  await dismissIntro(page)

  for (let index = 0; index < 10; index += 1) {
    await page.locator('.option').first().click()
    await page.getByRole('button', { name: /Next question|See results/ }).click()
  }

  await expect(page.getByText('General Knowledge complete')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Play again' })).toBeVisible()

  const after = await page.evaluate(() => {
    const data = JSON.parse(localStorage.getItem('coinquest:v1:data') ?? '{}')
    return data.accounts[0].progress.xp as number
  })
  expect(after).toBeGreaterThan(before)

  await page.getByRole('button', { name: 'Back to home' }).click()
  await expect(page.getByRole('heading', { name: 'Hi, demo' })).toBeVisible()
})

test('signup creates a fresh local account with empty states', async ({ page }) => {
  await page.goto('/#/signup')
  await expect(page.getByRole('heading', { name: 'Create your account' })).toBeVisible({
    timeout: 10_000
  })
  await page.getByLabel('Username').fill('Thandi_01')
  await page.getByLabel('Password', { exact: true }).fill('secret1')
  await page.getByLabel('Confirm password').fill('secret1')
  await page.getByRole('button', { name: 'Create account' }).click()

  await expect(page.getByRole('heading', { name: 'Hi, Thandi_01' })).toBeVisible({ timeout: 10_000 })
  await expect(page.getByText('Lv 1').first()).toBeVisible()
  await expect(page.getByText(/Start your streak/)).toBeVisible()

  const accounts = await page.evaluate(() => {
    const data = JSON.parse(localStorage.getItem('coinquest:v1:data') ?? '{}')
    return data.accounts.length as number
  })
  expect(accounts).toBe(2)
})

test('budget level 13 can be completed and unlocks level 14', async ({ page }) => {
  await loginDemo(page)
  await openPlay(page, 'Budget Testing')
  await expect(page.getByRole('heading', { name: 'Level 13 · Getting Around' })).toBeVisible({
    timeout: 10_000
  })

  await page.getByRole('button', { name: /^Level 13, Getting Around/ }).click()
  await dismissIntro(page)

  await page.getByRole('button', { name: 'Assign all remaining money to Savings' }).click()
  await page.getByRole('button', { name: 'Save R100' }).click()

  await expect(page.getByText('Level cleared!')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Next: Level 14' })).toBeVisible()
})

test('quick time choice answers advance the round', async ({ page }) => {
  await loginDemo(page)
  await openPlay(page, 'Quick Time Choice')
  await dismissIntro(page)

  await expect(page.getByText('Question 1 of 10')).toBeVisible()
  await page.locator('.option').first().click()
  await expect(page.getByText('Question 2 of 10')).toBeVisible({ timeout: 5_000 })
})
