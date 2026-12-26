# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 14_SVG\39_SVG_Advance.spec.ts >> Verify the SVG elements
- Location: tests\14_SVG\39_SVG_Advance.spec.ts:6:1

# Error details

```
Error: locator.innerText: Target page, context or browser has been closed
Call log:
  - waiting for getByText('#bars-output')

```

# Test source

```ts
  1  | import { test, expect, Locator } from '@playwright/test';
  2  | import { Locals } from 'express';
  3  | 
  4  | const url = 'https://app.thetestingacademy.com/playwright/widgets/svg';
  5  | 
  6  | test('Verify the SVG elements', async ({ page }) => {
  7  | 
  8  |     await page.goto(url);
  9  |     await page.getByLabel(/Q4 bar/).click();
> 10 |     const barResult = await page.getByText('#bars-output').innerText();
     |                                                            ^ Error: locator.innerText: Target page, context or browser has been closed
  11 |     console.log(barResult);
  12 | 
  13 |     await page.getByRole('radio', { name: '4 stars' }).click();
  14 |     const ratingResult = await page.getByTestId('#stars-readout').innerText();
  15 |     console.log(ratingResult);
  16 | 
  17 |     await page.waitForTimeout(3000);
  18 | 
  19 | 
  20 | })
```