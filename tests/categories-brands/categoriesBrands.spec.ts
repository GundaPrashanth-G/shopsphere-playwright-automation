import { test } from '@playwright/test';

import { CategoriesBrandsPage } from '../../pages/CategoriesBrandsPage';

import { categoriesBrandsData } from '../../test-data/categoriesBrandsData';


test.describe('Product Categories & Brands Module', () => {

    let categoriesBrandsPage: CategoriesBrandsPage;

    test.beforeEach(async ({ page }) => {

        categoriesBrandsPage = new CategoriesBrandsPage(page);

        await categoriesBrandsPage.navigateToProducts();

    });


    // TC_CATEGORY_001
    test('TC_CATEGORY_001 - Verify categories are visible', async () => {

        await categoriesBrandsPage.verifyCategoriesVisible();

    });


    // TC_CATEGORY_002
    test('TC_CATEGORY_002 - Navigate to Women Dress category', async () => {

        await categoriesBrandsPage.openWomenCategory();

        await categoriesBrandsPage.selectCategory(
            categoriesBrandsData.categories.dress
        );

        await categoriesBrandsPage.verifyCategoryPage(
            categoriesBrandsData.categoryHeadings.womenDress
        );

    });


    // TC_CATEGORY_003
    test('TC_CATEGORY_003 - Navigate to Men Jeans category', async () => {

        await categoriesBrandsPage.openMenCategory();

        await categoriesBrandsPage.selectCategory(
            categoriesBrandsData.categories.jeans
        );

        await categoriesBrandsPage.verifyCategoryPage(
            categoriesBrandsData.categoryHeadings.menJeans
        );

    });


    // TC_BRAND_001
    test('TC_BRAND_001 - Verify brands sidebar is visible', async () => {

        await categoriesBrandsPage.verifyBrandsVisible();

    });


    // TC_BRAND_002
    test('TC_BRAND_002 - Navigate to Polo brand products', async () => {

        await categoriesBrandsPage.selectBrand(
            categoriesBrandsData.brands.polo
        );

        await categoriesBrandsPage.verifyBrandPage(
            categoriesBrandsData.brandHeadings.polo
        );

    });


    // TC_BRAND_003
    test('TC_BRAND_003 - Navigate to H&M brand products', async () => {

        await categoriesBrandsPage.selectBrand(
            categoriesBrandsData.brands.hm
        );

        await categoriesBrandsPage.verifyBrandPage(
            categoriesBrandsData.brandHeadings.hm
        );

    });

});