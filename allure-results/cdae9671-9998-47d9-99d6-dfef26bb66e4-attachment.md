# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Tasks\Dec4th_Wingify_ErrorMsg.spec.ts >> Verify the error message for Wingify email field
- Location: tests\Tasks\Dec4th_Wingify_ErrorMsg.spec.ts:3:1

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for locator('#page-su-submit')

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Verify the error message for Wingify email field', async ({ page }) => {
  4  | 
  5  |     await page.goto("https://wingify.com/free-trial/");
  6  |     await page.getByRole('textbox', {name : "email"}).fill("abc@gmail.com");
  7  |     await page.locator('#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox').check();
  8  |     await page.locator('#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox').check();
> 9  |     await page.locator('#page-su-submit').click();
     |                                           ^ Error: locator.click: Target page, context or browser has been closed
  10 | 
  11 |     const errMsg = await page.locator('.invalid-reason').first().innerText();
  12 | 
  13 |     console.log(errMsg);
  14 | 
  15 |     await expect(errMsg).toEqual("gmail.com doesn't look like a business domain. Please use your business email.");
  16 | 
  17 |     await page.waitForEvent(3000);
  18 | 
  19 | })
```