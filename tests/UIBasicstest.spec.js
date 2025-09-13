const {test, expect} = require('@playwright/test'); 

test('Buggy Cars Rating', async ({page})=>
{
    await page.goto('https://buggy.justtestit.org/');

    const pageTitile = await page.title();
    console.log('Page Title is :' , pageTitile);

    await expect(page).toHaveTitle('Buggy Cars Rating');

    const pageURL = page.url();
    console.log('Page URL is :', pageURL);

    await expect(page).toHaveURL('https://buggy.justtestit.org/');
    
});