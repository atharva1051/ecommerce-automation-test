# VoltCraft — Demo Tech Gadgets Store for Playwright Interviews

A zero-dependency, static e-commerce demo site for tech gadgets built for QA / SDET interviews where candidates automate **login**, **product discovery**, **cart management**, and **placing an order** using Playwright.

## Quick Start

Serve the folder locally with any static HTTP server (no build step required):

```bash
# Option 1: Python 3 (built into macOS/Linux)
python3 -m http.server 3000

# Option 2: Node
npx serve -l 3000
```

Then open `http://localhost:3000`.

## Demo Accounts & Promo Codes

| Item | Value |
| --- | --- |
| Primary Email | `candidate@voltcraft.demo` |
| Primary Password | `Volt123!` |
| Alt Email | `alex.rivera@voltcraft.demo` |
| Alt Password | `Gadget2026!` |
| Promo Code (10% off) | `SAVE10` |
| Promo Code (free shipping) | `FREESHIP` |
| Demo Card | Any 12–19 digits (e.g. `4242 4242 4242 4242`), expiry `12/28`, CVV `123` |

> All state (auth session, cart, promo code, orders) is stored in `localStorage`. Click **Reset demo data** in the footer anytime.

## Suggested Interview Task Prompt

> Automate the following end-to-end flow in Playwright against `http://localhost:3000`:
>
> 1. **Negative login test**: Attempt sign-in with an invalid password and assert the error message is visible.
> 2. **Valid login**: Sign in using `candidate@voltcraft.demo` / `Volt123!` and verify the signed-in state.
> 3. **Search & filter**: Filter by category (e.g., `Audio` or `Peripherals`) or search for a gadget.
> 4. **Add to cart**: Add at least 2 in-stock items (bonus: assert `SlatePad Mini 8" Tablet` is out of stock / disabled).
> 5. **Cart operations**: Increase quantity of one item, apply promo code `SAVE10`, and verify the discount and updated total.
> 6. **Checkout & place order**: Complete shipping and payment fields, click **Place Order**, assert the confirmation heading and `VC-YYYY-XXXXX` order ID, and verify the order appears in **Order History**.

## Key Selectors (`data-testid`)

- **Header**: `nav-catalog`, `nav-orders`, `nav-cart`, `cart-count`, `nav-login`, `user-email`, `logout-btn`
- **Login**: `login-form`, `login-email`, `login-password`, `toggle-password`, `login-submit`, `login-error`
- **Catalog**: `search-input`, `sort-select`, `filter-all`, `filter-audio`, `filter-peripherals`, `product-card-<id>`, `add-to-cart-<id>`, `product-count`
- **Cart**: `cart-item-<id>`, `qty-inc-<id>`, `qty-dec-<id>`, `remove-<id>`, `promo-input`, `apply-promo`, `promo-feedback`, `summary-subtotal`, `summary-discount`, `summary-shipping`, `summary-tax`, `summary-total`, `checkout-btn`
- **Checkout**: `checkout-name`, `checkout-email`, `checkout-address`, `checkout-city`, `checkout-postal`, `checkout-country`, `payment-card`, `payment-cod`, `checkout-card-number`, `checkout-card-expiry`, `checkout-card-cvv`, `checkout-error`, `place-order-btn`
- **Confirmation & Orders**: `confirmation-heading`, `order-id`, `order-eta`, `order-total`, `view-orders-btn`, `orders-list`, `order-card-<orderId>`

## Syncing With GitHub

If this folder is not yet linked to your GitHub remote:

```bash
cd /Users/atharva/Developer/ecommerce-automation-test
git init
git add .
git commit -m "Add VoltCraft demo tech gadgets store for Playwright interviews"
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main
```
