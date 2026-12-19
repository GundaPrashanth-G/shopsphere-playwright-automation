import { Page, Locator, expect } from '@playwright/test';

export class ScrollNavigationPage {

    readonly page: Page;

    readonly footer: Locator;
    readonly subscriptionHeading: Locator;
    readonly scrollUpButton: Locator;
    readonly homeSlider: Locator;

    constructor(page: Page) {

        this.page = page;

        this.footer = page.locator('#footer');

        this.subscriptionHeading = page.locator('#footer')
        .getByText(/subscription/i);

        this.scrollUpButton = page.locator('#scrollUp');

        this.homeSlider = page.locator('#slider');

    }

    async navigateToHomePage() {

        await this.page.goto(
            'https://www.automationexercise.com/'
        );

        await expect(this.homeSlider).toBeVisible();

    }

    async scrollToBottom() {

        await this.footer.scrollIntoViewIfNeeded();

    }

    async verifyFooterVisible() {

        await expect(this.footer).toBeVisible();

        await expect(
            this.subscriptionHeading
        ).toBeVisible();

    }

    async verifyScrollUpButtonVisible() {

        await expect(this.scrollUpButton).toBeVisible();

    }

    async clickScrollUpButton() {

        await this.scrollUpButton.click();

    }

    async verifyPageScrolledToTop() {

        await expect(this.homeSlider).toBeInViewport();

    }

    async scrollUpWithoutButton() {

        await this.page.keyboard.press('Home');

    }

}
