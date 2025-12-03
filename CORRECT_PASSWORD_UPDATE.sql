-- ========================================
-- CORRECT PASSWORD UPDATE
-- ========================================
-- Password: password123
-- This hash was generated and verified by BCryptPasswordEncoder
-- ========================================

UPDATE users 
SET password = '$2a$10$LPp9nT3B75u2oE.8zcX8NusgtfKU0SXbnv0LmOm0ybnnPTHpGfp/6'
WHERE username = 'superadmin';

UPDATE users 
SET password = '$2a$10$LPp9nT3B75u2oE.8zcX8NusgtfKU0SXbnv0LmOm0ybnnPTHpGfp/6'
WHERE username = 'raja_delivery';

-- Verify update
SELECT username, role, SUBSTRING(password, 1, 30) as password_hash
FROM users 
WHERE username IN ('superadmin', 'raja_delivery');

-- ========================================
-- NOW TRY LOGIN:
-- ========================================
-- Admin: http://localhost:8080/admin_login.html
--        Username: superadmin
--        Password: password123
--
-- Delivery: http://localhost:8080/delivery_login.html
--           Username: raja_delivery
--           Password: password123
-- ========================================
