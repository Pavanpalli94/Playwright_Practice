import { test, expect } from '@playwright/test';
test('Verify the JS alert handling', async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    page.once('dialog', async dialog => {
        console.log(dialog.type());
        console.log(dialog.message());

        await dialog.accept('Close the Prompt alert box');

    });

    await page.getByText('Click for JS Prompt').click();
    const resultMessage = page.locator('#result');
    //await expect(resultMessage).toHaveText('You entered: Close the Prompt alert box');
    console.log(await resultMessage.textContent());

    await page.waitForTimeout(3000);


})