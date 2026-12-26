import { test, expect, Locator } from '@playwright/test';

test('Basic verify how to handle multiple elements filter', async({page})=>{

    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");

    const RightPanelLinks:string[] = await page.locator('a.list-group-item').allInnerTexts();

    console.log(RightPanelLinks.length);

    for(const link of RightPanelLinks){
        console.log(link);
    }
    
    for (const linkText of RightPanelLinks) {

        if(linkText === "Forgotten Password"){
            await page.getByText(linkText).first().click();

        }
    }

    const rightPanelLinksText = await page.locator('a.list-group-item').all();
    for (const link of rightPanelLinksText) {

        console.log(await link.getAttribute('href'));
    }

    });