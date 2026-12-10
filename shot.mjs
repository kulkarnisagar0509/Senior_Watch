import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
page.on('console', (m) => { if (m.type() === 'error') console.error('CONSOLE', m.text()) })
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })

// Scroll the Courses & Workshops section into view
const heading = await page.locator('h2', { hasText: 'Courses & Workshops' }).first()
await heading.scrollIntoViewIfNeeded()
await page.waitForTimeout(1200)

// Screenshot the section element only
const section = heading.locator('xpath=ancestor::section').first()
await section.screenshot({ path: 'shot-courses.png' })

// Also a wider context shot
await page.screenshot({ path: 'shot-full.png', fullPage: false })

await browser.close()
console.log('done')