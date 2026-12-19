import { test, expect } from '@playwright/test';
import { ProductsPage } from '../../pages/ProductsPage';
import { productsData } from '../../test-data/productsData';

test.describe('Products Module', () => {

    let productsPage: ProductsPage;

    test.beforeEach(async ({ page }) => {
        productsPage = new ProductsPage(page);

        await productsPage.navigateToProductsPage();
    });

    // TC_PROD_001
    test('TC_PROD_001 - Verify Products page loads successfully', async () => {

        await expect(productsPage.productsHeading).toBeVisible();
        await expect(productsPage.productsList).toBeVisible();

    });

    // TC_PROD_002
    test('TC_PROD_002 - Verify all products are displayed', async () => {

        await expect(productsPage.productCards.first()).toBeVisible();

        const productCount = await productsPage.productCards.count();

        expect(productCount).toBeGreaterThan(0);

    });

    // TC_PROD_003
    test('TC_PROD_003 - Verify product details page', async () => {

        await productsPage.viewFirstProduct();

        await expect(productsPage.productName).toBeVisible();
        await expect(productsPage.productCategory).toBeVisible();
        await expect(productsPage.productPrice).toBeVisible();

    });

    // TC_PROD_004
    test('TC_PROD_004 - Search for an existing product', async () => {

        await productsPage.searchProduct(
            productsData.existingProduct.name
        );

        await expect(productsPage.searchedProductsHeading).toBeVisible();

    });

    // TC_PROD_005
    test('TC_PROD_005 - Verify searched product results', async () => {

        await productsPage.searchProduct(
            productsData.existingProduct.name
        );

        await expect(productsPage.searchedProductsHeading).toBeVisible();

        await expect(productsPage.productCards.first()).toBeVisible();

        const productCount = await productsPage.productCards.count();

        expect(productCount).toBeGreaterThan(0);

        await expect(
            productsPage.productCards.first()
        ).toContainText(productsData.existingProduct.expectedName);

    });

    // TC_PROD_006
    test('TC_PROD_006 - Search for a nonexistent product', async () => {

        await productsPage.searchProduct(
            productsData.nonexistentProduct.name
        );

        await expect(productsPage.searchedProductsHeading).toBeVisible();

        await expect(productsPage.productCards).toHaveCount(0);

    });

    // TC_PROD_007
    test('TC_PROD_007 - Verify product name and category', async () => {

        await productsPage.viewFirstProduct();

        await expect(productsPage.productName).toBeVisible();
        await expect(productsPage.productCategory).toBeVisible();

    });

    // TC_PROD_008
    test('TC_PROD_008 - Verify product price and availability', async () => {

        await productsPage.viewFirstProduct();

        await expect(productsPage.productPrice).toBeVisible();

        await expect(
            productsPage.productAvailability
        ).toBeVisible();

        await expect(
            productsPage.productCondition
        ).toBeVisible();

        await expect(
            productsPage.productBrand
        ).toBeVisible();

    });

    // TC_PROD_009
    test('TC_PROD_009 - Add a product to cart from Products page', async () => {

        await productsPage.addFirstProductToCart();

        await expect(productsPage.addedConfirmation).toBeVisible();

        await productsPage.openCartFromPopup();

        await expect(productsPage.page).toHaveURL(/view_cart/);

        await expect(
            productsPage.page.locator('#cart_info')
        ).toBeVisible();

    });

    // TC_PROD_010
    test('TC_PROD_010 - Verify browser back navigation from product details', async ({ page }) => {

        await productsPage.viewFirstProduct();

        await expect(productsPage.productName).toBeVisible();

        await page.goBack();

        await expect(productsPage.productsHeading).toBeVisible();

        await expect(productsPage.productCards.first()).toBeVisible();

    });

});