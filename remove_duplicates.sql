-- Remove duplicate restaurants (keeping the first occurrence of each)
-- Duplicates found: Saravana Bhavan, Punjabi Tadka, Dragon Wok, Bella Italia, Burger Hub, Sweet Treats, Brew & Chill, StarkBites Fusion

-- First delete menu items for duplicate restaurants
DELETE FROM menu_items WHERE restaurant_id IN (36, 37, 38, 39, 40, 41, 42, 43);

-- Then delete the duplicate restaurants
DELETE FROM restaurants WHERE id IN (36, 37, 38, 39, 40, 41, 42, 43);

-- Verify remaining restaurants
SELECT COUNT(*) as total_restaurants FROM restaurants;
