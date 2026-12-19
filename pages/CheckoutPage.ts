import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
    readonly page: Page;
    readonly deliveryAddress: Locator;
    readonly billingAddress: Locator;
    readonly orderTable: Locator;
    readonly placeOrderButton: Locator;
    readonly nameOnCard: Locator;
    readonly cardNumber: Locator;
    readonly cvc: Locator;
    readonly expiryMonth: Locator;
    readonly expiryYear: Locator;
    readonly payButton: Locator;
    readonly orderConfirmation: Locator;

    constructor(page: Page) {
        this.page = page;

        this.deliveryAddress = page.locator('#address_delivery');
        this.billingAddress = page.locator('#address_invoice');
        this.orderTable = page.locator('#cart_info');
        this.placeOrderButton = page.getByRole('link', {
            name: 'Place Order'
        });

        this.nameOnCard = page.locator('[name="name_on_card"]');
        this.cardNumber = page.locator('[name="card_number"]');
        this.cvc = page.locator('[name="cvc"]');
        this.expiryMonth = page.locator('[name="expiry_month"]');
        this.expiryYear = page.locator('[name="expiry_year"]');

        this.payButton = page.getByRole('button', {
            name: 'Pay and Confirm Order'
        });

        this.orderConfirmation = page.getByText(
            'Your order has been confirmed!'
        );
    }

    async verifyCheckoutPage() {
        await expect(this.deliveryAddress).toBeVisible();
        await expect(this.orderTable).toBeVisible();
    }

    async verifyAddresses() {
        await expect(this.deliveryAddress).toBeVisible();
        await expect(this.billingAddress).toBeVisible();
    }

    async verifyOrderSummary() {
        await expect(this.orderTable).toBeVisible();
    }

    async proceedToPayment() {
        await this.placeOrderButton.click();
    }

    async enterPaymentDetails(
    name: string,
    cardNumber: string,
    cvc: string,
    expiryMonth: string,
    expiryYear: string
) {
    await this.nameOnCard.fill(name);
    await this.cardNumber.fill(cardNumber);
    await this.cvc.fill(cvc);
    await this.expiryMonth.fill(expiryMonth);
    await this.expiryYear.fill(expiryYear);
}

    async confirmPayment() {
        await this.payButton.click();
    }

    async verifyOrderConfirmation() {
        await expect(this.orderConfirmation).toBeVisible();
    }
}