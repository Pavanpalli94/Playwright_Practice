# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 11_Web_Tables_Dropdown\28_L1_DropDown.spec.ts >> Verify the Dropdown
- Location: tests\11_Web_Tables_Dropdown\28_L1_DropDown.spec.ts:3:1

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('option', { name: 'Typescript', exact: true })

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Verify the Dropdown', async({page}) => {
  4  | 
  5  |     await page.goto("https://app.thetestingacademy.com/playwright/tables/dropdowns");
  6  | 
  7  |     await page.getByTestId('lang-trigger').click();
> 8  |     await page.getByRole('option', {name : "Typescript", exact: true}).click();
     |                                                                        ^ Error: locator.click: Target page, context or browser has been closed
  9  | 
  10 |     await page.getByTestId('experience-trigger').click();
  11 |     await page.getByText("Senior (7+ years)", {exact : true}).click();
  12 | 
  13 |     await page.pause();
  14 | 
  15 | 
  16 | })
```