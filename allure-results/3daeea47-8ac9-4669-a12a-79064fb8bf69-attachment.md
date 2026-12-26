# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 15_Shadow_DOM\42_Shadow_DOM.spec.ts >> Verify the Shadow DOM feature
- Location: tests\15_Shadow_DOM\42_Shadow_DOM.spec.ts:5:1

# Error details

```
Error: locator.fill: Error: strict mode violation: locator('input[name="email"]') resolved to 2 elements:
    1) <input type="email" name="email" placeholder="you@example.com" data-testid="card-account-email"/> aka getByTestId('card-account-email')
    2) <input type="email" name="email" placeholder="you@example.com" data-testid="card-inside-email"/> aka getByTestId('card-inside-email')

Call log:
  - waiting for locator('input[name="email"]')

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - 'region "Announcement: Playwright Automation Mastery new batch" [ref=e2]':
    - generic [ref=e3]: LIVE
    - link "Playwright Automation Mastery" [ref=e5] [cursor=pointer]:
      - /url: https://class.thetestingacademy.com/playwright-automation-mastery-course
    - generic [ref=e6]: New batch
    - generic [ref=e7]: "|"
    - generic [ref=e8]:
      - text: Code
      - code [ref=e9]: PROMODE
    - link "Enroll" [ref=e10] [cursor=pointer]:
      - /url: https://class.thetestingacademy.com/playwright-automation-mastery-course
    - link "Chat on WhatsApp" [ref=e11] [cursor=pointer]:
      - /url: https://sdet.live/WhatsApp
      - text: ☎
    - button "Dismiss banner" [ref=e12] [cursor=pointer]: ×
  - generic [ref=e13]:
    - complementary "Practice navigation" [ref=e14]:
      - generic [ref=e15]:
        - link "T The Testing Academy" [ref=e16] [cursor=pointer]:
          - /url: /playwright/index.html
          - generic [ref=e17]: T
          - strong [ref=e19]: The Testing Academy
        - button "Toggle sidebar" [ref=e20] [cursor=pointer]
      - generic [ref=e24]:
        - searchbox "/" [ref=e28]
        - generic [ref=e29]: /
      - navigation [ref=e30]:
        - generic [ref=e31]:
          - button "JavaScript" [expanded] [ref=e32] [cursor=pointer]
          - list [ref=e39]:
            - listitem [ref=e40]:
              - link "Overview" [ref=e41] [cursor=pointer]:
                - /url: /playwright/learn/javascript/index.html
            - listitem [ref=e47]:
              - link "Foundations (ch 1-4)" [ref=e48] [cursor=pointer]:
                - /url: /playwright/learn/javascript/foundations.html
            - listitem [ref=e51]:
              - generic [ref=e52]:
                - generic [ref=e54]: Control flow (ch 5-7)
                - generic [ref=e55]: soon
            - listitem [ref=e56]:
              - generic [ref=e57]:
                - generic [ref=e59]: Data structures (ch 8-12)
                - generic [ref=e60]: soon
            - listitem [ref=e61]:
              - generic [ref=e62]:
                - generic [ref=e64]: Functions (ch 9 + 13)
                - generic [ref=e65]: soon
            - listitem [ref=e66]:
              - generic [ref=e67]:
                - generic [ref=e69]: Async (ch 14-15)
                - generic [ref=e70]: soon
            - listitem [ref=e71]:
              - generic [ref=e72]:
                - generic [ref=e74]: OOP (ch 16-17)
                - generic [ref=e75]: soon
            - listitem [ref=e76]:
              - link "JS notes" [ref=e77] [cursor=pointer]:
                - /url: /playwright/notes.html
        - generic [ref=e84]:
          - button "TypeScript" [expanded] [ref=e85] [cursor=pointer]
          - list [ref=e92]:
            - listitem [ref=e93]:
              - link "Overview" [ref=e94] [cursor=pointer]:
                - /url: /playwright/learn/typescript/index.html
            - listitem [ref=e100]:
              - link "Setup + basics" [ref=e101] [cursor=pointer]:
                - /url: /playwright/learn/typescript/index.html#mod-1
            - listitem [ref=e104]:
              - link "Types deep dive" [ref=e105] [cursor=pointer]:
                - /url: /playwright/learn/typescript/index.html#mod-2
            - listitem [ref=e108]:
              - link "Interfaces" [ref=e109] [cursor=pointer]:
                - /url: /playwright/learn/typescript/index.html#mod-3
            - listitem [ref=e112]:
              - link "Enums" [ref=e113] [cursor=pointer]:
                - /url: /playwright/learn/typescript/index.html#mod-4
            - listitem [ref=e116]:
              - link "Generics" [ref=e117] [cursor=pointer]:
                - /url: /playwright/learn/typescript/index.html#mod-5
            - listitem [ref=e120]:
              - link "Access modifiers + classes" [ref=e121] [cursor=pointer]:
                - /url: /playwright/learn/typescript/index.html#mod-6
        - generic [ref=e124]:
          - button "Playwright fundamentals" [expanded] [ref=e125] [cursor=pointer]
          - list [ref=e132]:
            - listitem [ref=e133]:
              - link "Overview" [ref=e134] [cursor=pointer]:
                - /url: /playwright/learn/playwright-fundamentals/overview.html
            - listitem [ref=e140]:
              - link "Architecture deep dive" [ref=e141] [cursor=pointer]:
                - /url: /playwright/playwright-e2e-architecture-blueprint.html
            - listitem [ref=e144]:
              - link "LangChain agent guide" [ref=e145] [cursor=pointer]:
                - /url: /playwright/playwright-agent-with-langchain.html
            - listitem [ref=e148]:
              - link "Playwright MCP tutorial" [ref=e149] [cursor=pointer]:
                - /url: /playwright/playwright-mcp.html
            - listitem [ref=e152]:
              - link "AI agents guide" [ref=e153] [cursor=pointer]:
                - /url: /playwright/playwright-ai-agents.html
            - listitem [ref=e156]:
              - link "Curriculum hub" [ref=e157] [cursor=pointer]:
                - /url: /playwright/learn/playwright-fundamentals/index.html
            - listitem [ref=e160]:
              - link "Multiple Element Filter" [ref=e161] [cursor=pointer]:
                - /url: /playwright/multiple_element_filter.html
            - listitem [ref=e167]:
              - link "Web Table Directory" [ref=e168] [cursor=pointer]:
                - /url: /playwright/webtable.html
            - listitem [ref=e176]:
              - link "QA Profile Form" [ref=e177] [cursor=pointer]:
                - /url: /playwright/tables/practice.html
            - listitem [ref=e183]:
              - link "Companies Table" [ref=e184] [cursor=pointer]:
                - /url: /playwright/tables/webtable.html
            - listitem [ref=e190]:
              - link "Tall Buildings Table" [ref=e191] [cursor=pointer]:
                - /url: /playwright/tables/webtable1.html
            - listitem [ref=e196]:
              - link "Custom Dropdowns" [ref=e197] [cursor=pointer]:
                - /url: /playwright/tables/dropdowns.html
            - listitem [ref=e203]:
              - link "Select Box Variants" [ref=e204] [cursor=pointer]:
                - /url: /playwright/tables/select-boxes.html
            - listitem [ref=e210]:
              - link "Sortable Admin Table" [ref=e211] [cursor=pointer]:
                - /url: /playwright/tables/sortable.html
            - listitem [ref=e218]:
              - link "Cricket Scorecard" [ref=e219] [cursor=pointer]:
                - /url: /playwright/tables/scorecard.html
            - listitem [ref=e225]:
              - link "Frames overview" [ref=e226] [cursor=pointer]:
                - /url: /playwright/frames/index.html
            - listitem [ref=e231]:
              - link "Multi-frame frameset" [ref=e232] [cursor=pointer]:
                - /url: /playwright/frames/multi-frames.html
            - listitem [ref=e240]:
              - link "Nested iframes" [ref=e241] [cursor=pointer]:
                - /url: /playwright/frames/nested-iframes.html
            - listitem [ref=e248]:
              - link "Courses frameset" [ref=e249] [cursor=pointer]:
                - /url: /playwright/frames/courses-frameset.html
            - listitem [ref=e254]:
              - link "SVG locators" [ref=e255] [cursor=pointer]:
                - /url: /playwright/widgets/svg.html
            - listitem [ref=e262]:
              - link "Shadow DOM" [ref=e263] [cursor=pointer]:
                - /url: /playwright/widgets/shadow-dom.html
            - listitem [ref=e268]:
              - link "Calendar / date picker" [ref=e269] [cursor=pointer]:
                - /url: /playwright/widgets/calendar.html
            - listitem [ref=e274]:
              - link "Drag and drop" [ref=e275] [cursor=pointer]:
                - /url: /playwright/widgets/dnd.html
            - listitem [ref=e278]:
              - link "Toasts and notifications" [ref=e279] [cursor=pointer]:
                - /url: /playwright/widgets/toasts.html
            - listitem [ref=e282]:
              - link "Native dialogs" [ref=e283] [cursor=pointer]:
                - /url: /playwright/widgets/dialogs.html
            - listitem [ref=e288]:
              - link "Hover menus" [ref=e289] [cursor=pointer]:
                - /url: /playwright/widgets/hover-menu.html
            - listitem [ref=e294]:
              - link "Right-click menu" [ref=e295] [cursor=pointer]:
                - /url: /playwright/widgets/context-menu.html
            - listitem [ref=e300]:
              - link "Keyboard navigation" [ref=e301] [cursor=pointer]:
                - /url: /playwright/widgets/keyboard-form.html
            - listitem [ref=e307]:
              - link "Windows and Tabs" [ref=e308] [cursor=pointer]:
                - /url: /playwright/widgets/windows-tabs.html
            - listitem [ref=e311]:
              - link "Upload and Download" [ref=e312] [cursor=pointer]:
                - /url: /playwright/widgets/upload-download.html
            - listitem [ref=e315]:
              - link "Scroll" [ref=e316] [cursor=pointer]:
                - /url: /playwright/widgets/scroll.html
            - listitem [ref=e322]:
              - link "Assertions (expect)" [ref=e323] [cursor=pointer]:
                - /url: /playwright/widgets/expect.html
            - listitem [ref=e328]:
              - link "Test modifiers, hooks, data" [ref=e329] [cursor=pointer]:
                - /url: /playwright/widgets/test-modifiers.html
            - listitem [ref=e332]:
              - link "Data-driven + POM" [ref=e333] [cursor=pointer]:
                - /url: /playwright/widgets/data-driven.html
            - listitem [ref=e340]:
              - link "Network interception" [ref=e341] [cursor=pointer]:
                - /url: /playwright/network/intercept.html
            - listitem [ref=e346]:
              - link "TTACart demo" [ref=e347] [cursor=pointer]:
                - /url: /playwright/ttacart/index.html
            - listitem [ref=e354]:
              - link "TTAStays booking" [ref=e355] [cursor=pointer]:
                - /url: /playwright/booking/index.html
            - listitem [ref=e361]:
              - link "Advance Playwright framework" [ref=e362] [cursor=pointer]:
                - /url: /playwright/advance-framework.html
        - generic [ref=e368]:
          - button "Playwright API Testing" [expanded] [ref=e369] [cursor=pointer]
          - list [ref=e376]:
            - listitem [ref=e377]:
              - link "Overview" [ref=e378] [cursor=pointer]:
                - /url: /playwright/learn/playwright-api/index.html
            - listitem [ref=e384]:
              - link "CRUD basics" [ref=e385] [cursor=pointer]:
                - /url: /playwright/learn/playwright-api/crud.html
            - listitem [ref=e388]:
              - link "Auth + Schema" [ref=e389] [cursor=pointer]:
                - /url: /playwright/learn/playwright-api/auth-schema.html
            - listitem [ref=e392]:
              - link "Network monitoring" [ref=e393] [cursor=pointer]:
                - /url: /playwright/learn/playwright-api/network.html
        - generic [ref=e396]:
          - button "Playwright BDD (Cucumber)" [expanded] [ref=e397] [cursor=pointer]
          - list [ref=e405]:
            - listitem [ref=e406]:
              - link "Overview" [ref=e407] [cursor=pointer]:
                - /url: /playwright/learn/playwright-cucumber/index.html
            - listitem [ref=e413]:
              - link "Setup + first run" [ref=e414] [cursor=pointer]:
                - /url: /playwright/learn/playwright-cucumber/setup.html
            - listitem [ref=e417]:
              - link "Data-driven" [ref=e418] [cursor=pointer]:
                - /url: /playwright/learn/playwright-cucumber/data-driven.html
            - listitem [ref=e421]:
              - link "CI + tags + env" [ref=e422] [cursor=pointer]:
                - /url: /playwright/learn/playwright-cucumber/ci-tags-env.html
        - generic [ref=e425]:
          - button "Playwright DevOps" [expanded] [ref=e426] [cursor=pointer]
          - list [ref=e435]:
            - listitem [ref=e436]:
              - link "NPM Registry (JFrog/Nexus)" [ref=e437] [cursor=pointer]:
                - /url: /playwright/learn/playwright-registry/index.html
            - listitem [ref=e440]:
              - link "Docker setup" [ref=e441] [cursor=pointer]:
                - /url: /playwright/learn/playwright-docker/index.html
            - listitem [ref=e444]:
              - link "Sharding multi-container" [ref=e445] [cursor=pointer]:
                - /url: /playwright/learn/playwright-shard/index.html
        - generic [ref=e448]:
          - button "Playwright AI" [expanded] [ref=e449] [cursor=pointer]
          - list [ref=e457]:
            - listitem [ref=e458]:
              - link "Curriculum hub" [ref=e459] [cursor=pointer]:
                - /url: /playwright/learn/playwright-ai-agents/index.html
            - listitem [ref=e462]:
              - link "Framework + AI (V2)" [ref=e463] [cursor=pointer]:
                - /url: /playwright/advance-framework-ai.html
            - listitem [ref=e466]:
              - link "TTACart + AI live demo" [ref=e467] [cursor=pointer]:
                - /url: /playwright/ttacart-ai/index.html
            - listitem [ref=e470]:
              - link "TTA AI Chat sandbox" [ref=e471] [cursor=pointer]:
                - /url: /playwright/ai-chat/index.html
        - generic [ref=e474]:
          - button "Playwright MCP" [expanded] [ref=e475] [cursor=pointer]
          - list [ref=e484]:
            - listitem [ref=e485]:
              - link "Curriculum hub" [ref=e486] [cursor=pointer]:
                - /url: /playwright/learn/playwright-mcp/index.html
        - generic [ref=e489]:
          - button "Playwright CLI" [expanded] [ref=e490] [cursor=pointer]
          - list [ref=e497]:
            - listitem [ref=e498]:
              - link "Curriculum hub" [ref=e499] [cursor=pointer]:
                - /url: /playwright/learn/playwright-cli/index.html
            - listitem [ref=e502]:
              - link "SnapLocator (Chrome ext)" [ref=e503] [cursor=pointer]:
                - /url: /playwright/snaplocator.html
      - generic [ref=e509]:
        - generic [ref=e510]: © The Testing Academy · 2026
        - button "Toggle dark mode" [ref=e511] [cursor=pointer]
    - generic [ref=e514]:
      - banner [ref=e515]:
        - button "Open sidebar" [ref=e516] [cursor=pointer]
        - generic [ref=e519]:
          - link "Practice" [ref=e520] [cursor=pointer]:
            - /url: /playwright/index.html
          - generic [ref=e523]: Widgets
          - strong [ref=e526]: Shadow DOM
        - generic [ref=e527]:
          - generic [ref=e528] [cursor=pointer]:
            - checkbox "Locator markers" [checked] [ref=e529]
            - generic [ref=e530]: Locator markers
          - generic [ref=e531]: 3 custom elements
          - button "Toggle dark mode" [ref=e532] [cursor=pointer]
      - main [ref=e538]:
        - region "Shadow DOM practice" [ref=e539]:
          - generic [ref=e540]: Widget practice · Web components
          - heading [level=1] [ref=e542]:
            - text: Shadow
            - emphasis [ref=e543]: DOM
            - text: practice
          - paragraph [ref=e544]:
            - text: Three custom elements (
            - code [ref=e545]: <tta-input-card>
            - text: ","
            - code [ref=e546]: <tta-counter>
            - text: ","
            - code [ref=e547]: <tta-nested>
            - text: ) build their UI inside an
            - emphasis [ref=e548]: open
            - text: shadow root. Modern Playwright pierces shadow boundaries automatically — most of the time you can write the same selector you'd use for regular DOM. The third example nests one custom element inside another, so chained piercing comes into play.
        - region "Shadow DOM workspace" [ref=e549]:
          - generic [ref=e550]:
            - article [ref=e551]:
              - heading [level=2] [ref=e552]:
                - text: ①
                - code [ref=e553]: <tta-input-card>
                - text: — single shadow root
              - paragraph [ref=e554]:
                - text: Inputs, a button, and a status line live entirely inside the component's shadow root. Targets like
                - code [ref=e555]: tta-input-card input[name="email"]
                - text: still work.
              - generic [ref=e557]:
                - heading "Sign in" [level=3] [ref=e558]
                - generic [ref=e559]:
                  - generic [ref=e560]: Email
                  - textbox "you@example.com" [ref=e561]: pumarpalli@gmail.com
                - generic [ref=e562]:
                  - generic [ref=e563]: Password
                  - textbox "••••••" [ref=e564]: Pavan@123
                - button "Submit" [ref=e565] [cursor=pointer]
                - generic [ref=e566]: "{ \"email\": \"pumarpalli@gmail.com\", \"passwordLength\": 9, \"when\": \"5:50:30 PM\" }"
              - generic [ref=e567]:
                - generic [ref=e568]:
                  - generic [ref=e569]: id
                  - text: =card-1
                - generic [ref=e570]:
                  - generic [ref=e571]: data-testid
                  - text: =card-account
                - generic [ref=e572]:
                  - generic [ref=e573]: tag
                  - text: =tta-input-card
                - generic [ref=e574]:
                  - generic [ref=e575]: shadow inputs
                  - text: =name=email · name=password
                - generic [ref=e576]:
                  - generic [ref=e577]: shadow button
                  - text: =data-testid=card-submit
              - generic [ref=e578]: "{ \"email\": \"pumarpalli@gmail.com\", \"passwordLength\": 9, \"when\": \"5:50:30 PM\" }"
            - article [ref=e579]:
              - heading [level=2] [ref=e580]:
                - text: ②
                - code [ref=e581]: <tta-counter>
                - text: — buttons with role + aria-label
              - paragraph [ref=e582]:
                - text: A counter component with shadow-internal increment / decrement buttons that expose
                - code [ref=e583]: role="button"
                - text: and aria-labels for accessible-name locators.
              - generic [ref=e585]:
                - button "Decrement" [ref=e586] [cursor=pointer]: −
                - generic [ref=e587]: "5"
                - button "Increment" [ref=e588] [cursor=pointer]: +
                - generic [ref=e589]: cart
              - generic [ref=e591]:
                - button "Decrement" [ref=e592] [cursor=pointer]: −
                - generic [ref=e593]: "0"
                - button "Increment" [ref=e594] [cursor=pointer]: +
                - generic [ref=e595]: quantity
              - generic [ref=e596]:
                - generic [ref=e597]:
                  - generic [ref=e598]: data-testid
                  - text: =counter-cart · counter-quantity
                - generic [ref=e599]:
                  - generic [ref=e600]: shadow buttons
                  - text: =role=button · aria-label="Decrement"/"Increment"
                - generic [ref=e601]:
                  - generic [ref=e602]: readout
                  - text: =data-testid=counter-value
            - article [ref=e603]:
              - heading [level=2] [ref=e604]:
                - text: ③
                - code [ref=e605]: <tta-nested>
                - text: — shadow inside shadow
              - paragraph [ref=e606]:
                - text: An outer custom element renders an inner
                - code [ref=e607]: <tta-input-card>
                - text: inside its own shadow root. Playwright pierces both layers in one selector.
              - generic [ref=e609]:
                - generic [ref=e610]: Outer shadow
                - generic [ref=e612]:
                  - heading "Sign up (inside the nested shadow)" [level=3] [ref=e613]
                  - generic [ref=e614]:
                    - generic [ref=e615]: Email
                    - textbox "you@example.com" [ref=e616]
                  - generic [ref=e617]:
                    - generic [ref=e618]: Password
                    - textbox "••••••" [ref=e619]
                  - button "Submit" [ref=e620] [cursor=pointer]
                  - generic [ref=e621]: No submission yet.
              - generic [ref=e622]:
                - generic [ref=e623]:
                  - generic [ref=e624]: data-testid
                  - text: =nested-host
                - generic [ref=e625]:
                  - generic [ref=e626]: outer shadow
                  - text: =tta-nested
                - generic [ref=e627]:
                  - generic [ref=e628]: inner shadow
                  - text: =tta-input-card[data-testid=card-inside]
          - complementary [ref=e629]:
            - generic [ref=e630]:
              - heading "What students should practise" [level=3] [ref=e631]
              - list [ref=e632]:
                - listitem [ref=e633]:
                  - text: Fill the email + password inside
                  - code [ref=e634]: tta-input-card
                  - text: and submit, asserting the JSON output.
                - listitem [ref=e635]:
                  - text: Click
                  - code [ref=e636]: Increment
                  - text: on the cart counter twice and assert the readout reaches 5.
                - listitem [ref=e637]:
                  - text: Use
                  - code [ref=e638]: "getByRole('button', { name: 'Decrement' })"
                  - text: scoped to one counter so you don't hit the other.
                - listitem [ref=e639]:
                  - text: Drill into the
                  - code [ref=e640]: tta-nested
                  - text: ">"
                  - code [ref=e641]: tta-input-card
                  - text: inner field with one selector.
                - listitem [ref=e642]:
                  - text: Compare auto-piercing with explicit shadow traversal via
                  - code [ref=e643]: page.locator('tta-input-card').locator('input[name="email"]')
                  - text: .
            - group [ref=e644]:
              - generic "Playwright solution Shadow boundaries are pierced by default in modern Playwright. Show solution" [ref=e645] [cursor=pointer]:
                - generic [ref=e649]:
                  - strong [ref=e650]: Playwright solution
                  - generic [ref=e651]: Shadow boundaries are pierced by default in modern Playwright.
                - generic [ref=e652]: Show solution
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | const url = "https://app.thetestingacademy.com/playwright/widgets/shadow-dom";
  4  | 
  5  | test('Verify the Shadow DOM feature', async ({ page }) => {
  6  | 
  7  |     await page.goto(url);
  8  |     const card = page.getByTestId('card-account-card');
  9  |     await card.locator('input[name="email"]').fill("pumarpalli@gmail.com");
  10 |     await card.locator('input[name="password"]').fill("Pavan@123");
  11 |     await card.getByTestId('card-account-submit').click();
  12 |     const cardOutput = await card.getByTestId('card-account-status').innerText();
  13 |     console.log(cardOutput);
  14 | 
  15 |     const cart = page.getByTestId('counter-cart');
  16 |     await cart.getByRole('button', {name : 'Increment'}).click();
  17 |     await cart.getByRole('button', {name : 'Increment'}).click();
  18 |     const value = await cart.getByTestId('counter-value').first().innerText();
  19 |     console.log(value);
  20 | 
  21 |     await page.getByTestId('nested-host');
> 22 |     await page.locator('input[name="email"]').fill("pkumarpalli@gmail.com");
     |                                               ^ Error: locator.fill: Error: strict mode violation: locator('input[name="email"]') resolved to 2 elements:
  23 |     await page.locator('input[name="password"]').fill("Pavan@123");
  24 |     await page.getByTestId('card-inside-submit').click();
  25 |     const output = await page.getByTestId('card-inside-status').innerText();
  26 |     console.log(output);
  27 | 
  28 |     await page.pause();
  29 | 
  30 | })
```