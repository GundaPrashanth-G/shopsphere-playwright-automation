import { test, expect } from '@playwright/test';

import { RegistrationPage } from '../../pages/RegistrationPage';
import { AccountInformationPage } from '../../pages/AccountInformationPage';
import { LoginPage } from '../../pages/LoginPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { InvoiceDownloadPage } from '../../pages/InvoiceDownloadPage';

import { checkoutData } from '../../test-data/checkoutData';

test.describe('End-to-End Shopping Journey', () => {

    test('TC_E2E_001 - Complete customer shopping journey', async ({ page }) => {

        // ==========================================
        // INITIALIZE PAGE OBJECTS
        // ==========================================

        const registrationPage = new RegistrationPage(page);
        const accountInformationPage = new AccountInformationPage(page);
        const loginPage = new LoginPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);
        const invoicePage = new InvoiceDownloadPage(page);

        // Generate unique user details
        const timestamp = Date.now();

        const user = {
            name: `E2E User ${timestamp}`,
            email: `e2euser${timestamp}@example.com`,
            password: 'Test@12345',

            day: '10',
            month: '5',
            year: '1998',

            firstName: 'E2E',
            lastName: 'Automation',
            company: 'ShopSphere',
            address: 'Hyderabad',
            country: 'India',
            state: 'Telangana',
            city: 'Hyderabad',
            zipcode: '500039',
            mobileNumber: '9876543210'
        };

        // ==========================================
        // STEP 1: REGISTER NEW USER
        // ==========================================

        await registrationPage.navigateToSignup();

        await registrationPage.enterSignupDetails(
            user.name,
            user.email
        );

        await registrationPage.clickSignup();

        // Fill account information
        await accountInformationPage.fillAccountInformation({
            password: user.password,
            day: user.day,
            month: user.month,
            year: user.year
        });

        // Fill address information
        await accountInformationPage.fillAddressInformation({
            firstName: user.firstName,
            lastName: user.lastName,
            company: user.company,
            address: user.address,
            country: user.country,
            state: user.state,
            city: user.city,
            zipcode: user.zipcode,
            mobileNumber: user.mobileNumber
        });

        await accountInformationPage.createAccount();

        // Verify account creation
        await expect(
            page.getByText(/account created!/i)
        ).toBeVisible({ timeout: 10000 });

        // ==========================================
        // STEP 2: CONTINUE AND LOGOUT
        // ==========================================

        await page.getByRole('link', {
            name: 'Continue'
        }).click();

        await expect(loginPage.loggedInAs).toBeVisible();

        await loginPage.logout();

         // Verify the actual Login navigation link
        await expect(
        page.locator('a[href="/login"]')
        ).toBeVisible();

        // ==========================================
        // STEP 3: LOGIN WITH NEW ACCOUNT
        // ==========================================

        await loginPage.navigateToLoginPage();

        await loginPage.login(
            user.email,
            user.password
        );

        await expect(loginPage.loggedInAs).toBeVisible();

        // ==========================================
        // STEP 4: ADD PRODUCT TO CART
        // ==========================================

        await page.goto('https://www.automationexercise.com/');

        await expect(
            page.locator('a[data-product-id="1"]').first()
        ).toBeVisible({ timeout: 15000 });

        await cartPage.addProductToCart('1');

        // Wait for add-to-cart confirmation
        await expect(
            page.getByText('Added!', { exact: true })
        ).toBeVisible();

        // Open cart from confirmation modal
        const viewCart = page.getByRole('link', {
            name: 'View Cart'
        });

        await expect(viewCart).toBeVisible();

        await viewCart.click();

        // ==========================================
        // STEP 5: VERIFY SHOPPING CART
        // ==========================================

        await expect(page).toHaveURL(/view_cart/);

        await cartPage.verifyCartIsVisible();

        await cartPage.verifyProductInCart('1');

        // Verify user is still logged in
        await expect(loginPage.loggedInAs).toBeVisible();

        // ==========================================
        // STEP 6: PROCEED TO CHECKOUT
        // ==========================================

        const proceedToCheckout = page.getByText(
            'Proceed To Checkout'
        );

        await expect(proceedToCheckout).toBeVisible();

        await proceedToCheckout.click();

        // Confirm navigation to checkout
        await page.waitForURL('**/checkout', {
            timeout: 15000
        });

        // Verify delivery and billing addresses
        await checkoutPage.verifyCheckoutPage();

        await checkoutPage.verifyAddresses();

        await checkoutPage.verifyOrderSummary();

        // ==========================================
        // STEP 7: PAYMENT
        // ==========================================

        await checkoutPage.proceedToPayment();

        await expect(
            checkoutPage.nameOnCard
        ).toBeVisible();

        await checkoutPage.enterPaymentDetails(
            checkoutData.payment.name,
            checkoutData.payment.cardNumber,
            checkoutData.payment.cvc,
            checkoutData.payment.expiryMonth,
            checkoutData.payment.expiryYear
        );

        await checkoutPage.confirmPayment();

        // ==========================================
        // STEP 8: VERIFY ORDER CONFIRMATION
        // ==========================================

        await checkoutPage.verifyOrderConfirmation();

        await invoicePage.verifyOrderConfirmation();

        // ==========================================
        // STEP 9: DOWNLOAD INVOICE
        // ==========================================

        const download = await invoicePage.downloadInvoice();

        await invoicePage.verifyInvoiceDownloaded(download);

        // ==========================================
        // STEP 10: LOGOUT

await invoicePage.continueAfterDownload();

await loginPage.logout();

await expect(
    page.locator('[data-qa="login-email"]')
).toBeVisible();

// Verify logout using the application state
await expect(loginPage.logoutButton).toHaveCount(0);

    });

});
