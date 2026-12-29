# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Tasks\Dec7th_Task1_CuraAppointment.spec.ts >> Verify the Cura appointment site
- Location: tests\Tasks\Dec7th_Task1_CuraAppointment.spec.ts:2:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Make Appointment' })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - link "" [ref=e2] [cursor=pointer]:
    - /url: "#"
  - navigation [ref=e4]:
    - list [ref=e5]:
      - link "" [ref=e6] [cursor=pointer]:
        - /url: "#"
      - listitem [ref=e8]:
        - link "CURA Healthcare" [ref=e9] [cursor=pointer]:
          - /url: ""
      - listitem [ref=e10]:
        - link "Home" [ref=e11] [cursor=pointer]:
          - /url: ""
      - listitem [ref=e12]:
        - link "Login" [ref=e13] [cursor=pointer]:
          - /url: profile.php#login
  - banner [ref=e14]:
    - generic [ref=e15]:
      - heading "CURA Healthcare Service" [level=1] [ref=e16]
      - heading "We Care About Your Health" [level=3] [ref=e17]
      - link "Make Appointment" [ref=e18] [cursor=pointer]:
        - /url: profile.php#login
  - contentinfo [ref=e19]:
    - generic [ref=e22]:
      - heading [level=4] [ref=e23]:
        - strong [ref=e24]: CURA Healthcare Service
      - paragraph [ref=e25]: Atlanta 550 Pharr Road NE Suite 525Atlanta, GA 30305
      - list [ref=e26]:
        - listitem [ref=e27]:
          - generic [ref=e28]: 
          - text: (678) 813-1KMS
        - listitem [ref=e29]:
          - generic [ref=e30]: 
          - link "info@katalon.com" [ref=e31] [cursor=pointer]:
            - /url: mailto:info@katalon.com
      - list [ref=e32]:
        - listitem [ref=e33]:
          - link "" [ref=e34] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e36]:
          - link "" [ref=e37] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e39]:
          - link "" [ref=e40] [cursor=pointer]:
            - /url: "#"
      - separator [ref=e42]
      - paragraph [ref=e43]: Copyright © CURA Healthcare Service 2026
    - text: 
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | test('Verify the Cura appointment site', async ({ page }) => {
  3  | 
  4  |     await page.goto("https://katalon-demo-cura.herokuapp.com/");
  5  | 
> 6  |     await page.getByRole('link', {name : "Make Appointment"}).click();
     |                                                                 ^ Error: locator.click: Test timeout of 30000ms exceeded.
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