import { test, expect } from '@playwright/test';
test('CSS Selectors usage in login page', async ({ page}) => {

    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");

    await page.locator('#email').fill("pkumarpalli@gmail.com");
    await page.locator('#password').fill("Pavan@123456");
    await page.locator('input[type="checkbox"]').check();

    await page.locator('button[data-testid="login-button"]').click();

    await page.waitForTimeout(3000);


})