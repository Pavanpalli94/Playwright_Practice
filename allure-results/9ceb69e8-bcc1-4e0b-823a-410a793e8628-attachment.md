# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 10_Web_tables\21_WT.spec.ts >> Verify the Web Table example
- Location: tests\10_Web_tables\21_WT.spec.ts:3:1

# Error details

```
Error: locator.innerText: Unsupported token "{" while parsing css selector "${dynamicpath}/following-sibling::td". Did you mean to CSS.escape it?
Call log:
  - waiting for ${dynamicpath}/following-sibling::td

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
  3  | test('Verify the Web Table example', async ({ page }) => {
  4  | 
  5  |     await page.goto("https://awesomeqa.com/webtable.html");
  6  | 
  7  |     const firstpart = "//table[@id='customers']/tbody/tr[";
  8  |     const secondpart = "]/td[";
  9  |     const thirdpart = "]";
  10 | 
  11 |     const row = await page.locator("//table[@id='customers']/tbody/tr").count();
  12 |     const col = await page.locator("//table[@id='customers']/tbody/tr[2]/td").count();
  13 | 
  14 |     console.log("Number of rows:", await row);
  15 |     console.log("Number of columns:", await col);
  16 | 
  17 |     for (let i=2; i<=row; i++){
  18 | 
  19 |         for (let j=1; j<=col; j++){
  20 | 
  21 |             const dynamicpath = `${firstpart}${i}${secondpart}${j}${thirdpart}`;
  22 |             const celltext = await page.locator(dynamicpath).innerText();
  23 |         
  24 |             if (celltext === "Helen Bennett"){
  25 | 
  26 |                 const countrypart = '${dynamicpath}/following-sibling::td';
> 27 |                 const countrytext = await page.locator(countrypart).innerText();
     |                                                                     ^ Error: locator.innerText: Unsupported token "{" while parsing css selector "${dynamicpath}/following-sibling::td". Did you mean to CSS.escape it?
  28 | 
  29 |                 console.log("Country of Helen Bennett is:", countrytext);
  30 |             }
  31 |         }
  32 |     }
  33 | 
  34 | });
```