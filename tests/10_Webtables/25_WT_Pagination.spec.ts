import { test, expect } from '@playwright/test';

test('Verify the TestCase', async ({ page }) => {
    await page.goto('https://app.thetestingacademy.com/playwright/webtable');

    let name :string = 'Luca Greco';
    let row;
    while(true)
    {
       //const nextBtn = page.getByRole('button',{name:"Next",exact : true});
      row = page.locator('#employees-table tr').filter({hasText : name});

       if(await row.count())
       {
          break;
       }

       const nextBtn = page.getByTestId('next-page');
       if(await nextBtn.isDisabled)
        {
             throw new Error("Row not found!");
        }
        await nextBtn.click();

    }

    const email = await row.locator('td[data-col="email"]').innerText();
    const country = await row.locator('td[data-col="country"]').innerText();

    console.log(email, country);
    await page.pause();

});
