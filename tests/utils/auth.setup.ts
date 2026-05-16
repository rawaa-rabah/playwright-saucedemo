import { test as setup } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();

const authFile = 'tests/utils/.auth.json';

setup('authenticate', async ({ page }) => {
await page.goto('https://www.saucedemo.com/');
await page.fill('#user-name', process.env.USER_NAME!);


await page.fill('#password', process.env.PASSWORD!);
await page.click('#login-button');
await page.waitForURL('**/inventory.html');
await page.context().storageState({ path: authFile });
});