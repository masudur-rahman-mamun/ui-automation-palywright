// import { test, expect } from '@playwright/test';

// test('has title', async ({ page }) => {
//   await page.goto('https://www.saucedemo.com/');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });

// test('get started link', async ({ page }) => {
//   await page.goto('https://www.saucedemo.com/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });


import { test, expect } from "@playwright/test";

test.setTimeout(60000);

test.describe('Sauce Demo - Automation Tasks', () => {
  test('Q1 - locked_out_user shows locked out error', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('#user-name', { state: 'visible' });
    await page.fill('#user-name', 'locked_out_user');
    await page.fill('#password', 'secret_sauce');
    await Promise.all([
      page.click('#login-button'),
      page.waitForSelector('[data-test="error"]', { state: 'visible', timeout: 10000 }),
    ]);
    await expect(page.locator('[data-test="error"]')).toContainText('locked out');
  });

  test('Q2 - standard_user full purchase, verify names and totals, reset and logout', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('#user-name', { state: 'visible' });
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await Promise.all([
      page.click('#login-button'),
      page.waitForURL('**/inventory.html', { timeout: 10000 }),
    ]);

    // Reset App State
    await page.click('#react-burger-menu-btn');
    await page.waitForSelector('#reset_sidebar_link', { state: 'visible', timeout: 10000 });
    await page.click('#reset_sidebar_link');

    // Add first three items to cart
    const addBtns = page.locator('.inventory_item button');
    await expect(addBtns.first()).toBeVisible({ timeout: 10000 });
    await addBtns.nth(0).click();
    await addBtns.nth(1).click();
    await addBtns.nth(2).click();

    // Go to cart and checkout
    await page.click('.shopping_cart_link');
    await page.click('#checkout');
    await page.fill('#first-name', 'John');
    await page.fill('#last-name', 'Doe');
    await page.fill('#postal-code', '12345');
    await page.click('#continue');

    // Verify product names (3 items)
    const cartNames = await page.locator('.cart_item .inventory_item_name').allTextContents();
    expect(cartNames.length).toBe(3);

    // Verify totals: item total matches sum of prices and total equals item total + tax
    const priceTexts = await page.locator('.cart_item .inventory_item_price').allTextContents();
    const prices = priceTexts.map(t => parseFloat(t.replace('$', '')));
    const sum = prices.reduce((a, b) => a + b, 0);

    const itemTotalText = await page.locator('.summary_subtotal_label').textContent();
    const itemTotal = parseFloat(itemTotalText.replace('Item total: $', ''));
    expect(itemTotal).toBeCloseTo(sum, 2);

    const taxText = await page.locator('.summary_tax_label').textContent();
    const tax = parseFloat(taxText.replace('Tax: $', ''));
    const totalText = await page.locator('.summary_total_label').textContent();
    const total = parseFloat(totalText.replace('Total: $', ''));
    expect(total).toBeCloseTo(itemTotal + tax, 2);

    // Finish purchase and verify success
    await page.click('#finish');
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

    // Reset App State and logout
    await page.click('#react-burger-menu-btn');
    await page.click('#reset_sidebar_link');
    await page.click('#logout_sidebar_link');
  });

  test('Q3 - performance_glitch_user: filter Z->A, add first, verify and finish', async ({ page }) => {
    await page.goto('/');
    await page.goto('/');
    await page.waitForSelector('#user-name', { state: 'visible' });
    await page.fill('#user-name', 'performance_glitch_user');
    await page.fill('#password', 'secret_sauce');
    await Promise.all([
      page.click('#login-button'),
      page.waitForURL('**/inventory.html', { timeout: 20000 }),
    ]);

    // Reset App State
    await page.click('#react-burger-menu-btn');
    await page.waitForSelector('#reset_sidebar_link', { state: 'visible', timeout: 10000 });
    await page.click('#reset_sidebar_link');

    // Filter Z to A
    await page.waitForSelector('.product_sort_container', { state: 'visible', timeout: 10000 });
    await page.selectOption('.product_sort_container', 'za');

    // Add first product after sort
    await page.locator('.inventory_item button').first().click();

    // Checkout flow
    await page.click('.shopping_cart_link');
    await page.click('#checkout');
    await page.fill('#first-name', 'Jane');
    await page.fill('#last-name', 'Doe');
    await page.fill('#postal-code', '54321');
    await page.click('#continue');

    // Verify names and totals
    const names = await page.locator('.cart_item .inventory_item_name').allTextContents();
    expect(names.length).toBeGreaterThan(0);

    const priceTexts = await page.locator('.cart_item .inventory_item_price').allTextContents();
    const prices = priceTexts.map(t => parseFloat(t.replace('$', '')));
    const sum = prices.reduce((a, b) => a + b, 0);

    const itemTotalText = await page.locator('.summary_subtotal_label').textContent();
    const itemTotal = parseFloat(itemTotalText.replace('Item total: $', ''));
    expect(itemTotal).toBeCloseTo(sum, 2);

    const taxText = await page.locator('.summary_tax_label').textContent();
    const tax = parseFloat(taxText.replace('Tax: $', ''));
    const totalText = await page.locator('.summary_total_label').textContent();
    const total = parseFloat(totalText.replace('Total: $', ''));
    expect(total).toBeCloseTo(itemTotal + tax, 2);

    // Finish and verify
    await page.click('#finish');
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

    // Reset App State and logout
    await page.click('#react-burger-menu-btn');
    await page.click('#reset_sidebar_link');
    await page.click('#logout_sidebar_link');
  });
});