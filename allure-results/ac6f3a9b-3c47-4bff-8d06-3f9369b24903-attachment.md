# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Tasks\Dec7th_Task2_CSSSelector.spec.ts >> CSS Selectors usage in login page
- Location: tests\Tasks\Dec7th_Task2_CSSSelector.spec.ts:2:1

# Error details

```
Error: locator.check: Target page, context or browser has been closed
Call log:
  - waiting for locator('checkbox[name="remember"]')

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | test('CSS Selectors usage in login page', async ({ page}) => {
  3  | 
  4  |     await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");
  5  | 
  6  |     await page.locator('#email').fill("pkumarpalli@gmail.com");
  7  |     await page.locator('#password').fill("Pavan@123456");
> 8  |     await page.locator('checkbox[name="remember"]').check();
     |                                                     ^ Error: locator.check: Target page, context or browser has been closed
  9  | 
  10 |     await page.locator('button[data-testid="login-button"]').click();
  11 | 
  12 |     await page.waitForTimeout(3000);
  13 | 
  14 | 
  15 | })
```