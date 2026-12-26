import { test, expect, Locator } from '@playwright/test';
import { Locals } from 'express';

const url = "https://www.flipkart.com/search";

test('Verify the SVG image elements', async ({ page }) => {

    await page.goto(url);
    await page.locator('input[name="q"]').fill("earpods");
    const SVGElements: Locator = await page.locator('svg');
    await SVGElements.first().click();

    await page.waitForTimeout(5000);

    const titleResults :Locator = page.locator("//div[contains(@data-id, 'ACC')]/div/a[2]");

    for(let i=0; i< await titleResults.count(); i++){

        const title :string | null = await titleResults.nth(i).textContent();
        console.log(title);

    }

})  
