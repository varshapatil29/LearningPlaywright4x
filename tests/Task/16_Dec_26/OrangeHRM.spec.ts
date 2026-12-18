
import { test, expect } from '@playwright/test';

test('Add, Search and Delete Employee in OrangeHRM', async ({ page }) => {

    // Generate unique employee details
    const firstName = 'Asha';
    const middleName = 'QA';
    const lastName = 'Joshi' + Date.now();

    // TC01 - Navigate to OrangeHRM login page
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // TC02 - Login to OrangeHRM
    await page.locator('input[name="username"]').fill('admin');
    await page.locator('input[name="password"]').fill('admin123');
    await page.locator('button[type="submit"]').click();

    // Verify dashboard
    await expect(page.locator('.oxd-topbar-header-breadcrumb'))
        .toContainText('Dashboard');

    // TC03 - Click PIM menu
    await page.locator('a[href*="/pim/viewPimModule"]').click();

    await expect(page.locator('.oxd-topbar-header-breadcrumb'))
        .toContainText('PIM');

    // TC04 - Click Add Employee
    await page.getByRole('button', { name: 'Add' }).click();

    await expect(page.locator('.orangehrm-main-title'))
        .toContainText('Add Employee');

    // TC05 - Enter employee details
    await page.locator('input[name="firstName"]').fill(firstName);
    await page.locator('input[name="middleName"]').fill(middleName);
    await page.locator('input[name="lastName"]').fill(lastName);

    // Save employee
    await page.getByRole('button', { name: 'Save' }).click();

    // TC06 - Verify employee details page
    await expect(page).toHaveURL(/viewPersonalDetails/);

    await expect(page.locator('input[name="firstName"]'))
        .toHaveValue(firstName);

    await expect(page.locator('input[name="middleName"]'))
        .toHaveValue(middleName);

    await expect(page.locator('input[name="lastName"]'))
        .toHaveValue(lastName);

    console.log(`Employee Added: ${firstName} ${lastName}`);

    // TC07 - Navigate back to PIM
    await page.locator('a[href*="/pim/viewPimModule"]').click();

    await expect(page.locator('.oxd-topbar-header-breadcrumb'))
        .toContainText('PIM');

    // TC08 - Search employee from Employee List
    await page.locator('input[placeholder="Type for hints..."]').first()
        .fill(firstName + ' ' + lastName);

    await page.getByRole('button', { name: 'Search' }).click();

    // Verify employee search result
    const employeeRow = page.locator('.oxd-table-card')
        .filter({ hasText: firstName })
        .filter({ hasText: lastName });

    await expect(employeeRow).toBeVisible();

    console.log(`Employee Found: ${firstName} ${lastName}`);

    // TC09 - Navigate to employee details page
    await employeeRow.locator('button').first().click();

    await expect(page).toHaveURL(/viewPersonalDetails/);

    await expect(page.locator('input[name="firstName"]'))
        .toHaveValue(firstName);

    await expect(page.locator('input[name="lastName"]'))
        .toHaveValue(lastName);

    console.log('Employee details verified successfully');

    // TC10 - Return to PIM employee list
    await page.locator('a[href*="/pim/viewPimModule"]').click();

    await expect(page.locator('.oxd-topbar-header-breadcrumb'))
        .toContainText('PIM');

    // Search the same employee again
    await page.locator('input[placeholder="Type for hints..."]').first()
        .fill(firstName + ' ' + lastName);

    await page.getByRole('button', { name: 'Search' }).click();

    const employeeToDelete = page.locator('.oxd-table-card')
        .filter({ hasText: firstName })
        .filter({ hasText: lastName });

    await expect(employeeToDelete).toBeVisible();

    // TC11 - Click Delete
    await employeeToDelete.locator('button').last().click();

    // Confirm Delete
    await page.getByRole('button', { name: 'Yes, Delete' }).click();

    // TC12 - Verify employee deletion
    await expect(page.getByText('Successfully Deleted'))
        .toBeVisible();

    console.log(`Employee Deleted: ${firstName} ${lastName}`);

});
