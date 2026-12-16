import { test, expect } from '@playwright/test';
    
test('Verify the error message in TTA Cart login page', async({page}) => {

    await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");

    let username = await page.getByPlaceholder("Username", {exact:true});
    await username.fill('locked_out_user');

    let password = await page.getByRole("textbox",{name: "Password"});
    await password.fill('tta_secret');

    let button = await page.getByRole("button",{name: "Login"});
    await button.click();

    let errMsg = await page.getByRole("alert").textContent();

    expect(errMsg).toEqual("Epic sadface: Sorry, this user has been locked out.");

});