import { Page, Locator, expect } from '@playwright/test';

export class CategoriesBrandsPage {

    readonly page: Page;

    readonly categoriesSidebar: Locator;
    readonly brandsSidebar: Locator;
    readonly womenCategory: Locator;
    readonly menCategory: Locator;

    constructor(page: Page) {

        this.page = page;

        this.categoriesSidebar = page.locator('#accordian');
        this.brandsSidebar = page.locator('.brands_products');

        this.womenCategory = page.locator('a[href="#Women"]');
        this.menCategory = page.locator('a[href="#Men"]');
    }

    async navigateToProducts() {

        await this.page.goto(
            'https://www.automationexercise.com/products'
        );

        await expect(
            this.page.getByRole('heading', {
                name: 'All Products',
                exact: true
            })
        ).toBeVisible();

    }

    async verifyCategoriesVisible() {

        await expect(this.categoriesSidebar).toBeVisible();

    }

    async verifyBrandsVisible() {

        await expect(this.brandsSidebar).toBeVisible();

    }

    async openWomenCategory() {

        await this.womenCategory.click();

    }

    async openMenCategory() {

        await this.menCategory.click();

    }

    async selectCategory(category: string) {

    const section = category.toLowerCase() === 'dress'
        ? '#Women'
        : '#Men';

    const categoryLink = this.page.locator(
        `${section} a:has-text("${category}")`
    ).first();

    await expect(categoryLink).toBeVisible();

    await categoryLink.click();

}

    async verifyCategoryPage(categoryHeading: string) {

        const heading = this.page.getByRole('heading', {
            name: new RegExp(categoryHeading, 'i')
        });

        await expect(heading).toBeVisible();

    }

    async selectBrand(brand: string) {

        const brandLink = this.brandsSidebar.getByRole('link', {
            name: new RegExp(brand, 'i')
        });

        await expect(brandLink).toBeVisible();

        await brandLink.click();

    }

    async verifyBrandPage(brandHeading: string) {

        const heading = this.page.getByRole('heading', {
            name: new RegExp(brandHeading, 'i')
        });

        await expect(heading).toBeVisible();

        const products = this.page.locator(
            '.features_items .product-image-wrapper'
        );

        await expect(products.first()).toBeVisible();

        await expect(products).not.toHaveCount(0);

    }

}
