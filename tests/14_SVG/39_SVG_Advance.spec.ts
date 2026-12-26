import { test, expect, Locator } from '@playwright/test';
import { Locals } from 'express';

const url = 'https://app.thetestingacademy.com/playwright/widgets/svg';

test('Verify the SVG elements', async ({ page }) => {

    await page.goto(url);
    await page.getByLabel(/Q4 bar/).click();
    const barResult = await page.locator('#bars-output').innerText();
    console.log(barResult);

    await page.getByRole('radio', { name: '4 stars' }).first().click();
    const ratingResult = await page.locator('#stars-readout').innerText();
    console.log(ratingResult);

    await page.waitForTimeout(3000);


})