import { test, expect, Locator } from '@playwright/test';

const url = "https://app.thetestingacademy.com/playwright/widgets/svg";

test('Verify the SVG Element', async ({ page }) => {

    await page.goto(url);
    const circleShape : Locator = page.locator('#circle-blue');
    await circleShape.click();

    const output= await page.locator('#shapes-output').innerText();
    expect(output).toContain('Blue circle');
    console.log(output);
   // await page.pause();

});