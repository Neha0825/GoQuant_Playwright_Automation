const {test, expect} = require('@playwright/test')
test.use({ storageState: undefined });

test('Login and Logout' , async({page})=>{
    await page.goto('https://buggy.justtestit.org/');
    
    await page.fill('input[placeholder="Login"]', 'Test2508');
    await page.fill('input[type="password"]', 'Thursday@25');

    await page.click("//button[normalize-space()='Login']");
    const profilelink = page.locator("//a[normalize-space()='Profile']")
    await expect(profilelink).toBeVisible()


    await page.click("//a[normalize-space()='Logout']")
    const loginField = page.locator("input[placeholder='Login']")
    await expect(loginField).toBeVisible()

});

test('Login fails with wrong password', async ({ page }) => {
  await page.goto('https://buggy.justtestit.org/');

  await page.fill('input[placeholder="Login"]', 'Test2508');
  await page.fill('input[type="Password"]', 'WrongPass@1');
  await page.click("//button[normalize-space()='Login']");

  // Assert error message
  const errorMsg = page.locator("span.label.label-warning");
  await expect(errorMsg).toContainText(/Invalid username/i)
});