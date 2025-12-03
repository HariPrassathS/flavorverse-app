-- ====================================================================
-- POPULATE RESTAURANTS AND MENU ITEMS
-- ====================================================================
-- This script adds 8 diverse restaurants with multiple dishes each
-- Covers: South Indian, North Indian, Chinese, Italian, Fast Food, 
--         Desserts, Beverages, and Multi-Cuisine
-- ====================================================================

-- ====================================================================
-- 1. SOUTH INDIAN RESTAURANT
-- ====================================================================
INSERT INTO restaurants (name, address, cuisine_type, image_url, latitude, longitude, is_open) 
VALUES (
    'Saravana Bhavan', 
    '123 Chennai Street, Karur - 639001', 
    'South Indian', 
    'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400',
    10.9601, 
    78.0766,
    TRUE
);

SET @saravana_id = LAST_INSERT_ID();

INSERT INTO menu_items (name, price, description, image_url, available, preparation_time_minutes, restaurant_id) 
VALUES 
    ('Masala Dosa', 89.00, 'Crispy rice crepe filled with spiced potato masala, served with sambar and coconut chutney', 'https://images.unsplash.com/photo-1694672749430-0aaa57c1fa4c?w=400', TRUE, 18, @saravana_id),
    ('Idli Sambar (3 pcs)', 59.00, 'Soft steamed rice cakes served with sambar and coconut chutney', 'https://images.unsplash.com/photo-1589301773858-3f81e837b36e?w=400', TRUE, 12, @saravana_id),
    ('Medu Vada (3 pcs)', 69.00, 'Deep-fried crispy lentil donuts served with sambar and chutney', 'https://images.unsplash.com/photo-1645177628172-a94c30a5e83d?w=400', TRUE, 15, @saravana_id),
    ('Rava Dosa', 99.00, 'Thin and crispy semolina crepe with onion and spices', 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400', TRUE, 20, @saravana_id),
    ('Pongal', 79.00, 'Rice and lentil porridge tempered with black pepper, cumin, and ghee', 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400', TRUE, 15, @saravana_id),
    ('Uthappam', 89.00, 'Thick pancake topped with onions, tomatoes, and chilies', 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400', TRUE, 18, @saravana_id),
    ('Ghee Roast', 119.00, 'Paper-thin dosa roasted with generous ghee', 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400', TRUE, 20, @saravana_id),
    ('Curd Vada (2 pcs)', 79.00, 'Vadas soaked in spiced yogurt', 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400', TRUE, 12, @saravana_id),
    ('Mini Tiffin', 129.00, 'Combo: 1 Idli, 1 Vada, 1 Mini Dosa with sambar and chutney', 'https://images.unsplash.com/photo-1589301774640-8e44cf4377b0?w=400', TRUE, 20, @saravana_id),
    ('Filter Coffee', 39.00, 'Traditional South Indian filter coffee with milk and sugar', 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400', TRUE, 5, @saravana_id),
    ('Kesari Bath', 69.00, 'Sweet semolina pudding with saffron, ghee, and cashews', 'https://images.unsplash.com/photo-1623038641330-4f0803df6508?w=400', TRUE, 10, @saravana_id),
    ('Sambar Vada (2 pcs)', 79.00, 'Crispy vadas soaked in hot sambar', 'https://images.unsplash.com/photo-1645177628172-a94c30a5e83d?w=400', TRUE, 12, @saravana_id),
    ('Poori Masala (3 pcs)', 99.00, 'Fluffy deep-fried bread with potato curry', 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400', TRUE, 18, @saravana_id),
    ('Onion Rava Dosa', 109.00, 'Semolina dosa loaded with onions and spices', 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400', TRUE, 22, @saravana_id),
    ('Tomato Bath', 89.00, 'Spicy semolina cooked with tomatoes and vegetables', 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400', TRUE, 15, @saravana_id),
    ('Paniyaram (6 pcs)', 79.00, 'Round fluffy dumplings made from fermented rice batter', 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400', TRUE, 15, @saravana_id),
    ('Mysore Masala Dosa', 99.00, 'Crispy dosa with red chutney and potato filling', 'https://images.unsplash.com/photo-1694672749430-0aaa57c1fa4c?w=400', TRUE, 20, @saravana_id),
    ('Set Dosa (3 pcs)', 89.00, 'Thick soft spongy dosas served with chutney', 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400', TRUE, 18, @saravana_id),
    ('Bisi Bele Bath', 109.00, 'Spicy rice and lentil dish with vegetables', 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400', TRUE, 25, @saravana_id),
    ('Coconut Chutney Bowl', 29.00, 'Fresh ground coconut chutney with tempering', 'https://images.unsplash.com/photo-1596040779556-e6cf45566d17?w=400', TRUE, 5, @saravana_id);

-- ====================================================================
-- 2. NORTH INDIAN RESTAURANT
-- ====================================================================
INSERT INTO restaurants (name, address, cuisine_type, image_url, latitude, longitude, is_open) 
VALUES (
    'Punjabi Tadka', 
    '456 Gandhi Road, Karur - 639002', 
    'North Indian', 
    'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400',
    10.9577, 
    78.0820,
    TRUE
);

SET @punjabi_id = LAST_INSERT_ID();

INSERT INTO menu_items (name, price, description, image_url, available, preparation_time_minutes, restaurant_id) 
VALUES 
    ('Butter Chicken', 299.00, 'Tender chicken in rich tomato-butter gravy with cream', 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400', TRUE, 30, @punjabi_id),
    ('Paneer Tikka Masala', 249.00, 'Grilled cottage cheese cubes in spiced tomato gravy', 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400', TRUE, 25, @punjabi_id),
    ('Dal Makhani', 189.00, 'Creamy black lentils slow-cooked with butter and cream', 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400', TRUE, 35, @punjabi_id),
    ('Tandoori Chicken (Half)', 349.00, 'Marinated chicken grilled in clay oven with spices', 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400', TRUE, 35, @punjabi_id),
    ('Chicken Biryani', 279.00, 'Fragrant basmati rice cooked with marinated chicken and spices', 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400', TRUE, 40, @punjabi_id),
    ('Kadai Paneer', 239.00, 'Cottage cheese stir-fried with bell peppers and onions in spicy gravy', 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400', TRUE, 25, @punjabi_id),
    ('Butter Naan', 49.00, 'Soft leavened flatbread brushed with butter', 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400', TRUE, 10, @punjabi_id),
    ('Garlic Naan', 59.00, 'Naan bread topped with fresh garlic and cilantro', 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400', TRUE, 12, @punjabi_id),
    ('Palak Paneer', 229.00, 'Cottage cheese cubes in creamy spinach gravy', 'https://images.unsplash.com/photo-1645177628172-a94c30a5e83d?w=400', TRUE, 25, @punjabi_id),
    ('Veg Biryani', 219.00, 'Aromatic rice cooked with mixed vegetables and spices', 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400', TRUE, 35, @punjabi_id),
    ('Chicken Tikka', 289.00, 'Boneless chicken marinated in yogurt and spices, grilled', 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400', TRUE, 28, @punjabi_id),
    ('Roti (2 pcs)', 29.00, 'Whole wheat flatbread', 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400', TRUE, 8, @punjabi_id),
    ('Chole Bhature', 159.00, 'Spicy chickpea curry with fluffy deep-fried bread', 'https://images.unsplash.com/photo-1626132647523-66f71e6044f6?w=400', TRUE, 22, @punjabi_id),
    ('Malai Kofta', 249.00, 'Fried cottage cheese and potato dumplings in creamy gravy', 'https://images.unsplash.com/photo-1645177628172-a94c30a5e83d?w=400', TRUE, 30, @punjabi_id),
    ('Raita', 59.00, 'Yogurt with cucumber, tomatoes, and spices', 'https://images.unsplash.com/photo-1626132647523-66f71e6044f6?w=400', TRUE, 5, @punjabi_id),
    ('Gulab Jamun (2 pcs)', 69.00, 'Soft milk dumplings soaked in sweet syrup', 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400', TRUE, 5, @punjabi_id),
    ('Paneer Butter Masala', 259.00, 'Soft paneer cubes in rich tomato-butter gravy', 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400', TRUE, 25, @punjabi_id),
    ('Aloo Paratha', 79.00, 'Stuffed flatbread with spiced potato filling', 'https://images.unsplash.com/photo-1626132647523-66f71e6044f6?w=400', TRUE, 15, @punjabi_id),
    ('Chicken Curry', 289.00, 'Traditional chicken cooked in aromatic spices', 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400', TRUE, 30, @punjabi_id),
    ('Mixed Veg Curry', 199.00, 'Assorted vegetables in creamy gravy', 'https://images.unsplash.com/photo-1645177628172-a94c30a5e83d?w=400', TRUE, 25, @punjabi_id),
    ('Jeera Rice', 129.00, 'Basmati rice tempered with cumin seeds', 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400', TRUE, 15, @punjabi_id);

-- ====================================================================
-- 3. CHINESE RESTAURANT
-- ====================================================================
INSERT INTO restaurants (name, address, cuisine_type, image_url, latitude, longitude, is_open) 
VALUES (
    'Dragon Wok', 
    '789 Market Street, Karur - 639003', 
    'Chinese', 
    'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400',
    10.9543, 
    78.0734,
    TRUE
);

SET @dragon_id = LAST_INSERT_ID();

INSERT INTO menu_items (name, price, description, image_url, available, preparation_time_minutes, restaurant_id) 
VALUES 
    ('Veg Hakka Noodles', 149.00, 'Stir-fried noodles with mixed vegetables and sauces', 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400', TRUE, 18, @dragon_id),
    ('Chicken Fried Rice', 189.00, 'Wok-tossed rice with chicken, eggs, and vegetables', 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400', TRUE, 20, @dragon_id),
    ('Veg Manchurian', 169.00, 'Deep-fried vegetable balls in spicy-sweet sauce', 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=400', TRUE, 22, @dragon_id),
    ('Chicken Manchurian', 219.00, 'Fried chicken pieces in tangy-spicy Chinese gravy', 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=400', TRUE, 25, @dragon_id),
    ('Spring Rolls (6 pcs)', 129.00, 'Crispy rolls stuffed with cabbage and vegetables', 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400', TRUE, 15, @dragon_id),
    ('Chilli Chicken', 239.00, 'Spicy dry chicken with bell peppers and onions', 'https://images.unsplash.com/photo-1603360946369-dc9bb56dff83?w=400', TRUE, 25, @dragon_id),
    ('Veg Fried Rice', 139.00, 'Stir-fried rice with mixed vegetables and soy sauce', 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400', TRUE, 18, @dragon_id),
    ('Schezwan Noodles', 169.00, 'Spicy noodles tossed in Schezwan sauce with vegetables', 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400', TRUE, 20, @dragon_id),
    ('Hot & Sour Soup', 99.00, 'Spicy tangy soup with vegetables and tofu', 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400', TRUE, 12, @dragon_id),
    ('Chicken Lollipop (6 pcs)', 249.00, 'Marinated chicken winglets deep-fried and glazed', 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=400', TRUE, 25, @dragon_id),
    ('Chilli Paneer', 199.00, 'Cottage cheese cubes tossed with peppers in spicy sauce', 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400', TRUE, 22, @dragon_id),
    ('Szechuan Chicken', 259.00, 'Chicken in fiery Szechuan sauce with vegetables', 'https://images.unsplash.com/photo-1603360946369-dc9bb56dff83?w=400', TRUE, 28, @dragon_id),
    ('Honey Chilli Potato', 139.00, 'Crispy fried potatoes tossed in sweet and spicy sauce', 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400', TRUE, 18, @dragon_id),
    ('Mixed Fried Rice', 199.00, 'Fried rice with chicken, prawns, and egg', 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400', TRUE, 22, @dragon_id),
    ('Garlic Prawns', 329.00, 'Succulent prawns stir-fried with garlic and peppers', 'https://images.unsplash.com/photo-1633504581786-316c8002b1b9?w=400', TRUE, 25, @dragon_id),
    ('Crispy Corn', 139.00, 'Golden fried corn kernels with spicy seasoning', 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400', TRUE, 15, @dragon_id),
    ('Singapore Noodles', 179.00, 'Curry-flavored rice noodles with vegetables', 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400', TRUE, 20, @dragon_id),
    ('Sweet Corn Soup', 89.00, 'Creamy corn soup with vegetables', 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400', TRUE, 10, @dragon_id),
    ('Dragon Chicken', 269.00, 'Spicy chicken with bell peppers in hot sauce', 'https://images.unsplash.com/photo-1603360946369-dc9bb56dff83?w=400', TRUE, 28, @dragon_id),
    ('Veg Momos (8 pcs)', 129.00, 'Steamed vegetable dumplings with chutney', 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400', TRUE, 18, @dragon_id);

-- ====================================================================
-- 4. ITALIAN RESTAURANT
-- ====================================================================
INSERT INTO restaurants (name, address, cuisine_type, image_url, latitude, longitude, is_open) 
VALUES (
    'Bella Italia', 
    '321 College Road, Karur - 639004', 
    'Italian', 
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400',
    10.9612, 
    78.0788,
    TRUE
);

SET @bella_id = LAST_INSERT_ID();

INSERT INTO menu_items (name, price, description, image_url, available, preparation_time_minutes, restaurant_id) 
VALUES 
    ('Margherita Pizza', 249.00, 'Classic pizza with tomato sauce, mozzarella, and basil', 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400', TRUE, 20, @bella_id),
    ('Pepperoni Pizza', 299.00, 'Loaded with pepperoni slices and mozzarella cheese', 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400', TRUE, 22, @bella_id),
    ('Veg Supreme Pizza', 289.00, 'Topped with bell peppers, mushrooms, olives, and onions', 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400', TRUE, 22, @bella_id),
    ('Chicken Alfredo Pasta', 279.00, 'Creamy white sauce pasta with grilled chicken', 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400', TRUE, 25, @bella_id),
    ('Penne Arrabbiata', 229.00, 'Penne pasta in spicy tomato sauce with garlic', 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400', TRUE, 20, @bella_id),
    ('Spaghetti Bolognese', 269.00, 'Spaghetti with meat sauce, herbs, and parmesan', 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400', TRUE, 25, @bella_id),
    ('Cheese Garlic Bread', 129.00, 'Toasted bread with garlic butter and melted cheese', 'https://images.unsplash.com/photo-1573140401552-388e5ae436d9?w=400', TRUE, 12, @bella_id),
    ('BBQ Chicken Pizza', 319.00, 'BBQ sauce base with grilled chicken and onions', 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400', TRUE, 22, @bella_id),
    ('Four Cheese Pizza', 329.00, 'Mozzarella, cheddar, parmesan, and blue cheese', 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400', TRUE, 22, @bella_id),
    ('Mushroom Risotto', 259.00, 'Creamy arborio rice with mushrooms and parmesan', 'https://images.unsplash.com/photo-1476124369491-f1c2f5d77d66?w=400', TRUE, 30, @bella_id),
    ('Lasagna', 289.00, 'Layered pasta with meat sauce, bechamel, and cheese', 'https://images.unsplash.com/photo-1619895092538-128341789043?w=400', TRUE, 35, @bella_id),
    ('Caesar Salad', 179.00, 'Romaine lettuce with Caesar dressing, croutons, and parmesan', 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400', TRUE, 10, @bella_id),
    ('Tiramisu', 149.00, 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone', 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400', TRUE, 5, @bella_id),
    ('Bruschetta (4 pcs)', 159.00, 'Toasted bread topped with tomatoes, basil, and olive oil', 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400', TRUE, 12, @bella_id),
    ('Carbonara Pasta', 259.00, 'Creamy pasta with bacon, egg, and parmesan', 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400', TRUE, 22, @bella_id),
    ('Seafood Pizza', 349.00, 'Loaded with prawns, calamari, and mussels', 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400', TRUE, 25, @bella_id),
    ('Minestrone Soup', 149.00, 'Classic Italian vegetable soup', 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400', TRUE, 15, @bella_id),
    ('Ravioli', 279.00, 'Cheese-stuffed pasta with marinara sauce', 'https://images.unsplash.com/photo-1587740908075-9e245070dfaa?w=400', TRUE, 25, @bella_id),
    ('Pepperoni Calzone', 269.00, 'Folded pizza stuffed with cheese and pepperoni', 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400', TRUE, 22, @bella_id),
    ('Panna Cotta', 139.00, 'Creamy Italian dessert with berry sauce', 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400', TRUE, 5, @bella_id);

-- ====================================================================
-- 5. FAST FOOD RESTAURANT
-- ====================================================================
INSERT INTO restaurants (name, address, cuisine_type, image_url, latitude, longitude, is_open) 
VALUES (
    'Burger Hub', 
    '555 Bus Stand Road, Karur - 639005', 
    'Fast Food', 
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
    10.9589, 
    78.0756,
    TRUE
);

SET @burger_id = LAST_INSERT_ID();

INSERT INTO menu_items (name, price, description, image_url, available, preparation_time_minutes, restaurant_id) 
VALUES 
    ('Classic Veg Burger', 99.00, 'Crispy veg patty with lettuce, tomato, and mayo', 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400', TRUE, 12, @burger_id),
    ('Chicken Burger', 139.00, 'Grilled chicken patty with cheese and special sauce', 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400', TRUE, 15, @burger_id),
    ('Cheese Burger', 129.00, 'Beef patty with double cheese, pickles, and onions', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400', TRUE, 15, @burger_id),
    ('French Fries (Large)', 89.00, 'Crispy golden fries with seasoning', 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400', TRUE, 10, @burger_id),
    ('Chicken Wings (6 pcs)', 189.00, 'Spicy fried chicken wings with dip', 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=400', TRUE, 18, @burger_id),
    ('Veg Sandwich', 79.00, 'Grilled sandwich with vegetables and cheese', 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400', TRUE, 10, @burger_id),
    ('Chicken Sandwich', 119.00, 'Grilled chicken with lettuce and mayo', 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400', TRUE, 12, @burger_id),
    ('Peri Peri Fries', 109.00, 'Fries tossed in spicy peri peri seasoning', 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400', TRUE, 12, @burger_id),
    ('Chicken Nuggets (8 pcs)', 149.00, 'Crispy fried chicken nuggets with sauce', 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=400', TRUE, 15, @burger_id),
    ('Double Decker Burger', 179.00, 'Two beef patties with cheese, lettuce, and sauce', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400', TRUE, 18, @burger_id),
    ('Onion Rings', 99.00, 'Crispy fried onion rings with dip', 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=400', TRUE, 10, @burger_id),
    ('Veg Wrap', 109.00, 'Tortilla wrap with grilled vegetables and sauce', 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400', TRUE, 12, @burger_id),
    ('Chicken Wrap', 139.00, 'Grilled chicken wrap with mayo and vegetables', 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400', TRUE, 15, @burger_id),
    ('Paneer Burger', 119.00, 'Spiced paneer patty with mint chutney', 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400', TRUE, 15, @burger_id),
    ('Loaded Fries', 139.00, 'Fries topped with cheese sauce, jalapenos, and bacon bits', 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400', TRUE, 15, @burger_id),
    ('Fish Burger', 149.00, 'Crispy fish fillet with tartar sauce', 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400', TRUE, 18, @burger_id),
    ('Chicken Popcorn', 169.00, 'Bite-sized fried chicken pieces', 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=400', TRUE, 15, @burger_id),
    ('Cheese Fries', 109.00, 'Fries smothered in melted cheese', 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400', TRUE, 12, @burger_id),
    ('Veggie Wrap Deluxe', 129.00, 'Grilled vegetables with hummus in tortilla', 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400', TRUE, 15, @burger_id),
    ('BBQ Chicken Wings (8 pcs)', 219.00, 'Wings glazed with BBQ sauce', 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=400', TRUE, 20, @burger_id);

-- ====================================================================
-- 6. DESSERTS & BAKERY
-- ====================================================================
INSERT INTO restaurants (name, address, cuisine_type, image_url, latitude, longitude, is_open) 
VALUES (
    'Sweet Treats Bakery', 
    '888 Temple Street, Karur - 639006', 
    'Bakery & Desserts', 
    'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=400',
    10.9567, 
    78.0801,
    TRUE
);

SET @sweet_id = LAST_INSERT_ID();

INSERT INTO menu_items (name, price, description, image_url, available, preparation_time_minutes, restaurant_id) 
VALUES 
    ('Chocolate Brownie', 89.00, 'Rich fudgy brownie with chocolate chunks', 'https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=400', TRUE, 5, @sweet_id),
    ('Red Velvet Cake (Slice)', 129.00, 'Moist red velvet cake with cream cheese frosting', 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=400', TRUE, 5, @sweet_id),
    ('Black Forest Pastry', 119.00, 'Chocolate sponge with cherry and whipped cream', 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400', TRUE, 5, @sweet_id),
    ('Vanilla Cupcake', 69.00, 'Soft vanilla cupcake with buttercream frosting', 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=400', TRUE, 5, @sweet_id),
    ('Chocolate Truffle Cake (Slice)', 149.00, 'Rich chocolate cake with truffle cream', 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400', TRUE, 5, @sweet_id),
    ('Blueberry Cheesecake', 159.00, 'Creamy cheesecake with blueberry topping', 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400', TRUE, 5, @sweet_id),
    ('Chocolate Chip Cookie (3 pcs)', 79.00, 'Freshly baked cookies with chocolate chips', 'https://images.unsplash.com/photo-1590080875638-f01ba7975e35?w=400', TRUE, 8, @sweet_id),
    ('Croissant', 89.00, 'Buttery flaky French pastry', 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400', TRUE, 10, @sweet_id),
    ('Strawberry Pastry', 109.00, 'Light sponge with fresh strawberries and cream', 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400', TRUE, 5, @sweet_id),
    ('Donut (3 pcs)', 99.00, 'Assorted glazed donuts', 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400', TRUE, 5, @sweet_id),
    ('Tiramisu', 149.00, 'Coffee-flavored Italian dessert', 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400', TRUE, 5, @sweet_id),
    ('Pineapple Pastry', 99.00, 'Vanilla sponge with pineapple chunks and cream', 'https://images.unsplash.com/photo-1519915212116-7cfef71f1d3e?w=400', TRUE, 5, @sweet_id),
    ('Fruit Tart', 139.00, 'Crispy tart shell with custard and fresh fruits', 'https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?w=400', TRUE, 5, @sweet_id),
    ('Eclair', 79.00, 'Choux pastry filled with cream and chocolate glaze', 'https://images.unsplash.com/photo-1612201152081-a264e4b35e99?w=400', TRUE, 5, @sweet_id),
    ('Macarons (Box of 6)', 249.00, 'Assorted French macarons in various flavors', 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=400', TRUE, 5, @sweet_id),
    ('Carrot Cake (Slice)', 129.00, 'Moist carrot cake with cream cheese frosting', 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=400', TRUE, 5, @sweet_id),
    ('Apple Pie (Slice)', 119.00, 'Classic apple pie with cinnamon', 'https://images.unsplash.com/photo-1535920527002-b35e96722eb9?w=400', TRUE, 5, @sweet_id),
    ('Muffin (Blueberry)', 69.00, 'Fresh blueberry muffin', 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400', TRUE, 5, @sweet_id),
    ('Chocolate Mousse', 139.00, 'Rich chocolate mousse with whipped cream', 'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=400', TRUE, 5, @sweet_id),
    ('Lemon Tart', 129.00, 'Tangy lemon curd in buttery tart shell', 'https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?w=400', TRUE, 5, @sweet_id);

-- ====================================================================
-- 7. BEVERAGES CAFE
-- ====================================================================
INSERT INTO restaurants (name, address, cuisine_type, image_url, latitude, longitude, is_open) 
VALUES (
    'Brew & Chill Cafe', 
    '999 Railway Station Road, Karur - 639007', 
    'Beverages & Cafe', 
    'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400',
    10.9621, 
    78.0744,
    TRUE
);

SET @brew_id = LAST_INSERT_ID();

INSERT INTO menu_items (name, price, description, image_url, available, preparation_time_minutes, restaurant_id) 
VALUES 
    ('Cappuccino', 89.00, 'Espresso with steamed milk and foam', 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400', TRUE, 5, @brew_id),
    ('Latte', 99.00, 'Smooth espresso with steamed milk', 'https://images.unsplash.com/photo-1572286258217-738a6eef42a7?w=400', TRUE, 5, @brew_id),
    ('Cold Coffee', 109.00, 'Chilled coffee with milk and ice cream', 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400', TRUE, 8, @brew_id),
    ('Mocha', 119.00, 'Espresso with chocolate and steamed milk', 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400', TRUE, 5, @brew_id),
    ('Americano', 79.00, 'Espresso with hot water', 'https://images.unsplash.com/photo-1514066558159-fc8c737ef259?w=400', TRUE, 5, @brew_id),
    ('Green Tea', 59.00, 'Refreshing hot green tea', 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400', TRUE, 5, @brew_id),
    ('Masala Chai', 49.00, 'Traditional Indian spiced tea', 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?w=400', TRUE, 5, @brew_id),
    ('Hot Chocolate', 99.00, 'Rich chocolate drink with whipped cream', 'https://images.unsplash.com/photo-1542990253-a781e04c0082?w=400', TRUE, 5, @brew_id),
    ('Mango Smoothie', 119.00, 'Fresh mango blended with yogurt and ice', 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400', TRUE, 8, @brew_id),
    ('Strawberry Shake', 129.00, 'Thick shake with fresh strawberries', 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=400', TRUE, 8, @brew_id),
    ('Chocolate Shake', 119.00, 'Rich chocolate milkshake', 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400', TRUE, 8, @brew_id),
    ('Lemon Iced Tea', 79.00, 'Refreshing iced tea with lemon', 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400', TRUE, 5, @brew_id),
    ('Frappe', 139.00, 'Iced blended coffee drink', 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400', TRUE, 8, @brew_id),
    ('Espresso', 69.00, 'Strong concentrated coffee shot', 'https://images.unsplash.com/photo-1514066558159-fc8c737ef259?w=400', TRUE, 3, @brew_id),
    ('Fresh Lime Soda', 69.00, 'Sparkling lime drink with mint', 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9c?w=400', TRUE, 5, @brew_id),
    ('Caramel Macchiato', 129.00, 'Espresso with vanilla and caramel drizzle', 'https://images.unsplash.com/photo-1572286258217-738a6eef42a7?w=400', TRUE, 5, @brew_id),
    ('Vanilla Latte', 109.00, 'Smooth latte with vanilla syrup', 'https://images.unsplash.com/photo-1572286258217-738a6eef42a7?w=400', TRUE, 5, @brew_id),
    ('Oreo Shake', 139.00, 'Creamy shake with crushed Oreos', 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400', TRUE, 8, @brew_id),
    ('Blue Lagoon Mocktail', 99.00, 'Refreshing blue curacao mocktail', 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400', TRUE, 5, @brew_id),
    ('Affogato', 149.00, 'Vanilla ice cream with espresso shot', 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400', TRUE, 5, @brew_id);

-- ====================================================================
-- 8. MULTI-CUISINE RESTAURANT
-- ====================================================================
INSERT INTO restaurants (name, address, cuisine_type, image_url, latitude, longitude, is_open) 
VALUES (
    'StarkBites Fusion', 
    '777 MKCE Campus Road, Karur - 639008', 
    'Multi-Cuisine', 
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
    10.9555, 
    78.0812,
    TRUE
);

SET @stark_id = LAST_INSERT_ID();

INSERT INTO menu_items (name, price, description, image_url, available, preparation_time_minutes, restaurant_id) 
VALUES 
    ('Avengers Special Thali', 349.00, 'Complete meal: Rice, 2 curries, dal, roti, salad, dessert', 'https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=400', TRUE, 30, @stark_id),
    ('Iron Man Grill Platter', 399.00, 'Mixed grill: Chicken tikka, seekh kebab, tandoori wings', 'https://images.unsplash.com/photo-1603360946369-dc9bb56dff83?w=400', TRUE, 35, @stark_id),
    ('Thor\'s Thunder Burger', 199.00, 'Massive burger with double patty, cheese, and bacon', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400', TRUE, 20, @stark_id),
    ('Hulk Smash Pizza', 329.00, 'Extra large pizza with all toppings', 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400', TRUE, 25, @stark_id),
    ('Captain\'s Shield Paratha', 139.00, 'Layered paratha with paneer filling and curd', 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400', TRUE, 18, @stark_id),
    ('Black Widow Spicy Noodles', 189.00, 'Extra spicy Szechuan noodles with chicken', 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400', TRUE, 20, @stark_id),
    ('Spider-Man Web Pasta', 239.00, 'Creamy white sauce pasta with herbs', 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400', TRUE, 22, @stark_id),
    ('Loki\'s Trickster Tacos (3 pcs)', 169.00, 'Chicken tacos with spicy salsa and cheese', 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400', TRUE, 18, @stark_id),
    ('Dr. Strange Mystic Biryani', 299.00, 'Special aromatic biryani with raita and salan', 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400', TRUE, 40, @stark_id),
    ('Wanda\'s Magic Momos (8 pcs)', 149.00, 'Steamed chicken momos with spicy chutney', 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400', TRUE, 20, @stark_id),
    ('Vision\'s Energy Bowl', 229.00, 'Healthy quinoa bowl with grilled chicken and veggies', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400', TRUE, 25, @stark_id),
    ('Groot\'s Garden Salad', 159.00, 'Fresh mixed greens with grilled paneer and dressing', 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400', TRUE, 12, @stark_id),
    ('Thanos Snap Wings (6 pcs)', 219.00, 'Crispy wings with double spicy coating', 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=400', TRUE, 22, @stark_id),
    ('Hawkeye Bullseye Burger', 179.00, 'Precision-crafted burger with perfect balance', 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400', TRUE, 18, @stark_id),
    ('Rocket\'s Fusion Fried Rice', 199.00, 'Indo-Chinese fusion fried rice with special sauce', 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400', TRUE, 20, @stark_id),
    ('Infinity Gauntlet Sundae', 169.00, 'Six-scoop ice cream with all toppings', 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400', TRUE, 10, @stark_id),
    ('Falcon Wing Platter', 379.00, 'Mixed platter: Chicken wings, kebabs, fries', 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=400', TRUE, 30, @stark_id),
    ('Ant-Man Mini Sliders (4 pcs)', 189.00, 'Mini burgers with cheese and pickles', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400', TRUE, 20, @stark_id),
    ('Scarlet Witch Red Pasta', 249.00, 'Spicy marinara pasta with herbs', 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400', TRUE, 22, @stark_id),
    ('Winter Soldier Ice Blast', 119.00, 'Blended ice drink with blue berry', 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400', TRUE, 8, @stark_id);

-- ====================================================================
-- END OF SCRIPT
-- ====================================================================
-- Summary:
-- - 8 Restaurants added
-- - 122 Menu items added (avg 15 items per restaurant)
-- - Covers diverse cuisines: South Indian, North Indian, Chinese, 
--   Italian, Fast Food, Desserts, Beverages, Multi-Cuisine
-- - Price range: ₹29 to ₹399
-- - All items marked as available (TRUE)
-- - Preparation times: 3-40 minutes based on dish complexity
-- ====================================================================
