import { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;

    // Locators
    readonly loginEmail: Locator;
    readonly loginPassword: Locator;
    readonly loginButton: Locator;
    readonly loginHeading: Locator;
    readonly loginErrorMessage: Locator;
    readonly logoutButton: Locator;
    readonly loggedInAs: Locator;

    constructor(page: Page) {
        this.page = page;

        this.loginEmail = page.locator('[data-qa="login-email"]');
        this.loginPassword = page.locator('[data-qa="login-password"]');
        this.loginButton = page.locator('[data-qa="login-button"]');

        this.loginHeading = page.getByText('Login to your account');

        this.loginErrorMessage = page.getByText(
            'Your email or password is incorrect!'
        );

        this.logoutButton = page.getByRole('link', { name: 'Logout' });

        this.loggedInAs = page.getByText('Logged in as');
    }

    // Navigate to login page
    async navigateToLoginPage() {
    await this.page.goto('https://www.automationexercise.com/login');
}

    // Enter email
    async enterEmail(email: string) {
        await this.loginEmail.fill(email);
    }

    // Enter password
    async enterPassword(password: string) {
        await this.loginPassword.fill(password);
    }

    // Click login button
    async clickLoginButton() {
        await this.loginButton.click();
    }

    // Complete login
    async login(email: string, password: string) {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }

    // Logout
    async logout() {
    await this.logoutButton.click();

    await this.page.waitForURL(/login/);
}
    }
