-- Check the password column definition
DESCRIBE users;

-- Check actual password data
SELECT username, 
       password,
       CHAR_LENGTH(password) as password_length,
       role
FROM users 
WHERE username IN ('superadmin', 'raja_delivery');
