import { test, expect } from '@playwright/test';
test('Verify the Cura appointment site', async ({ page }) => {

    await page.goto("https://katalon-demo-cura.herokuapp.com/");

    await page.getByRole('link', {name : "Make Appointment"}).click();
    await page.getByLabel('Username').fill("John Doe");
    await page.getByLabel('Password').fill("ThisIsNotAPassword");

    await page.getByRole('button', {name : 'Login'}).click();
    await page.waitForTimeout(3000);
    let pageHeading = page.locator('//h2[text() ="Make Appointment"]');
    await expect(pageHeading).toBeVisible();

    await page.pause();


})