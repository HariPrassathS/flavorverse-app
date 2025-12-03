-- Create 3 Delivery Partners
-- Password for all: password123

-- First, create user accounts
INSERT INTO users (username, password, full_name, email, phone_no, address, role) 
VALUES 
('kumar_delivery', '$2a$10$LPp9nT3B75u2oE.8zcX8NusgtfKU0SXbnv0LmOm0ybnnPTHpGfp/6', 'Kumar Selvam', 'kumar@delivery.com', '9876543210', '12, Anna Nagar, Chennai - 600040', 'ROLE_DELIVERY_PARTNER'),
('priya_delivery', '$2a$10$LPp9nT3B75u2oE.8zcX8NusgtfKU0SXbnv0LmOm0ybnnPTHpGfp/6', 'Priya Devi', 'priya@delivery.com', '9876543211', '45, T Nagar, Chennai - 600017', 'ROLE_DELIVERY_PARTNER'),
('arjun_delivery', '$2a$10$LPp9nT3B75u2oE.8zcX8NusgtfKU0SXbnv0LmOm0ybnnPTHpGfp/6', 'Arjun Ramesh', 'arjun@delivery.com', '9876543212', '78, Velachery, Chennai - 600042', 'ROLE_DELIVERY_PARTNER');

-- Then, create delivery partner profiles linked to the user accounts
-- Note: Replace the user_id values with the actual IDs generated after the INSERT above
-- You can find the IDs by running: SELECT id, username FROM users WHERE role = 'ROLE_DELIVERY_PARTNER';

-- Method 1: If you know the user IDs (check with SELECT first)
-- INSERT INTO delivery_partners (user_id, vehicle_number, vehicle_type, available, latitude, longitude) 
-- VALUES 
-- (user_id_for_kumar, 'TN01AB1234', 'Bike', true, 13.0827, 80.2707),
-- (user_id_for_priya, 'TN01CD5678', 'Bike', true, 13.0418, 80.2341),
-- (user_id_for_arjun, 'TN01EF9012', 'Scooter', true, 12.9822, 80.2210);

-- Method 2: Using subqueries (safer - automatically finds the user IDs)
INSERT INTO delivery_partners (user_id, vehicle_number, vehicle_type, available, latitude, longitude) 
VALUES 
((SELECT id FROM users WHERE username = 'kumar_delivery'), 'TN01AB1234', 'Bike', true, 13.0827, 80.2707),
((SELECT id FROM users WHERE username = 'priya_delivery'), 'TN01CD5678', 'Bike', true, 13.0418, 80.2341),
((SELECT id FROM users WHERE username = 'arjun_delivery'), 'TN01EF9012', 'Scooter', true, 12.9822, 80.2210);

-- Verify the creation
SELECT u.id, u.username, u.full_name, u.phone_no, dp.vehicle_number, dp.vehicle_type, dp.available
FROM users u
JOIN delivery_partners dp ON u.id = dp.user_id
WHERE u.role = 'ROLE_DELIVERY_PARTNER';
