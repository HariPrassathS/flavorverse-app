-- ========================================
-- FlavorVerse - Default Password Setup
-- ========================================
-- Default Password for ALL users: "password123"
-- BCrypt hash: $2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG
-- ========================================

-- Step 1: Update ALL existing users with default password
UPDATE users 
SET password = '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG';

-- Step 2: Create Super Admin if not exists
INSERT INTO users (username, password, role, full_name, phone_no, address, email)
SELECT 'superadmin', '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG', 'ROLE_SUPER_ADMIN', 
       'Super Administrator', '9876543210', 'Admin Office, Chennai', 'superadmin@flavorverse.com'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'superadmin');

-- Step 3: Create Delivery Partner if not exists
INSERT INTO users (username, password, role, full_name, phone_no, address, email)
SELECT 'raja_delivery', '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG', 'ROLE_DELIVERY_PARTNER',
       'Raja Delivery Partner', '9988776655', 'Delivery Station, Chennai', 'raja@flavorverse.com'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'raja_delivery');

-- Step 4: Create delivery_partners entry for raja_delivery (if users table insert happened)
INSERT INTO delivery_partners (user_id, available, current_latitude, current_longitude, vehicle_number, vehicle_type)
SELECT u.id, true, 13.0827, 80.2707, 'TN 01 AB 1234', 'Bike'
FROM users u
WHERE u.username = 'raja_delivery' 
AND NOT EXISTS (SELECT 1 FROM delivery_partners dp WHERE dp.user_id = u.id);

-- ========================================
-- LOGIN CREDENTIALS
-- ========================================
-- 
-- 🔐 SUPER ADMIN LOGIN:
--    URL: http://localhost:8080/admin_login.html
--    Username: superadmin
--    Password: password123
--
-- 🛵 DELIVERY PARTNER LOGIN:
--    URL: http://localhost:8080/delivery_login.html
--    Username: raja_delivery
--    Password: password123
--
-- 👤 CUSTOMER LOGIN:
--    URL: http://localhost:8080/login.html
--    Username: (any registered customer)
--    Password: password123
--
-- ========================================
-- After login, go to "My Profile" and use 
-- "Change Password" to set a new password!
-- ========================================
