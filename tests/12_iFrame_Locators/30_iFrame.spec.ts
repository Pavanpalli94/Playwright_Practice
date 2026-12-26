import { test, expect, FrameLocator, Locator } from '@playwright/test';

test("Verify the Textbox, custom dropdowns in iFrames", async ({page}) => {

    await page.goto("https://app.thetestingacademy.com/playwright/frames/");

    let vehicleFrame:FrameLocator = await page.frameLocator("#frame-one");
    await vehicleFrame.locator("#RESULT_TextField-1").fill("Hyundai i20");
    await vehicleFrame.locator("#RESULT_TextField-2").fill("Pavan Kumar");
    await vehicleFrame.locator("#RESULT_TextField-3").fill("AP39 KW4014");
    await vehicleFrame.locator("#RESULT_RadioButton-1").selectOption("Sedan");
    await vehicleFrame.locator("#RESULT_TextField-4").fill("2019");
    await vehicleFrame.locator("#RESULT_TextArea-1").fill("Amazing car with amazing family car in a budget");
    await vehicleFrame.getByText("Submit registration", { exact : true}).click();

    let output = vehicleFrame.locator("#vehicle-output").innerText();

    console.log(output);
    
    await page.pause();

})