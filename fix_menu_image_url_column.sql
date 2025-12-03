-- Fix for Menu Item Image URL Column Length Issue
-- This SQL script increases the image_url column length in menu_items table
-- to support longer URLs (up to 1000 characters)

USE flavorverse_db;

-- Increase the menu_items.image_url column from VARCHAR(255) to VARCHAR(1000)
ALTER TABLE menu_items MODIFY COLUMN image_url VARCHAR(1000);

-- Verify the change
DESCRIBE menu_items;
