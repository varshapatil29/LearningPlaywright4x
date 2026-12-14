import{test, expect} from '@playwright/test';

test.use({
     screenshot : 'on',
     video : 'off',
     trace : 'on'
     });

test('Verify Login functionality on BrowserStack demo page', async ({page}) =>
{
     await page.goto("https://bstackdemo.com/signin");

     await test.step("Step 1 : Login to the Application", async () => {
     
     await page.locator("#username").first().click();
     await page.getByText("demouser", {exact : true}).click();

     await page.locator("#password").first().click();
     await page.getByText("testingisfun99", {exact : true}).click();

     await page.locator("#login-btn").click();
     await expect(page).toHaveURL(/\?signin=true/);
     await expect(page.getByText('demouser', {exact : true})).toBeVisible();
     await page.screenshot({path : "ScreenshotsBS/01_LoggedIn_Successfully.png"});


    });

    await test.step("Step 2: Add Product, iphone 12 to cart", async() =>
    {
     const chosenProduct = page.getByText('iPhone 12', {exact : true});
     await expect(chosenProduct).toBeVisible();
     await page.locator('[id="1"]').getByText('Add to cart').click();
     await page.screenshot({path : "ScreenshotsBS/02_Product_Added_to_Cart.png"});  

    });

    await test.step("Step 3 : Click on the checkout button and verify the cart page", async() =>
    {
       await page.getByText('Checkout').click();
    });

    await test.step("Step 4 : Enter shipping details and submit the order", async() =>
    {
       await page.getByRole('textbox', {name : 'First Name'}).fill('Priya');
       await page.getByRole('textbox', {name : 'Last Name'}).fill('Patel');
       await page.getByRole('textbox',{name : 'Address'}).fill('Model Colny Sangli');
       await page.getByRole('textbox', {name : 'State/Province'}).fill('Maharashtra');
       await page.getByRole('textbox',{name : 'Postal Code'}).fill('416416');
       await page.getByRole('button', {name : 'Submit'}).click();
    });

    await test.step("Step 5 : Verify the order is placed successfully", async() => 
    {
        await expect(page.getByText('Your Order has been successfully placed.', {exact : true})).toBeVisible();
        const orderSummaryProduct = page.getByRole('heading',{name : 'iPhone 12'});
        await expect(orderSummaryProduct).toBeVisible();
        await page.screenshot({path : "ScreenshotsBS/03_Order_Placed_successfully.png"});
    });


});