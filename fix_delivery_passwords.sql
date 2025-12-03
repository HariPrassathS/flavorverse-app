-- Update delivery partner passwords to bcrypt hash of "password"
UPDATE users 
SET password = '$2a$10$N9qo8uLOickgx2ZMRZoMye.IKEZWjwdzvTjQai5nT4s7QOQP6QRPK' 
WHERE username IN ('delivery1', 'delivery2', 'delivery3');

SELECT username, LEFT(password, 30) as password_hash FROM users WHERE username IN ('delivery1', 'delivery2', 'delivery3');
