import { test, expect } from '@playwright/test';
test('Handling JS Alerts', async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    page.once('dialog', async dialog => {
        console.log(dialog.type());
        console.log(dialog.message());
        await dialog.accept();
    });

    await page.getByText('Click for JS Confirm').click();

    await expect(page.locator('#result')).toHaveText('You clicked: Ok');

    await page.getByText('Click for JS Confirm').click();

    await expect(page.locator('#result')).toHaveText('You clicked: Cancel');

    await page.waitForTimeout(3000);
})