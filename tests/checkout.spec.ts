import { test, expect } from '@playwright/test';
import { InventoryPage } from './pages/InventoryPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage} from './pages/CheckoutPage';
import dotenv from 'dotenv';
dotenv.config();

test.describe('Checkout Feature', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/inventory.html');
  });

  test('checkout with single item', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();

    const cartPage = new CartPage(page);
    await cartPage.proceedToCheckout();

    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillInfo('John', 'Doe', '12345');
    await checkoutPage.clickContinue();

    const overviewPage = new CheckoutPage(page);
    const total = await overviewPage.getTotalPrice();
    expect(total).toContain('$');

    await overviewPage.finish();

    const completePage = new CheckoutPage(page);
    const msg = await completePage.getConfirmationMessage();
    expect(msg).toBe('Thank you for your order!');
  });

  test('checkout with multiple items', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.goToCart();

    const cartPage = new CartPage(page);
    await cartPage.proceedToCheckout();

    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillInfo('John', 'Doe', '12345');
    await checkoutPage.clickContinue();

    const overviewPage = new CheckoutPage(page);
    const items = await overviewPage.getItemNames();
    expect(items.length).toBe(2);

    const total = await overviewPage.getTotalPrice();
    expect(total).toContain('$');

    await overviewPage.finish();

    const completePage = new CheckoutPage(page);
    const msg = await completePage.getConfirmationMessage();
    expect(msg).toBe('Thank you for your order!');
  });

  test('checkout fails without filling information', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();

    const cartPage = new CartPage(page);
    await cartPage.proceedToCheckout();

    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillInfo('', '', '');
    await checkoutPage.clickContinue();

    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
  });

  test('cancel checkout goes back to cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();

    const cartPage = new CartPage(page);
    await cartPage.proceedToCheckout();

    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.clickCancel();

    await expect(page).toHaveURL(/cart/);
  });

  test('verify payment and shipping info on overview', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();

    const cartPage = new CartPage(page);
    await cartPage.proceedToCheckout();

    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillInfo('John', 'Doe', '12345');
    await checkoutPage.clickContinue();

    const overviewPage = new CheckoutPage(page);
    const payment = await overviewPage.getPaymentInfo();
    const shipping = await overviewPage.getShippingInfo();

    expect(payment).toBeTruthy();
    expect(shipping).toBeTruthy();
  });

  test('back home after complete goes to inventory', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();

    const cartPage = new CartPage(page);
    await cartPage.proceedToCheckout();

    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillInfo('John', 'Doe', '12345');
    await checkoutPage.clickContinue();

    const overviewPage = new CheckoutPage(page);
    await overviewPage.finish();

    const completePage = new CheckoutPage(page);
    await completePage.backHome();

    await expect(page).toHaveURL(/inventory/);
  });

});