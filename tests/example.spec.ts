// Reference Playwright solution for the interviewer.
// (Remove or move to a private branch before sharing the repo with candidates.)
//
// Run after starting the demo site on http://localhost:3000:
//   npx playwright test

import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test.describe('VoltCraft E-Commerce End-to-End', () => {
  test('invalid login shows error, then valid login and full checkout succeed', async ({ page }) => {
    await page.goto(BASE_URL);

    // 1. Navigate to Login and test invalid credentials
    await page.getByTestId('nav-login').click();
    await page.getByTestId('login-email').fill('candidate@voltcraft.demo');
    await page.getByTestId('login-password').fill('WrongPass!');
    await page.getByTestId('login-submit').click();
    await expect(page.getByRole('alert')).toBeVisible();

    // 2. Valid login
    await page.getByTestId('login-password').fill('Volt123!');
    await page.getByTestId('login-submit').click();
    await expect(page.getByTestId('user-email')).toHaveText('candidate@voltcraft.demo');

    // 3. Verify out-of-stock item is disabled
    await expect(page.getByTestId('add-to-cart-slatepad-mini')).toBeDisabled();

    // 4. Filter and add products to cart
    await page.getByTestId('filter-audio').click();
    await page.getByTestId('add-to-cart-aerobuds-pro').click();
    await page.getByTestId('filter-all').click();
    await page.getByTestId('add-to-cart-mechkey-75').click();
    await expect(page.getByTestId('cart-count')).toHaveText('2');

    // 5. Open cart, increment quantity, apply promo code
    await page.getByTestId('nav-cart').click();
    await page.getByTestId('qty-inc-aerobuds-pro').click();
    await expect(page.getByTestId('qty-val-aerobuds-pro')).toHaveText('2');
    await page.getByTestId('promo-input').fill('SAVE10');
    await page.getByTestId('apply-promo').click();
    await expect(page.getByTestId('promo-feedback')).toContainText('SAVE10');

    // 6. Checkout and place order
    await page.getByTestId('checkout-btn').click();
    await page.getByTestId('checkout-name').fill('Atharva Patil');
    await page.getByTestId('checkout-address').fill('123 MG Road, Indiranagar');
    await page.getByTestId('checkout-city').fill('Bengaluru');
    await page.getByTestId('checkout-postal').fill('560038');
    await page.getByTestId('checkout-card-number').fill('4242 4242 4242 4242');
    await page.getByTestId('checkout-card-expiry').fill('12/28');
    await page.getByTestId('checkout-card-cvv').fill('123');
    await page.getByTestId('place-order-btn').click();

    // 7. Assert confirmation & order history
    await expect(page.getByTestId('confirmation-heading')).toBeVisible();
    const orderId = (await page.getByTestId('order-id').textContent())?.trim() ?? '';
    expect(orderId).toMatch(/^VC-\d{4}-\d{5}$/);

    await page.getByTestId('view-orders-btn').click();
    await expect(page.getByTestId(`order-card-${orderId}`)).toBeVisible();
  });
});
