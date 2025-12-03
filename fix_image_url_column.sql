-- Fix image_url column size to support long URLs
-- Run this SQL script in MySQL Workbench or command line

USE flavorverse_db;

-- Increase the image_url column size from VARCHAR(255) to VARCHAR(1000)
ALTER TABLE restaurants MODIFY COLUMN image_url VARCHAR(1000);

-- Verify the change
DESCRIBE restaurants;

-- Display success message
SELECT 'Image URL column updated successfully!' AS status;
