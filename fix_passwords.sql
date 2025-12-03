-- Update passwords for superadmin and raja_delivery
-- Password: password123

UPDATE users 
SET password = '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG'
WHERE username = 'superadmin';

UPDATE users 
SET password = '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG'
WHERE username = 'raja_delivery';

-- Verify password updated
SELECT username, role, 
       SUBSTRING(password, 1, 20) as password_hash_preview
FROM users 
WHERE username IN ('superadmin', 'raja_delivery');
