import { test } from '@playwright/test';

import { RecommendedItemsPage } from '../../pages/RecommendedItemsPage';

import { recommendedItemsData } from '../../test-data/recommendedItemsData';


test.describe('Recommended Items Module', () => {

    let recommendedItemsPage: RecommendedItemsPage;

    test.beforeEach(async ({ page }) => {

        recommendedItemsPage = new RecommendedItemsPage(page);

        await recommendedItemsPage.navigateToHomePage();

        await recommendedItemsPage.scrollToRecommendedItems();

    });


    // TC_RECOMMENDED_001
    test('TC_RECOMMENDED_001 - Verify Recommended Items section is visible', async () => {

        await recommendedItemsPage.verifyRecommendedSection();

    });


    // TC_RECOMMENDED_002
    test('TC_RECOMMENDED_002 - Verify recommended product is displayed', async () => {

        await recommendedItemsPage.verifyRecommendedProduct();

    });


    // TC_RECOMMENDED_003
    test('TC_RECOMMENDED_003 - Add recommended product to cart', async () => {

        await recommendedItemsPage.verifyRecommendedProduct();

        await recommendedItemsPage.addRecommendedProductToCart();

    });


    // TC_RECOMMENDED_004
    test('TC_RECOMMENDED_004 - Verify recommended product appears in cart', async () => {

        await recommendedItemsPage.verifyRecommendedProduct();

        await recommendedItemsPage.addRecommendedProductToCart();

        await recommendedItemsPage.openCart();

        await recommendedItemsPage.verifyProductInCart();

    });

});