const VIEWPORTS = [
  ['320-light', 320, 720, 'light', false],
  ['320-dark', 320, 720, 'dark', false],
  ['390-light', 390, 844, 'light', false],
  ['390-dark', 390, 844, 'dark', false],
  ['1280-light', 1280, 800, 'light', false],
  ['1280-dark', 1280, 800, 'dark', false],
  ['390-reduced', 390, 844, 'light', true]
]

async function openBudgetMap(page, base, theme, reduceMotion) {
  await page.addInitScript(
    ({ theme: value, reduceMotion: reduce }) => {
      localStorage.setItem(
        'coinquest:v1:prefs',
        JSON.stringify({ sound: true, theme: value, reduceMotion: reduce })
      )
    },
    { theme, reduceMotion }
  )
  await page.goto(base)
  await page.getByRole('button', { name: 'Try the demo' }).click()
  await page.getByRole('heading', { name: 'Hi, demo' }).waitFor({ timeout: 10_000 })
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Play' }).click()
  await page.getByRole('heading', { name: 'Choose a game' }).waitFor()
  await page.getByRole('link', { name: /Budget Testing/ }).click()
  await page.getByRole('heading', { name: 'Level 13 · Getting Around' }).waitFor({ timeout: 10_000 })
}

/**
 * Capture the budget map, level, validation, filled and result states in the
 * P4 matrix. Each combination starts from a fresh demo account.
 */
export async function captureBudgetStates(browser, { base, out }) {
  for (const [label, width, height, theme, reduceMotion] of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: width === 1280 ? 1 : 2,
      reducedMotion: 'reduce',
      serviceWorkers: 'block'
    })
    const page = await context.newPage()
    await openBudgetMap(page, base, theme, reduceMotion)

    await page.screenshot({ path: `${out}/budget-map-${label}.png`, fullPage: true })
    console.log(`captured budget-map-${label}`)

    await page.getByRole('button', { name: /^Level 13, Getting Around/ }).click()
    await page.getByRole('button', { name: 'Got it' }).click()
    await page.waitForTimeout(150)
    await page.screenshot({ path: `${out}/budget-level-${label}.png`, fullPage: true })
    console.log(`captured budget-level-${label}`)

    await page.getByRole('button', { name: 'Save R100' }).click()
    await page.getByRole('alert').waitFor()
    await page.waitForTimeout(120)
    await page.screenshot({ path: `${out}/budget-error-${label}.png`, fullPage: true })
    console.log(`captured budget-error-${label}`)

    await page.getByRole('button', { name: 'Assign all remaining money to Savings' }).click()
    await page.screenshot({ path: `${out}/budget-filled-${label}.png`, fullPage: true })
    console.log(`captured budget-filled-${label}`)

    await page.getByRole('button', { name: 'Save R100' }).click()
    await page.getByText('Level cleared!').waitFor()
    await page.screenshot({ path: `${out}/budget-result-${label}.png`, fullPage: true })
    console.log(`captured budget-result-${label}`)

    await context.close()
  }
}
