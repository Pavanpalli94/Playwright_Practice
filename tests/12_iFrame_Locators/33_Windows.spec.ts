//Test Scenario
// Practice URL: https://the-internet.herokuapp.com/windows
// 1. Open the application.
// 2. Click on Click Here.
// 3. A new window opens.
// 4. Verify the text New Window.
// 5. Close the child window.
// 6. Return to the parent window.
// 7. Verify the text Opening a new window.

import { test, expect } from '@playwright/test';
test('Window switching in Playwright', async ({ page }) =>{

    await page.goto("https://the-internet.herokuapp.com/windows");
    await page.getByText('Click Here').click();

    const newPagePromise = page.waitForEvent('popup');

    const newPage = await newPagePromise;

    console.log(await newPage.title());
    console.log(await newPage.url());

    await expect(newPage.locator('h3')).toHaveText('New Window');

    await newPage.close();

    await expect(page.locator('h3')).toHaveText('Opening a new window');

})