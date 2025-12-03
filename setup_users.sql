-- ========================================
-- COMPLETE USER SETUP WITH PASSWORD
-- ========================================
-- This will CREATE users if not exist, or UPDATE password if exist
-- Password: password123
-- BCrypt hash: $2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG
-- ========================================

-- First, check if users exist
SELECT 'Before Update:' as status;
SELECT username, role FROM users WHERE username IN ('superadmin', 'raja_delivery');

-- Update or Insert superadmin
INSERT INTO users (username, password, role, full_name, phone_no, address, email)
VALUES ('superadmin', '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG', 'ROLE_SUPER_ADMIN', 
        'Super Administrator', '9876543210', 'Admin Office, Chennai', 'superadmin@flavorverse.com')
ON DUPLICATE KEY UPDATE 
    password = '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG',
    role = 'ROLE_SUPER_ADMIN';

-- Update or Insert raja_delivery
INSERT INTO users (username, password, role, full_name, phone_no, address, email)
VALUES ('raja_delivery', '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG', 'ROLE_DELIVERY_PARTNER',
        'Raja Delivery Partner', '9988776655', 'Delivery Station, Chennai', 'raja@flavorverse.com')
ON DUPLICATE KEY UPDATE 
    password = '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG',
    role = 'ROLE_DELIVERY_PARTNER';

-- Create delivery_partners entry for raja_delivery if not exists
INSERT INTO delivery_partners (user_id, available, current_latitude, current_longitude, vehicle_number, vehicle_type)
SELECT u.id, true, 13.0827, 80.2707, 'TN 01 AB 1234', 'Bike'
FROM users u
WHERE u.username = 'raja_delivery' 
AND NOT EXISTS (SELECT 1 FROM delivery_partners dp WHERE dp.user_id = u.id);

-- Verify users were created/updated
SELECT 'After Update:' as status;
SELECT id, username, role, full_name FROM users WHERE username IN ('superadmin', 'raja_delivery');

-- Show delivery partner details
SELECT 'Delivery Partner Details:' as status;
SELECT dp.id, u.username, dp.available, dp.vehicle_number 
FROM delivery_partners dp
JOIN users u ON dp.user_id = u.id
WHERE u.username = 'raja_delivery';

-- ========================================
-- READY TO LOGIN:
-- ========================================
-- Admin: http://localhost:8080/admin_login.html
--        Username: superadmin
--        Password: password123
--
-- Delivery: http://localhost:8080/delivery_login.html
--           Username: raja_delivery
--           Password: password123
-- ========================================
