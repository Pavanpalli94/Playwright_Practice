import { test, expect } from '@playwright/test';

const url = 'https://simplemaps.com/svg/country/in';

test('Verify the SVG selection', async ({ page }) => {

    await page.goto(url);

    let allStates = await page.locator('path').all();
    for(const state of allStates) {

        const className = await state.getAttribute('class');
        if(className?.endsWith('TG')){

            await state.click();
            console.log("Clicked on TG");
        }
    }

    await page.waitForTimeout(3000);

})

