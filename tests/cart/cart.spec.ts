import { test, expect } from '@playwright/test';
import { CartPage } from '../../pages/CartPage';

test.describe('Shopping Cart Module', () => {

    let cartPage: CartPage;

    test.beforeEach(async ({ page }) => {
        cartPage = new CartPage(page);

        await page.goto('https://www.automationexercise.com/');
    });

    // TC_CART_012
    test('TC_CART_012 - Add products to cart', async ({ page }) => {

        await cartPage.addProductToCart('1');

        await page.getByRole('link', {
            name: 'View Cart'
        }).click();

        await cartPage.verifyCartIsVisible();
        await cartPage.verifyProductInCart('1');
    });

    // TC_CART_013
    test('TC_CART_013 - Verify product quantity in cart', async ({ page }) => {

        await page.goto(
            'https://www.automationexercise.com/product_details/1'
        );

        const quantityInput = page.locator('#quantity');

        await quantityInput.fill('4');

        await page.getByRole('button', {
            name: 'Add to cart'
        }).click();

        await page.getByRole('link', {
            name: 'View Cart'
        }).click();

        await cartPage.verifyProductInCart('1');
        await cartPage.verifyProductQuantity('1', '4');
    });

    // TC_CART_017
test('TC_CART_017 - Remove products from cart', async ({ page }) => {

    await cartPage.addProductToCart('1');

    await page.getByRole('link', {
        name: 'View Cart'
    }).click();

    await cartPage.verifyProductInCart('1');

    await cartPage.removeProduct('1');

    await cartPage.verifyProductRemoved('1');
});

});