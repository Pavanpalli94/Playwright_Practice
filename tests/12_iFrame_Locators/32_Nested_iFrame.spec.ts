import { test, expect, FrameLocator, Locator } from '@playwright/test';

test('Verify the Nested iFrames', async ({ page }) => {

    await page.goto("https://selectorshub.com/iframe-scenario/");

    let frame1: FrameLocator = page.frameLocator('iframe#pact1:visible');
    let frame2: FrameLocator = frame1.frameLocator('#pact2');
    let frame3: FrameLocator = frame2.frameLocator('#pact3');

    await frame1.locator('#inp_val').fill('Aishwarya Rai');
    await frame2.locator('#jex').fill('Wife');
    await frame3.locator('#glaf').fill('Playwright');

    let headerText = await frame1.locator('h3').innerText();
    console.log(headerText);

    await page.pause();


})