import { test, expect, Page, TestInfo } from '@playwright/test';

// Opens the products page and navigates to the first product.
async function openFirstProduct(page: Page) {
    await page.goto('/products');

    const firstProduct = page.locator(
        'a[href^="/product_details/"]'
    ).first();

    await expect(firstProduct).toBeVisible();

    await firstProduct.click();

    await expect(page.locator('#quantity')).toBeVisible();
}

// Attaches a screenshot to the Playwright HTML report.
async function attachScreenshot(
    page: Page,
    testInfo: TestInfo,
    screenshotName: string
) {
    await testInfo.attach(screenshotName, {
        body: await page.screenshot({ fullPage: true }),
        contentType: 'image/png'
    });
}

test.describe('ShopSphere - E2E Shopping Quantity Validation', () => {

    test.beforeEach(async ({ page }) => {
        await openFirstProduct(page);
    });

    // TC_E2E_001 - Verify product can be added with quantity 1.
    test('TC_E2E_001 - Verify successful product addition', async ({
        page
    }, testInfo) => {

        await test.step('Enter valid product quantity', async () => {
            await page.locator('#quantity').fill('1');
        });

        await test.step('Add product to cart', async () => {
            await page.getByRole('button', {
                name: /add to cart/i
            }).click();
        });

        await test.step('Navigate to shopping cart', async () => {
            await page.locator('a[href="/view_cart"]').last().click();

            await expect(
                page.locator('#cart_info_table')
            ).toBeVisible();
        });

        await test.step('Verify cart quantity', async () => {
            const cartQuantity = page.locator(
                '#cart_info_table .cart_quantity button'
            ).first();

            await expect(cartQuantity).toHaveText('1');
        });

        await attachScreenshot(
            page,
            testInfo,
            'Successful-product-addition'
        );
    });


    // TC_E2E_002 - Verify zero quantity is rejected by input validation.
    test('TC_E2E_002 - Verify zero quantity validation', async ({
        page
    }, testInfo) => {

        const quantityInput = page.locator('#quantity');

        await quantityInput.fill('0');

        const isValid = await quantityInput.evaluate(element => {
            return (element as HTMLInputElement).checkValidity();
        });

        expect(isValid).toBe(false);

        await attachScreenshot(
            page,
            testInfo,
            'Zero-quantity-validation'
        );
    });


    // TC_E2E_003 - Verify negative quantity is rejected.
    test('TC_E2E_003 - Verify negative quantity validation', async ({
        page
    }, testInfo) => {

        const quantityInput = page.locator('#quantity');

        await quantityInput.fill('-5');

        const isValid = await quantityInput.evaluate(element => {
            return (element as HTMLInputElement).checkValidity();
        });

        expect(isValid).toBe(false);

        await attachScreenshot(
            page,
            testInfo,
            'Negative-quantity-validation'
        );
    });


    // TC_E2E_004 - Check whether the quantity field accepts 100.
    test('TC_E2E_004 - Verify boundary quantity input of 100', async ({
        page
    }, testInfo) => {

        const quantityInput = page.locator('#quantity');

        await quantityInput.fill('100');

        await expect(quantityInput).toHaveValue('100');

        await attachScreenshot(
            page,
            testInfo,
            'Quantity-100-boundary-check'
        );
    });


    // TC_E2E_005 - Check whether the quantity field accepts 200.
    test('TC_E2E_005 - Verify boundary quantity input of 200', async ({
        page
    }, testInfo) => {

        const quantityInput = page.locator('#quantity');

        await quantityInput.fill('200');

        await expect(quantityInput).toHaveValue('200');

        await attachScreenshot(
            page,
            testInfo,
            'Quantity-200-boundary-check'
        );
    });

});