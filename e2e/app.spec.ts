import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

async function loginDemo(page: Page) {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Sign-In' })).toBeVisible({ timeout: 10_000 })
  await page.getByRole('button', { name: 'Try the demo' }).click()
  await expect(page.getByRole('heading', { name: 'Badges' })).toBeVisible({ timeout: 10_000 })
}

async function dismissIntro(page: Page) {
  const gotIt = page.getByRole('button', { name: 'Got it' })
  await gotIt.waitFor({ state: 'visible', timeout: 5_000 })
  await gotIt.click()
}

test('demo login, home state and session persistence', async ({ page }) => {
  await loginDemo(page)
  await expect(page.getByText('Lv 3')).toBeVisible()
  await expect(page.getByRole('button', { name: /Getting Started!, earned/ })).toBeVisible()

  const profileTrigger = page.getByRole('button', { name: /Profile menu, level 3/ })
  await profileTrigger.click()
  await expect(page.getByRole('menu')).toBeVisible()
  await profileTrigger.click()
  await expect(page.getByRole('menu')).toBeHidden()
  await profileTrigger.click()
  await expect(page.getByText('demo', { exact: true })).toBeVisible()
  await expect(page.getByRole('menuitemcheckbox', { name: 'Available' })).toBeChecked()

  await page.reload()
  await expect(page.getByRole('heading', { name: 'Badges' })).toBeVisible({ timeout: 10_000 })
  await expect(page.getByText('Lv 3')).toBeVisible()
})

test('general knowledge run completes and persists XP', async ({ page }) => {
  await loginDemo(page)
  const before = await page.evaluate(() => {
    const data = JSON.parse(localStorage.getItem('coinquest:v1:data') ?? '{}')
    return data.accounts[0].progress.xp as number
  })

  await page.getByRole('button', { name: 'Play General Knowledge Test' }).click()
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
  await expect(page.getByRole('heading', { name: 'Badges' })).toBeVisible()
})

test('signup creates a fresh local account with empty states', async ({ page }) => {
  await page.goto('/#/signup')
  await expect(page.getByRole('heading', { name: 'Make an account' })).toBeVisible({ timeout: 10_000 })
  await page.getByLabel('Username').fill('Thandi_01')
  await page.getByLabel('Password', { exact: true }).fill('secret1')
  await page.getByLabel('Confirm password').fill('secret1')
  await page.getByRole('button', { name: 'Do It!' }).click()

  await expect(page.getByRole('heading', { name: 'Badges' })).toBeVisible({ timeout: 10_000 })
  await expect(page.getByText('Lv 1')).toBeVisible()
  await expect(page.getByText('Start your streak')).toBeVisible()

  const accounts = await page.evaluate(() => {
    const data = JSON.parse(localStorage.getItem('coinquest:v1:data') ?? '{}')
    return data.accounts.length as number
  })
  expect(accounts).toBe(2)
})

test('budget level 13 can be completed and unlocks level 14', async ({ page }) => {
  await loginDemo(page)
  await page.getByRole('button', { name: 'Play Budget Testing' }).click()
  await expect(page.getByText('Level 13 · Getting Around')).toBeVisible({ timeout: 10_000 })

  await page.getByRole('button', { name: /Level 13/ }).click()
  await dismissIntro(page)

  await page.getByRole('button', { name: 'Assign all remaining money to Savings' }).click()
  await page.getByRole('button', { name: 'Save R100' }).click()

  await expect(page.getByText('Level cleared!')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Next: Level 14' })).toBeVisible()
})

test('quick time choice answers advance the round', async ({ page }) => {
  await loginDemo(page)
  await page.getByRole('button', { name: 'Play Quick Time Choice' }).click()
  await dismissIntro(page)

  await expect(page.getByText('Question 1 of 10')).toBeVisible()
  await page.locator('.option').first().click()
  await expect(page.getByText('Question 2 of 10')).toBeVisible({ timeout: 5_000 })
})
