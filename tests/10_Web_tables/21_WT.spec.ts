import { test, expect, Locator } from '@playwright/test';

test('Verify the Web Table example', async ({ page }) => {

    await page.goto("https://awesomeqa.com/webtable.html");

    const firstpart = "//table[@id='customers']/tbody/tr[";
    const secondpart = "]/td[";
    const thirdpart = "]";

    const row = await page.locator("//table[@id='customers']/tbody/tr").count();
    const col = await page.locator("//table[@id='customers']/tbody/tr[2]/td").count();

    console.log("Number of rows:", await row);
    console.log("Number of columns:", await col);

    for (let i=2; i<=row; i++){

        for (let j=1; j<=col; j++){

            const dynamicpath = `${firstpart}${i}${secondpart}${j}${thirdpart}`;
            const celltext = await page.locator(dynamicpath).innerText();
        
            if (celltext === "Helen Bennett"){  

                const countrypart = `${dynamicpath}/following-sibling::td`;
                const countrytext = await page.locator(countrypart).innerText();

                console.log("Country of Helen Bennett is:", countrytext);
            }
        }
    }

});