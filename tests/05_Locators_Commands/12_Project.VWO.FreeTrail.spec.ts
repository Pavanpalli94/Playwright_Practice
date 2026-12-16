import {test, expect} from '@playwright/test';

test('Verify the error message in Wingify free trail page', async({page}) => {

    await page.goto("https://wingify.com/free-trial/",{

        referer : "https://google.com",
        waitUntil : "load",

    });

    let inputBox:Locator = page.locator("//input[@id='free-trial-step1-email']");
    await inputBox.fill("abcd");

    await page.locator('#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox').click();
    await page.locator('#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox').click();

    await page.locator("//button[@data-qa='page-su-submit']").first().click();

    let error_message_path_contains = page.locator("//div[contains(@class, 'invalid-reason')]").first();

    let error_message_text = await error_message_path_contains.textContent();
    console.log(error_message_text);
    expect(error_message_text).toContain("The email address you entered is incorrect.");



});