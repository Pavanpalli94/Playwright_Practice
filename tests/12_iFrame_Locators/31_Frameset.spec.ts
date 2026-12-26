import { test, expect, FrameLocator, Locator } from '@playwright/test';

test('Verify the Frameset example', async ({page}) => {

    await page.goto("https://app.thetestingacademy.com/playwright/frames/multi-frames");

    let mainFrame: FrameLocator = await page.frameLocator("[name='main']");
    const headerText = await mainFrame.locator('h2').innerText();
    console.log(headerText);

  //  let allFrames: Locator[] = await page.locator('//frames').all();
    //console.log("total number of frames: " + allFrames.length);

   // for (const frame of allFrames) {
   //     console.log(await frame.getAttribute('name'), ': ', await frame.getAttribute('src'));

   // }


    const frames = page.frames();

    console.log('Total Playwright frames:', frames.length);

    for (const frame of frames) {
        console.log(frame.name(), ':', frame.url());
    }
    
    let sideFrame: FrameLocator = await page.frameLocator("[name='side']");
    await sideFrame.getByTestId('side-link-registration').click();

    await page.pause();

})