# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 10_Web_tables\22_WT_Filter.spec.ts >> Verify the Web table filter example
- Location: tests\10_Web_tables\22_WT_Filter.spec.ts:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.innerText: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#customer tr').filter({ hasText: 'Helen Bennett' }).locator('td').nth(2)

```

# Page snapshot

```yaml
- table [ref=e2]:
  - rowgroup [ref=e3]:
    - row [ref=e4]:
      - columnheader "Company" [ref=e5]
      - columnheader "Contact" [ref=e6]
      - columnheader "Country" [ref=e7]
    - row [ref=e8]:
      - cell "Google" [ref=e9]
      - cell "Maria Anders" [ref=e10]
      - cell "Germany" [ref=e11]
    - row [ref=e12]:
      - cell "Meta" [ref=e13]
      - cell "Francisco Chang" [ref=e14]
      - cell "Mexico" [ref=e15]
    - row [ref=e16]:
      - cell "Microsoft" [ref=e17]
      - cell "Roland Mendel" [ref=e18]
      - cell "Austria" [ref=e19]
    - row [ref=e20]:
      - cell "Island Trading" [ref=e21]
      - cell "Helen Bennett" [ref=e22]
      - cell "UK" [ref=e23]
    - row [ref=e24]:
      - cell "Adobe" [ref=e25]
      - cell "Yoshi Tannamuri" [ref=e26]
      - cell "Canada" [ref=e27]
    - row [ref=e28]:
      - cell "Amazon" [ref=e29]
      - cell "Giovanni Rovelli" [ref=e30]
      - cell "Italy" [ref=e31]
```

# Test source

```ts
  1  | import { test, expect, Locator } from '@playwright/test';
  2  | 
  3  | test('Verify the Web table filter example', async ({page}) => {
  4  | 
  5  |     await page.goto("https://awesomeqa.com/webtable.html");
  6  | 
  7  |     const helenrow = await page.locator('#customer tr').filter({
  8  | 
  9  |         hasText: "Helen Bennett"
  10 |     }
  11 |     )
> 12 |     const country = await helenrow.locator('td').nth(2).innerText();
     |                                                         ^ Error: locator.innerText: Test timeout of 30000ms exceeded.
  13 |     
  14 |     console.log(`Country of Helen Bennet is: ${country}`);
  15 |     await expect(helenrow.locator('td').nth(2)).toHaveText('UK');
  16 | 
  17 | })
```