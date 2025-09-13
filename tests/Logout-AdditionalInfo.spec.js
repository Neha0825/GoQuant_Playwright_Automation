
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const data = require('../utils/testData');

async function settle(page) {
  await page.waitForLoadState('domcontentloaded');
  await page.waitForLoadState('networkidle').catch(() => {});
  const spinner = page.locator(".fa-spinner, .spinner, [class*='loading']");
  await spinner.first().waitFor({ state: 'hidden', timeout: 3000 }).catch(() => {});
}

test('Logout  capture proof & assert', async ({ page }, testInfo) => {
  // 1) Login
  await page.goto('https://buggy.justtestit.org/');
  await page.fill('input[placeholder="Login"]', data.USERNAME);
  await page.fill('input[type="password"]', data.PASSWORD);
  await page.click("//button[normalize-space()='Login']")
  
  await page.click("//a[@href='/profile']");
  const pageURL = page.url();
  console.log('Page URL is :', pageURL);
  await expect(page).toHaveURL('https://buggy.justtestit.org/profile');

  
  await page.getByRole('link', { name: 'Logout' }).click();

  
  await settle(page);
  const loginBox = page.locator('input[placeholder="Login"]');
  const addlHdr  = page.locator("//h3[normalize-space()='Additional Info']");

  await Promise.race([
    loginBox.waitFor({ state: 'visible', timeout: 8000 }).catch(() => {}),
    addlHdr.first().waitFor({ state: 'visible', timeout: 8000 }).catch(() => {}),
  ]);

  
  await page.setViewportSize({ width: 1600, height: 900 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(150);

  fs.mkdirSync('screenshots', { recursive: true });
  const bugVisible = (await addlHdr.count()) > 0 && (await addlHdr.first().isVisible());
  const name = bugVisible ? 'after-logout-stale-profile-visible' : 'after-logout-logged-out';
  const file = `screenshots/${name}-${Date.now()}.png`;
  await page.screenshot({ path: file, fullPage: false });
  await testInfo.attach(name, { path: file, contentType: 'image/png' });
  console.log('Saved screenshot:', file);

  test.fail(true, 'Known bug: profile visible after logout');
  await expect(addlHdr).toHaveCount(0);
  await expect(loginBox).toBeVisible();
});
