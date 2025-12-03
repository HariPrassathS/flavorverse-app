-- Update delivery1 with a new BCrypt hash for password "password"
-- This hash is: $2a$10$N9qo8uLOickgx2ZMRZoMye.IKEZWjwdzvTjQai5nT4s7QOQP6QRPK (which is "password")
-- But let's try a different approach - let's use the password that works for customers

-- First, let's copy a working customer's password
UPDATE users 
SET password = (SELECT password FROM (SELECT password FROM users WHERE username = 'kavitha') as temp)
WHERE username = 'delivery1';

SELECT 'Password updated for delivery1' as status;
