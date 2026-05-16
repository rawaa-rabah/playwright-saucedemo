import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import dotenv from 'dotenv';
dotenv.config();

test.describe('Login Feature', () => {

  test.use({ storageState: { cookies: [], origins: [] } });

  test('successful login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(process.env.USER_NAME!, process.env.PASSWORD!);
    await expect(page).toHaveURL(/inventory/);
  });

  test('failed login with wrong password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(process.env.USER_NAME!, 'wrong_password');
    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
  });

  test('failed login with empty fields', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(process.env.USER_NAME!, '');
    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
  });


test('failed login with non-existing user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('fake_user', 'secret_sauce');
  const error = page.locator('[data-test="error"]');
  await expect(error).toBeVisible();
});


});