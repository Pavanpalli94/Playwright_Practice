# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Tasks\Dec4th_Wingify_ErrorMsg.spec.ts >> Verify the error message for Wingify email field
- Location: tests\Tasks\Dec4th_Wingify_ErrorMsg.spec.ts:3:1

# Error details

```
Error: locator.check: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('checkbox', { name: 'optin' })

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Verify the error message for Wingify email field', async ({ page }) => {
  4  | 
  5  |     await page.goto("https://wingify.com/free-trial/");
  6  |     await page.getByRole('textbox', {name : "email"}).fill("abc");
> 7  |     await page.getByRole('checkbox', {name : "optin"}).check();
     |                                                        ^ Error: locator.check: Target page, context or browser has been closed
  8  |     await page.getByRole('checkbox', { name : "gdpr_consent_checkbox"}).check();
  9  |     await page.getByRole('button', {name : "page-su-submit"}).click();
  10 | 
  11 |     const errMsg = await expect('invalid input').toContain("The email address you entered is incorrect.");
  12 | 
  13 |     await page.waitForEvent(3000);
  14 | 
  15 | })
```