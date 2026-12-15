import { test, expect } from '@playwright/test';

test('Verify the Webtable', async ({ page }) => {
    await page.goto('https://app.thetestingacademy.com/playwright/webtable');

    const table = page.getByRole('table', { name: 'Employee Management System table' });
    const employeeRow = table.locator('tbody tr[data-username="Kabir.Khan"]');
    await expect(employeeRow).toHaveCount(1);

    const username = await employeeRow.locator('td').nth(1).innerText();
    console.log(`Employee Found: ${username}`);

    const checkbox = employeeRow.getByRole('checkbox', { name: 'Select Kabir.Khan' });
    await checkbox.check();
    await expect(checkbox).toBeChecked();
    console.log('Checkbox selected successfully');

    const employeeDetails = await employeeRow.locator('td').nth(2).innerText();
    const userRole = await employeeRow.locator('td').nth(3).innerText();
    console.log(`Kabir Khan Employee ID and Role is - ${employeeDetails}${userRole}`);
});