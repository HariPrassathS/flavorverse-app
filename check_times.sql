-- Quick check: Are times different per restaurant?
USE flavorverse;

-- Check if same dishes have different times in different restaurants
SELECT 
    m.name AS Dish_Name,
    r.name AS Restaurant_Name,
    m.preparation_time_minutes AS Time_Minutes,
    m.price AS Price
FROM menu_items m
JOIN restaurants r ON m.restaurant_id = r.id
WHERE LOWER(m.name) LIKE '%biryani%'
   OR LOWER(m.name) LIKE '%paneer%'
   OR LOWER(m.name) LIKE '%burger%'
ORDER BY m.name, m.preparation_time_minutes;
