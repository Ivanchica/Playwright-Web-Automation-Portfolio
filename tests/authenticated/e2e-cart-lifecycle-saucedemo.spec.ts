import { test, expect } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';

test('Add and clear items from the cart, then checkout', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await test.step('Open Inventory page', async () => {
    await inventoryPage.goto();
  });

  await test.step('Add products to cart', async () => {
    await inventoryPage.addProductsToCart();
  });

  await test.step('Verify products in cart', async () => {
    await expect(inventoryPage.cartBadge).toContainText('2');
    await inventoryPage.openCart();
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
    await expect(cartPage.boltTShirtName).toContainText('Sauce Labs Bolt T-Shirt');
    await expect(cartPage.onesieName).toContainText('Sauce Labs Onesie');
  });

  await test.step('Remove products from the cart', async () => {
    await cartPage.removeAllProducts();
  });

  await test.step('Checkout step 1 - enter name and address', async () => {
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
    await checkoutPage.fillShippingDetails('TestName', 'TestLastName', '11000');
  });

  await test.step('Checkout step 2 - view order details', async () => {
    await checkoutPage.continueToOverview();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
    await expect(checkoutPage.pageTitle).toContainText('Checkout: Overview');
    await expect(checkoutPage.totalLabel).toContainText('Total: $0.00');
  });

  await test.step('Complete the purchase', async () => {
    await checkoutPage.finishPurchase();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
    await expect(checkoutPage.pageTitle).toContainText('Checkout: Complete!');
    await expect(checkoutPage.completeHeader).toContainText('Thank you for your order!');
    await expect(checkoutPage.generatePdfBtn).toBeVisible();
    await expect(checkoutPage.backToProductsBtn).toBeVisible();
  });
});
