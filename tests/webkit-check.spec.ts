import { test, expect } from '@playwright/test';

test('WebKit browser launch check', async ({ page }) => {
    await page.goto('https://www.google.com');

    await expect(page).toHaveTitle(/Google/);

    console.log('WebKit browser launched successfully!');
});
