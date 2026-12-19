import { Page, Locator } from '@playwright/test';


export class RegistrationPage {

    readonly page: Page;

    // Signup locators
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly signupButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.nameInput = page.locator('[data-qa="signup-name"]');

        this.emailInput = page.locator('[data-qa="signup-email"]');

        this.signupButton = page.locator('[data-qa="signup-button"]');
    }

    // Navigate to signup page
    async navigateToSignup() {
    await this.page.goto('https://www.automationexercise.com/login');
}

    // Enter signup details
    async enterSignupDetails(name: string, email: string) {

        await this.nameInput.fill(name);

        await this.emailInput.fill(email);

    }

    // Submit signup form
    async clickSignup() {

        await this.signupButton.click();

    }
}