/*
# Add delivery zone and fee to orders

## Overview
Adds delivery zone tracking and delivery fee to the orders table so customers
can select their delivery area during checkout and see the calculated fee.

## Modified Tables

### `orders`
- `delivery_zone` (text, nullable) — the selected delivery zone name (e.g. "Benin City Core", "Sapele Road", etc.)
- `delivery_fee` (numeric, default 0) — the delivery fee charged for this order

## Notes
1. Both columns are nullable/defaulted so existing orders are unaffected.
2. `total_amount` in the application logic will now include the delivery fee.
3. The delivery zones and fees are defined in the frontend config and selected by the customer at checkout.
*/

ALTER TABLE orders ADD COLUMN IF NOT EXISTS delivery_zone text;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS delivery_fee numeric(10, 2) NOT NULL DEFAULT 0;
