-- Copy this ENTIRE query and paste in MySQL Workbench!
-- Then click Execute (Lightning icon)

USE flavorverse;

-- Reset all to 15 first
UPDATE menu_items SET preparation_time_minutes = 15;

-- DRINKS: Different times per restaurant
UPDATE menu_items SET preparation_time_minutes = 5 
WHERE (LOWER(name) LIKE '%cola%' OR LOWER(name) LIKE '%pepsi%' OR LOWER(name) LIKE '%sprite%' OR LOWER(name) LIKE '%water%' OR LOWER(name) LIKE '%juice%') AND restaurant_id IN (1, 3, 5);

UPDATE menu_items SET preparation_time_minutes = 7 
WHERE (LOWER(name) LIKE '%cola%' OR LOWER(name) LIKE '%pepsi%' OR LOWER(name) LIKE '%sprite%' OR LOWER(name) LIKE '%water%' OR LOWER(name) LIKE '%juice%') AND restaurant_id IN (2, 4, 6);

UPDATE menu_items SET preparation_time_minutes = 9 
WHERE (LOWER(name) LIKE '%cola%' OR LOWER(name) LIKE '%pepsi%' OR LOWER(name) LIKE '%sprite%' OR LOWER(name) LIKE '%water%' OR LOWER(name) LIKE '%juice%') AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6);

-- BIRYANI: Most important - different times!
UPDATE menu_items SET preparation_time_minutes = 25 WHERE LOWER(name) LIKE '%biryani%' AND restaurant_id IN (1, 3, 5);
UPDATE menu_items SET preparation_time_minutes = 32 WHERE LOWER(name) LIKE '%biryani%' AND restaurant_id IN (2, 4, 6);
UPDATE menu_items SET preparation_time_minutes = 40 WHERE LOWER(name) LIKE '%biryani%' AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6);

-- TANDOORI: Different times
UPDATE menu_items SET preparation_time_minutes = 25 WHERE (LOWER(name) LIKE '%tandoori%' OR LOWER(name) LIKE '%tikka%') AND restaurant_id IN (2, 4, 6);
UPDATE menu_items SET preparation_time_minutes = 35 WHERE (LOWER(name) LIKE '%tandoori%' OR LOWER(name) LIKE '%tikka%') AND restaurant_id IN (1, 3, 5);
UPDATE menu_items SET preparation_time_minutes = 45 WHERE (LOWER(name) LIKE '%tandoori%' OR LOWER(name) LIKE '%tikka%') AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6);

-- PANEER DISHES: Different times
UPDATE menu_items SET preparation_time_minutes = 20 WHERE LOWER(name) LIKE '%paneer%' AND restaurant_id IN (1, 2, 5);
UPDATE menu_items SET preparation_time_minutes = 25 WHERE LOWER(name) LIKE '%paneer%' AND restaurant_id IN (3, 4, 6);
UPDATE menu_items SET preparation_time_minutes = 30 WHERE LOWER(name) LIKE '%paneer%' AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6);

-- CURRY: Different times
UPDATE menu_items SET preparation_time_minutes = 20 WHERE (LOWER(name) LIKE '%curry%' OR LOWER(name) LIKE '%masala%') AND restaurant_id IN (1, 2, 5);
UPDATE menu_items SET preparation_time_minutes = 25 WHERE (LOWER(name) LIKE '%curry%' OR LOWER(name) LIKE '%masala%') AND restaurant_id IN (3, 4, 6);
UPDATE menu_items SET preparation_time_minutes = 30 WHERE (LOWER(name) LIKE '%curry%' OR LOWER(name) LIKE '%masala%') AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6);

-- FRIED RICE: Different times
UPDATE menu_items SET preparation_time_minutes = 15 WHERE LOWER(name) LIKE '%fried rice%' AND restaurant_id IN (1, 3, 5);
UPDATE menu_items SET preparation_time_minutes = 20 WHERE LOWER(name) LIKE '%fried rice%' AND restaurant_id IN (2, 4, 6);
UPDATE menu_items SET preparation_time_minutes = 25 WHERE LOWER(name) LIKE '%fried rice%' AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6);

-- NOODLES: Different times
UPDATE menu_items SET preparation_time_minutes = 15 WHERE LOWER(name) LIKE '%noodles%' AND restaurant_id IN (1, 3, 5);
UPDATE menu_items SET preparation_time_minutes = 20 WHERE LOWER(name) LIKE '%noodles%' AND restaurant_id IN (2, 4, 6);
UPDATE menu_items SET preparation_time_minutes = 25 WHERE LOWER(name) LIKE '%noodles%' AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6);

-- BURGER: Different times
UPDATE menu_items SET preparation_time_minutes = 12 WHERE LOWER(name) LIKE '%burger%' AND restaurant_id IN (1, 3, 5);
UPDATE menu_items SET preparation_time_minutes = 16 WHERE LOWER(name) LIKE '%burger%' AND restaurant_id IN (2, 4, 6);
UPDATE menu_items SET preparation_time_minutes = 20 WHERE LOWER(name) LIKE '%burger%' AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6);

-- PIZZA: Different times
UPDATE menu_items SET preparation_time_minutes = 15 WHERE LOWER(name) LIKE '%pizza%' AND restaurant_id IN (2, 4, 6);
UPDATE menu_items SET preparation_time_minutes = 20 WHERE LOWER(name) LIKE '%pizza%' AND restaurant_id IN (1, 3, 5);
UPDATE menu_items SET preparation_time_minutes = 25 WHERE LOWER(name) LIKE '%pizza%' AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6);

-- DOSA: Different times
UPDATE menu_items SET preparation_time_minutes = 10 WHERE LOWER(name) LIKE '%dosa%' AND restaurant_id IN (1, 3, 5);
UPDATE menu_items SET preparation_time_minutes = 15 WHERE LOWER(name) LIKE '%dosa%' AND restaurant_id IN (2, 4, 6);
UPDATE menu_items SET preparation_time_minutes = 20 WHERE LOWER(name) LIKE '%dosa%' AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6);

-- IDLI: Different times
UPDATE menu_items SET preparation_time_minutes = 10 WHERE LOWER(name) LIKE '%idli%' AND restaurant_id IN (1, 3, 5);
UPDATE menu_items SET preparation_time_minutes = 15 WHERE LOWER(name) LIKE '%idli%' AND restaurant_id IN (2, 4, 6);
UPDATE menu_items SET preparation_time_minutes = 20 WHERE LOWER(name) LIKE '%idli%' AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6);

-- Check result
SELECT 'SUCCESS! Different times set!' AS Status;

-- Show example
SELECT r.name AS Restaurant, m.name AS Dish, m.preparation_time_minutes AS Minutes
FROM menu_items m JOIN restaurants r ON m.restaurant_id = r.id
WHERE LOWER(m.name) LIKE '%biryani%' ORDER BY m.preparation_time_minutes;
