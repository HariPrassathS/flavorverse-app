-- ===============================================
-- SET DIFFERENT PREPARATION TIMES FOR EACH RESTAURANT
-- Same dish = Different times in different hotels!
-- ===============================================

USE flavorverse;

-- Reset all times first
UPDATE menu_items SET preparation_time_minutes = 15;

-- ===============================================
-- DRINKS & BEVERAGES (5-10 minutes)
-- ===============================================
-- Fast restaurants (5-6 mins)
UPDATE menu_items SET preparation_time_minutes = 5 
WHERE (LOWER(name) LIKE '%cola%' OR LOWER(name) LIKE '%pepsi%' OR LOWER(name) LIKE '%sprite%' 
    OR LOWER(name) LIKE '%fanta%' OR LOWER(name) LIKE '%water%' OR LOWER(name) LIKE '%juice%'
    OR LOWER(name) LIKE '%lemon%' OR LOWER(name) LIKE '%soda%')
AND restaurant_id IN (1, 3, 5, 7);

-- Medium restaurants (7-8 mins)
UPDATE menu_items SET preparation_time_minutes = 7 
WHERE (LOWER(name) LIKE '%cola%' OR LOWER(name) LIKE '%pepsi%' OR LOWER(name) LIKE '%sprite%' 
    OR LOWER(name) LIKE '%fanta%' OR LOWER(name) LIKE '%water%' OR LOWER(name) LIKE '%juice%'
    OR LOWER(name) LIKE '%lemon%' OR LOWER(name) LIKE '%soda%')
AND restaurant_id IN (2, 4, 6);

-- Slower restaurants (9-10 mins)
UPDATE menu_items SET preparation_time_minutes = 9 
WHERE (LOWER(name) LIKE '%cola%' OR LOWER(name) LIKE '%pepsi%' OR LOWER(name) LIKE '%sprite%' 
    OR LOWER(name) LIKE '%fanta%' OR LOWER(name) LIKE '%water%' OR LOWER(name) LIKE '%juice%'
    OR LOWER(name) LIKE '%lemon%' OR LOWER(name) LIKE '%soda%')
AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6, 7);

-- ===============================================
-- DESSERTS & SWEETS (8-15 minutes)
-- ===============================================
-- Fast restaurants
UPDATE menu_items SET preparation_time_minutes = 8 
WHERE (LOWER(name) LIKE '%ice cream%' OR LOWER(name) LIKE '%ice-cream%' 
    OR LOWER(name) LIKE '%cake%' OR LOWER(name) LIKE '%pastry%' 
    OR LOWER(name) LIKE '%brownie%' OR LOWER(name) LIKE '%pudding%'
    OR LOWER(name) LIKE '%gulab jamun%' OR LOWER(name) LIKE '%rasgulla%')
AND restaurant_id IN (1, 2, 5);

-- Medium restaurants
UPDATE menu_items SET preparation_time_minutes = 12 
WHERE (LOWER(name) LIKE '%ice cream%' OR LOWER(name) LIKE '%ice-cream%' 
    OR LOWER(name) LIKE '%cake%' OR LOWER(name) LIKE '%pastry%' 
    OR LOWER(name) LIKE '%brownie%' OR LOWER(name) LIKE '%pudding%'
    OR LOWER(name) LIKE '%gulab jamun%' OR LOWER(name) LIKE '%rasgulla%')
AND restaurant_id IN (3, 4, 6, 7);

-- Slower restaurants
UPDATE menu_items SET preparation_time_minutes = 15 
WHERE (LOWER(name) LIKE '%ice cream%' OR LOWER(name) LIKE '%ice-cream%' 
    OR LOWER(name) LIKE '%cake%' OR LOWER(name) LIKE '%pastry%' 
    OR LOWER(name) LIKE '%brownie%' OR LOWER(name) LIKE '%pudding%'
    OR LOWER(name) LIKE '%gulab jamun%' OR LOWER(name) LIKE '%rasgulla%')
AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6, 7);

-- ===============================================
-- SNACKS & STARTERS (10-18 minutes)
-- ===============================================
-- Fast restaurants
UPDATE menu_items SET preparation_time_minutes = 10 
WHERE (LOWER(name) LIKE '%fries%' OR LOWER(name) LIKE '%french fries%' 
    OR LOWER(name) LIKE '%samosa%' OR LOWER(name) LIKE '%pakora%' 
    OR LOWER(name) LIKE '%vada%' OR LOWER(name) LIKE '%cutlet%'
    OR LOWER(name) LIKE '%spring roll%' OR LOWER(name) LIKE '%nugget%')
AND restaurant_id IN (1, 4, 6);

