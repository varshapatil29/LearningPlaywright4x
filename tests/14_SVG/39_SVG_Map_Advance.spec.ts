import { test, expect, Locator } from '@playwright/test';

const url = "https://simplemaps.com/svg/country/in";

test('Verify the SVG Map Element', async ({ page }) => {

    await page.goto(url);

    const states = await page.locator("//div[@id='admin1_map_inner']/*[name()='svg']/*[name()='path']").all();

     for (const state of states)
     {
        console.log(await state.getAttribute("class"));
        const classOfState = await state.getAttribute('class');

        if(classOfState?.includes("INTR"))
        {
            state.click();
        }
     }



});