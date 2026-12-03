import { chromium } from '@playwright/test'
import { mkdir } from 'node:fs/promises'
import { captureBudgetStates } from './budget-screenshots.mjs'
import { captureQuizStates } from './quiz-screenshots.mjs'
import { captureSettingsStates } from './settings-screenshots.mjs'

const BASE = process.env.BASE_URL ?? 'http://127.0.0.1:4173'
const OUT = 'screenshots'
const HOME_NAME = 'Hi, demo'

async function main() {
  await mkdir(OUT, { recursive: true })
  const browser = await chromium.launch({ channel: 'chromium' })
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    reducedMotion: 'reduce',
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

  const setTheme = async (theme) => {
    await page.evaluate((value) => {
      localStorage.setItem(
        'coinquest:v1:prefs',
        JSON.stringify({ sound: true, theme: value, reduceMotion: false })
      )
    }, theme)
    await page.reload()
    await page.getByRole('heading', { name: HOME_NAME }).waitFor({ timeout: 10_000 })
    await page.waitForTimeout(200)
  }

  await page.goto(BASE)
  await page.waitForTimeout(350)
  await shot('00-splash')
  await page.getByRole('heading', { name: 'Welcome back' }).waitFor({ timeout: 10_000 })
  await shot('01-login')

  await page.goto(`${BASE}/#/signup`)
  await page.getByRole('heading', { name: 'Create your account' }).waitFor()
  await shot('02-signup')

  await page.goto(`${BASE}/#/login`)
  await page.getByRole('button', { name: 'Try the demo' }).click()
  await page.getByRole('heading', { name: HOME_NAME }).waitFor({ timeout: 10_000 })
  await shot('03-home', true)

  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Play' }).click()
  await page.getByRole('heading', { name: 'Choose a game' }).waitFor()
  await shot('04-play')

  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Home' }).click()
  await page.getByRole('heading', { name: HOME_NAME }).waitFor()
  await page.getByRole('button', { name: /Profile menu/ }).click()
  await page.waitForTimeout(400)
  await shot('05-profile-menu')
  await page.keyboard.press('Escape')

  await page.getByRole('button', { name: /Getting Started!, earned/ }).click()
  await page.getByRole('heading', { name: 'Getting Started!' }).waitFor()
  await shot('06-badge-earned', true)
  await page.getByRole('link', { name: 'Back to home' }).click()

  await page.getByRole('button', { name: /Profile menu/ }).click()
  await page.getByRole('button', { name: /Settings/ }).click()
  await page.getByRole('heading', { name: 'Settings' }).waitFor()
  await shot('07-settings', true)

  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Play' }).click()
  await page.getByRole('link', { name: /General Knowledge/ }).click()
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

  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Play' }).click()
  await page.getByRole('link', { name: /Quick Time Choice/ }).click()
  await page.getByRole('button', { name: 'Got it' }).waitFor({ timeout: 5_000 })
  await page.getByRole('button', { name: 'Got it' }).click()
  await shot('11-qtc-question')

  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Play' }).click()
  await page.getByRole('link', { name: /Budget Testing/ }).click()
  await page.getByRole('heading', { name: 'Level 13 · Getting Around' }).waitFor()
  await shot('12-budget-map', true)

  await page.getByRole('button', { name: /^Level 13, Getting Around/ }).click()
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
    reducedMotion: 'reduce',
      serviceWorkers: 'block'
  })
  const emptyPage = await emptyContext.newPage()
  await emptyPage.goto(`${BASE}/#/signup`)
  await emptyPage.getByRole('heading', { name: 'Create your account' }).waitFor()
  await emptyPage.getByLabel('Username').fill('Mpho_22')
  await emptyPage.getByLabel('Password', { exact: true }).fill('secret1')
  await emptyPage.getByLabel('Confirm password').fill('secret1')
  await emptyPage.getByRole('button', { name: 'Create account' }).click()
  await emptyPage.getByRole('heading', { name: 'Hi, Mpho_22' }).waitFor({ timeout: 10_000 })
  await emptyPage.screenshot({ path: `${OUT}/16-home-empty.png`, fullPage: true })
  console.log('captured 16-home-empty')
  await emptyContext.close()

  const smallContext = await browser.newContext({
    viewport: { width: 320, height: 720 },
    deviceScaleFactor: 2,
    reducedMotion: 'reduce',
      serviceWorkers: 'block'
  })
  const smallPage = await smallContext.newPage()
  await smallPage.goto(BASE)
  await smallPage.getByRole('button', { name: 'Try the demo' }).click()
  await smallPage.getByRole('heading', { name: HOME_NAME }).waitFor({ timeout: 10_000 })
  await smallPage.screenshot({ path: `${OUT}/17-home-320.png`, fullPage: true })
  console.log('captured 17-home-320')
  await smallContext.close()

  // Dark and desktop views for the shell/home matrix.
  for (const [name, width, height, theme] of [
    ['18-home-dark-390', 390, 844, 'dark'],
    ['19-home-dark-1280', 1280, 800, 'dark'],
    ['20-home-light-1280', 1280, 800, 'light'],
    ['21-home-dark-320', 320, 720, 'dark']
  ]) {
    const viewportContext = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: width === 320 || width === 390 ? 2 : 1,
      reducedMotion: 'reduce',
      serviceWorkers: 'block'
    })
    const viewportPage = await viewportContext.newPage()
    await viewportPage.goto(BASE)
    await viewportPage.getByRole('button', { name: 'Try the demo' }).click()
    await viewportPage.getByRole('heading', { name: HOME_NAME }).waitFor({ timeout: 10_000 })
    await viewportPage.evaluate((value) => {
      localStorage.setItem(
        'coinquest:v1:prefs',
        JSON.stringify({ sound: true, theme: value, reduceMotion: false })
      )
    }, theme)
    await viewportPage.reload()
    await viewportPage.getByRole('heading', { name: HOME_NAME }).waitFor({ timeout: 10_000 })
    await viewportPage.waitForTimeout(200)
    await viewportPage.screenshot({ path: `${OUT}/${name}.png`, fullPage: true })
    console.log(`captured ${name}`)
    await viewportContext.close()
  }

  const playContext = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    reducedMotion: 'reduce',
      serviceWorkers: 'block'
  })
  const playPage = await playContext.newPage()
  await playPage.goto(BASE)
  await playPage.getByRole('button', { name: 'Try the demo' }).click()
  await playPage.getByRole('heading', { name: HOME_NAME }).waitFor({ timeout: 10_000 })
  await playPage.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Play' }).click()
  await playPage.getByRole('heading', { name: 'Choose a game' }).waitFor()
  await playPage.screenshot({ path: `${OUT}/32-play-1280.png` })
  console.log('captured 32-play-1280')
  await playContext.close()

  // Authentication matrix: 390 and 1280, light and dark.
  for (const [label, width, height, theme] of [
    ['22-login-dark-390', 390, 844, 'dark'],
    ['23-login-1280', 1280, 800, 'light'],
    ['24-login-dark-1280', 1280, 800, 'dark']
  ]) {
    const authContext = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: width === 1280 ? 1 : 2,
      reducedMotion: 'reduce',
      serviceWorkers: 'block'
    })
    const authPage = await authContext.newPage()
    await authPage.addInitScript((value) => {
      localStorage.setItem(
        'coinquest:v1:prefs',
        JSON.stringify({ sound: true, theme: value, reduceMotion: false })
      )
    }, theme)
    await authPage.goto(`${BASE}/#/login`)
    await authPage.getByRole('heading', { name: 'Welcome back' }).waitFor()
    await authPage.screenshot({ path: `${OUT}/${label}.png` })
    console.log(`captured ${label}`)

    const signupLabel = label.replace('login', 'signup')
    await authPage.goto(`${BASE}/#/signup`)
    await authPage.getByRole('heading', { name: 'Create your account' }).waitFor()
    await authPage.screenshot({ path: `${OUT}/${signupLabel}.png` })
    console.log(`captured ${signupLabel}`)
    await authContext.close()
  }

  const errorContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    reducedMotion: 'reduce',
      serviceWorkers: 'block'
  })
  const errorPage = await errorContext.newPage()
  await errorPage.goto(`${BASE}/#/login`)
  await errorPage.getByLabel('Username').fill('demo')
  await errorPage.getByLabel('Password', { exact: true }).fill('not-the-password')
  await errorPage.getByRole('button', { name: 'Sign in' }).click()
  await errorPage.getByRole('alert').waitFor()
  await errorPage.waitForTimeout(150)
  await errorPage.screenshot({ path: `${OUT}/25-login-error.png` })
  console.log('captured 25-login-error')
  await errorContext.close()

  const loadingContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    reducedMotion: 'reduce',
      serviceWorkers: 'block'
  })
  const loadingPage = await loadingContext.newPage()
  await loadingPage.addInitScript(() => {
    const original = crypto.subtle.deriveBits.bind(crypto.subtle)
    // Slow the local hash just enough to capture the real loading state.
    crypto.subtle.deriveBits = async (...args) => {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      return original(...args)
    }
  })
  await loadingPage.goto(`${BASE}/#/login`)
  await loadingPage.getByRole('heading', { name: 'Welcome back' }).waitFor()
  await loadingPage.getByLabel('Username').fill('demo')
  await loadingPage.getByLabel('Password', { exact: true }).fill('demo123')
  await loadingPage.getByRole('button', { name: 'Sign in' }).click({ noWaitAfter: true })
  await loadingPage.getByRole('button', { name: 'Signing in…' }).waitFor({ timeout: 5_000 })
  await loadingPage.screenshot({ path: `${OUT}/26-login-loading.png` })
  console.log('captured 26-login-loading')
  await loadingContext.close()

  await captureQuizStates(browser, { base: BASE, out: OUT })
  await captureBudgetStates(browser, { base: BASE, out: OUT })
  await captureSettingsStates(browser, { base: BASE, out: OUT })

  await browser.close()
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
