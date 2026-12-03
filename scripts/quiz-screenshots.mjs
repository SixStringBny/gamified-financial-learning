const VARIANTS = [
  { width: 390, height: 844, dpr: 2, theme: 'light' },
  { width: 390, height: 844, dpr: 2, theme: 'dark' },
  { width: 1280, height: 800, dpr: 1, theme: 'light' },
  { width: 1280, height: 800, dpr: 1, theme: 'dark' }
]

async function loginDemo(page, base) {
  await page.goto(`${base}/#/login`)
  await page.getByRole('button', { name: 'Try the demo' }).click()
  await page.getByRole('heading', { name: 'Hi, demo' }).waitFor({ timeout: 10_000 })
}

async function captureGeneralKnowledge(page, base, out, variant) {
  const suffix = `${variant.width}-${variant.theme}`
  await page.goto(`${base}/#/play/general-knowledge`)
  const gotIt = page.getByRole('button', { name: 'Got it' })
  await gotIt.waitFor({ timeout: 10_000 })
  await gotIt.click()
  await page.getByText('Question 1 of 10').waitFor({ timeout: 10_000 })
  await page.waitForTimeout(150)
  await page.mouse.move(0, 0)
  await page.screenshot({ path: `${out}/quiz-gk-question-${suffix}.png` })

  await page.locator('.option').first().click()
  await page.locator('.feedback').waitFor()
  await page.waitForTimeout(150)
  await page.mouse.move(0, 0)
  await page.screenshot({ path: `${out}/quiz-gk-answer-${suffix}.png` })

  for (let step = 0; step < 9; step += 1) {
    await page.getByRole('button', { name: 'Next question' }).click()
    await page.locator('.option').first().click()
    await page.waitForTimeout(60)
  }
  await page.getByRole('button', { name: 'See results' }).click()
  await page.getByText('General Knowledge complete').waitFor({ timeout: 10_000 })
  await page.waitForTimeout(500)
  await page.mouse.move(0, 0)
  await page.screenshot({ path: `${out}/quiz-gk-result-${suffix}.png` })
}

async function captureQuickTimeChoice(page, base, out, variant) {
  const suffix = `${variant.width}-${variant.theme}`
  await page.goto(`${base}/#/play/quick-time-choice`)
  const gotIt = page.getByRole('button', { name: 'Got it' })
  await gotIt.waitFor({ timeout: 10_000 })
  await gotIt.click()
  await page.getByText('Question 1 of 10').waitFor({ timeout: 10_000 })
  await page.waitForTimeout(10_200)
  await page.mouse.move(0, 0)
  await page.screenshot({ path: `${out}/quiz-qtc-urgent-${suffix}.png` })
  await page.getByText("Time's up").waitFor({ timeout: 8_000 })
  await page.mouse.move(0, 0)
  await page.screenshot({ path: `${out}/quiz-qtc-timeout-${suffix}.png` })
}

/**
 * Captures the question, answer, result, urgent and timeout states at 390 and
 * 1280 in both themes. Called from scripts/screenshots.mjs.
 */
export async function captureQuizStates(browser, { base, out }) {
  for (const variant of VARIANTS) {
    const context = await browser.newContext({
      viewport: { width: variant.width, height: variant.height },
      deviceScaleFactor: variant.dpr,
      reducedMotion: 'reduce',
      serviceWorkers: 'block'
    })
    await context.addInitScript((theme) => {
      localStorage.setItem(
        'coinquest:v1:prefs',
        JSON.stringify({ sound: true, theme, reduceMotion: false })
      )
    }, variant.theme)
    const page = await context.newPage()
    await loginDemo(page, base)
    await captureGeneralKnowledge(page, base, out, variant)
    await captureQuickTimeChoice(page, base, out, variant)
    console.log(`captured quiz states ${variant.width} ${variant.theme}`)
    await context.close()
  }

  const reduced = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    reducedMotion: 'reduce',
      serviceWorkers: 'block'
  })
  await reduced.addInitScript(() => {
    localStorage.setItem(
      'coinquest:v1:prefs',
      JSON.stringify({ sound: true, theme: 'light', reduceMotion: true })
    )
  })
  const reducedPage = await reduced.newPage()
  await loginDemo(reducedPage, base)
  await reducedPage.goto(`${base}/#/play/general-knowledge`)
  const gotIt = reducedPage.getByRole('button', { name: 'Got it' })
  await gotIt.waitFor({ timeout: 10_000 })
  await gotIt.click()
  await reducedPage.getByText('Question 1 of 10').waitFor({ timeout: 10_000 })
  await reducedPage.waitForTimeout(150)
  await reducedPage.mouse.move(0, 0)
  await reducedPage.screenshot({ path: `${out}/quiz-gk-question-390-reduced.png` })
  console.log('captured quiz reduced motion')
  await reduced.close()

  for (const theme of ['light', 'dark']) {
    const narrow = await browser.newContext({
      viewport: { width: 320, height: 720 },
      deviceScaleFactor: 2,
      reducedMotion: 'reduce',
      serviceWorkers: 'block'
    })
    await narrow.addInitScript((value) => {
      localStorage.setItem(
        'coinquest:v1:prefs',
        JSON.stringify({ sound: true, theme: value, reduceMotion: false })
      )
    }, theme)
    const narrowPage = await narrow.newPage()
    await loginDemo(narrowPage, base)
    await narrowPage.goto(`${base}/#/play/general-knowledge`)
    const narrowGotIt = narrowPage.getByRole('button', { name: 'Got it' })
    await narrowGotIt.waitFor({ timeout: 10_000 })
    await narrowGotIt.click()
    await narrowPage.getByText('Question 1 of 10').waitFor({ timeout: 10_000 })
    await narrowPage.waitForTimeout(150)
    const overflow = await narrowPage.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    )
    console.log(`quiz 320 ${theme} overflow ${overflow}`)
    await narrowPage.mouse.move(0, 0)
    await narrowPage.screenshot({ path: `${out}/quiz-gk-question-320-${theme}.png` })
    await narrow.close()
  }
}
