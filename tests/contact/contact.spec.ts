import { test, expect } from '@playwright/test';
import { ContactUsPage } from '../../pages/ContactUsPage';

test.describe('Contact Us Module', () => {

    let contactPage: ContactUsPage;

    test.beforeEach(async ({ page }) => {
        contactPage = new ContactUsPage(page);
        await contactPage.openContactUs();
    });

    // TC_CONTACT_001
    test('Verify Contact Us page loads successfully', async ({ page }) => {
        await expect(
            page.getByRole('heading', { name: 'Get In Touch' })
        ).toBeVisible();
    });

    // TC_CONTACT_002
    test('Submit contact form with valid details', async () => {
        await contactPage.fillContactForm(
            'Test User',
            'testuser@gmail.com',
            'Automation Testing',
            'Testing contact form functionality.'
        );

        await contactPage.submitForm();
        await contactPage.verifySuccessMessage();
    });

    // TC_CONTACT_003
    test('Verify mandatory field validation', async ({ page }) => {
    await contactPage.submitForm();

    // Verify that the form remains on the Contact Us page
    await expect(
        page.getByRole('heading', { name: 'Get In Touch' })
    ).toBeVisible();

    // Verify that the name and email fields remain empty
    await expect(page.locator('[data-qa="name"]')).toBeEmpty();
    await expect(page.locator('[data-qa="email"]')).toBeEmpty();
    });

    // TC_CONTACT_004
    test('Verify file upload functionality', async ({ page }) => {
        await contactPage.fillContactForm(
            'Test User',
            'testuser@gmail.com',
            'File Upload Test',
            'Testing file upload.'
        );

        await contactPage.uploadFile.setInputFiles({
            name: 'test.txt',
            mimeType: 'text/plain',
            buffer: Buffer.from('Playwright file upload test')
        });

        await expect(contactPage.uploadFile).toHaveValue(/test.txt/);
    });

});