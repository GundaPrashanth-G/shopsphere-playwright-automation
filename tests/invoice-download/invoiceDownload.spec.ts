import { test, expect } from '@playwright/test';

import { CheckoutPage } from '../../pages/CheckoutPage';
import { InvoiceDownloadPage } from '../../pages/InvoiceDownloadPage';

import { loginData } from '../../test-data/loginData';
import { checkoutData } from '../../test-data/checkoutData';


test.describe('Invoice Download Module', () => {

    let checkoutPage: CheckoutPage;
    let invoiceDownloadPage: InvoiceDownloadPage;

    test.beforeEach(async ({ page }) => {

        checkoutPage = new CheckoutPage(page);

        invoiceDownloadPage = new InvoiceDownloadPage(page);

        // STEP 1: Login
        await page.goto(
            'https://www.automationexercise.com/login'
        );

        await page.locator('[data-qa="login-email"]')
            .fill(loginData.validUser.email);

        await page.locator('[data-qa="login-password"]')
            .fill(loginData.validUser.password);

        await page.locator('[data-qa="login-button"]').click();

        await expect(
            page.getByText('Logged in as')
        ).toBeVisible();

        // STEP 2: Navigate to home page
        await page.goto(
            'https://www.automationexercise.com/'
        );

        // STEP 3: Add product to cart
        const firstProduct = page.locator(
            'a[data-product-id="1"]'
        ).first();

        await expect(firstProduct).toBeVisible({
            timeout: 15000
        });

        await firstProduct.click();

        // STEP 4: Open cart
        const viewCart = page.getByRole('link', {
            name: 'View Cart'
        });

        await expect(viewCart).toBeVisible();

        await viewCart.click();

        // STEP 5: Proceed to checkout
        const proceedToCheckout = page.getByText(
            'Proceed To Checkout'
        );

        await expect(proceedToCheckout).toBeVisible();

        await proceedToCheckout.click();

        // STEP 6: Verify checkout page
        await checkoutPage.verifyCheckoutPage();

    });


    // TC_INVOICE_001
    test('TC_INVOICE_001 - Verify order confirmation after payment', async () => {

        await checkoutPage.verifyOrderSummary();

        await checkoutPage.proceedToPayment();

        await checkoutPage.enterPaymentDetails(
            checkoutData.payment.name,
            checkoutData.payment.cardNumber,
            checkoutData.payment.cvc,
            checkoutData.payment.expiryMonth,
            checkoutData.payment.expiryYear
        );

        await checkoutPage.confirmPayment();

        await invoiceDownloadPage.verifyOrderConfirmation();

    });


    // TC_INVOICE_002
    test('TC_INVOICE_002 - Download invoice successfully', async () => {

        await checkoutPage.proceedToPayment();

        await checkoutPage.enterPaymentDetails(
            checkoutData.payment.name,
            checkoutData.payment.cardNumber,
            checkoutData.payment.cvc,
            checkoutData.payment.expiryMonth,
            checkoutData.payment.expiryYear
        );

        await checkoutPage.confirmPayment();

        await invoiceDownloadPage.verifyOrderConfirmation();

        const download = await invoiceDownloadPage.downloadInvoice();

        await invoiceDownloadPage.verifyInvoiceDownloaded(download);

    });


    // TC_INVOICE_003
    test('TC_INVOICE_003 - Verify downloaded invoice filename', async () => {

        await checkoutPage.proceedToPayment();

        await checkoutPage.enterPaymentDetails(
            checkoutData.payment.name,
            checkoutData.payment.cardNumber,
            checkoutData.payment.cvc,
            checkoutData.payment.expiryMonth,
            checkoutData.payment.expiryYear
        );

        await checkoutPage.confirmPayment();

        const download = await invoiceDownloadPage.downloadInvoice();

        const fileName = download.suggestedFilename();

        expect(fileName).toMatch(/invoice/i);

    });

});