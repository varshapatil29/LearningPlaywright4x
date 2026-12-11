import {test, expect, Locator} from '@playwright/test';

test('verify the make appointment form', async ({page}) => {

    await page.goto('https://katalon-demo-cura.herokuapp.com/');

    // Click on Make Appointment

    let makeAppointmentButton : Locator = page.locator('//a[@id="btn-make-appointment"]');
    await makeAppointmentButton.click();

    // Enter Username

    let username : Locator = page.locator('//input[@id="txt-username"]');
    await username.fill('John Doe');

    let password : Locator = page.locator('//input[@id="txt-password"]');
    await password.fill('ThisIsNotAPassword');

    // Click on Login Button

    let loginButton : Locator = page.locator('//button[@id="btn-login"]');
    await loginButton.click();

    let containtext : Locator = page.locator("//h2[text()='Make Appointment']");
    await expect(containtext).toContainText('Make Appointment');

    console.log('Make Appointment Form is displayed successfully');


    
                                                                 


        







});