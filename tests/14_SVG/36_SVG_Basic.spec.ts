import { test, expect, Locator } from '@playwright/test';

const url = "https://www.flipkart.com/search";

test('Verify the SVG Element', async ({ page }) => {

    await page.goto(url);
    await page.locator("input[name='q']").fill("macmini");
    const svgEle : Locator = await page.locator('svg');
    svgEle.first().click();

    await page.waitForTimeout(5000);

    const titleResults : Locator = await page.locator("//div[contains(@data-id,'CPU') or contains(@data-id,'COM') or contains(@data-id,'ACC') or contains(@data-id,'MPC')]/div/a[2]");
    for(let i =0; i< await titleResults.count(); i++)
    {
            const title : string |null = await titleResults.nth(i).textContent();
            console.log(title);
    }

   // await page.pause();

});