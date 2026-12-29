import {test, expect} from '@playwright/test';
test('Verify the complete Cart & Checkout flow', async ({ page }) => {

    await page.goto("https://bstackdemo.com/signin");
    await page.getByText("Select Username").click();
    await page.getByText("demouser", {exact: true}).click();
    await page.getByText("Select Password").click();
    await page.getByText("testingisfun99", {exact:true}).click();
    await page.getByText("Log In").click();

    await page.locator('[id="1"]').getByText('Add to cart').click();
    await page.waitForTimeout(1000);
    await page.getByText('Checkout').click();
    await page.waitForTimeout(1000);

    await page.getByText('First Name').fill("ABCD");
    await page.getByRole('textbox', {name:"Last Name"}).fill("DEF");
    await page.getByRole('textbox', {name:"Address"}).fill("Hyderabad");
    await page.getByRole('textbox', {name:"State/Province"}).fill("Telangana");
    await page.getByRole('textbox', {name:"Postal Code"}).fill("500072");
    await page.getByRole('button', {name:"Submit"}).click();
    await page.waitForTimeout(1000);

    const confirmMsg = await page.locator('[id="confirmation-message"]').innerText();
    await expect(page.getByText(confirmMsg)).toBeVisible();
    console.log(confirmMsg);
    await expect(page.getByAltText("iPhone 12")).toBeVisible();

    await page.pause();


})