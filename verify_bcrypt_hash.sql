-- First, check current password hash
SELECT username, 
       role,
       password as current_hash,
       LENGTH(password) as hash_length
FROM users 
WHERE username IN ('superadmin', 'raja_delivery');

-- The correct BCrypt hash for "password123" should be exactly this:
-- $2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG

-- Let's update with the FULL correct hash (60 characters)
UPDATE users 
SET password = '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG'
WHERE username = 'superadmin';

UPDATE users 
SET password = '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG'
WHERE username = 'raja_delivery';

-- Verify the full hash is now stored
SELECT username, 
       password,
       LENGTH(password) as hash_length,
       CASE 
         WHEN LENGTH(password) = 60 THEN '✅ Correct Length'
         ELSE '❌ Wrong Length'
       END as status
FROM users 
WHERE username IN ('superadmin', 'raja_delivery');
