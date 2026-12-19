import { test, expect } from '@playwright/test';
import { ProductReviewPage } from '../../pages/ProductReviewPage';
import { productReviewData } from '../../test-data/productReviewData';

test.describe('Product Reviews Module', () => {

    let productReviewPage: ProductReviewPage;

    test.beforeEach(async ({ page }) => {

        productReviewPage = new ProductReviewPage(page);

        await productReviewPage.navigateToProducts();

        await productReviewPage.openFirstProduct();

    });

    // TC_REVIEW_001
    test('TC_REVIEW_001 - Verify product details page opens', async () => {

        await productReviewPage.verifyProductDetailsPage();

    });

    // TC_REVIEW_002
    test('TC_REVIEW_002 - Verify Write Your Review form is visible', async () => {

        await productReviewPage.verifyReviewForm();

    });

    // TC_REVIEW_003
    test('TC_REVIEW_003 - Submit a valid product review', async () => {

        await productReviewPage.verifyReviewForm();

        await productReviewPage.enterReviewDetails(
            productReviewData.validReview.name,
            productReviewData.validReview.email,
            productReviewData.validReview.review
        );

        await productReviewPage.submitReview();

        await productReviewPage.verifyReviewSuccess();

    });

    // TC_REVIEW_004
    test('TC_REVIEW_004 - Verify review form fields accept input', async () => {

        await productReviewPage.enterReviewDetails(
            productReviewData.validReview.name,
            productReviewData.validReview.email,
            productReviewData.validReview.review
        );

        await expect(
            productReviewPage.nameInput
        ).toHaveValue(productReviewData.validReview.name);

        await expect(
            productReviewPage.emailInput
        ).toHaveValue(productReviewData.validReview.email);

        await expect(
            productReviewPage.reviewInput
        ).toHaveValue(productReviewData.validReview.review);

    });

});