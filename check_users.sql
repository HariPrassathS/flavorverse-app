-- Check all users in database
SELECT id, username, role, full_name, email 
FROM users;

-- Check delivery partners
SELECT dp.id, u.username, u.full_name, dp.available, dp.vehicle_number, dp.vehicle_type
FROM delivery_partners dp
JOIN users u ON dp.user_id = u.id;
