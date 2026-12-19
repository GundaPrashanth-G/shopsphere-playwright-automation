import { test } from '@playwright/test';

import { ScrollNavigationPage } from '../../pages/ScrollNavigationPage';

test.describe('Scroll & Navigation Module', () => {

    let scrollNavigationPage: ScrollNavigationPage;

    test.beforeEach(async ({ page }) => {

        scrollNavigationPage = new ScrollNavigationPage(page);

        await scrollNavigationPage.navigateToHomePage();

    });

    // TC_SCROLL_001
    test('TC_SCROLL_001 - Verify user can scroll down to footer', async () => {

        await scrollNavigationPage.scrollToBottom();

        await scrollNavigationPage.verifyFooterVisible();

    });

    // TC_SCROLL_002
    test('TC_SCROLL_002 - Verify scroll up arrow functionality', async () => {

        await scrollNavigationPage.scrollToBottom();

        await scrollNavigationPage.verifyScrollUpButtonVisible();

        await scrollNavigationPage.clickScrollUpButton();

        await scrollNavigationPage.verifyPageScrolledToTop();

    });

    // TC_SCROLL_003
    test('TC_SCROLL_003 - Verify scroll up without using arrow button', async () => {

        await scrollNavigationPage.scrollToBottom();

        await scrollNavigationPage.scrollUpWithoutButton();

        await scrollNavigationPage.verifyPageScrolledToTop();

    });

});