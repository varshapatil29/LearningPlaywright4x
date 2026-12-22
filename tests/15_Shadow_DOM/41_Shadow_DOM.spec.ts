import { test, expect, Locator } from '@playwright/test';

const url = "https://app.thetestingacademy.com/playwright/widgets/shadow-dom";

test('Verify the Shadow DOM Elements', async ({ page }) => {

    await page.goto(url);

    const card = await page.getByTestId('card-account-card');
    await card.locator('input[name="email"]').fill('student@thetestingacademy.com');
    await card.locator('input[name="password"]').fill('pw');
    await card.getByTestId('card-account-submit').click();

    await expect(page.getByTestId('card-account-status')).toContainText('student@thetestingacademy.com');

   const cart = page.getByTestId('counter-cart');

    await cart.getByRole('button', { name: 'Increment' }).click();
    await cart.getByRole('button', { name: 'Increment' }).click();

    await expect(
        cart.getByTestId('counter-value')
    ).toHaveText('5');

    const nestedHost = page.getByTestId('nested-host');
    await nestedHost.getByTestId('card-inside-email').fill('varshap44@gmail.com');
    await nestedHost.getByTestId('card-inside-password').fill('vp123@');
    await nestedHost.getByTestId('card-inside-submit').click();

    await page.pause();
});