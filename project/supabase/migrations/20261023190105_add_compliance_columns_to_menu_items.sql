/*
# Add food compliance columns to menu_items

## Overview
Adds nutritional information, allergen warnings, dietary tags, and ingredient
lists to the menu_items table so the menu complies with food labeling standards.
This allows customers to see calorie counts, allergen warnings, dietary
classifications (e.g. halal, gluten-free, spicy), and full ingredient lists
for every item.

## Modified Tables

### `menu_items`
- `calories` (int, nullable) — calorie count per serving
- `allergens` (text[], default '{}') — array of allergen tags (e.g. 'gluten', 'dairy', 'eggs', 'soy', 'peanuts')
- `dietary_tags` (text[], default '{}') — array of dietary classifications (e.g. 'halal', 'gluten-free', 'spicy', 'vegetarian')
- `ingredients` (text, nullable) — full ingredient list as a comma-separated string

## Security
- No changes to RLS or grants — columns are read via the existing SELECT policy.

## Notes
1. All new columns are nullable or have defaults so existing rows are unaffected.
2. Allergens and dietary_tags use PostgreSQL text arrays for efficient filtering.
3. The frontend will display these as colored badges and an expandable info panel.
*/

ALTER TABLE menu_items
  ADD COLUMN IF NOT EXISTS calories int,
  ADD COLUMN IF NOT EXISTS allergens text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS dietary_tags text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS ingredients text;