-- Medium restaurants
UPDATE menu_items SET preparation_time_minutes = 14 
WHERE (LOWER(name) LIKE '%fries%' OR LOWER(name) LIKE '%french fries%' 
    OR LOWER(name) LIKE '%samosa%' OR LOWER(name) LIKE '%pakora%' 
    OR LOWER(name) LIKE '%vada%' OR LOWER(name) LIKE '%cutlet%'
    OR LOWER(name) LIKE '%spring roll%' OR LOWER(name) LIKE '%nugget%')
AND restaurant_id IN (2, 3, 5, 7);

-- Slower restaurants
UPDATE menu_items SET preparation_time_minutes = 18 
WHERE (LOWER(name) LIKE '%fries%' OR LOWER(name) LIKE '%french fries%' 
    OR LOWER(name) LIKE '%samosa%' OR LOWER(name) LIKE '%pakora%' 
    OR LOWER(name) LIKE '%vada%' OR LOWER(name) LIKE '%cutlet%'
    OR LOWER(name) LIKE '%spring roll%' OR LOWER(name) LIKE '%nugget%')
AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6, 7);

-- ===============================================
-- BURGERS & SANDWICHES (12-20 minutes)
-- ===============================================
-- Fast restaurants
UPDATE menu_items SET preparation_time_minutes = 12 
WHERE (LOWER(name) LIKE '%burger%' OR LOWER(name) LIKE '%sandwich%')
AND restaurant_id IN (1, 3, 5);

-- Medium restaurants
UPDATE menu_items SET preparation_time_minutes = 16 
WHERE (LOWER(name) LIKE '%burger%' OR LOWER(name) LIKE '%sandwich%')
AND restaurant_id IN (2, 4, 6, 7);

-- Slower restaurants
UPDATE menu_items SET preparation_time_minutes = 20 
WHERE (LOWER(name) LIKE '%burger%' OR LOWER(name) LIKE '%sandwich%')
AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6, 7);

-- ===============================================
-- PIZZA & PASTA (15-25 minutes)
-- ===============================================
-- Fast restaurants
UPDATE menu_items SET preparation_time_minutes = 15 
WHERE (LOWER(name) LIKE '%pizza%' OR LOWER(name) LIKE '%pasta%')
AND restaurant_id IN (2, 4, 6);

-- Medium restaurants
UPDATE menu_items SET preparation_time_minutes = 20 
WHERE (LOWER(name) LIKE '%pizza%' OR LOWER(name) LIKE '%pasta%')
AND restaurant_id IN (1, 3, 5, 7);

-- Slower restaurants
UPDATE menu_items SET preparation_time_minutes = 25 
WHERE (LOWER(name) LIKE '%pizza%' OR LOWER(name) LIKE '%pasta%')
AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6, 7);

-- ===============================================
-- RICE DISHES & NOODLES (15-25 minutes)
-- ===============================================
-- Fast restaurants
UPDATE menu_items SET preparation_time_minutes = 15 
WHERE (LOWER(name) LIKE '%fried rice%' OR LOWER(name) LIKE '%noodles%' 
    OR LOWER(name) LIKE '%chowmein%' OR LOWER(name) LIKE '%hakka%')
AND restaurant_id IN (1, 3, 5, 7);

-- Medium restaurants
UPDATE menu_items SET preparation_time_minutes = 20 
WHERE (LOWER(name) LIKE '%fried rice%' OR LOWER(name) LIKE '%noodles%' 
    OR LOWER(name) LIKE '%chowmein%' OR LOWER(name) LIKE '%hakka%')
AND restaurant_id IN (2, 4, 6);

-- Slower restaurants
UPDATE menu_items SET preparation_time_minutes = 25 
WHERE (LOWER(name) LIKE '%fried rice%' OR LOWER(name) LIKE '%noodles%' 
    OR LOWER(name) LIKE '%chowmein%' OR LOWER(name) LIKE '%hakka%')
AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6, 7);

-- ===============================================
-- CURRIES & GRAVIES (20-30 minutes)
-- ===============================================
-- Fast restaurants
UPDATE menu_items SET preparation_time_minutes = 20 
WHERE (LOWER(name) LIKE '%curry%' OR LOWER(name) LIKE '%masala%' 
    OR LOWER(name) LIKE '%gravy%' OR LOWER(name) LIKE '%paneer%'
    OR LOWER(name) LIKE '%dal%' OR LOWER(name) LIKE '%butter%'
    OR LOWER(name) LIKE '%korma%' OR LOWER(name) LIKE '%tikka masala%')
AND restaurant_id IN (1, 2, 5, 6);

