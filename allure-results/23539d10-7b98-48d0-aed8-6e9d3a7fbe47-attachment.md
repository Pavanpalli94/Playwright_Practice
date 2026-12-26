# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 15_Shadow_DOM\42_Shadow_DOM.spec.ts >> Verify the Shadow DOM feature
- Location: tests\15_Shadow_DOM\42_Shadow_DOM.spec.ts:5:1

# Error details

```
Error: locator.innerText: Target page, context or browser has been closed
Call log:
  - waiting for getByTestId('card-account-card').locator('#card-output')

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | const url = "https://app.thetestingacademy.com/playwright/widgets/shadow-dom";
  4  | 
  5  | test('Verify the Shadow DOM feature', async ({ page }) => {
  6  | 
  7  |     await page.goto(url);
  8  |     const card = page.getByTestId('card-account-card');
  9  |     await card.locator('input[name="email"]').fill("pumarpalli@gmail.com");
  10 |     await card.locator('input[name="password"]').fill("Pavan@123");
  11 |     await card.getByTestId('card-account-submit').click();
> 12 |     const cardOutput = await card.locator('#card-output').innerText();
     |                                                           ^ Error: locator.innerText: Target page, context or browser has been closed
  13 |     console.log(cardOutput);
  14 | 
  15 |     const cart = page.getByTestId('counter-cart');
  16 |     await cart.getByRole('button', {name : 'Increment'}).click();
  17 |     await cart.getByRole('button', {name : 'Increment'}).click();
  18 |     const value = await cart.locator('#counter-value').first();
  19 |     console.log(value);
  20 | 
  21 |     await page.getByTestId('nested-host');
  22 |     await page.locator('inputname="email"]').fill("pkumarpalli@gmail.com");
  23 |     await page.locator('input[name="password"]').fill("Pavan@123");
  24 |     await page.getByTestId('card-inside-submit').click();
  25 |     const output = await page.locator('card-inside-status').innerText();
  26 |     console.log(output);
  27 | 
  28 |     await page.pause();
  29 | 
  30 | })
```