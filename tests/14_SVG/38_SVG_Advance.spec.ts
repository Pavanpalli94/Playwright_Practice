import { test, expect } from '@playwright/test';
import { locals } from 'express';

const url = 'https://app.thetestingacademy.com/playwright/widgets/svg';

test('Verify the SVG elements', async ({ page }) => {

    await page.goto(url);
    const squareShape: Locator = page.locator("#rect-amber");
    await squareShape.click();

    const output = await page.locator("#shapes-output").innerText();
    console.log(output);
    expect(output).toContain('Amber rectangle');
    
    await page.waitForTimeout(3000);

});