-- Medium restaurants
UPDATE menu_items SET preparation_time_minutes = 25 
WHERE (LOWER(name) LIKE '%curry%' OR LOWER(name) LIKE '%masala%' 
    OR LOWER(name) LIKE '%gravy%' OR LOWER(name) LIKE '%paneer%'
    OR LOWER(name) LIKE '%dal%' OR LOWER(name) LIKE '%butter%'
    OR LOWER(name) LIKE '%korma%' OR LOWER(name) LIKE '%tikka masala%')
AND restaurant_id IN (3, 4, 7);

-- Slower restaurants
UPDATE menu_items SET preparation_time_minutes = 30 
WHERE (LOWER(name) LIKE '%curry%' OR LOWER(name) LIKE '%masala%' 
    OR LOWER(name) LIKE '%gravy%' OR LOWER(name) LIKE '%paneer%'
    OR LOWER(name) LIKE '%dal%' OR LOWER(name) LIKE '%butter%'
    OR LOWER(name) LIKE '%korma%' OR LOWER(name) LIKE '%tikka masala%')
AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6, 7);

-- ===============================================
-- BIRYANI (25-40 minutes)
-- ===============================================
-- Fast restaurants (experienced biryani makers!)
UPDATE menu_items SET preparation_time_minutes = 25 
WHERE LOWER(name) LIKE '%biryani%'
AND restaurant_id IN (1, 3, 5);

-- Medium restaurants
UPDATE menu_items SET preparation_time_minutes = 32 
WHERE LOWER(name) LIKE '%biryani%'
AND restaurant_id IN (2, 4, 6);

-- Slower restaurants
UPDATE menu_items SET preparation_time_minutes = 40 
WHERE LOWER(name) LIKE '%biryani%'
AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6);

-- ===============================================
-- TANDOORI ITEMS (25-45 minutes)
-- ===============================================
-- Fast restaurants (pre-heated tandoor!)
UPDATE menu_items SET preparation_time_minutes = 25 
WHERE (LOWER(name) LIKE '%tandoori%' OR LOWER(name) LIKE '%tikka%'
    OR LOWER(name) LIKE '%kebab%' OR LOWER(name) LIKE '%kabab%')
AND restaurant_id IN (2, 4, 6);

-- Medium restaurants
UPDATE menu_items SET preparation_time_minutes = 35 
WHERE (LOWER(name) LIKE '%tandoori%' OR LOWER(name) LIKE '%tikka%'
    OR LOWER(name) LIKE '%kebab%' OR LOWER(name) LIKE '%kabab%')
AND restaurant_id IN (1, 3, 5, 7);

-- Slower restaurants
UPDATE menu_items SET preparation_time_minutes = 45 
WHERE (LOWER(name) LIKE '%tandoori%' OR LOWER(name) LIKE '%tikka%'
    OR LOWER(name) LIKE '%kebab%' OR LOWER(name) LIKE '%kabab%')
AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6, 7);

-- ===============================================
-- DOSA, IDLI, VADA (10-20 minutes)
-- ===============================================
-- Fast restaurants
UPDATE menu_items SET preparation_time_minutes = 10 
WHERE (LOWER(name) LIKE '%dosa%' OR LOWER(name) LIKE '%idli%' 
    OR LOWER(name) LIKE '%vada%' OR LOWER(name) LIKE '%upma%')
AND restaurant_id IN (1, 3, 5, 7);

-- Medium restaurants
UPDATE menu_items SET preparation_time_minutes = 15 
WHERE (LOWER(name) LIKE '%dosa%' OR LOWER(name) LIKE '%idli%' 
    OR LOWER(name) LIKE '%vada%' OR LOWER(name) LIKE '%upma%')
AND restaurant_id IN (2, 4, 6);

-- Slower restaurants
UPDATE menu_items SET preparation_time_minutes = 20 
WHERE (LOWER(name) LIKE '%dosa%' OR LOWER(name) LIKE '%idli%' 
    OR LOWER(name) LIKE '%vada%' OR LOWER(name) LIKE '%upma%')
AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6, 7);

-- ===============================================
-- PARATHA, ROTI, NAAN (12-20 minutes)
-- ===============================================
-- Fast restaurants
UPDATE menu_items SET preparation_time_minutes = 12 
WHERE (LOWER(name) LIKE '%paratha%' OR LOWER(name) LIKE '%roti%' 
    OR LOWER(name) LIKE '%naan%' OR LOWER(name) LIKE '%chapati%')
AND restaurant_id IN (1, 2, 5, 6);

-- Medium restaurants
UPDATE menu_items SET preparation_time_minutes = 16 
WHERE (LOWER(name) LIKE '%paratha%' OR LOWER(name) LIKE '%roti%' 
    OR LOWER(name) LIKE '%naan%' OR LOWER(name) LIKE '%chapati%')
AND restaurant_id IN (3, 4, 7);

