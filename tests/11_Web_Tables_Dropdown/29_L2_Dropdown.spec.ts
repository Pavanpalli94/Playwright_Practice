import { test, expect } from '@playwright/test';

test ('Verify the dropdown examples', async ({ page }) => {

    await page.goto("https://app.thetestingacademy.com/playwright/tables/select-boxes");
    
    // ① Single — searchable
    await page.locator("#rs-single").click();
    await page.getByText("Selenium").click();

     // ②  Multi — chips with remove
    await page.locator("#rs-multi").click();
    await page.getByText("Cucumber" , {exact : true}).click();
    await page.getByText("TestNG", {exact : true}).click();
    await page.keyboard.press("Escape");

    // ③ Creatable multi — type and Enter
    await page.locator("#rs-creatable").click();
    await page.getByText("api-testing", {exact : true}).click();
    await page.getByText("accessibility", {exact : true}).click();
    await page.keyboard.press("Escape");

    //Async — fetched on type
    await page.locator("#rs-async").click();
    await page.getByTestId("rs-async-input").fill("Hyd");
    await page.getByRole('option', {name : "Hyderabad", exact : true}).click();

    await page.pause();



})