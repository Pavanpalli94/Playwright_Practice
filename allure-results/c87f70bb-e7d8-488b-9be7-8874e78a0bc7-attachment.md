# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Tasks\Dec7th_Task1_CuraAppointment.spec.ts >> Verify the Cura appointment site
- Location: tests\Tasks\Dec7th_Task1_CuraAppointment.spec.ts:2:1

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for locator('btn-make-appointment')

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | test('Verify the Cura appointment site', async ({ page }) => {
  3  | 
  4  |     await page.goto("https://katalon-demo-cura.herokuapp.com/");
  5  | 
> 6  |     await page.locator('btn-make-appointment').click();
     |                                                ^ Error: locator.click: Target page, context or browser has been closed
  7  |     await page.getByLabel('Username').fill("John Doe");
  8  |     await page.getByLabel('Password').fill("ThisIsNotAPassword");
  9  | 
  10 |     await page.getByRole('button', {name : 'Login'}).click();
  11 |     await page.waitForTimeout(3000);
  12 |     let pageHeading = page.locator('//h2[text() ="Make Appointment"]');
  13 |     await expect(pageHeading).toBeVisible();
  14 | 
  15 |     console.log(pageHeading);
  16 | 
  17 |     await page.pause();
  18 | 
  19 | 
  20 | })
```