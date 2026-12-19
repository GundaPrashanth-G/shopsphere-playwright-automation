import { test, expect } from '@playwright/test';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { loginData } from '../../test-data/loginData';
import { checkoutData } from '../../test-data/checkoutData';

test.describe('Checkout & Order Placement Module', () => {

    let checkoutPage: CheckoutPage;

    test.beforeEach(async ({ page }) => {

    checkoutPage = new CheckoutPage(page);

    // Login
    await page.goto('https://www.automationexercise.com/login');

    await page.locator('[data-qa="login-email"]')
        .fill(loginData.validUser.email);

    await page.locator('[data-qa="login-password"]')
        .fill(loginData.validUser.password);

    await page.locator('[data-qa="login-button"]').click();

    await expect(
        page.getByText('Logged in as')
    ).toBeVisible();

    // Navigate to home page
    await page.goto('https://www.automationexercise.com/');

    // Wait until product is available
    const firstProduct = page.locator(
        'a[data-product-id="1"]'
    ).first();

    await expect(firstProduct).toBeVisible({
        timeout: 15000
    });

    // Add product to cart
    await firstProduct.click();

    // Wait for View Cart and open cart
    const viewCart = page.getByRole('link', {
        name: 'View Cart'
    });

    await expect(viewCart).toBeVisible();
    await viewCart.click();

    // Proceed to checkout
    await page.getByText('Proceed To Checkout').click();

});

    // TC_CHECKOUT_001
    test('TC_CHECKOUT_001 - Verify checkout page loads successfully', async () => {

        await checkoutPage.verifyCheckoutPage();

    });

    // TC_CHECKOUT_002
    test('TC_CHECKOUT_002 - Verify delivery and billing address details', async () => {

        await checkoutPage.verifyAddresses();

    });

    // TC_CHECKOUT_003
    test('TC_CHECKOUT_003 - Verify order summary and payment page', async () => {

        await checkoutPage.verifyOrderSummary();

        await checkoutPage.proceedToPayment();

        await expect(
            checkoutPage.nameOnCard
        ).toBeVisible();

        await expect(
            checkoutPage.cardNumber
        ).toBeVisible();

    });

    // TC_CHECKOUT_004
test('TC_CHECKOUT_004 - Place an order with valid payment details', async () => {

    await checkoutPage.proceedToPayment();

    await checkoutPage.enterPaymentDetails(
        checkoutData.payment.name,
        checkoutData.payment.cardNumber,
        checkoutData.payment.cvc,
        checkoutData.payment.expiryMonth,
        checkoutData.payment.expiryYear
    );

    await checkoutPage.confirmPayment();

    await checkoutPage.verifyOrderConfirmation();
});

});