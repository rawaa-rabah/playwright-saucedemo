import { test, expect } from '@playwright/test';
import { InventoryPage } from './pages/InventoryPage';
import { CartPage } from './pages/CartPage';
import dotenv from 'dotenv';
dotenv.config();

test.describe('Remove from Cart Feature', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/inventory.html');
  });

  test('add one item then remove and verify cart is empty', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();

    const cartPage = new CartPage(page);
    const items = await cartPage.getCartItems();
    expect(items).toContain('Sauce Labs Backpack');

    await cartPage.removeItem('Sauce Labs Backpack');
    const count = await cartPage.getCartCount();
    expect(count).toBe(0);
  });

  test('add multiple items remove one and verify count', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.goToCart();

    const cartPage = new CartPage(page);
    await cartPage.removeItem('Sauce Labs Backpack');
    let count = await cartPage.getCartCount();
    expect(count).toBe(1);

    await cartPage.removeItem('Sauce Labs Bike Light');
    count = await cartPage.getCartCount();
    expect(count).toBe(0);
  });

});