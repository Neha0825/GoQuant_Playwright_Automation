const { test, expect } = require('@playwright/test');
const data = require('../utils/testData');
const fs = require('fs');

test('Long comment appears and UI break captured', async ({ page }, testInfo) => {
  // Login
  await page.goto('https://buggy.justtestit.org/');
  await page.fill('input[placeholder="Login"]', data.USERNAME);
  await page.fill('input[type="password"]', data.PASSWORD);
  await page.click("//button[normalize-space()='Login']");

  // Go to Pagani Zonda
  await page.click("//a[@href='/overall']");
  await page.click("//img[@title='Pagani Zonda']");

  // Long  comment 
  const comment = 'X'.repeat(200); // ~1500 chars
  await page.fill('#comment', comment);
  await page.click('//button') // robust vote click

  // Ensure vote accepted
  await expect(page.getByText(/Thank you for your vote!/i)).toBeVisible();

  // Verify comment shows in the table (partial match is fine)
  const snippet = comment.slice(0, 60);
  await expect(page.locator('table tbody')).toContainText(snippet, { timeout: 10000 });

  //  UI break detection (after comment is visible) 
  const ui = await page.evaluate(() => {
    const hasHScroll =
    document.documentElement.scrollWidth > document.documentElement.clientWidth;
    const table = document.querySelector('table');
    const vw = document.documentElement.clientWidth;
    const tableOverflow = table ? table.scrollWidth > vw : false;
    return { hasHScroll, tableOverflow, broken: hasHScroll || tableOverflow };
  });

  if (ui.broken) {
    fs.mkdirSync('screenshots', { recursive: true });
    const file = `screenshots/ui-break-${Date.now()}.png`;
    await page.screenshot({ path: file, fullPage: true });
    await testInfo.attach('ui-break-screenshot', { path: file, contentType: 'image/png' });
    console.log('UI BREAK detected:', ui, 'Screenshot:', file);
  } else {
    console.log('UI OK:', ui);
  }
});
