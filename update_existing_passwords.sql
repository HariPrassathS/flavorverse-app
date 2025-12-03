-- ========================================
-- SIMPLE PASSWORD UPDATE SCRIPT
-- ========================================
-- This will update passwords for EXISTING users
-- Password: password123
-- ========================================

-- Update superadmin password
UPDATE users 
SET password = '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG'
WHERE username = 'superadmin';

-- Update raja_delivery password
UPDATE users 
SET password = '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG'
WHERE username = 'raja_delivery';

-- Update ALL other users with default password
UPDATE users 
SET password = '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG';

-- Check if users exist
SELECT username, role, full_name FROM users WHERE username IN ('superadmin', 'raja_delivery');
