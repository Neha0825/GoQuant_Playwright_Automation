const { test } = require('@playwright/test');
const fs = require('fs');

test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    fs.mkdirSync('screenshots', { recursive: true });
    const file = `screenshots/failure-${Date.now()}.png`;
    await page.screenshot({ path: file, fullPage: true });
    await testInfo.attach('failure-screenshot', { path: file, contentType: 'image/png' });
  }
});
