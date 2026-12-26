# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 12_iFrame_Locators\32_Nested_iFrame.spec.ts >> Verify the Nested iFrames
- Location: tests\12_iFrame_Locators\32_Nested_iFrame.spec.ts:3:1

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for locator('#iframe#pact1:visible').contentFrame().locator('#inp_val')

```

# Test source

```ts
  1  | import { test, expect, FrameLocator, Locator } from '@playwright/test';
  2  | 
  3  | test('Verify the Nested iFrames', async ({ page }) => {
  4  | 
  5  |     await page.goto("https://selectorshub.com/iframe-scenario/");
  6  | 
  7  |     let frame1: FrameLocator = page.frameLocator('#iframe#pact1:visible');
  8  |     let frame2: FrameLocator = frame1.frameLocator('#pact2');
  9  |     let frame3: FrameLocator = frame2.frameLocator('#pact3');
  10 | 
> 11 |     await frame1.locator('#inp_val').fill('Aishwarya Rai');
     |                                      ^ Error: locator.fill: Target page, context or browser has been closed
  12 |     await frame2.locator('#jex').fill('Wife');
  13 |     await frame3.locator('#glaf').fill('Playwright');
  14 | 
  15 |     let headerText = await frame1.locator('h3').innerText();
  16 |     console.log(headerText);
  17 | 
  18 |     await page.pause();
  19 | 
  20 | 
  21 | })
```