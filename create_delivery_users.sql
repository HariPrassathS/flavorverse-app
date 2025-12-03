-- Create delivery partner users with bcrypt password "password"
INSERT INTO users (username, password, email, full_name, phone_no, role, address, loyalty_points) VALUES 
('delivery1', '$2a$10$N9qo8uLOickgx2ZMRZoMye.IKEZWjwdzvTjQai5nT4s7QOQP6QRPK', 'delivery1@starkbites.com', 'Ravi Kumar', '9876543210', 'ROLE_DELIVERY_PARTNER', 'Karur, Tamil Nadu', 0),
('delivery2', '$2a$10$N9qo8uLOickgx2ZMRZoMye.IKEZWjwdzvTjQai5nT4s7QOQP6QRPK', 'delivery2@starkbites.com', 'Suresh Kumar', '9876543211', 'ROLE_DELIVERY_PARTNER', 'Karur, Tamil Nadu', 0),
('delivery3', '$2a$10$N9qo8uLOickgx2ZMRZoMye.IKEZWjwdzvTjQai5nT4s7QOQP6QRPK', 'delivery3@starkbites.com', 'Vijay Kumar', '9876543212', 'ROLE_DELIVERY_PARTNER', 'Karur, Tamil Nadu', 0);

-- Now create delivery partners linked to these users
-- First get the user IDs
SET @user1 = (SELECT id FROM users WHERE username = 'delivery1');
SET @user2 = (SELECT id FROM users WHERE username = 'delivery2');
SET @user3 = (SELECT id FROM users WHERE username = 'delivery3');

-- Create delivery partners
INSERT INTO delivery_partners (user_id, vehicle_type, vehicle_number, available, current_latitude, current_longitude, performance_score) VALUES 
(@user1, 'BIKE', 'TN-01-AB-1234', true, 10.9601, 78.0877, 95.5),
(@user2, 'CAR', 'TN-01-CD-5678', true, 10.9601, 78.0877, 92.0),
(@user3, 'BIKE', 'TN-01-EF-9012', true, 10.9601, 78.0877, 88.0);
