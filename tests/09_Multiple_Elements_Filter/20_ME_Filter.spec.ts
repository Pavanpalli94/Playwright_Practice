import { test, expect, Locator } from '@playwright/test';

test('Basic verify how to handle multiple elements filter', async({page}) => {
    
    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");

    const links = await page.locator('a.list-group-item');
    const fp = links.filter({hasText: 'Forgotten Password'});
    fp.click();

    console.log(await fp.getAttribute('href'));

    const OrderHistor = await links.filter({hasText: 'Order History'}).click();

    await page.pause();


    });