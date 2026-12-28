import { test, expect } from '@playwright/test';

test('Verify the error message for Wingify email field', async ({ page }) => {

    await page.goto("https://wingify.com/free-trial/");
    await page.getByRole('textbox', {name : "email"}).fill("abc@gmail.com");
    await page.locator('#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox').check();
    await page.locator('#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox').check();
    await page.getByRole('button', {name : "Create a Free Trial Account"}).click();

    const errMsg = await page.locator('.invalid-reason').first().innerText();

    console.log(errMsg);

    await expect(errMsg).toEqual("gmail.com doesn't look like a business domain. Please use your business email.");

    await page.pause();

})