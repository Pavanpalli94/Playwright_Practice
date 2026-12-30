import { test, expect } from '@playwright/test';
test('Check the checkbox in the table', async ({ page }) => {

    await page.goto("https://app.thetestingacademy.com/playwright/webtable");
    await page.locator('tr:has(td:text("Kabir.Khan"))').locator('input').first().click();

    await page.waitForTimeout(3000);
    
})