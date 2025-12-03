-- PHASE 1A: SDRS Database Migration
-- Smart Delivery Reliability Score System

-- 1. Add columns to orders table
ALTER TABLE orders ADD COLUMN (
    distance_km DOUBLE DEFAULT 0,
    delivery_charge DECIMAL(10,2) DEFAULT 0,
    estimated_delivery_minutes INT DEFAULT 30,
    drs_score INT DEFAULT 75,
    qr_code_path VARCHAR(500),
    agent_performance_score INT DEFAULT 80,
    restaurant_queue_score INT DEFAULT 80
);

-- 2. Create agent_performance table
CREATE TABLE IF NOT EXISTS agent_performance (
    agent_id BIGINT PRIMARY KEY,
    total_deliveries INT DEFAULT 0,
    successful_deliveries INT DEFAULT 0,
    average_rating DECIMAL(3,2) DEFAULT 4.5,
    performance_score INT DEFAULT 80,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(agent_id) REFERENCES delivery_partners(id) ON DELETE CASCADE
);

-- 3. Create tracking_logs table for historical data
CREATE TABLE IF NOT EXISTS tracking_logs (
    log_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT NOT NULL,
    agent_id BIGINT NOT NULL,
    latitude DOUBLE NOT NULL,
    longitude DOUBLE NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(50),
    FOREIGN KEY(order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY(agent_id) REFERENCES delivery_partners(id) ON DELETE CASCADE,
    INDEX idx_order_id (order_id),
    INDEX idx_timestamp (timestamp)
);

-- 4. Initialize agent_performance for existing delivery partners
INSERT INTO agent_performance (agent_id, total_deliveries, successful_deliveries, average_rating, performance_score)
SELECT dp.id, 0, 0, 4.5, 80
FROM delivery_partners dp
ON DUPLICATE KEY UPDATE agent_id = agent_id;

-- Verify the changes
SELECT 'Orders table updated' AS status;
SELECT COUNT(*) as agent_performance_count FROM agent_performance;
SELECT COUNT(*) as tracking_logs_count FROM tracking_logs;
