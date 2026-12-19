import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly cartButton: Locator;
    readonly cartTable: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartButton = page.locator('a[href="/view_cart"]');
        this.cartTable = page.locator('#cart_info_table');
    }

    async addProductToCart(productId: string) {
        await this.page.locator(
            `a[data-product-id="${productId}"]`
        ).first().click();
    }

    async openCart() {
        await this.page.goto('https://www.automationexercise.com/view_cart');
    }

    async verifyCartIsVisible() {
        await expect(this.cartTable).toBeVisible();
    }

    async verifyProductInCart(productId: string) {
        await expect(
            this.page.locator(`#product-${productId}`)
        ).toBeVisible();
    }

    async verifyProductQuantity(
        productId: string,
        quantity: string
    ) {
        await expect(
            this.page.locator(`#product-${productId} .cart_quantity button`)
        ).toHaveText(quantity);
    }

    async removeProduct(productId: string) {
        await this.page.locator(
            `#product-${productId} .cart_quantity_delete`
        ).click();
    }

    async verifyProductRemoved(productId: string) {
        await expect(
            this.page.locator(`#product-${productId}`)
        ).toHaveCount(0);
    }
}