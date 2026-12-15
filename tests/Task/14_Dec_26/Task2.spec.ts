import{test, expect, Locator} from '@playwright/test';

test('Verify the name Luca Greco from Webtable : ', async({page}) => {

    await page.goto("https://app.thetestingacademy.com/playwright/tables/webtable");

    const rows = await page.locator("//table[@id='employees-table']/tbody/tr");
    const nextButton = await page.getByTestId('next-page');
    await nextButton.click();

    const employeeRow = await page.locator('#employees-table tr').filter({
        hasText :"Luca Greco"
    });

     const employeeName = await employeeRow.locator('td').filter({
    hasText: "Luca Greco"}).innerText();

    console.log(`Employee Found: ${employeeName}`);

    const employeeRole = await employeeRow.locator('td').nth(2).innerText();
    const employeeEmail = await employeeRow.locator('td').nth(3).innerText();

    console.log(`Luca Greco Role is - ${employeeRole}`);
    console.log(`Luca Greco Email ID is - ${employeeEmail}`);


})