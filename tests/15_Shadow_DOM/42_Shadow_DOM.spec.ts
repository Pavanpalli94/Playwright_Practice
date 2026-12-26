import { test, expect } from '@playwright/test';

const url = "https://app.thetestingacademy.com/playwright/widgets/shadow-dom";

test('Verify the Shadow DOM feature', async ({ page }) => {

    await page.goto(url);
    const card = page.getByTestId('card-account-card');
    await card.locator('input[name="email"]').fill("pumarpalli@gmail.com");
    await card.locator('input[name="password"]').fill("Pavan@123");
    await card.getByTestId('card-account-submit').click();
    const cardOutput = await card.getByTestId('card-account-status').innerText();
    console.log(cardOutput);

    const cart = page.getByTestId('counter-cart');
    await cart.getByRole('button', {name : 'Increment'}).click();
    await cart.getByRole('button', {name : 'Increment'}).click();
    const value = await cart.getByTestId('counter-value').first().innerText();
    console.log(value);

    await page.getByTestId('nested-host');
    await page.getByTestId('card-inside-email').fill("pkumarpalli@gmail.com");
    await page.getByTestId('card-inside-password').fill("Pavan@123");
    await page.getByTestId('card-inside-submit').click();
    const output = await page.getByTestId('card-inside-status').innerText();
    console.log(output);

    await page.pause();

})