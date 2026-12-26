# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 10_Web_tables\25_WT_Pagination.spec.ts >> Verify the Pagination example from the Webtable
- Location: tests\10_Web_tables\25_WT_Pagination.spec.ts:3:1

# Error details

```
Error: locator.innerText: Error: strict mode violation: locator('td[data-col="email"]') resolved to 8 elements:
    1) <td data-col="email">sofia@tta.dev</td> aka getByRole('cell', { name: 'sofia@tta.dev' })
    2) <td data-col="email">giulia@tta.dev</td> aka getByRole('cell', { name: 'giulia@tta.dev' })
    3) <td data-col="email">marco@tta.dev</td> aka getByRole('cell', { name: 'marco@tta.dev' })
    4) <td data-col="email">luca@tta.dev</td> aka getByRole('cell', { name: 'luca@tta.dev' })
    5) <td data-col="email">hiroshi@tta.dev</td> aka getByRole('cell', { name: 'hiroshi@tta.dev' })
    6) <td data-col="email">yuki@tta.dev</td> aka getByRole('cell', { name: 'yuki@tta.dev' })
    7) <td data-col="email">kenji@tta.dev</td> aka getByRole('cell', { name: 'kenji@tta.dev' })
    8) <td data-col="email">aiko@tta.dev</td> aka getByRole('cell', { name: 'aiko@tta.dev' })

Call log:
  - waiting for locator('td[data-col="email"]')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
          - generic [ref=e523]: Tables
          - strong [ref=e526]: Companies Table
        - generic [ref=e527]:
          - generic [ref=e528] [cursor=pointer]:
            - checkbox "Locator markers" [checked] [ref=e529]
            - generic [ref=e530]: Locator markers
          - generic [ref=e531]: 3 columns · 6 rows
          - button "Toggle dark mode" [ref=e532] [cursor=pointer]
      - main [ref=e538]:
        - region "Companies web table practice" [ref=e539]:
          - generic [ref=e540]: Web table practice · Simple grid
          - heading [level=1] [ref=e542]:
            - text: Companies
            - emphasis [ref=e543]: web table
            - text: practice
          - paragraph [ref=e544]:
            - text: A minimal three-column table —
            - strong [ref=e545]: Company
            - text: ","
            - strong [ref=e546]: Contact
            - text: ","
            - strong [ref=e547]: Country
            - text: . Perfect for practising row counting, cell text reads, and locator strategies before scaling up to bigger tables.
        - region "Companies table workspace" [ref=e548]:
          - generic [ref=e549]:
            - generic [ref=e550]:
              - heading "Companies directory" [level=2] [ref=e551]
              - generic [ref=e552]: Static data
            - generic [ref=e554]:
              - generic [ref=e555]:
                - generic [ref=e556]: id
                - text: =companies-table
              - generic [ref=e557]:
                - generic [ref=e558]: data-testid
                - text: =companies-table
              - generic [ref=e559]:
                - generic [ref=e560]: row
                - text: data-testid=row-google · row-meta · row-microsoft · …
              - generic [ref=e561]:
                - generic [ref=e562]: cell
                - text: data-col=company / contact / country
            - table "Companies table" [ref=e564]:
              - rowgroup [ref=e565]:
                - row [ref=e566]:
                  - columnheader "Company" [ref=e567]
                  - columnheader "Contact" [ref=e568]
                  - columnheader "Country" [ref=e569]
              - rowgroup [ref=e570]:
                - row [ref=e571]:
                  - cell "Google" [ref=e572]
                  - cell "Maria Anders" [ref=e573]
                  - cell "Germany" [ref=e574]
                - row [ref=e575]:
                  - cell "Meta" [ref=e576]
                  - cell "Francisco Chang" [ref=e577]
                  - cell "Mexico" [ref=e578]
                - row [ref=e579]:
                  - cell "Microsoft" [ref=e580]
                  - cell "Roland Mendel" [ref=e581]
                  - cell "Austria" [ref=e582]
                - row [ref=e583]:
                  - cell "Island Trading" [ref=e584]
                  - cell "Helen Bennett" [ref=e585]
                  - cell "UK" [ref=e586]
                - row [ref=e587]:
                  - cell "Adobe" [ref=e588]
                  - cell "Yoshi Tannamuri" [ref=e589]
                  - cell "Canada" [ref=e590]
                - row [ref=e591]:
                  - cell "Amazon" [ref=e592]
                  - cell "Giovanni Rovelli" [ref=e593]
                  - cell "Italy" [ref=e594]
          - complementary [ref=e595]:
            - generic [ref=e596]:
              - heading "What students should practise" [level=3] [ref=e597]
              - list [ref=e598]:
                - listitem [ref=e599]:
                  - text: "Count rows:"
                  - code [ref=e600]: page.locator('table tbody tr').count()
                  - text: .
                - listitem [ref=e601]:
                  - text: Read all Country cells and assert they include
                  - code [ref=e602]: Italy
                  - text: .
                - listitem [ref=e603]:
                  - text: Find the row whose Company is
                  - code [ref=e604]: Adobe
                  - text: and read its Contact.
                - listitem [ref=e605]:
                  - text: Pull the entire row text using
                  - code [ref=e606]: allInnerTexts()
                  - text: .
            - group [ref=e607]:
              - generic "Playwright solution Reveal once you have written your own attempts. Show solution" [ref=e608] [cursor=pointer]:
                - generic [ref=e612]:
                  - strong [ref=e613]: Playwright solution
                  - generic [ref=e614]: Reveal once you have written your own attempts.
                - generic [ref=e615]: Show solution
        - region "Employees web table with pagination" [ref=e616]:
          - generic [ref=e617]: Bonus · Paginated web table
          - heading [level=1] [ref=e619]:
            - text: Employees
            - emphasis [ref=e620]: web table
            - text: with pagination
          - paragraph [ref=e621]:
            - text: 24 employee rows split across 3 pages (8 per page). Practise the classic interview pattern —
            - strong [ref=e622]: walk every page, collect every row
            - text: "— in two styles:"
            - emphasis [ref=e623]: known page count
            - text: (for loop) and
            - emphasis [ref=e624]: unknown page count
            - text: (while next-button enabled).
        - region "Paginated employees table workspace" [ref=e625]:
          - generic [ref=e626]:
            - generic [ref=e627]:
              - heading "Employees directory" [level=2] [ref=e628]
              - generic [ref=e629]: 24 rows · 3 pages
            - generic [ref=e631]:
              - generic [ref=e632]:
                - generic [ref=e633]: id
                - text: =employees-table
              - generic [ref=e634]:
                - generic [ref=e635]: data-testid
                - text: "=employees-table · employees-tbody · page-summary · pager-nav · prev-page · next-page · page-{n}"
              - generic [ref=e636]:
                - generic [ref=e637]: row
                - text: "data-testid=emp-row-{id} · cell data-col=id/name/role/email/country"
            - table "Employees table" [ref=e639]:
              - rowgroup [ref=e640]:
                - row [ref=e641]:
                  - columnheader "#" [ref=e642]
                  - columnheader "Name" [ref=e643]
                  - columnheader "Role" [ref=e644]
                  - columnheader "Email" [ref=e645]
                  - columnheader "Country" [ref=e646]
              - rowgroup [ref=e647]:
                - row [ref=e648]:
                  - cell "9" [ref=e649]
                  - cell "Sofia Rossi" [ref=e650]
                  - cell "SDET" [ref=e651]
                  - cell "sofia@tta.dev" [ref=e652]
                  - cell "Italy" [ref=e653]
                - row [ref=e654]:
                  - cell "10" [ref=e655]
                  - cell "Giulia Bianchi" [ref=e656]
                  - cell "QA Engineer" [ref=e657]
                  - cell "giulia@tta.dev" [ref=e658]
                  - cell "Italy" [ref=e659]
                - row [ref=e660]:
                  - cell "11" [ref=e661]
                  - cell "Marco Conti" [ref=e662]
                  - cell "Manual QA" [ref=e663]
                  - cell "marco@tta.dev" [ref=e664]
                  - cell "Italy" [ref=e665]
                - row [ref=e666]:
                  - cell "12" [ref=e667]
                  - cell "Luca Greco" [ref=e668]
                  - cell "SDET" [ref=e669]
                  - cell "luca@tta.dev" [ref=e670]
                  - cell "Italy" [ref=e671]
                - row [ref=e672]:
                  - cell "13" [ref=e673]
                  - cell "Hiroshi Tanaka" [ref=e674]
                  - cell "Automation Lead" [ref=e675]
                  - cell "hiroshi@tta.dev" [ref=e676]
                  - cell "Japan" [ref=e677]
                - row [ref=e678]:
                  - cell "14" [ref=e679]
                  - cell "Yuki Sato" [ref=e680]
                  - cell "QA Engineer" [ref=e681]
                  - cell "yuki@tta.dev" [ref=e682]
                  - cell "Japan" [ref=e683]
                - row [ref=e684]:
                  - cell "15" [ref=e685]
                  - cell "Kenji Watanabe" [ref=e686]
                  - cell "Performance QA" [ref=e687]
                  - cell "kenji@tta.dev" [ref=e688]
                  - cell "Japan" [ref=e689]
                - row [ref=e690]:
                  - cell "16" [ref=e691]
                  - cell "Aiko Mori" [ref=e692]
                  - cell "SDET" [ref=e693]
                  - cell "aiko@tta.dev" [ref=e694]
                  - cell "Japan" [ref=e695]
            - generic [ref=e696]:
              - generic [ref=e697]: Showing 9–16 of 24
              - generic [ref=e698]:
                - button "‹ Prev" [ref=e699] [cursor=pointer]
                - button "1" [ref=e700] [cursor=pointer]
                - button "2" [ref=e701] [cursor=pointer]
                - button "3" [ref=e702] [cursor=pointer]
                - button "Next ›" [ref=e703] [cursor=pointer]
          - complementary [ref=e704]:
            - generic [ref=e705]:
              - heading "What students should practise" [level=3] [ref=e706]
              - list [ref=e707]:
                - listitem [ref=e708]:
                  - text: Walk every page with a
                  - code [ref=e709]: for
                  - text: loop (page count = 3 is known).
                - listitem [ref=e710]:
                  - text: Walk every page with a
                  - code [ref=e711]: while
                  - text: loop until
                  - code [ref=e712]: next-page
                  - text: is disabled (page count unknown).
                - listitem [ref=e713]: Collect every row's Email across all pages into one array.
                - listitem [ref=e714]:
                  - text: Find the row whose Name is
                  - code [ref=e715]: Priya Kapoor
                  - text: — first detect which page, then read the row.
                - listitem [ref=e716]:
                  - text: Assert
                  - code [ref=e717]: page-summary
                  - text: text after clicking
                  - code [ref=e718]: page-2
                  - text: .
            - group [ref=e719]:
              - 'generic "Playwright solution Two patterns: known page count + unknown. Show solution" [ref=e720] [cursor=pointer]':
                - generic [ref=e724]:
                  - strong [ref=e725]: Playwright solution
                  - generic [ref=e726]: "Two patterns: known page count + unknown."
                - generic [ref=e727]: Show solution
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Verify the Pagination example from the Webtable', async ({page}) => {
  4  | 
  5  |     await page.goto("https://app.thetestingacademy.com/playwright/tables/webtable");
  6  |     let name:string = "Luca Greco";
  7  | 
  8  |     let row;
  9  | 
  10 |     while(true){
  11 | 
  12 |         row = page.locator('#employees-tbody tr').filter({ hasText : name });
  13 | 
  14 |         if(await row.count()){
  15 |             break;
  16 | 
  17 |         }
  18 |         const next = page.getByTestId('next-page');
  19 |         if (await next.isDisabled()){
  20 |             throw new Error("Row not found!");
  21 |         }
  22 |         await next.click();
  23 |     }
  24 | 
> 25 |     const email = await page.locator('td[data-col="email"]').innerText();
     |                                                              ^ Error: locator.innerText: Error: strict mode violation: locator('td[data-col="email"]') resolved to 8 elements:
  26 |     const country = await page.locator('td[data-col="country"]').innerText();
  27 | 
  28 |     console.log(email, country);
  29 |     await page.pause();
  30 | 
  31 | });
```