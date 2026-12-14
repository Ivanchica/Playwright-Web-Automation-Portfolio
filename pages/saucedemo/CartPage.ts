
// Handles verifying items in the cart, removing them, and proceeding to checkout.

import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly boltTShirtName: Locator;
  readonly onesieName: Locator;
  readonly removeBoltTShirtBtn: Locator;
  readonly removeOnesieBtn: Locator;
  readonly checkoutBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.boltTShirtName = page.locator('[data-test="item-1-title-link"] [data-test="inventory-item-name"]');
    this.onesieName = page.locator('[data-test="item-2-title-link"] [data-test="inventory-item-name"]');
    this.removeBoltTShirtBtn = page.locator('[data-test="remove-sauce-labs-bolt-t-shirt"]');
    this.removeOnesieBtn = page.locator('[data-test="remove-sauce-labs-onesie"]');
    this.checkoutBtn = page.locator('[data-test="checkout"]');
  }

  async removeAllProducts(): Promise<void> {
    await this.removeBoltTShirtBtn.click();
    await this.removeOnesieBtn.click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutBtn.click();
  }
}
