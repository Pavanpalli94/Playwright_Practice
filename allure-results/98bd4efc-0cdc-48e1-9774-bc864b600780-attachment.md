# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 10_Web_tables\23_WT2.spec.ts >> Verify the Webtable example for printing all the inner text
- Location: tests\10_Web_tables\23_WT2.spec.ts:3:1

# Error details

```
Error: page.goto: Test ended.
Call log:
  - navigating to "https://awesomeqa.com/webtable1.html", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Verify the Webtable example for printing all the inner text', async ({page}) => {
  4  | 
> 5  |     page.goto("https://awesomeqa.com/webtable1.html");
     |          ^ Error: page.goto: Test ended.
  6  | 
  7  |     const row = page.locator('table[summary="Sample Table"]').locator('tbody').locator('tr');
  8  |     const rowcount = await row.count();
  9  | 
  10 |     for (let i=0; i<rowcount; i++){
  11 | 
  12 |         const rowsData = await row.nth(i).locator('td').allInnerTexts();
  13 |         console.log(`Row ${i+1}:`, rowsData);
  14 |     }
  15 | });
```