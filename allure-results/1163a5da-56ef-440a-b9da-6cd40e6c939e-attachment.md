# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Tasks\Dec16_Task_Automate_OrangeHRM.spec.ts >> test
- Location: tests\Tasks\Dec16_Task_Automate_OrangeHRM.spec.ts:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('.oxd-table-card-cell-checkbox > .oxd-checkbox-wrapper > label > .oxd-checkbox-input > .oxd-icon')

```

# Page snapshot

```yaml
- generic [ref=f4e2]:
  - generic [ref=f4e3]:
    - generic:
      - complementary [ref=f4e4]:
        - navigation "Sidepanel" [ref=f4e5]:
          - generic [ref=f4e6]:
            - link [ref=f4e7] [cursor=pointer]:
              - /url: https://www.orangehrm.com/
              - img "client brand banner" [ref=f4e9]
            - text: 
          - generic [ref=f4e10]:
            - generic [ref=f4e11]:
              - generic [ref=f4e12]:
                - textbox "Search" [ref=f4e15]
                - button "" [ref=f4e16] [cursor=pointer]
              - separator [ref=f4e18]
            - list [ref=f4e19]:
              - listitem [ref=f4e20]:
                - link "Admin" [ref=f4e21] [cursor=pointer]:
                  - /url: /web/index.php/admin/viewAdminModule
              - listitem [ref=f4e25]:
                - link "PIM" [ref=f4e26] [cursor=pointer]:
                  - /url: /web/index.php/pim/viewPimModule
              - listitem [ref=f4e41]:
                - link "Leave" [ref=f4e42] [cursor=pointer]:
                  - /url: /web/index.php/leave/viewLeaveModule
              - listitem [ref=f4e46]:
                - link "Time" [ref=f4e47] [cursor=pointer]:
                  - /url: /web/index.php/time/viewTimeModule
              - listitem [ref=f4e54]:
                - link "Recruitment" [ref=f4e55] [cursor=pointer]:
                  - /url: /web/index.php/recruitment/viewRecruitmentModule
              - listitem [ref=f4e62]:
                - link "My Info" [ref=f4e63] [cursor=pointer]:
                  - /url: /web/index.php/pim/viewMyDetails
              - listitem [ref=f4e70]:
                - link "Performance" [ref=f4e71] [cursor=pointer]:
                  - /url: /web/index.php/performance/viewPerformanceModule
              - listitem [ref=f4e80]:
                - link "Dashboard" [ref=f4e81] [cursor=pointer]:
                  - /url: /web/index.php/dashboard/index
              - listitem [ref=f4e85]:
                - link "Directory" [ref=f4e86] [cursor=pointer]:
                  - /url: /web/index.php/directory/viewDirectory
              - listitem [ref=f4e90]:
                - link "Maintenance" [ref=f4e91] [cursor=pointer]:
                  - /url: /web/index.php/maintenance/viewMaintenanceModule
              - listitem [ref=f4e96]:
                - link "Claim" [ref=f4e97] [cursor=pointer]:
                  - /url: /web/index.php/claim/viewClaimModule
              - listitem [ref=f4e105]:
                - link "Buzz" [ref=f4e106] [cursor=pointer]:
                  - /url: /web/index.php/buzz/viewBuzz
      - banner [ref=f4e110]:
        - generic [ref=f4e111]:
          - generic [ref=f4e112]:
            - text: 
            - heading "PIM" [level=6] [ref=f4e114]
          - link [ref=f4e116]:
            - /url: https://orangehrm.com/open-source/upgrade-to-advanced
            - button "Upgrade" [ref=f4e117] [cursor=pointer]
          - list [ref=f4e123]:
            - listitem [ref=f4e124]:
              - generic [ref=f4e125] [cursor=pointer]:
                - img "profile picture" [ref=f4e126]
                - paragraph [ref=f4e127]: manda user
                - generic [ref=f4e128]: 
        - navigation "Topbar Menu" [ref=f4e130]:
          - list [ref=f4e131]:
            - listitem [ref=f4e132] [cursor=pointer]:
              - generic [ref=f4e133]:
                - text: Configuration
                - generic [ref=f4e134]: 
            - listitem [ref=f4e135] [cursor=pointer]:
              - link "Employee List" [ref=f4e136]:
                - /url: "#"
            - listitem [ref=f4e137] [cursor=pointer]:
              - link "Add Employee" [ref=f4e138]:
                - /url: "#"
            - listitem [ref=f4e139] [cursor=pointer]:
              - link "Reports" [ref=f4e140]:
                - /url: "#"
            - button "" [ref=f4e142] [cursor=pointer]
    - generic [ref=f4e144]:
      - generic [ref=f4e146]:
        - generic [ref=f4e147]:
          - generic [ref=f4e148]:
            - heading "Employee Information" [level=5] [ref=f4e150]
            - button "" [ref=f4e153] [cursor=pointer]
          - separator [ref=f4e155]
          - generic [ref=f4e157]:
            - generic [ref=f4e159]:
              - generic [ref=f4e161]:
                - generic [ref=f4e162]: Employee Name
                - textbox "Type for hints..." [ref=f4e167]: Pavan
              - generic [ref=f4e169]:
                - generic [ref=f4e170]: Employee Id
                - textbox [ref=f4e173]
              - generic [ref=f4e175]:
                - generic [ref=f4e176]: Employment Status
                - generic [ref=f4e180] [cursor=pointer]:
                  - generic [ref=f4e181]: "-- Select --"
                  - generic [ref=f4e182]: 
              - generic [ref=f4e185]:
                - generic [ref=f4e186]: Include
                - generic [ref=f4e190] [cursor=pointer]:
                  - generic [ref=f4e191]: Current Employees Only
                  - generic [ref=f4e192]: 
              - generic [ref=f4e195]:
                - generic [ref=f4e196]: Supervisor Name
                - textbox "Type for hints..." [ref=f4e201]
              - generic [ref=f4e203]:
                - generic [ref=f4e204]: Job Title
                - generic [ref=f4e208] [cursor=pointer]:
                  - generic [ref=f4e209]: "-- Select --"
                  - generic [ref=f4e210]: 
              - generic [ref=f4e213]:
                - generic [ref=f4e214]: Sub Unit
                - generic [ref=f4e218] [cursor=pointer]:
                  - generic [ref=f4e219]: "-- Select --"
                  - generic [ref=f4e220]: 
            - separator [ref=f4e222]
            - generic [ref=f4e223]:
              - button "Reset" [ref=f4e224] [cursor=pointer]
              - button "Search" [active] [ref=f4e225] [cursor=pointer]
        - generic [ref=f4e226]:
          - button " Add" [ref=f4e228] [cursor=pointer]:
            - generic [ref=f4e229]: 
            - text: Add
          - generic [ref=f4e230]:
            - separator [ref=f4e231]
            - generic [ref=f4e232]: No Records Found
          - table [ref=f4e235]:
            - rowgroup [ref=f4e236]:
              - row [ref=f4e237]:
                - columnheader "" [ref=f4e238]:
                  - generic [ref=f4e240] [cursor=pointer]:
                    - checkbox "" [ref=f4e241]
                    - generic [ref=f4e242]: 
                - columnheader "Id " [ref=f4e244]:
                  - text: Id
                  - generic [ref=f4e245]:
                    - generic [ref=f4e246] [cursor=pointer]: 
                    - text:  
                - columnheader "First (& Middle) Name " [ref=f4e247]:
                  - text: First (& Middle) Name
                  - generic [ref=f4e248]:
                    - generic [ref=f4e249] [cursor=pointer]: 
                    - text:  
                - columnheader "Last Name " [ref=f4e250]:
                  - text: Last Name
                  - generic [ref=f4e251]:
                    - generic [ref=f4e252] [cursor=pointer]: 
                    - text:  
                - columnheader "Job Title " [ref=f4e253]:
                  - text: Job Title
                  - generic [ref=f4e254]:
                    - generic [ref=f4e255] [cursor=pointer]: 
                    - text:  
                - columnheader "Employment Status " [ref=f4e256]:
                  - text: Employment Status
                  - generic [ref=f4e257]:
                    - generic [ref=f4e258] [cursor=pointer]: 
                    - text:  
                - columnheader "Sub Unit " [ref=f4e259]:
                  - text: Sub Unit
                  - generic [ref=f4e260]:
                    - generic [ref=f4e261] [cursor=pointer]: 
                    - text:  
                - columnheader "Supervisor " [ref=f4e262]:
                  - text: Supervisor
                  - generic [ref=f4e263]:
                    - generic [ref=f4e264] [cursor=pointer]: 
                    - text:  
                - columnheader "Actions" [ref=f4e265]
            - rowgroup
      - generic [ref=f4e267]:
        - paragraph [ref=f4e268]: OrangeHRM OS 5.9.1
        - paragraph [ref=f4e269]:
          - text: © 2005 - 2026
          - link "OrangeHRM, Inc" [ref=f4e270] [cursor=pointer]:
            - /url: http://www.orangehrm.com/
          - text: . All rights reserved.
  - generic [ref=f4e272] [cursor=pointer]:
    - generic [ref=f4e273]:
      - generic [ref=f4e274]: 
      - generic [ref=f4e277]:
        - paragraph [ref=f4e278]: Info
        - paragraph [ref=f4e279]: No Records Found
    - button "×" [ref=f4e281]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('test', async ({ page }) => {
  4  | 
  5  |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  6  | 
  7  |     await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  8  |     await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  9  |     await page.getByRole('button', { name: 'Login' }).click();
  10 | 
  11 |     await page.getByRole('link', { name: 'PIM' }).click();
  12 |     await page.getByRole('button', { name: ' Add' }).click();
  13 |     await page.getByRole('textbox', { name: 'First Name' }).fill('Pavan');
  14 |     await page.getByRole('textbox', { name: 'Middle Name' }).fill('K');
  15 |     await page.getByRole('textbox', { name: 'Last Name' }).fill('P');
  16 |     await page.getByRole('button', { name: 'Save' }).click();
  17 | 
  18 |     await page.getByRole('link', { name: 'PIM' }).click();
  19 |     await page.getByRole('textbox', { name: 'Type for hints...' }).first().fill('Pavan');
  20 |     await page.getByRole('button', { name: 'Search' }).click();
  21 |     
> 22 |     await page.locator('.oxd-table-card-cell-checkbox > .oxd-checkbox-wrapper > label > .oxd-checkbox-input > .oxd-icon').click();
     |                                                                                                                           ^ Error: locator.click: Test timeout of 30000ms exceeded.
  23 |     await page.getByRole('row', { name: ' 0447 Pavan K P  ' }).getByLabel('').check();
  24 |     await page.getByRole('button', { name: ' Delete Selected' }).click();
  25 |     await page.getByRole('button', { name: ' Yes, Delete' }).click();
  26 |     await page.locator('div').filter({ hasText: /^No Records Found$/ }).nth(1).click();
  27 |     await page.getByText('No Records Found').click();
  28 | });
```