const {test, expect} = require('@playwright/test')
const data = require('../utils/testData');

test('Vote Verification ', async({page})=>{
    await page.goto('https://buggy.justtestit.org/')
    await page.fill('input[placeholder="Login"]', data.USERNAME)
    await page.fill('input[type="password"]', data.PASSWORD)
    await page.click("//button[normalize-space()='Login']");
    await page.click("//a[@href='/overall']");
    await page.click("//a[.//img[@title='Lamborghini Reventón']]")
    

    //await page.fill('#comment', 'Hii, I am Automation Tester')
    //await page.click('//button')
    //await expect(page.getByText('Thank you for your vote!', { exact: true })).toBeVisible();
    //await page.waitForTimeout(5000);
    const commentSection = page.locator("//table[contains(@class,'table')]//tbody");
    await page.evaluate(() => window.scrollBy(0, 800));
    await expect(commentSection).toBeVisible()

    const topCommentCell = page.locator('table tbody tr').first().locator('td').nth(2);
    await expect(topCommentCell).toBeVisible();
    const topComment = (await topCommentCell.textContent() || '').trim();
    console.log('Top comment:', topComment);
    //await page.waitForTimeout(5000);
})