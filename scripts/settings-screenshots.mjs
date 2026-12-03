const VIEWPORTS = [
  ['320-light', 320, 720, 'light', false],
  ['320-dark', 320, 720, 'dark', false],
  ['390-dark', 390, 844, 'dark', false],
  ['1280-light', 1280, 800, 'light', false],
  ['1280-dark', 1280, 800, 'dark', false],
  ['390-reduced', 390, 844, 'light', true]
]

async function openSettings(page, base, theme, reduceMotion) {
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
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Settings' }).click()
  await page.getByRole('heading', { name: 'Settings' }).waitFor()
}

/**
 * Capture the Settings page across the P5 viewport and theme matrix, plus one
 * sheet at 320px and the default 390px light capture used by the README run.
 */
export async function captureSettingsStates(browser, { base, out }) {
  for (const [label, width, height, theme, reduceMotion] of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: width === 1280 ? 1 : 2,
      reducedMotion: 'reduce',
      serviceWorkers: 'block'
    })
    const page = await context.newPage()
    await openSettings(page, base, theme, reduceMotion)
    await page.screenshot({ path: `${out}/settings-${label}.png`, fullPage: true })
    console.log(`captured settings-${label}`)
    await context.close()
  }

  const standardContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    reducedMotion: 'reduce',
      serviceWorkers: 'block'
  })
  const standardPage = await standardContext.newPage()
  await openSettings(standardPage, base, 'light', false)
  await standardPage.screenshot({ path: `${out}/07-settings.png`, fullPage: true })
  console.log('captured 07-settings')
  await standardContext.close()

  const sheetContext = await browser.newContext({
    viewport: { width: 320, height: 720 },
    deviceScaleFactor: 2,
    reducedMotion: 'reduce',
      serviceWorkers: 'block'
  })
  const sheetPage = await sheetContext.newPage()
  await openSettings(sheetPage, base, 'light', false)
  await sheetPage.getByRole('button', { name: /Username/ }).click()
  await sheetPage.getByRole('dialog', { name: 'Edit username' }).waitFor()
  await sheetPage.waitForTimeout(350)
  await sheetPage.screenshot({ path: `${out}/settings-sheet-320-light.png` })
  console.log('captured settings-sheet-320-light')
  await sheetContext.close()
}
