import { Page, Locator, expect, Download } from '@playwright/test';

export class InvoiceDownloadPage {

    readonly page: Page;

    readonly downloadInvoiceButton: Locator;
    readonly continueButton: Locator;
    readonly orderConfirmation: Locator;

    constructor(page: Page) {

        this.page = page;

        this.downloadInvoiceButton = page.getByRole('link', {
            name: /download invoice/i
        });

        this.continueButton = page.getByRole('link', {
            name: 'Continue'
        });

        this.orderConfirmation = page.getByText(
            /your order has been confirmed|your order has been placed successfully/i
        );

    }

    async verifyOrderConfirmation() {

        await expect(
            this.orderConfirmation
        ).toBeVisible();

    }

    async downloadInvoice(): Promise<Download> {

        await expect(
            this.downloadInvoiceButton
        ).toBeVisible();

        const downloadPromise = this.page.waitForEvent('download');

        await this.downloadInvoiceButton.click();

        const download = await downloadPromise;

        return download;

    }

    async verifyInvoiceDownloaded(download: Download) {

        const fileName = download.suggestedFilename();

        expect(fileName).toMatch(/invoice/i);

        expect(
            await download.failure()
        ).toBeNull();

    }

    async continueAfterDownload() {

        await this.continueButton.click();

    }

}