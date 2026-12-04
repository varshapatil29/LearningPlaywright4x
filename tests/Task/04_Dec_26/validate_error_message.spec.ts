import {test,expect, Locator} from '@playwright/test';

test('Verify the invalid login error message', async ({ page }) => {
  await page.goto("https://wingify.com/free-trial/");

// Business Email

     let businessEmail :Locator = await page.locator('#free-trial-step1-email');
     await businessEmail.fill("varsha22@gmail.com");

 // Marketing Consent Checkbox
    let marketingConsentCheckbox: Locator = page.locator('#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox');
    await marketingConsentCheckbox.check();

// Privacy Policy Checkbox
  let privacyPolicyCheckbox : Locator =  page.locator('#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox');
  await privacyPolicyCheckbox.check();

// Create Account Button
  let createAccountButton: Locator = page
    .locator('button[data-qa="page-su-submit"]')
    .filter({ hasText: 'Create a Free Trial Account' });
  await createAccountButton.click();

  await page.waitForTimeout(3000);

 // Error Message
  let errorElement: Locator =await page.locator('//*[@id="free-trial-step1"]/div[1]/div');
  console.log('Error Message : ', await errorElement.textContent());
  await expect(errorElement).toContainText(`gmail.com doesn't look like a business domain. Please use your business email.`);
 
  //await page.pause(); 










});