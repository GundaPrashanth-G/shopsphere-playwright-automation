import { Page, Locator, expect } from '@playwright/test';

export class ProductReviewPage {

    readonly page: Page;

    readonly firstProduct: Locator;
    readonly reviewHeading: Locator;
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly reviewInput: Locator;
    readonly submitButton: Locator;
    readonly successMessage: Locator;

    constructor(page: Page) {

        this.page = page;

        this.firstProduct = page.locator(
            '.features_items .product-image-wrapper'
        ).first();

        this.reviewHeading = page.getByText(
            'Write Your Review',
            { exact: true }
        );

        this.nameInput = page.locator('#name');

        this.emailInput = page.locator('#email');

        this.reviewInput = page.locator('#review');

        this.submitButton = page.locator('#button-review');

        this.successMessage = page.getByText(
            'Thank you for your review.'
        );
    }

    async navigateToProducts() {

        await this.page.goto(
            'https://www.automationexercise.com/products'
        );

        await expect(
            this.page.getByRole('heading', {
                name: 'All Products'
            })
        ).toBeVisible();

    }

    async openFirstProduct() {

        await this.firstProduct.getByRole('link', {
            name: 'View Product'
        }).click();

    }

    async verifyProductDetailsPage() {

        await expect(
            this.page.locator('.product-information')
        ).toBeVisible();

    }

    async verifyReviewForm() {

        await expect(this.reviewHeading).toBeVisible();

        await expect(this.nameInput).toBeVisible();

        await expect(this.emailInput).toBeVisible();

        await expect(this.reviewInput).toBeVisible();

    }

    async enterReviewDetails(
        name: string,
        email: string,
        review: string
    ) {

        await this.nameInput.fill(name);

        await this.emailInput.fill(email);

        await this.reviewInput.fill(review);

    }

    async submitReview() {

        await this.submitButton.click();

    }

    async verifyReviewSuccess() {

        await expect(
            this.successMessage
        ).toBeVisible();

    }

}
