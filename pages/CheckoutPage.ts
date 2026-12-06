
// Groups the checkout steps (Information, Overview, and Complete) to keep folder structure clean.
import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  // Step 1 Locators
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueBtn: Locator;

  // Step 2 Locators
  readonly pageTitle: Locator;
  readonly totalLabel: Locator;
  readonly finishBtn: Locator;

  // Complete Page Locators
  readonly completeHeader: Locator;
  readonly generatePdfBtn: Locator;
  readonly backToProductsBtn: Locator;

  constructor(page: Page) {
    this.page = page;

    // Step 1 Locators
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueBtn = page.locator('[data-test="continue"]');

    // Step 2 Locators
    this.pageTitle = page.locator('[data-test="title"]');
    this.totalLabel = page.locator('[data-test="total-label"]');
    this.finishBtn = page.locator('[data-test="finish"]');

    // Complete Page Locators
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.generatePdfBtn = page.locator('[data-test="generate-pdf-order"]');
    this.backToProductsBtn = page.locator('[data-test="back-to-products"]');
  }

  async fillShippingDetails(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  // proceed from checkout-step-one page to checkout-step-two page
  async continueToOverview(): Promise<void> {
    await this.continueBtn.click();
  }

  // proceed from checkout-step-two page to checkout-complete page
  async finishPurchase(): Promise<void> {
    await this.finishBtn.click();
  }
}
