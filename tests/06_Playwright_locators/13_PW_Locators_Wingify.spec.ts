import { test, expect } from '@playwright/test';

test('Verify the error message in Wingify login page', async ({page}) => {

    page.goto("https://app.wingify.com/#/login");
    let userName = page.getByRole('textbox', { name: 'Email address' });
    let password = page.getByRole('textbox', { name: 'Password' });

    await userName.fill('admin@vwo.com');
    await password.fill('123');

    await page.getByRole('button', { name: 'Sign in', exact: true });

    await page.pause();
    

});