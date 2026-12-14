// Handles login flow
import { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;
    readonly inventoryHeaderTitle: Locator;
    readonly errorButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.locator('[data-test="username"]');
        this.passwordInput = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-button"]');
        this.errorMessage = page.locator('[data-test="error"]');
        this.inventoryHeaderTitle = page.locator('[data-test="primary-header"] .header_label .app_logo');
        this.errorButton = page.locator('[data-test="error-button"]');
    }

    // Navigate to login
    async goto(): Promise<void> {
        await this.page.goto('https://www.saucedemo.com/');
    }

    async fillCredentials(username: string, password: string): Promise<void> {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async dismissErrorBanner(): Promise<void> {
        await this.errorButton.click();
    }
}
