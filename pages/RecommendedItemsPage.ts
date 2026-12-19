import { Page, Locator, expect } from '@playwright/test';

export class RecommendedItemsPage {

    readonly page: Page;

    readonly recommendedSection: Locator;
    readonly recommendedHeading: Locator;
    readonly activeProduct: Locator;
    readonly addToCartButton: Locator;
    readonly viewCartButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.recommendedSection = page.locator(
            '#recommended-item-carousel'
        );

        this.recommendedHeading = page.getByRole(
            'heading', {
        name: /recommended items/i
        });

        this.activeProduct = this.recommendedSection.locator(
            '.item.active .product-image-wrapper'
        ).first();

        this.addToCartButton = this.activeProduct.locator(
            '.productinfo a.add-to-cart'
        );

        this.viewCartButton = page.getByRole('link', {
            name: 'View Cart'
        });
    }

    async navigateToHomePage() {

        await this.page.goto(
            'https://www.automationexercise.com/'
        );

        await expect(
            this.page.locator('#slider')
        ).toBeVisible();

    }

    async scrollToRecommendedItems() {

        await this.recommendedSection.scrollIntoViewIfNeeded();

    }

    async verifyRecommendedSection() {

        await expect(
            this.recommendedHeading
        ).toBeVisible();

        await expect(
            this.recommendedSection
        ).toBeVisible();

    }

    async verifyRecommendedProduct() {

        await expect(
            this.activeProduct
        ).toBeVisible();

        await expect(
            this.activeProduct.locator('.productinfo p')
        ).toBeVisible();

    }

    async addRecommendedProductToCart() {

        await this.addToCartButton.click();

    }

    async openCart() {

        await expect(
            this.viewCartButton
        ).toBeVisible();

        await this.viewCartButton.click();

    }

    async verifyProductInCart() {

        await expect(
            this.page.locator('#cart_info')
        ).toBeVisible();

        await expect(
            this.page.locator('#cart_info tbody tr')
        ).not.toHaveCount(0);

    }

}
