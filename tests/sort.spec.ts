import { test, expect } from '@playwright/test';
import { InventoryPage } from './pages/InventoryPage';
import dotenv from 'dotenv';
dotenv.config();

test.describe('Sort Feature', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/inventory.html');
  });

  test('sort items from A to Z', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.sortBy('az');
    const items = await page.locator('.inventory_item_name').allInnerTexts();
    const sorted = [...items].sort();
    expect(items).toEqual(sorted);
  });

  test('sort items by price high to low', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.sortBy('hilo');
    const prices = await page.locator('.inventory_item_price').allInnerTexts();
    const numbers = prices.map(p => parseFloat(p.replace('$', '')));
    const sorted = [...numbers].sort((a, b) => b - a);
    expect(numbers).toEqual(sorted);
  });

});