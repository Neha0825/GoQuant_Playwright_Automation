const { test, expect } = require('@playwright/test');

const unique = () => Math.random().toString(36).slice(2, 8);

test('User registration ', async ({ page }) => {
  const username = `Test2508`;        
  const password = 'Thursday@25';

  await page.goto('https://buggy.justtestit.org/');
  await page.getByRole('link', { name: 'Register' }).first().click();
  await expect(page).toHaveURL('https://buggy.justtestit.org/register');

  await page.fill('#username', 'Test2508');
  await page.fill('#firstName', 'Test');
  await page.fill('#lastName', 'QA');
  await page.fill('#password', 'Thursday@25');
  await page.fill('#confirmPassword', 'Thursday@25');

  // Better than waitForSelector:
  const registerBtn = page.getByRole('button', { name: 'Register' });
  await expect(registerBtn).toBeEnabled();
  await registerBtn.click();

  // ✅ Assert success
  await expect(page.locator('.result')).toContainText(/Registration is successful/i);
});
