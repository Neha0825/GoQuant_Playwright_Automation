const {test, expect} = require('@playwright/test')
const data = require('../utils/testData');

test('Fill Profile Additional Info and save', async({page})=>{
    await page.goto('https://buggy.justtestit.org/')
    await page.fill('input[placeholder="Login"]', data.USERNAME);
    await page.fill('input[type="password"]', data.PASSWORD)
    await page.click("//button[normalize-space()='Login']")
    await page.click("//a[@href='/profile']");
    await page.waitForTimeout(5000);

    const pageURL = page.url();
    console.log('Page URL is :', pageURL);
    await expect(page).toHaveURL('https://buggy.justtestit.org/profile');

    await page.fill("//label[normalize-space()='Gender']/following::input[1]", 'Female');
    await page.fill("//label[normalize-space()='Age']/following::input[1]", '23');
    await page.fill("//label[normalize-space()='Address']/following::textarea[1]", 'Gurgaon, India');
    await page.fill("//label[normalize-space()='Phone']/following::input[1]", '9876543210');
    await page.selectOption("//label[normalize-space()='Hobby']/following::select[1]", { label: 'Reading' });

    await page.click('//button') 

   const message = page.locator("//div[@class='result alert alert-success hidden-md-down']");
   await expect(message).toBeVisible();
   const msgText = (await message.textContent() || '').trim();
   console.log('Message :', msgText);
   await expect(message).toHaveText(/The profile has been saved successful/i);

})