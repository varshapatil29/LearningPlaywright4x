import { test, expect, Locator } from '@playwright/test';

const url = "https://simplemaps.com/svg/country/in";

test('Verify the SVG Map Element', async ({ page }) => {

    await page.goto(url);

    let allStates = await page.locator('path').all();

    for (const state of allStates) {
        console.log(await state.getAttribute("class"));
        const className = await state.getAttribute('class');

        if (className) {
            console.log(className);

            if (className.endsWith("UP")) {
                await state.click();
                console.log("Clicked on UP State Map");
            }
        }
    }

});