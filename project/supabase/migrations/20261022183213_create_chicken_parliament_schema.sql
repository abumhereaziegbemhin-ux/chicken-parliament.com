/*
# Chicken Parliament — Menu & Orders Schema

## Overview
Creates the database tables for Chicken Parliament, an online chicken ordering service based in Benin.
This is a single-tenant app with no user sign-in — customers browse the menu, add items to a cart,
and place orders. All data is intentionally public/shared.

## New Tables

### 1. `menu_items`
- `id` (uuid, primary key)
- `name` (text, not null) — name of the menu item
- `description` (text, not null) — description of the item
- `price` (numeric, not null) — price in Naira (₦)
- `image_url` (text) — URL to the item's image
- `category` (text, not null) — e.g. "Whole Chicken", "Chicken Parts", "Grilled", "Sides", "Drinks"
- `is_available` (boolean, default true) — whether the item is currently available
- `is_featured` (boolean, default false) — whether the item appears in the featured section
- `created_at` (timestamptz, default now())

### 2. `orders`
- `id` (uuid, primary key)
- `customer_name` (text, not null) — name of the customer
- `customer_phone` (text, not null) — phone number for contact/delivery
- `customer_address` (text, not null) — delivery address
- `notes` (text) — optional order notes
- `total_amount` (numeric, not null) — total order amount in Naira
- `status` (text, not null, default 'pending') — pending, confirmed, preparing, out_for_delivery, delivered, cancelled
- `payment_status` (text, not null, default 'pending') — pending, paid, failed
- `stripe_payment_intent_id` (text) — Stripe payment intent ID (populated when Stripe is configured)
- `created_at` (timestamptz, default now())
- `updated_at` (timestamptz, default now())

### 3. `order_items`
- `id` (uuid, primary key)
- `order_id` (uuid, foreign key to orders.id ON DELETE CASCADE)
- `menu_item_id` (uuid, foreign key to menu_items.id)
- `menu_item_name` (text, not null) — snapshot of item name at order time
- `quantity` (int, not null) — number of units ordered
- `unit_price` (numeric, not null) — price per unit at order time
- `subtotal` (numeric, not null) — quantity * unit_price

## Security
- RLS enabled on all tables.
- Grants: CRUD for `anon` + `authenticated` on `menu_items`, `orders`, and `order_items` (single-tenant, no auth).
- Policies: all tables allow anon + authenticated full CRUD since data is intentionally public/shared.
- `orders` table: customers can view all orders (to track their own by phone number) and create new orders.

## Notes
1. Prices are in Nigerian Naira (₦) as the business is in Benin, Nigeria.
2. The `stripe_payment_intent_id` column is ready for when Stripe is configured.
3. Order status workflow: pending → confirmed → preparing → out_for_delivery → delivered.
*/

-- Menu items table
CREATE TABLE IF NOT EXISTS menu_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  price numeric(10, 2) NOT NULL,
  image_url text,
  category text NOT NULL,
  is_available boolean NOT NULL DEFAULT true,
  is_featured boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON menu_items TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_menu_items" ON menu_items;
CREATE POLICY "anon_select_menu_items" ON menu_items FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_menu_items" ON menu_items;
CREATE POLICY "anon_insert_menu_items" ON menu_items FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_menu_items" ON menu_items;
CREATE POLICY "anon_update_menu_items" ON menu_items FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_menu_items" ON menu_items;
CREATE POLICY "anon_delete_menu_items" ON menu_items FOR DELETE
  TO anon, authenticated USING (true);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  customer_address text NOT NULL,
  notes text,
  total_amount numeric(10, 2) NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  payment_status text NOT NULL DEFAULT 'pending',
  stripe_payment_intent_id text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON orders TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_orders" ON orders;
CREATE POLICY "anon_select_orders" ON orders FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_orders" ON orders;
CREATE POLICY "anon_insert_orders" ON orders FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_orders" ON orders;
CREATE POLICY "anon_update_orders" ON orders FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_orders" ON orders;
CREATE POLICY "anon_delete_orders" ON orders FOR DELETE
  TO anon, authenticated USING (true);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  menu_item_id uuid NOT NULL REFERENCES menu_items(id),
  menu_item_name text NOT NULL,
  quantity int NOT NULL,
  unit_price numeric(10, 2) NOT NULL,
  subtotal numeric(10, 2) NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON order_items TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_order_items" ON order_items;
CREATE POLICY "anon_select_order_items" ON order_items FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_order_items" ON order_items;
CREATE POLICY "anon_insert_order_items" ON order_items FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_order_items" ON order_items;
CREATE POLICY "anon_update_order_items" ON order_items FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_order_items" ON order_items;
CREATE POLICY "anon_delete_order_items" ON order_items FOR DELETE
  TO anon, authenticated USING (true);

-- Index for faster lookups
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_menu_items_category ON menu_items(category);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
