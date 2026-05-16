import { Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async getCartItems(): Promise<string[]> {
    return await this.page.locator('.cart_item .inventory_item_name').allInnerTexts();
  }

  async removeItem(itemName: string) {
    const item = this.page.locator('.cart_item').filter({ hasText: itemName });
    await item.locator('button').click();
  }

  async getCartCount(): Promise<number> {
    const badge = this.page.locator('.shopping_cart_badge');
    if (await badge.isVisible()) {
      return parseInt(await badge.innerText());
    }
    return 0;
  }

  async proceedToCheckout() {
    await this.page.locator('#checkout').click();
  }

  async continueShopping() {
    await this.page.locator('#continue-shopping').click();
  }

  async getItemPrice(itemName: string): Promise<string> {
    const item = this.page.locator('.cart_item').filter({ hasText: itemName });
    return await item.locator('.inventory_item_price').innerText();
  }
}