import{test, expect, Locator} from '@playwright/test';

test('verify the login functionality with valid credentials', async ({page}) => {

    await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter');
    
    let emailAdd : Locator = page.locator('#email');
    await emailAdd.fill('testqa@gmail.com');

    let password : Locator = page.locator('#password');
     await password.fill('Test@123');

    let loginBtn : Locator = page.locator('//button[@data-testid="login-button"]');
    await loginBtn.click();      
   
});




