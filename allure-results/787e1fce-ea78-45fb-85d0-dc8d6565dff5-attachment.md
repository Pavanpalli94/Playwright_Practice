# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Tasks\Dec4th_Wingify_ErrorMsg.spec.ts >> Verify the error message for Wingify email field
- Location: tests\Tasks\Dec4th_Wingify_ErrorMsg.spec.ts:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForEvent: Test timeout of 30000ms exceeded.
=========================== logs ===========================
waiting for event "3000"
============================================================
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - generic [ref=e4]:
      - link [ref=e6] [cursor=pointer]:
        - /url: /
        - img "Wingify Logo" [ref=e7]
      - generic [ref=e10]:
        - generic [ref=e11]:
          - heading "Hi 👋 Let's get you started" [level=1] [ref=e12]
          - paragraph [ref=e13]: Free for 30 days. No credit card required.
        - generic [ref=e15]:
          - generic [ref=e16]:
            - generic [ref=e17]:
              - text: Business Email
              - superscript [ref=e18]: "*"
            - textbox "Business Email*" [required] [ref=e19]:
              - /placeholder: name@yourcompany.com
              - text: abc@gmail.com
            - generic [ref=e20]: gmail.com doesn't look like a business domain. Please use your business email.
          - generic [ref=e21]:
            - checkbox "Yes, I agree to receive communications from Wingify. I can opt-out at any time." [checked] [ref=e22] [cursor=pointer]
            - generic [ref=e23] [cursor=pointer]: Yes, I agree to receive communications from Wingify. I can opt-out at any time.
          - generic [ref=e24]:
            - checkbox "I agree to Wingify's Privacy Policy & Terms *" [checked] [ref=e25] [cursor=pointer]
            - generic [ref=e26] [cursor=pointer]:
              - text: I agree to Wingify's
              - link "Privacy Policy" [ref=e27]:
                - /url: /privacy-policy/
              - text: "&"
              - link "Terms" [ref=e28]:
                - /url: /terms/
              - text: "*"
          - button "Create a Free Trial Account" [ref=e30] [cursor=pointer]
    - generic [ref=e32]:
      - generic [ref=e33]:
        - img "ICICI Lombard" [ref=e35]
        - generic [ref=e36]:
          - generic [ref=e37]: +
          - generic [ref=e38]: "44.25"
          - generic [ref=e39]: "%"
        - paragraph [ref=e40]: Mobile Number Submissions
      - generic [ref=e41]:
        - heading "Trusted by 3,000+ leading brands globally" [level=3] [ref=e42]
        - generic [ref=e44]:
          - img "Homecentre Logo" [ref=e46]
          - img "ICICI Logo" [ref=e48]
          - img "HDFC Logo" [ref=e50]
          - img "Paytm Logo" [ref=e52]
          - img "Policy Bazaar Logo" [ref=e54]
          - img "Browserstack Logo" [ref=e56]
  - generic [ref=e58]:
    - generic [ref=e60]:
      - generic [ref=e61]: We use cookies to ensure you get the best experience on our website. You can control how we use cookies by clicking on Cookie Settings. If you continue to use this site, you consent to our use of cookies.
      - generic [ref=e65]:
        - button "Privacy, Cookie Settings, Opens the preference center dialog" [active] [ref=e66] [cursor=pointer]: Cookie Settings
        - button "Allow Cookies" [ref=e67] [cursor=pointer]
    - button "Close" [ref=e69] [cursor=pointer]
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
  9  |     await page.getByRole('button', {name : "Create a Free Trial Account"}).click();
  10 | 
  11 |     const errMsg = await page.locator('.invalid-reason').first().innerText();
  12 | 
  13 |     console.log(errMsg);
  14 | 
  15 |     await expect(errMsg).toEqual("gmail.com doesn't look like a business domain. Please use your business email.");
  16 | 
> 17 |     await page.waitForEvent(3000);
     |                ^ Error: page.waitForEvent: Test timeout of 30000ms exceeded.
  18 | 
  19 | })
```