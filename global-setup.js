// global-setup.js
import { chromium } from '@playwright/test';
import data from './utils/testData.js'; // { USERNAME, PASSWORD }

export default async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto('https://buggy.justtestit.org/');
  await page.fill('input[placeholder="Login"]', data.USERNAME);
  await page.fill('input[type="password"]', data.PASSWORD);
  await page.getByRole('button', { name: /Login/i }).click();

  // proof of login
  await page.getByRole('link', { name: 'Profile' }).waitFor();

  // save session for all tests
  await page.context().storageState({ path: 'storageState.json' });
  await browser.close();
};
