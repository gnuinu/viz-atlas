import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium, expect } from '@playwright/test'

// Use the deployed demo by default, or pass a local preview URL as the first argument.
const baseUrl = process.argv[2] ?? 'https://www.gnuinu.com/viz-atlas/'
const output = new URL('../docs/images/', import.meta.url)
await mkdir(output, { recursive: true })
const browser = await chromium.launch(process.env.PW_CHROME ? { channel: 'chrome' } : {})
try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1.5,
    colorScheme: 'light',
    reducedMotion: 'reduce',
  })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  const capture = async (
    name,
    query = '',
    { dark = false, selector, endAt, language = 'ko' } = {},
  ) => {
    await page.emulateMedia({ colorScheme: dark ? 'dark' : 'light' })
    const url = new URL(query, baseUrl)
    url.searchParams.set('lang', language)
    await page.goto(url.href)
    await expect(page.locator('html')).toHaveAttribute('lang', language)
    await expect(page.locator('html')).toHaveAttribute('data-theme', dark ? 'dark' : 'light')
    // Links with conditions open below the cover, so return to the top before measuring.
    await page.evaluate(() => scrollTo(0, 0))
    await expect(page.locator('main h1')).toBeVisible()
    await page.evaluate(() => document.fonts.ready)
    await page
      .locator('img')
      .evaluateAll((images) => Promise.all(images.map((image) => image.decode())))
    // Frame the opening viewport or chart group at a complete card boundary.
    const last = endAt && page.locator(endAt)
    let clip
    if (last) {
      await expect(last).toBeVisible()
      const bottom = await last.evaluate((el) =>
        Math.ceil(el.getBoundingClientRect().bottom + scrollY),
      )
      if (selector) {
        const first = page.locator(selector)
        const bounds = await first.boundingBox()
        clip = { ...bounds, height: bottom - bounds.y }
      } else {
        await page.setViewportSize({ width: page.viewportSize().width, height: bottom + 8 })
        // Chrome can return a tiled frame when captured right after a resize.
        await page.waitForTimeout(400)
      }
    }
    const target = selector && !clip ? page.locator(selector) : page
    await target.screenshot({
      path: fileURLToPath(new URL(`${name}.png`, output)),
      animations: 'disabled',
      ...(clip ? { clip, fullPage: true } : {}),
    })
    console.log(`Captured ${name}.png`)
  }
  await capture('prediction-lab', '?scenario=equipment&view=diagnostics', { endAt: '.metric-grid' })
  await capture('prediction-lab-en', '?scenario=equipment&view=diagnostics', {
    language: 'en',
    endAt: '.metric-grid',
  })
  await capture('conditional-comparison', '?scenario=equipment&view=comparison', {
    selector: '#analysis-panel .section-intro',
    endAt: '.comparison-grid',
  })
  await capture('interval-calibration', '?scenario=overconfident&view=uncertainty', {
    selector: '.calibration-card',
  })
  await capture('visualization-library', '#patterns', { selector: '.pattern-grid' })
  await capture('dark-mode', '?scenario=equipment&view=diagnostics', {
    dark: true,
    selector: '#analysis-panel .chart-grid:first-child',
  })
  await page.setViewportSize({ width: 390, height: 844 })
  await capture('mobile', '?scenario=equipment&view=diagnostics', { endAt: '.atlas-cover' })
  await capture('mobile-en', '?scenario=equipment&view=diagnostics', {
    language: 'en',
    endAt: '.atlas-cover',
  })
  if (errors.length) throw new Error(errors.join('\n'))
} finally {
  await browser.close()
}
