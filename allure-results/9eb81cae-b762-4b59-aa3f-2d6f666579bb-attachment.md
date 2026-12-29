# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Tasks\Dec11_Automate_CartCheckout.spec.ts >> Verify the complete Cart & Checkout flow
- Location: tests\Tasks\Dec11_Automate_CartCheckout.spec.ts:2:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('id="1"').getByText('Add to cart')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e4]:
    - generic [ref=e7]:
      - generic [ref=e8]:
        - link [ref=e9] [cursor=pointer]:
          - /url: /
          - img "logo" [ref=e10]
        - generic [ref=e11]:
          - link [ref=e12] [cursor=pointer]:
            - /url: /favourites
            - strong [ref=e13]: Favourites
          - link [ref=e14] [cursor=pointer]:
            - /url: /orders
            - strong [ref=e15]: Orders
          - link [ref=e16] [cursor=pointer]:
            - /url: /offers
            - strong [ref=e17]: Offers
      - generic [ref=e18]:
        - generic [ref=e19]:
          - textbox "Search" [ref=e20]
          - button [ref=e21] [cursor=pointer]:
            - img "flowchart main" [ref=e22]
            - text: Search
        - generic [ref=e23]: demouser
        - navigation [ref=e24]:
          - link "Logout" [ref=e25] [cursor=pointer]
    - main [ref=e26]:
      - link [ref=e27] [cursor=pointer]:
        - /url: "#"
        - img "banner main" [ref=e28]
      - generic [ref=e29]:
        - heading "Vendors:" [level=4] [ref=e30]
        - generic [ref=e32] [cursor=pointer]:
          - checkbox "Apple" [ref=e33]
          - generic [ref=e34]: Apple
        - generic [ref=e36] [cursor=pointer]:
          - checkbox "Samsung" [ref=e37]
          - generic [ref=e38]: Samsung
        - generic [ref=e40] [cursor=pointer]:
          - checkbox "Google" [ref=e41]
          - generic [ref=e42]: Google
        - generic [ref=e44] [cursor=pointer]:
          - checkbox "OnePlus" [ref=e45]
          - generic [ref=e46]: OnePlus
      - generic [ref=e47]:
        - generic [ref=e48]: Products
        - generic [ref=e49]:
          - heading "25 Product(s) found." [level=3] [ref=e51]
          - generic [ref=e52]:
            - text: Order by
            - combobox [ref=e53] [cursor=pointer]:
              - option "Select" [selected]
              - option "Lowest to highest"
              - option "Highest to lowest"
        - generic [ref=e54]:
          - button "delete" [ref=e56] [cursor=pointer]
          - img "img" [ref=e61]
          - paragraph [ref=e62]: iPhone 12
          - generic [ref=e63]:
            - generic [ref=e64]: $799.00
            - generic [ref=e65]:
              - generic [ref=e66]: or 9 x
              - generic [ref=e67]: $ 88.78
          - generic [ref=e68] [cursor=pointer]: Add to cart
        - generic [ref=e69]:
          - button "delete" [ref=e71] [cursor=pointer]
          - img "img" [ref=e76]
          - paragraph [ref=e77]: iPhone 12 Mini
          - generic [ref=e78]:
            - generic [ref=e79]: $699.00
            - generic [ref=e80]:
              - generic [ref=e81]: or 9 x
              - generic [ref=e82]: $ 77.67
          - generic [ref=e83] [cursor=pointer]: Add to cart
        - generic [ref=e84]:
          - button "delete" [ref=e86] [cursor=pointer]
          - img "img" [ref=e91]
          - paragraph [ref=e92]: iPhone 12 Pro Max
          - generic [ref=e93]:
            - generic [ref=e94]: $1099.00
            - generic [ref=e95]:
              - generic [ref=e96]: or 9 x
              - generic [ref=e97]: $ 122.11
          - generic [ref=e98] [cursor=pointer]: Add to cart
        - generic [ref=e99]:
          - button "delete" [ref=e101] [cursor=pointer]
          - img "img" [ref=e106]
          - paragraph [ref=e107]: iPhone 12 Pro
          - generic [ref=e108]:
            - generic [ref=e109]: $999.00
            - generic [ref=e110]:
              - generic [ref=e111]: or 5 x
              - generic [ref=e112]: $ 199.80
          - generic [ref=e113] [cursor=pointer]: Add to cart
        - generic [ref=e114]:
          - button "delete" [ref=e116] [cursor=pointer]
          - img "img" [ref=e121]
          - paragraph [ref=e122]: iPhone 11
          - generic [ref=e123]:
            - generic [ref=e124]: $599.00
            - generic [ref=e125]:
              - generic [ref=e126]: or 8 x
              - generic [ref=e127]: $ 74.88
          - generic [ref=e128] [cursor=pointer]: Add to cart
        - generic [ref=e129]:
          - button "delete" [ref=e131] [cursor=pointer]
          - img "img" [ref=e136]
          - paragraph [ref=e137]: iPhone 11 Pro
          - generic [ref=e138]:
            - generic [ref=e139]: $699.00
            - generic [ref=e140]:
              - generic [ref=e141]: or 3 x
              - generic [ref=e142]: $ 233.00
          - generic [ref=e143] [cursor=pointer]: Add to cart
        - generic [ref=e144]:
          - button "delete" [ref=e146] [cursor=pointer]
          - img "iPhone XS" [ref=e151]
          - paragraph [ref=e152]: iPhone XS
          - generic [ref=e153]:
            - generic [ref=e154]: $549.00
            - generic [ref=e155]:
              - generic [ref=e156]: or 4 x
              - generic [ref=e157]: $ 137.25
          - generic [ref=e158] [cursor=pointer]: Add to cart
        - generic [ref=e159]:
          - button "delete" [ref=e161] [cursor=pointer]
          - img "iPhone XR" [ref=e166]
          - paragraph [ref=e167]: iPhone XR
          - generic [ref=e168]:
            - generic [ref=e169]: $499.00
            - generic [ref=e170]:
              - generic [ref=e171]: or 5 x
              - generic [ref=e172]: $ 99.80
          - generic [ref=e173] [cursor=pointer]: Add to cart
        - generic [ref=e174]:
          - button "delete" [ref=e176] [cursor=pointer]
          - img "iPhone XS Max" [ref=e181]
          - paragraph [ref=e182]: iPhone XS Max
          - generic [ref=e183]:
            - generic [ref=e184]: $649.00
            - generic [ref=e185]:
              - generic [ref=e186]: or 7 x
              - generic [ref=e187]: $ 92.71
          - generic [ref=e188] [cursor=pointer]: Add to cart
        - generic [ref=e189]:
          - button "delete" [ref=e191] [cursor=pointer]
          - img "Galaxy S20" [ref=e196]
          - paragraph [ref=e197]: Galaxy S20
          - generic [ref=e198]:
            - generic [ref=e199]: $999.00
            - generic [ref=e200]:
              - generic [ref=e201]: or 9 x
              - generic [ref=e202]: $ 111.00
          - generic [ref=e203] [cursor=pointer]: Add to cart
        - generic [ref=e204]:
          - button "delete" [ref=e206] [cursor=pointer]
          - img "Galaxy S20+" [ref=e211]
          - paragraph [ref=e212]: Galaxy S20+
          - generic [ref=e213]:
            - generic [ref=e214]: $1199.00
            - generic [ref=e215]:
              - generic [ref=e216]: or 9 x
              - generic [ref=e217]: $ 133.22
          - generic [ref=e218] [cursor=pointer]: Add to cart
        - generic [ref=e219]:
          - button "delete" [ref=e221] [cursor=pointer]
          - img "Galaxy S20 Ultra" [ref=e226]
          - paragraph [ref=e227]: Galaxy S20 Ultra
          - generic [ref=e228]:
            - generic [ref=e229]: $1399.00
            - generic [ref=e230]:
              - generic [ref=e231]: or 12 x
              - generic [ref=e232]: $ 116.58
          - generic [ref=e233] [cursor=pointer]: Add to cart
        - generic [ref=e234]:
          - button "delete" [ref=e236] [cursor=pointer]
          - img "Galaxy S10" [ref=e241]
          - paragraph [ref=e242]: Galaxy S10
          - generic [ref=e243]:
            - generic [ref=e244]: $899.00
            - generic [ref=e245]:
              - generic [ref=e246]: or 5 x
              - generic [ref=e247]: $ 179.80
          - generic [ref=e248] [cursor=pointer]: Add to cart
        - generic [ref=e249]:
          - button "delete" [ref=e251] [cursor=pointer]
          - img "Galaxy S9" [ref=e256]
          - paragraph [ref=e257]: Galaxy S9
          - generic [ref=e258]:
            - generic [ref=e259]: $699.00
            - generic [ref=e260]:
              - generic [ref=e261]: or 5 x
              - generic [ref=e262]: $ 139.80
          - generic [ref=e263] [cursor=pointer]: Add to cart
        - generic [ref=e264]:
          - button "delete" [ref=e266] [cursor=pointer]
          - img "Galaxy Note 20" [ref=e271]
          - paragraph [ref=e272]: Galaxy Note 20
          - generic [ref=e273]:
            - generic [ref=e274]: $999.00
            - generic [ref=e275]:
              - generic [ref=e276]: or 7 x
              - generic [ref=e277]: $ 142.71
          - generic [ref=e278] [cursor=pointer]: Add to cart
        - generic [ref=e279]:
          - button "delete" [ref=e281] [cursor=pointer]
          - img "Galaxy Note 20 Ultra" [ref=e286]
          - paragraph [ref=e287]: Galaxy Note 20 Ultra
          - generic [ref=e288]:
            - generic [ref=e289]: $1299.00
            - generic [ref=e290]:
              - generic [ref=e291]: or 7 x
              - generic [ref=e292]: $ 185.57
          - generic [ref=e293] [cursor=pointer]: Add to cart
        - generic [ref=e294]:
          - button "delete" [ref=e296] [cursor=pointer]
          - img "Pixel 4" [ref=e301]
          - paragraph [ref=e302]: Pixel 4
          - generic [ref=e303]:
            - generic [ref=e304]: $899.00
            - generic [ref=e305]:
              - generic [ref=e306]: or 5 x
              - generic [ref=e307]: $ 179.80
          - generic [ref=e308] [cursor=pointer]: Add to cart
        - generic [ref=e309]:
          - button "delete" [ref=e311] [cursor=pointer]
          - img "Pixel 3" [ref=e316]
          - paragraph [ref=e317]: Pixel 3
          - generic [ref=e318]:
            - generic [ref=e319]: $599.00
            - generic [ref=e320]:
              - generic [ref=e321]: or 5 x
              - generic [ref=e322]: $ 119.80
          - generic [ref=e323] [cursor=pointer]: Add to cart
        - generic [ref=e324]:
          - button "delete" [ref=e326] [cursor=pointer]
          - img "Pixel 2" [ref=e331]
          - paragraph [ref=e332]: Pixel 2
          - generic [ref=e333]:
            - generic [ref=e334]: $399.00
            - generic [ref=e335]:
              - generic [ref=e336]: or 3 x
              - generic [ref=e337]: $ 133.00
          - generic [ref=e338] [cursor=pointer]: Add to cart
        - generic [ref=e339]:
          - button "delete" [ref=e341] [cursor=pointer]
          - img "One Plus 8" [ref=e346]
          - paragraph [ref=e347]: One Plus 8
          - generic [ref=e348]:
            - generic [ref=e349]: $799.00
            - generic [ref=e350]:
              - generic [ref=e351]: or 6 x
              - generic [ref=e352]: $ 133.17
          - generic [ref=e353] [cursor=pointer]: Add to cart
        - generic [ref=e354]:
          - button "delete" [ref=e356] [cursor=pointer]
          - img "One Plus 8T" [ref=e361]
          - paragraph [ref=e362]: One Plus 8T
          - generic [ref=e363]:
            - generic [ref=e364]: $899.00
            - generic [ref=e365]:
              - generic [ref=e366]: or 6 x
              - generic [ref=e367]: $ 149.83
          - generic [ref=e368] [cursor=pointer]: Add to cart
        - generic [ref=e369]:
          - button "delete" [ref=e371] [cursor=pointer]
          - img "One Plus 8 Pro" [ref=e376]
          - paragraph [ref=e377]: One Plus 8 Pro
          - generic [ref=e378]:
            - generic [ref=e379]: $899.00
            - generic [ref=e380]:
              - generic [ref=e381]: or 6 x
              - generic [ref=e382]: $ 149.83
          - generic [ref=e383] [cursor=pointer]: Add to cart
        - generic [ref=e384]:
          - button "delete" [ref=e386] [cursor=pointer]
          - img "One Plus 7T" [ref=e391]
          - paragraph [ref=e392]: One Plus 7T
          - generic [ref=e393]:
            - generic [ref=e394]: $599.00
            - generic [ref=e395]:
              - generic [ref=e396]: or 6 x
              - generic [ref=e397]: $ 99.83
          - generic [ref=e398] [cursor=pointer]: Add to cart
        - generic [ref=e399]:
          - button "delete" [ref=e401] [cursor=pointer]
          - img "One Plus 7" [ref=e406]
          - paragraph [ref=e407]: One Plus 7
          - generic [ref=e408]:
            - generic [ref=e409]: $499.00
            - generic [ref=e410]:
              - generic [ref=e411]: or 3 x
              - generic [ref=e412]: $ 166.33
          - generic [ref=e413] [cursor=pointer]: Add to cart
        - generic [ref=e414]:
          - button "delete" [ref=e416] [cursor=pointer]
          - img "One Plus 6T" [ref=e421]
          - paragraph [ref=e422]: One Plus 6T
          - generic [ref=e423]:
            - generic [ref=e424]: $429.00
            - generic [ref=e425]:
              - generic [ref=e426]: or 3 x
              - generic [ref=e427]: $ 143.00
          - generic [ref=e428] [cursor=pointer]: Add to cart
    - generic [ref=e429]:
      - generic [ref=e430] [cursor=pointer]: "0"
      - generic [ref=e432]:
        - generic [ref=e433]:
          - generic [ref=e434]: "0"
          - text: Bag
        - paragraph [ref=e437]: Add some products in the bag :)
        - generic [ref=e438]:
          - generic [ref=e439]: SUBTOTAL
          - paragraph [ref=e441]: $ 0.00
          - generic [ref=e442] [cursor=pointer]: Continue Shopping
    - generic [ref=e443]:
      - separator [ref=e444]
      - img "flowchart main" [ref=e445]
      - generic [ref=e446]: Exclusive offers coming soon
      - generic [ref=e447]:
        - generic [ref=e448]:
          - generic [ref=e449]:
            - generic [ref=e450]:
              - link "Offers" [ref=e451] [cursor=pointer]:
                - /url: /offers
              - link "Contact Us" [ref=e452] [cursor=pointer]:
                - /url: /contact
              - link "Privacy Policy" [ref=e453] [cursor=pointer]:
                - /url: /privacy
              - link "Careers" [ref=e454] [cursor=pointer]:
                - /url: /careers
            - list [ref=e455]:
              - listitem [ref=e456]: A single, simple list item.
            - paragraph [ref=e457]: © 2026 BrowserStack Demo
          - generic [ref=e458]:
            - text: Privacy Policy
            - link "Read More" [ref=e459] [cursor=pointer]:
              - /url: /
        - generic [ref=e461]:
          - textbox "Email" [required] [ref=e462]
          - button "Subscribe to Newsletter" [ref=e463] [cursor=pointer]
  - alert [ref=e464]: StackDemo
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test';
  2  | test('Verify the complete Cart & Checkout flow', async ({ page }) => {
  3  | 
  4  |     await page.goto("https://bstackdemo.com/signin");
  5  |     await page.getByText("Select Username").click();
  6  |     await page.getByText("demouser", {exact: true}).click();
  7  |     await page.getByText("Select Password").click();
  8  |     await page.getByText("testingisfun99", {exact:true}).click();
  9  |     await page.getByText("Log In").click();
  10 | 
> 11 |     await page.locator('id="1"').getByText("Add to cart").click();
     |                                                           ^ Error: locator.click: Test timeout of 30000ms exceeded.
  12 |     await page.waitForTimeout(1000);
  13 |     await page.getByText('Checkout').click();
  14 |     await page.waitForTimeout(1000);
  15 | 
  16 |     await page.getByText('First Name').fill("ABCD");
  17 |     await page.getByRole('textbox', {name:"Last Name"}).fill("DEF");
  18 |     await page.getByRole('textbox', {name:"Address"}).fill("Hyderabad");
  19 |     await page.getByRole('textbox', {name:"State/Province"}).fill("Telangana");
  20 |     await page.getByRole('textbox', {name:"Postal Code"}).fill("500072");
  21 |     await page.getByRole('button', {name:"Submit"}).click();
  22 |     await page.waitForTimeout(1000);
  23 | 
  24 |     await expect(page.getByText('Your Order has been successfully placed.')).toBeVisible();
  25 |     await expect(page.getByAltText("iPhone 12")).toBeVisible();
  26 | 
  27 |     await page.pause();
  28 | 
  29 | 
  30 | })
```