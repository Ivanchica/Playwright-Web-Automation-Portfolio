
// Handles opening the inventory, adding items, and navigating to the cart

import { Page, Locator } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly boltTShirtAddBtn: Locator;
    readonly onesieAddBtn: Locator;
    readonly cartBadge: Locator;
    readonly cartLink: Locator;
    readonly headerContainer: Locator;

    constructor(page: Page) {
        this.page = page;
        this.boltTShirtAddBtn = page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
        this.onesieAddBtn = page.locator('[data-test="add-to-cart-sauce-labs-onesie"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
        this.headerContainer = page.locator('#header_container');
    }

    async goto(): Promise<void> {
        await this.page.goto('https://www.saucedemo.com/inventory.html');
    }

    async addProductsToCart(): Promise<void> {
        await this.boltTShirtAddBtn.click();
        await this.onesieAddBtn.click();
    }

    async openCart(): Promise<void> {
        await this.cartLink.click();
    }
}
