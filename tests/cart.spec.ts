import { test, expect } from '@playwright/test';
import { InventoryPage } from './pages/InventoryPage';
import { CartPage } from './pages/CartPage';
import dotenv from 'dotenv';
dotenv.config();

test.describe('Cart Feature', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/inventory.html');
  });

  test('add single item to cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    const count = await inventoryPage.getCartCount();
    expect(count).toBe('1');
  });

  test('add multiple items to cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    const count = await inventoryPage.getCartCount();
    expect(count).toBe('2');
  });

  test('check items exist in cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    const cartPage = new CartPage(page);
    const items = await cartPage.getCartItems();
    expect(items).toContain('Sauce Labs Backpack');
  });

  test('verify item price in cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.goToCart();
    const cartPage = new CartPage(page);
    const price = await cartPage.getItemPrice('Sauce Labs Bike Light');
    expect(price).toBe('$9.99');
  });

  test('continue shopping goes back to inventory', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    const cartPage = new CartPage(page);
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/inventory/);
  });

});