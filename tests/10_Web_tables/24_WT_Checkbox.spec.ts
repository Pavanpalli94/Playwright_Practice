import { test, expect } from '@playwright/test';

test('Verify the webtable example for selecting the checkbox', async ({page}) => {

    await page.goto("https://app.thetestingacademy.com/playwright/webtable");
    await page.locator('tr:has(td:text("Rohan.Mehta"))').locator('input').first().click();

    await page.waitForTimeout(3000);
})