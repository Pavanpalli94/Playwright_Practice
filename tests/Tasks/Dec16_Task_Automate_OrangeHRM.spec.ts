import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();

    await page.getByRole('link', { name: 'PIM' }).click();
    await page.getByRole('button', { name: ' Add' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).fill('Pavan');
    await page.getByRole('textbox', { name: 'Middle Name' }).fill('K');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('P');
    await page.getByRole('button', { name: 'Save' }).click();

    await page.getByRole('link', { name: 'PIM' }).click();
    await page.getByRole('textbox', { name: 'Type for hints...' }).first().fill('Pavan');
    await page.getByRole('button', { name: 'Search' }).click();

    await page.getByRole('button').filter({ hasText: /^$/ }).nth(4).click();
    await page.getByRole('button', { name: ' Yes, Delete' }).click();
    await page.locator('div').filter({ hasText: /^No Records Found$/ }).nth(1).click();
    await page.locator('div').filter({ hasText: /^No Records Found$/ }).nth(1).click();
});