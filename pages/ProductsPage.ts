import { Page, Locator } from '@playwright/test';

export class ProductsPage {
    readonly page: Page;

    // Products page locators
    readonly productsHeading: Locator;
    readonly productsList: Locator;
    readonly productCards: Locator;
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly searchedProductsHeading: Locator;

    // Product details locators
    readonly productName: Locator;
    readonly productCategory: Locator;
    readonly productPrice: Locator;
    readonly productAvailability: Locator;
    readonly productCondition: Locator;
    readonly productBrand: Locator;

    // Cart locators
    readonly addToCartButton: Locator;
    readonly viewCartButton: Locator;
    readonly addedConfirmation: Locator;

    constructor(page: Page) {
        this.page = page;

        this.productsHeading = page.locator('h2.title')
            .filter({ hasText: 'All Products' });

        this.productsList = page.locator('.features_items');
        this.productCards = page.locator('.features_items .product-image-wrapper');

        this.searchInput = page.locator('#search_product');
        this.searchButton = page.locator('#submit_search');

        this.searchedProductsHeading = page.locator('h2.title')
            .filter({ hasText: 'Searched Products' });

        this.productName = page.locator('.product-information h2');
        this.productCategory = page.locator('.product-information p')
            .filter({ hasText: 'Category:' });

        this.productPrice = page.locator('.product-information span span');

        this.productAvailability = page.locator('.product-information p')
            .filter({ hasText: 'Availability:' });

        this.productCondition = page.locator('.product-information p')
            .filter({ hasText: 'Condition:' });

        this.productBrand = page.locator('.product-information p')
            .filter({ hasText: 'Brand:' });

        this.addToCartButton = page.locator('.productinfo .add-to-cart').first();

        this.viewCartButton = page.getByRole('link', {
            name: 'View Cart'
        });

        this.addedConfirmation = page.getByText('Added!', {
            exact: true
        });
    }

    // Navigate to Products page
    async navigateToProductsPage() {
        await this.page.goto('https://automationexercise.com/products');
    }

    // Search product
    async searchProduct(productName: string) {
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }

    // Open first product details
    async viewFirstProduct() {
        await this.page.locator('a[href="/product_details/1"]').click();
    }

    // Add first product to cart
    async addFirstProductToCart() {
        const firstProduct = this.productCards.first();

        await firstProduct.scrollIntoViewIfNeeded();
        await firstProduct.hover();

        await firstProduct.locator('.add-to-cart').first().click();
    }

    // Open cart from confirmation modal
    async openCartFromPopup() {
        await this.viewCartButton.click();
    }
}