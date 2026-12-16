import {test, expect} from '@playwright/test';

test('Verify the error message in VWO login page', async({page})=>{

       await page.goto("https://app.wingify.com/#/login");

       let userInput:Locator = page.locator('#login-username');
         await userInput.fill('abc@gmail.com');
        
       let passwordInput:Locator = page.locator('#login-password');
        await passwordInput.fill('abc123');

       let SigninInput:Locator = page.locator('#js-login-btn');
       await SigninInput.click();

       await page.waitForTimeout(3000);

       let errorMessage:Locator = page.locator('#js-notification-box-msg');
       let errorText = await errorMessage.innerText();
       console.log('Error message is : ' + errorText);

           // await page.waitForTimeout(3000);

    // // Assertion - Verify
    // expect(error_element).toContainText("Your email, password, IP address or location did not match");


});