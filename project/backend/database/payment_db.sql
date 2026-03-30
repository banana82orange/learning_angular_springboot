-- table: payments
CREATE TABLE IF NOT EXISTS payments (
    id SERIAL PRIMARY KEY,
    booking_id INT,
    payments_intentid VARCHAR(100),
    amount NUMERIC(10,2),
    status VARCHAR(20) DEFAULT 'PENDING', -- PENDING, SUCCESS, REFUNDED, FAILED
    created_at TIMESTAMP DEFAULT NOW()
);