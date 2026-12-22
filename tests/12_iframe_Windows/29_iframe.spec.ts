
import { test, expect, FrameLocator } from '@playwright/test';

test('Verify frame on Webpage', async ({ page }) => {

    await page.goto('https://app.thetestingacademy.com/playwright/frames/');

    // Locate iframe
    let vehicleFrame: FrameLocator = page.frameLocator('#frame-one');

    // Fill vehicle details
    await vehicleFrame.locator('#RESULT_TextField-1').fill('Hyundai i10');

    await vehicleFrame.locator('#RESULT_TextField-2').fill('Varsha Patil');

    await vehicleFrame.locator('#RESULT_TextField-3').fill('2020');

    // Select vehicle type
    await vehicleFrame.locator('#RESULT_RadioButton-1').selectOption('Hatchback');

    // Fill price and description
    await vehicleFrame.locator('#RESULT_TextField-4').fill('2000');

    await vehicleFrame.locator('#RESULT_TextArea-1').fill('Amazing car with amazing family');

    // Submit registration
    await vehicleFrame.getByText('Submit registration', { exact: true }).click();

    // Capture output
    let output = await vehicleFrame.locator('#vehicle-output').innerText();

    console.log('Vehicle Registration Output:', output);

   //  await page.pause();

});
