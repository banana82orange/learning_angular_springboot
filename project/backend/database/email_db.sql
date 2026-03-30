CREATE TABLE IF NOT EXISTS email_log (
    id SERIAL PRIMARY KEY,
    booking_id INT,
    to_address VARCHAR(100),
    status VARCHAR(20) DEFAULT 'PENDING', -- PENDING, SENT, FAILED
    retry_count INT DEFAULT 0,
    last_attempt TIMESTAMP
);