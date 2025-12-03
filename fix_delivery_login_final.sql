-- Fix delivery partner passwords with a fresh BCrypt hash
-- Password will be: delivery123
-- BCrypt hash for "delivery123": $2a$10$yUXSvqZWqKHF8xUr7FJv6OhON9/yUl1VY4D7IKYvPwqTLhXxKLxai

UPDATE users 
SET password = '$2a$10$yUXSvqZWqKHF8xUr7FJv6OhON9/yUl1VY4D7IKYvPwqTLhXxKLxai'
WHERE role = 'ROLE_DELIVERY_PARTNER';

SELECT 'Updated delivery partner passwords' as status;
SELECT username, role, LEFT(password, 25) as password_hash FROM users WHERE role = 'ROLE_DELIVERY_PARTNER';
