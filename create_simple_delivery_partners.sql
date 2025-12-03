-- Create 3 Simple Delivery Partners
-- Username-only login (no password required)

-- Create delivery partner users
INSERT INTO users (username, password, role, full_name, phone_no, address, email, loyalty_points) VALUES 
('rider1', '', 'ROLE_DELIVERY_PARTNER', 'Rajesh Kumar', '9876543210', 'Chennai, Tamil Nadu', 'rider1@delivery.com', 0),
('rider2', '', 'ROLE_DELIVERY_PARTNER', 'Priya Sharma', '9876543211', 'Chennai, Tamil Nadu', 'rider2@delivery.com', 0),
('rider3', '', 'ROLE_DELIVERY_PARTNER', 'Vijay Anand', '9876543212', 'Chennai, Tamil Nadu', 'rider3@delivery.com', 0);

-- Get the user IDs
SET @user1 = (SELECT id FROM users WHERE username = 'rider1');
SET @user2 = (SELECT id FROM users WHERE username = 'rider2');
SET @user3 = (SELECT id FROM users WHERE username = 'rider3');

-- Create delivery partner profiles
INSERT INTO delivery_partners (user_id, vehicle_type, vehicle_number, available, current_latitude, current_longitude, performance_score) VALUES 
(@user1, 'BIKE', 'TN-01-RJ-1001', true, 13.0827, 80.2707, 85),
(@user2, 'SCOOTER', 'TN-01-PR-2002', true, 13.0827, 80.2707, 90),
(@user3, 'BIKE', 'TN-01-VJ-3003', true, 13.0827, 80.2707, 88);

-- Verify creation
SELECT 'Delivery Partners Created Successfully!' as Status;
SELECT u.id, u.username, u.full_name, u.role, dp.id as partner_id, dp.vehicle_type, dp.vehicle_number, dp.performance_score
FROM users u
JOIN delivery_partners dp ON u.id = dp.user_id
WHERE u.role = 'ROLE_DELIVERY_PARTNER';
