import {test, expect, Locator} from '@playwright/test';

test('Verify TTA cart locked out user', async ({page}) =>{

    await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');

    let userName =  page.getByPlaceholder("Username", {exact : true});
    await userName.fill("locked_out_user");

    let password = page.getByRole("textbox",{ name : "Password"});
    await password.fill("tta_secret");

    let loginBtn = page.getByRole("button", { name : "Login"});
    await loginBtn.click();

    let errorMsg = await page.getByRole("alert").textContent();
    console.log("Error Message is :" + errorMsg);

    expect(errorMsg).toEqual('Epic sadface: Sorry, this user has been locked out.');


    //await page.pause();

















});
