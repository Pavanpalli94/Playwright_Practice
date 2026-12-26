# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 12_iFrame_Locators\33_Windows.spec.ts >> Window switching in Playwright
- Location: tests\12_iFrame_Locators\33_Windows.spec.ts:12:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: getByText('h3')
Expected: "New Window"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" getByText('h3') with timeout 5000ms
  - waiting for getByText('h3')

```

```yaml
- heading "New Window" [level=3]
```

# Test source

```ts
  1  | //Test Scenario
  2  | // Practice URL: https://the-internet.herokuapp.com/windows
  3  | // 1. Open the application.
  4  | // 2. Click on Click Here.
  5  | // 3. A new window opens.
  6  | // 4. Verify the text New Window.
  7  | // 5. Close the child window.
  8  | // 6. Return to the parent window.
  9  | // 7. Verify the text Opening a new window.
  10 | 
  11 | import { test, expect } from '@playwright/test';
  12 | test('Window switching in Playwright', async ({ page }) =>{
  13 | 
  14 |     await page.goto("https://the-internet.herokuapp.com/windows");
  15 |     await page.getByText('Click Here').click();
  16 | 
  17 |     const newPagePromise = page.waitForEvent('popup');
  18 | 
  19 |     const newPage = await newPagePromise;
  20 | 
  21 |     console.log(await newPage.title());
  22 |     console.log(await newPage.url());
  23 | 
> 24 |     await expect(newPage.getByText('h3')).toHaveText('New Window');
     |                                           ^ Error: expect(locator).toHaveText(expected) failed
  25 | 
  26 |     await newPage.close();
  27 | 
  28 |     await expect(page.getByText('h3')).toHaveText('Opening a new window');
  29 |     
  30 | })
```