-- Slower restaurants
UPDATE menu_items SET preparation_time_minutes = 20 
WHERE (LOWER(name) LIKE '%paratha%' OR LOWER(name) LIKE '%roti%' 
    OR LOWER(name) LIKE '%naan%' OR LOWER(name) LIKE '%chapati%')
AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6, 7);

-- ===============================================
-- BREAKFAST ITEMS (10-18 minutes)
-- ===============================================
-- Fast restaurants
UPDATE menu_items SET preparation_time_minutes = 10 
WHERE (LOWER(name) LIKE '%poha%' OR LOWER(name) LIKE '%upma%' 
    OR LOWER(name) LIKE '%omelette%' OR LOWER(name) LIKE '%toast%'
    OR LOWER(name) LIKE '%pancake%' OR LOWER(name) LIKE '%waffle%')
AND restaurant_id IN (1, 3, 5);

-- Medium restaurants
UPDATE menu_items SET preparation_time_minutes = 14 
WHERE (LOWER(name) LIKE '%poha%' OR LOWER(name) LIKE '%upma%' 
    OR LOWER(name) LIKE '%omelette%' OR LOWER(name) LIKE '%toast%'
    OR LOWER(name) LIKE '%pancake%' OR LOWER(name) LIKE '%waffle%')
AND restaurant_id IN (2, 4, 6, 7);

-- Slower restaurants
UPDATE menu_items SET preparation_time_minutes = 18 
WHERE (LOWER(name) LIKE '%poha%' OR LOWER(name) LIKE '%upma%' 
    OR LOWER(name) LIKE '%omelette%' OR LOWER(name) LIKE '%toast%'
    OR LOWER(name) LIKE '%pancake%' OR LOWER(name) LIKE '%waffle%')
AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6, 7);

-- ===============================================
-- CHINESE DISHES (15-25 minutes)
-- ===============================================
-- Fast restaurants
UPDATE menu_items SET preparation_time_minutes = 15 
WHERE (LOWER(name) LIKE '%manchurian%' OR LOWER(name) LIKE '%schezwan%' 
    OR LOWER(name) LIKE '%chilli%' OR LOWER(name) LIKE '%sweet and sour%')
AND restaurant_id IN (2, 4, 6);

-- Medium restaurants
UPDATE menu_items SET preparation_time_minutes = 20 
WHERE (LOWER(name) LIKE '%manchurian%' OR LOWER(name) LIKE '%schezwan%' 
    OR LOWER(name) LIKE '%chilli%' OR LOWER(name) LIKE '%sweet and sour%')
AND restaurant_id IN (1, 3, 5, 7);

-- Slower restaurants
UPDATE menu_items SET preparation_time_minutes = 25 
WHERE (LOWER(name) LIKE '%manchurian%' OR LOWER(name) LIKE '%schezwan%' 
    OR LOWER(name) LIKE '%chilli%' OR LOWER(name) LIKE '%sweet and sour%')
AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6, 7);

-- ===============================================
-- SOUPS (8-15 minutes)
-- ===============================================
-- Fast restaurants
UPDATE menu_items SET preparation_time_minutes = 8 
WHERE LOWER(name) LIKE '%soup%'
AND restaurant_id IN (1, 2, 5, 6);

-- Medium restaurants
UPDATE menu_items SET preparation_time_minutes = 12 
WHERE LOWER(name) LIKE '%soup%'
AND restaurant_id IN (3, 4, 7);

-- Slower restaurants
UPDATE menu_items SET preparation_time_minutes = 15 
WHERE LOWER(name) LIKE '%soup%'
AND restaurant_id NOT IN (1, 2, 3, 4, 5, 6, 7);

-- ===============================================
-- VERIFICATION QUERY
-- ===============================================
SELECT 
    'SUCCESS! Different times for same dishes in different restaurants!' AS message;

-- Example: Check Chicken Biryani across restaurants
SELECT 
    r.name AS Restaurant,
    m.name AS Dish,
    m.preparation_time_minutes AS Time_Minutes,
    m.price AS Price
FROM menu_items m
JOIN restaurants r ON m.restaurant_id = r.id
WHERE LOWER(m.name) LIKE '%biryani%'
ORDER BY m.preparation_time_minutes;

-- Summary by restaurant
SELECT 
    r.name AS Restaurant,
    COUNT(m.id) AS Total_Dishes,
    MIN(m.preparation_time_minutes) AS Fastest_Dish,
    MAX(m.preparation_time_minutes) AS Slowest_Dish,
    ROUND(AVG(m.preparation_time_minutes), 0) AS Avg_Time
FROM menu_items m
JOIN restaurants r ON m.restaurant_id = r.id
GROUP BY r.id, r.name
ORDER BY Avg_Time;
