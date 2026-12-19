import { test, expect, Page } from '@playwright/test';

// Open the first available product.
async function openFirstProduct(page: Page) {
  await page.goto('/products');

  const firstProduct = page.locator(
    'a[href^="/product_details/"]'
  ).first();

  await expect(firstProduct).toBeVisible();
  await firstProduct.click();

  await expect(page.locator('#quantity')).toBeVisible();
}

// Add the selected quantity to the cart.
async function addProductToCart(page: Page, quantity: number) {
  const quantityInput = page.locator('#quantity');

  await quantityInput.fill(String(quantity));

  await page.getByRole('button', {
    name: /add to cart/i,
  }).click();

  await page.getByRole('link', {
    name: /view cart/i,
  }).click();
}

// TC_E2E_001: Verify adding a product with quantity 1.
test('TC_E2E_001 - Add product with valid quantity 1', async ({ page }) => {
  await openFirstProduct(page);

  await addProductToCart(page, 1);

  await expect(page.locator('#cart_info_table')).toBeVisible();

  await expect(
    page.locator('.cart_quantity')
  ).toContainText('1');
});

// TC_E2E_002: Verify zero quantity is invalid.
test('TC_E2E_002 - Verify zero product quantity', async ({ page }) => {
  await openFirstProduct(page);

  const quantityInput = page.locator('#quantity');

  await quantityInput.fill('0');

  const isValid = await quantityInput.evaluate(
    (element: HTMLInputElement) => element.checkValidity()
  );

  expect(isValid).toBe(false);
});

// TC_E2E_003: Verify negative quantity is invalid.
test('TC_E2E_003 - Verify negative product quantity', async ({ page }) => {
  await openFirstProduct(page);

  const quantityInput = page.locator('#quantity');

  await quantityInput.fill('-5');

  const isValid = await quantityInput.evaluate(
    (element: HTMLInputElement) => element.checkValidity()
  );

  expect(isValid).toBe(false);
});

// TC_E2E_004: Verify boundary quantity 100.
test('TC_E2E_004 - Verify product quantity 100', async ({ page }) => {
  await openFirstProduct(page);

  const quantityInput = page.locator('#quantity');

  await quantityInput.fill('100');

  await expect(quantityInput).toHaveValue('100');
});

// TC_E2E_005: Verify boundary quantity 200.
test('TC_E2E_005 - Verify product quantity 200', async ({ page }) => {
  await openFirstProduct(page);

  const quantityInput = page.locator('#quantity');

  await quantityInput.fill('200');

  await expect(quantityInput).toHaveValue('200');
});