# VoltCraft — Happy Flow with Promo Code

## Details

- **App URL:** `https://atharva1051.github.io/ecommerce-automation-test/#catalog` (run Playwright directly against the live deployed site)
- **Email:** `candidate@voltcraft.demo`
- **Password:** `Volt123!`
- **Promo Code:** `SAVE10` (10% off subtotal)
- **Demo Card:** `4242 4242 4242 4242` | Expiry: `12/28` | CVV: `123`

## Business Flow

1. **Sign In**
   - Open the store and sign in with `candidate@voltcraft.demo` / `Volt123!`.
   - Confirm you land on the catalog as the signed-in user.

2. **Select Products**
   - Filter by **Audio** and add **AeroBuds Pro Wireless Earbuds** ($179.99) to the cart.
   - Clear the filter to **All**, search for `MechKey`, and add **MechKey 75% Mechanical Keyboard** ($149.00) to the cart.

3. **Update Cart & Apply Promo Code**
   - Open the cart and increase **AeroBuds Pro Wireless Earbuds** quantity from `1` to `2`.
   - Apply promo code `SAVE10`.
   - Verify the order summary: Subtotal `$508.98`, Discount `-$50.90`, Shipping `Free`, Tax (8%) `$36.65`, Total `$494.73`.

4. **Checkout & Place Order**
   - Proceed to checkout.
   - Enter shipping details: `Test Buyer`, `123 MG Road, Indiranagar`, `Bengaluru`, `560038`, `India`.
   - Pay with **Demo Credit / Debit Card** (`4242 4242 4242 4242`, `12/28`, `123`) and place the order.
   - Confirm the order confirmation page shows total `$494.73` and a generated Order ID.

5. **Verify Order History**
   - Go to **Order History**.
   - Confirm the placed order is listed and remains visible after refreshing the page.
