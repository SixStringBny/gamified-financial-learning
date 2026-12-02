import { chromium } from '@playwright/test'
import { mkdir } from 'node:fs/promises'

const BASE = process.env.BASE_URL ?? 'http://127.0.0.1:4173'
const OUT = 'screenshots'

async function main() {
  await mkdir(OUT, { recursive: true })
  const browser = await chromium.launch({ channel: 'chromium' })
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    serviceWorkers: 'block'
  })
  const page = await context.newPage()

  const shot = async (name, fullPage = false) => {
    if (fullPage) {
      await page.evaluate(() => window.scrollTo(0, 0))
      await page.waitForTimeout(120)
    }
    await page.screenshot({ path: `${OUT}/${name}.png`, fullPage })
    console.log(`captured ${name}`)
  }

  await page.goto(BASE)
  await page.waitForTimeout(350)
  await shot('00-splash')
  await page.getByRole('heading', { name: 'Sign-In' }).waitFor({ timeout: 10_000 })
  await shot('01-login')

  await page.goto(`${BASE}/#/signup`)
  await page.getByRole('heading', { name: 'Make an account' }).waitFor()
  await shot('02-signup')

  await page.goto(`${BASE}/#/login`)
  await page.getByRole('button', { name: 'Try the demo' }).click()
  await page.getByRole('heading', { name: 'Badges' }).waitFor({ timeout: 10_000 })
  await shot('03-home', true)

  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.waitForTimeout(350)
  await shot('04-drawer')
  await page.keyboard.press('Escape')

  await page.getByRole('button', { name: /Profile menu/ }).click()
  await page.waitForTimeout(350)
  await shot('05-profile-menu')
  await page.keyboard.press('Escape')

  await page.getByRole('button', { name: /Getting Started!, earned/ }).click()
  await shot('06-badge-earned', true)
  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.getByRole('button', { name: 'Homepage' }).click()

  await page.getByRole('button', { name: /Profile menu/ }).click()
  await page.getByRole('menuitem', { name: 'Settings' }).click()
  await page.getByRole('heading', { name: 'Settings' }).waitFor()
  await shot('07-settings', true)

  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.getByRole('button', { name: 'Homepage' }).click()

  await page.getByRole('button', { name: 'Play General Knowledge Test' }).click()
  await page.getByRole('button', { name: 'Got it' }).waitFor({ timeout: 5_000 })
  await page.waitForTimeout(350)
  await shot('08-gk-rules')
  await page.getByRole('button', { name: 'Got it' }).click()
  await shot('09-gk-question')
  for (let index = 0; index < 10; index += 1) {
    await page.locator('.option').first().click()
    await page.getByRole('button', { name: /Next question|See results/ }).click()
  }
  await page.getByText('General Knowledge complete').waitFor()
  await shot('10-gk-result', true)
  await page.getByRole('button', { name: 'Back to home' }).click()

  await page.getByRole('button', { name: 'Play Quick Time Choice' }).click()
  await page.getByRole('button', { name: 'Got it' }).waitFor({ timeout: 5_000 })
  await page.getByRole('button', { name: 'Got it' }).click()
  await shot('11-qtc-question')

  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.getByRole('button', { name: 'Budget Testing' }).click()
  await page.getByText('Level 13 · Getting Around').waitFor()
  await shot('12-budget-map', true)

  await page.getByRole('button', { name: /Level 13/ }).click()
  await page.getByRole('button', { name: 'Got it' }).waitFor({ timeout: 5_000 })
  await page.waitForTimeout(350)
  await shot('13-budget-rules')
  await page.getByRole('button', { name: 'Got it' }).click()
  await shot('14-budget-level', true)

  await page.getByRole('button', { name: 'Assign all remaining money to Savings' }).click()
  await shot('15-budget-filled', true)

  await context.close()

  const emptyContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    serviceWorkers: 'block'
  })
  const emptyPage = await emptyContext.newPage()
  await emptyPage.goto(`${BASE}/#/signup`)
  await emptyPage.getByRole('heading', { name: 'Make an account' }).waitFor()
  await emptyPage.getByLabel('Username').fill('Mpho_22')
  await emptyPage.getByLabel('Password', { exact: true }).fill('secret1')
  await emptyPage.getByLabel('Confirm password').fill('secret1')
  await emptyPage.getByRole('button', { name: 'Do It!' }).click()
  await emptyPage.getByRole('heading', { name: 'Badges' }).waitFor({ timeout: 10_000 })
  await emptyPage.screenshot({ path: `${OUT}/16-home-empty.png`, fullPage: true })
  console.log('captured 16-home-empty')
  await emptyContext.close()

  const smallContext = await browser.newContext({
    viewport: { width: 320, height: 720 },
    deviceScaleFactor: 2,
    serviceWorkers: 'block'
  })
  const smallPage = await smallContext.newPage()
  await smallPage.goto(BASE)
  await smallPage.getByRole('button', { name: 'Try the demo' }).click()
  await smallPage.getByRole('heading', { name: 'Badges' }).waitFor({ timeout: 10_000 })
  await smallPage.screenshot({ path: `${OUT}/17-home-320.png`, fullPage: true })
  console.log('captured 17-home-320')
  await smallContext.close()

  await browser.close()
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
