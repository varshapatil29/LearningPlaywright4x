
import { test, expect } from '@playwright/test';

test.describe('Salesforce Login Test Cases', () => {

   test.beforeEach(async ({ page }) => {

    page.on('response', response => {
        if (response.status() >= 400) {
            console.log(
                'HTTP ERROR:',
                response.status(),
                response.url()
            );
        }
    });

    page.on('requestfailed', request => {
        console.log(
            'REQUEST FAILED:',
            request.url(),
            request.failure()?.errorText
        );
    });

    await page.goto('https://login.salesforce.com/?login=1');

 });

  // TC01 - Verify Salesforce login page
    test('TC01 - Verify Salesforce login page', async ({ page }) => {

    await expect(page).toHaveURL(/login=1/);

    await expect(
        page.getByRole('heading', { name: 'Salesforce login' })
    ).toBeVisible();

});

  // TC02 - Verify Salesforce logo and heading
test('TC02 - Verify Salesforce logo and heading', async ({ page }) => {

    let logo = page.locator('#logo_wrapper');

    await expect(logo).toBeVisible();

    await expect(
        page.getByRole('heading', { name: 'Salesforce login' })
    ).toBeVisible();

});

    // TC03 - Verify Username textbox
    test('TC03 - Verify Username textbox', async ({ page }) => {

        let userName = page.getByRole('textbox', { name: /Username/i });

        await expect(userName).toBeVisible();

        await expect(userName).toBeEnabled();

    });

    // TC04 - Verify Username accepts input
    test('TC04 - Verify Username accepts input', async ({ page }) => {

        let userName = page.getByRole('textbox', { name: /Username/i });

        await userName.fill('testuser@gmail.com');

        await expect(userName).toHaveValue('testuser@gmail.com');

    });

    // TC05 - Verify Log In button
    test('TC05 - Verify Log In button', async ({ page }) => {

        let loginBtn = page.getByRole('button', { name: /Log In/i });

        await expect(loginBtn).toBeVisible();

        await expect(loginBtn).toBeEnabled();

    });

    // TC06 - Verify Remember Me checkbox
    test('TC06 - Verify Remember Me checkbox', async ({ page }) => {

        let rememberMe = page.getByRole('checkbox', { name: /Remember Me/i });

        await expect(rememberMe).toBeVisible();

        await rememberMe.check();

        await expect(rememberMe).toBeChecked();

        await rememberMe.uncheck();

        await expect(rememberMe).not.toBeChecked();

    });

    // TC07 - Verify Forgot Your Password link
    test('TC07 - Verify Forgot Your Password link', async ({ page }) => {

        let forgotPassword = page.getByRole('link', {
            name: /Forgot Your Password/i
        });

        await expect(forgotPassword).toBeVisible();

    });

    // TC08 - Verify Use Custom Domain link
    test('TC08 - Verify Use Custom Domain link', async ({ page }) => {

        let customDomain = page.getByRole('link', {
            name: /Use Custom Domain/i
        });

        await expect(customDomain).toBeVisible();

    });

 // TC09 - Verify Log In with Email
test('TC09 - Verify Log In with Email', async ({ page }) => {

    let loginWithEmail = page.getByText('Log In with Email', {
        exact: true
    });

    await expect(loginWithEmail).toBeVisible();

});

    // TC10 - Verify Try for Free
   test('TC10 - Verify Try for Free', async ({ page }) => {

    let tryForFree = page.getByText('Try for Free', {
        exact: true
    });

    await expect(tryForFree).toBeVisible();

});


    // TC11 - Verify empty username validation
test('TC11 - Verify empty username validation', async ({ page }) => {

    let userName = page.getByRole('textbox', {
        name: /Username/i
    });

    await userName.fill('');

    await expect(userName).toHaveValue('');

});

   // TC12 - Verify invalid username input
   test('TC12 - Verify invalid username input', async ({ page }) => {

    let userName = page.getByRole('textbox', {
        name: /Username/i
    });

    await userName.fill('invalid_user_12345@example.com');

    await expect(userName).toHaveValue(
        'invalid_user_12345@example.com'
    );

    await expect(userName).toBeVisible();

});

    // TC13 - Verify error message for invalid username
test('TC13 - Verify invalid username error message', async ({ page }) => {

    let userName = page.getByRole('textbox', {
        name: /Username/i
    });

    await userName.fill('invalid_user_12345@example.com');

    await page.getByRole('button', {
        name: /Log In/i
    }).click();

    await page.waitForTimeout(2000);

    console.log('Current URL:', page.url());

    console.log(
        'Page content:',
        await page.locator('body').innerText()
    );

});

    // TC14 - Verify username accepts special characters
    test('TC14 - Verify username accepts special characters', async ({ page }) => {

        let userName = page.getByRole('textbox', { name: /Username/i });

        await userName.fill('test_user@123.com');

        await expect(userName).toHaveValue('test_user@123.com');

    });

    // TC15 - Verify username containing only spaces
    test('TC15 - Verify username containing only spaces', async ({ page }) => {

        let userName = page.getByRole('textbox', { name: /Username/i });

        await userName.fill('     ');

        await page.getByRole('button', { name: /Log In/i }).click();

        let enteredValue = await userName.inputValue();

        expect(enteredValue.trim()).toBe('');

    });


});
