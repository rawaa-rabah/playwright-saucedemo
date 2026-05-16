import { Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  // Step 1 - Fill Information
  async fillInfo(firstName: string, lastName: string, zip: string) {
    await this.page.fill('#first-name', firstName);
    await this.page.fill('#last-name', lastName);
    await this.page.fill('#postal-code', zip);
  }

  async clickContinue() {
    await this.page.locator('#continue').click();
  }

  async clickCancel() {
    await this.page.locator('#cancel').click();
  }

async getItemNames(): Promise<string[]> {
    return await this.page
      .locator('.cart_item .inventory_item_name')
      .allInnerTexts();
  }

  // Step 2 - Overview
  async getItemTotal(): Promise<string> {
    return await this.page.locator('.summary_subtotal_label').innerText();
  }

  async getTax(): Promise<string> {
    return await this.page.locator('.summary_tax_label').innerText();
  }

  async getTotalPrice(): Promise<string> {
    return await this.page.locator('.summary_total_label').innerText();
  }

  async getPaymentInfo(): Promise<string> {
    return await this.page.locator('[data-test="payment-info-value"]').innerText();
  }

  async getShippingInfo(): Promise<string> {
    return await this.page.locator('[data-test="shipping-info-value"]').innerText();
  }

  async finish() {
    await this.page.locator('#finish').click();
  }

  async cancelOverview() {
    await this.page.locator('#cancel').click();
  }

  // Step 3 - Complete
  async getConfirmationMessage(): Promise<string> {
    return await this.page.locator('.complete-header').innerText();
  }

  async backHome() {
    await this.page.locator('#back-to-products').click();
  }
}