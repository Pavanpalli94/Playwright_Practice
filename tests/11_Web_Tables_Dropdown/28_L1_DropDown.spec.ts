import { test, expect } from '@playwright/test';

test('Verify the Dropdown', async({page}) => {

    await page.goto("https://app.thetestingacademy.com/playwright/tables/dropdowns");

    await page.getByTestId('lang-trigger').click();
    await page.getByRole('option', {name : "TypeScript", exact: true}).click();

    await page.getByTestId('experience-trigger').click();
    await page.getByText("Senior (7+ years)", {exact : true}).click();

    await page.pause();


})