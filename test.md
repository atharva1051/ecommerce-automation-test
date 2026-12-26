# Playwright Automation Interview Task

Build a single end-to-end Playwright test covering the **happy path** on the **VoltCraft** demo tech-gadgets storefront, including applying a promo code and placing an order.

## Target & Test Data

- **App URL:** `https://atharva1051.github.io/ecommerce-automation-test/#catalog` (run Playwright directly against the live deployed site)
- **Email:** `candidate@voltcraft.demo`
- **Password:** `Volt123!`
- **Promo Code:** `SAVE10` (10% off subtotal)
- **Demo Card:** `4242 4242 4242 4242` | Expiry: `12/28` | CVV: `123`

## Scenario: Happy Flow with Promo Code

1. **Sign In**
   - Open the app and click **Sign In** in the header.
   - Enter `candidate@voltcraft.demo` and `Volt123!`, then submit.
   - Assert that you're back on the catalog and `candidate@voltcraft.demo` appears in the header.

2. **Add Products to Cart**
   - Filter by the **Audio** category and add **AeroBuds Pro Wireless Earbuds** ($179.99) to the cart.
   - Switch back to **All**, search for `MechKey`, and add **MechKey 75% Mechanical Keyboard** ($149.00) to the cart.
   - Assert that the cart badge in the header displays `2`.

3. **Update Cart & Apply Promo Code**
   - Open the **Cart** view.
   - Increase the quantity of **AeroBuds Pro Wireless Earbuds** from `1` to `2` and assert the item quantity is `2` and the cart badge is `3`.
   - Enter promo code `SAVE10` and click **Apply**.
   - Assert the order summary updates to:
     - Promo message confirms `SAVE10` is applied
     - **Subtotal:** `$508.98`
     - **Discount (SAVE10):** `-$50.90`
     - **Shipping:** `Free`
     - **Estimated Tax (8%):** `$36.65`
     - **Total:** `$494.73`

4. **Checkout & Place Order**
   - Click **Proceed to Checkout**.
   - Fill out the shipping details:
     - Full name: `Test Buyer`
     - Address: `123 MG Road, Indiranagar`
     - City: `Bengaluru`
     - Postal code: `560038`
     - Country: `India`
   - Keep **Demo Credit / Debit Card** selected and enter `4242 4242 4242 4242`, expiry `12/28`, and CVV `123`.
   - Click **Place Order**.
   - Assert the confirmation heading is visible, the total paid shows `$494.73`, and capture the generated Order ID matching `/^VC-\d{4}-\d{5}$/`.

5. **Verify Order History**
   - Click **View Order History**.
   - Reload the page (`page.reload()`).
   - Assert that the captured Order ID is still visible in the order list.

## Evaluation Criteria

- Use **web-first assertions** (`await expect(...).toBeVisible()`, `toHaveText()`, `toContainText()`)—avoid `waitForTimeout`.
- Prefer resilient locators (`getByRole`, `getByLabel`, `getByTestId`).
- Keep the code clean, readable, and easy to run with `npx playwright test`.
